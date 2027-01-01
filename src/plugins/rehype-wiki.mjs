// Rehype plugin for wiki pages:
// - wraps every table in a focusable region that scrolls sideways on a phone;
// - marks numeric table cells so they set in the mono with tabular figures;
// - marks internal links to pages that do not exist yet (they still render, quietly styled);
// - turns a lone /images/ Markdown image into a figure with caption and credit (see figures.mjs).
import { figureFor, loneImage } from './figures.mjs';
import { existingRoutes, normaliseHref } from './routes.mjs';

/** @typedef {{ type: string, tagName?: string, value?: string, properties?: Record<string, unknown>, children?: Node[] }} Node */

let cache = { at: 0, routes: new Set() };
function routes() {
  const now = Date.now();
  if (now - cache.at > 2000) cache = { at: now, routes: existingRoutes() };
  return cache.routes;
}

/** @param {Node} node */
function text(node) {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(text).join('');
}

const NUMERIC = /^[\s(~±+-]*[\d½¼¾⅛⅜⅝⅞.]/;

/** @param {Node} node @param {string} name */
function addClass(node, name) {
  const props = (node.properties ??= {});
  const current = Array.isArray(props.className) ? props.className : [];
  props.className = [...current, name];
}

/** @param {Node} node */
function walk(node) {
  const children = node.children ?? [];
  for (let i = 0; i < children.length; i++) {
    const child = /** @type {Node} */ (children[i]);
    if (child.type !== 'element') continue;
    const img = loneImage(child);
    const figure = img ? figureFor(img) : null;
    if (figure) {
      children[i] = figure;
      walk(figure);
      continue;
    }
    if (child.tagName === 'table') {
      walk(child);
      children[i] = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['table-scroll'],
          role: 'region',
          tabIndex: 0,
          ariaLabel: 'Table, scrolls sideways on a narrow screen',
        },
        children: [child],
      };
      continue;
    }
    if (child.tagName === 'ol') {
      // Steps are numbered by a CSS counter; carry a Markdown list's own start number into it.
      const start = Number(child.properties?.start);
      if (Number.isInteger(start) && start !== 1) {
        (child.properties ??= {}).style = `counter-reset: step ${start - 1}`;
      }
    }
    if (child.tagName === 'td') {
      const t = text(child).trim();
      if (t.length > 0 && t.length <= 32 && NUMERIC.test(t)) addClass(child, 'num');
    }
    if (child.tagName === 'a') {
      const href = child.properties?.href;
      if (typeof href === 'string') {
        const path = normaliseHref(href);
        if (path && !routes().has(path)) {
          addClass(child, 'link-missing');
          (child.properties ??= {}).title = 'This page has not been written yet';
        }
      }
    }
    walk(child);
  }
}

export default function rehypeWiki() {
  /** @param {Node} tree */
  return (tree) => {
    walk(tree);
  };
}
