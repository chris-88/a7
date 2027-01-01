// Figures for wiki pages. A Markdown image on a line of its own whose path starts with /images/
// becomes a <figure> with a caption and a credit line read from src/data/images.json:
//
//   ![What the picture shows, for screen readers](/images/models/ruby-1936.webp "The caption.")
//
// Photographs are served as WebP at the widths listed in the manifest (name-800.webp, name-1600.webp).
// Diagrams are SVG files in public/images/diagrams/ and are inlined so they use the site's fonts and tokens.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** @typedef {{ type: string, tagName?: string, value?: string, properties?: Record<string, unknown>, children?: Node[] }} Node */
/**
 * @typedef {{
 *   kind: 'photo' | 'diagram', file: string, width: number, height: number, widths?: number[],
 *   title?: string, source?: string, author?: string, authorUrl?: string,
 *   licence?: string, licenceUrl?: string, description?: string
 * }} ImageRecord
 */

let manifest = { at: 0, images: /** @type {Record<string, ImageRecord>} */ ({}) };

/** @returns {Record<string, ImageRecord>} */
export function images() {
  const now = Date.now();
  if (now - manifest.at > 2000) {
    const data = JSON.parse(readFileSync(resolve('src/data/images.json'), 'utf8'));
    manifest = { at: now, images: data.images ?? {} };
  }
  return manifest.images;
}

/** "/images/models/ruby-1936.webp" -> "models/ruby-1936" */
export function imageIdFromSrc(src) {
  return src.replace(/^\/images\//, '').replace(/\.[a-z0-9]+$/i, '');
}

/** @param {string} text */
const t = (text) => ({ type: 'text', value: text });
/** @param {string} tagName @param {Record<string, unknown>} properties @param {Node[]} children */
const el = (tagName, properties, children = []) => ({
  type: 'element',
  tagName,
  properties,
  children,
});

/** @param {ImageRecord} rec */
export function creditNodes(rec) {
  if (rec.kind === 'diagram') {
    return [t('Schematic diagram drawn for this wiki, not to scale.')];
  }
  /** @type {Node[]} */
  const out = [t('Photo: ')];
  out.push(
    rec.authorUrl
      ? el('a', { href: rec.authorUrl }, [t(rec.author ?? 'unknown')])
      : t(rec.author ?? 'unknown'),
  );
  out.push(t(', '));
  out.push(
    rec.licenceUrl
      ? el('a', { href: rec.licenceUrl }, [t(rec.licence ?? '')])
      : t(rec.licence ?? ''),
  );
  if (rec.source) {
    out.push(t(', '));
    out.push(el('a', { href: rec.source }, [t('via Wikimedia Commons')]));
  }
  out.push(t('.'));
  return out;
}

/**
 * Build the figure for an <img> node, or null when it is not a wiki image.
 * @param {Node} img
 * @returns {Node | null}
 */
export function figureFor(img) {
  const src = img.properties?.src;
  if (typeof src !== 'string' || !src.startsWith('/images/')) return null;
  const id = imageIdFromSrc(src);
  const rec = images()[id];
  const alt = typeof img.properties?.alt === 'string' ? img.properties.alt : '';
  const caption = typeof img.properties?.title === 'string' ? img.properties.title : '';

  /** @type {Node} */
  let media;
  if (rec?.kind === 'diagram') {
    let svg = readFileSync(resolve('public/images', rec.file), 'utf8');
    svg = svg.replace(/<\?xml[^>]*>\s*/, '');
    svg = svg.replace('<svg', `<svg role="img" aria-label="${alt.replace(/"/g, '&quot;')}"`);
    media = el('div', { className: ['figure__diagram'] }, [{ type: 'raw', value: svg }]);
  } else if (rec) {
    const base = `/images/${rec.file.replace(/\.[a-z0-9]+$/i, '')}`;
    const widths = rec.widths && rec.widths.length > 0 ? rec.widths : [rec.width];
    const smallest = widths[0] ?? rec.width;
    const h = Math.round((rec.height / rec.width) * smallest);
    media = el('img', {
      src: `${base}-${smallest}.webp`,
      srcSet: widths.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
      sizes: '(min-width: 1024px) 40rem, calc(100vw - 32px)',
      width: smallest,
      height: h,
      alt,
      loading: 'lazy',
      decoding: 'async',
    });
  } else {
    console.warn(
      `[a7 content] image ${src} is not in src/data/images.json; shown without a credit`,
    );
    media = el('img', { src, alt, loading: 'lazy', decoding: 'async' });
  }

  /** @type {Node[]} */
  const capChildren = [];
  if (caption)
    capChildren.push(el('span', { className: ['figure__caption'] }, [t(caption)]), t(' '));
  if (rec) capChildren.push(el('span', { className: ['figure__credit'] }, creditNodes(rec)));
  const children = [media];
  if (capChildren.length) children.push(el('figcaption', {}, capChildren));
  return el(
    'figure',
    { className: ['figure', rec?.kind === 'diagram' ? 'figure--diagram' : 'figure--photo'] },
    children,
  );
}

/**
 * Is this paragraph just one image (and whitespace)?
 * @param {Node} p
 * @returns {Node | null} the image
 */
export function loneImage(p) {
  if (p.tagName !== 'p') return null;
  const kids = (p.children ?? []).filter(
    (c) => !(c.type === 'text' && (c.value ?? '').trim() === ''),
  );
  const only = kids[0];
  if (kids.length === 1 && only && only.type === 'element' && only.tagName === 'img') return only;
  return null;
}
