// A forgiving Markdown loader for content/. Astro's glob loader stops the whole build on one
// file with invalid YAML front matter; writers are adding files while the site deploys, so this
// loader repairs what it can (the usual fault is an unquoted colon in a value), warns, and carries on.
import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { parse } from 'yaml';
import { contentDir, idFromPath, markdownFiles } from '../plugins/routes.mjs';

const FRONT_MATTER = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

function parseYaml(text: string): Record<string, unknown> | undefined {
  const data: unknown = parse(text);
  if (data === null || data === undefined) return {};
  if (typeof data === 'object' && !Array.isArray(data)) return data as Record<string, unknown>;
  return undefined;
}

/** Quote plain scalar values so a stray colon or hash inside them is no longer YAML syntax. */
function quoteValues(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => {
      const m = /^(\s*(?:-\s+)?[A-Za-z_][\w-]*):[ \t]+(.+?)\s*$/.exec(line);
      if (!m) return line;
      const [, key, value] = m as unknown as [string, string, string];
      if (/^["'[{|>&*!]/.test(value)) return line;
      return `${key}: ${JSON.stringify(value)}`;
    })
    .join('\n');
}

export function splitFrontMatter(
  raw: string,
  warn: (msg: string) => void,
): { data: Record<string, unknown>; body: string } {
  const m = FRONT_MATTER.exec(raw);
  if (!m) return { data: {}, body: raw };
  const yamlText = m[1] ?? '';
  const body = raw.slice(m[0].length);
  try {
    const data = parseYaml(yamlText);
    if (data) return { data, body };
  } catch {
    // fall through to the repair
  }
  try {
    const data = parseYaml(quoteValues(yamlText));
    if (data) {
      warn('front matter is not valid YAML; read it after quoting the values (fix the file)');
      return { data, body };
    }
  } catch {
    // fall through
  }
  warn('front matter is not valid YAML and could not be repaired; page built without it');
  return { data: {}, body };
}

export function wikiLoader(): Loader {
  return {
    name: 'a7-wiki-loader',
    load: async (context: LoaderContext) => {
      const { store, logger, renderMarkdown, generateDigest, watcher } = context;
      const dir = contentDir();
      const root = process.cwd();

      const loadFile = async (file: string) => {
        const id = idFromPath(relative(dir, file));
        const raw = readFileSync(file, 'utf8');
        const digest = generateDigest(raw);
        const existing = store.get(id);
        if (existing && existing.digest === digest && existing.rendered) return;
        const { data, body } = splitFrontMatter(raw, (msg) =>
          logger.warn(`[a7 content] ${id}: ${msg}`),
        );
        let rendered;
        try {
          rendered = await renderMarkdown(body, { fileURL: pathToFileURL(file) });
        } catch (err) {
          logger.warn(`[a7 content] ${id}: could not render (${String(err)}); skipped`);
          return;
        }
        store.set({ id, data, body, filePath: relative(root, file), digest, rendered });
      };

      const files = markdownFiles(dir);
      const ids = new Set(files.map((f) => idFromPath(relative(dir, f))));
      for (const key of store.keys()) if (!ids.has(key)) store.delete(key);
      for (const file of files) await loadFile(file);

      if (watcher) {
        watcher.add(dir);
        const inContent = (p: string) => resolve(p).startsWith(dir) && p.endsWith('.md');
        watcher.on('change', (p) => void (inContent(p) && loadFile(p)));
        watcher.on('add', (p) => void (inContent(p) && loadFile(p)));
        watcher.on('unlink', (p) => {
          if (inContent(p)) store.delete(idFromPath(relative(dir, p)));
        });
      }
    },
  };
}
