// Routes that exist on the built site, worked out from the files on disk.
// Shared by the rehype plugin (to mark links to pages not written yet) and scripts/check-links.mjs.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

/** The content folder. A7_CONTENT_DIR overrides it (used to build against test fixtures). */
export function contentDir() {
  return resolve(process.env.A7_CONTENT_DIR ?? 'content');
}

/** Site pages that do not come from content/. */
export const STATIC_ROUTES = ['/', '/about/', '/contents/', '/search/', '/credits/'];

/** @returns {string[]} every .md file under dir, as absolute paths */
export function markdownFiles(dir = contentDir()) {
  /** @type {string[]} */
  const out = [];
  /** @param {string} d */
  const walk = (d) => {
    let names;
    try {
      names = readdirSync(d);
    } catch {
      return;
    }
    for (const name of names) {
      if (name.startsWith('.')) continue;
      const full = join(d, name);
      let st;
      try {
        st = statSync(full);
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(full);
      else if (name.endsWith('.md')) out.push(full);
    }
  };
  walk(dir);
  return out;
}

/**
 * Turn a content file path (relative to the content folder, any separator) into its id.
 * "engine/crankcase.md" -> "engine/crankcase", "engine/index.md" -> "engine/index".
 * @param {string} rel
 */
export function idFromPath(rel) {
  return rel
    .split(sep)
    .join('/')
    .replace(/\.md$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9/_-]+/g, '-');
}

/**
 * The site URL of a content id. Files at the content root are not routed.
 * @param {string} id
 * @returns {string | null}
 */
export function urlFromId(id) {
  const parts = id.split('/').filter(Boolean);
  if (parts.length < 2) return null;
  if (parts[parts.length - 1] === 'index') parts.pop();
  return `/${parts.join('/')}/`;
}

/** Known section ids from src/data/sections.json. Every one gets a page, written or not. */
export function knownSections() {
  const file = resolve('src/data/sections.json');
  /** @type {{ sections: Record<string, unknown> }} */
  const data = JSON.parse(readFileSync(file, 'utf8'));
  return Object.keys(data.sections);
}

/** @returns {Set<string>} every route the build will produce */
export function existingRoutes(dir = contentDir()) {
  const routes = new Set(STATIC_ROUTES);
  for (const s of knownSections()) routes.add(`/${s}/`);
  for (const file of markdownFiles(dir)) {
    const url = urlFromId(idFromPath(relative(dir, file)));
    if (!url) continue;
    routes.add(url);
    routes.add(`/${url.split('/')[1]}/`);
  }
  return routes;
}

/**
 * Normalise an internal href to the route form used above, or null when it is not a site page link.
 * @param {string} href
 */
export function normaliseHref(href) {
  if (!href.startsWith('/') || href.startsWith('//')) return null;
  let path = href.split('#')[0]?.split('?')[0] ?? '';
  if (path === '') return null;
  if (/\.[a-z0-9]+$/i.test(path)) return null; // a file, not a page
  if (!path.endsWith('/')) path += '/';
  return path.toLowerCase();
}
