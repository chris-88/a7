#!/usr/bin/env node
// Lists internal links in content/ that point at pages not written yet.
// They never fail the build; this is the to-do list. `--strict` exits 1 when any are found.
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';
import {
  contentDir,
  existingRoutes,
  markdownFiles,
  normaliseHref,
} from '../src/plugins/routes.mjs';

const dir = contentDir();
const routes = existingRoutes(dir);
const strict = process.argv.includes('--strict');

// Markdown links and bare HTML hrefs. Images are skipped.
const LINK = /(?<!!)\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)|href="([^"]+)"/g;

/** @type {Map<string, string[]>} target -> files that link to it */
const missing = new Map();
let checked = 0;

for (const file of markdownFiles(dir)) {
  const text = readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const rel = relative(dir, file);
  for (const m of text.matchAll(LINK)) {
    const href = m[1] ?? m[2];
    if (!href) continue;
    const path = normaliseHref(href);
    if (!path) continue;
    checked++;
    if (routes.has(path)) continue;
    const from = missing.get(path) ?? [];
    if (!from.includes(rel)) from.push(rel);
    missing.set(path, from);
  }
}

const targets = [...missing.keys()].sort();
const refs = [...missing.values()].reduce((n, f) => n + f.length, 0);
for (const t of targets) {
  console.log(t);
  for (const f of missing.get(t) ?? []) console.log(`  from content/${f}`);
}
console.log(
  `\n${targets.length} missing page${targets.length === 1 ? '' : 's'} linked from ${refs} place${refs === 1 ? '' : 's'} (${checked} internal links checked, ${routes.size} routes exist).`,
);
if (strict && targets.length > 0) process.exit(1);
