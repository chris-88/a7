import { getCollection, type CollectionEntry } from 'astro:content';
import sectionData from '../data/sections.json';

export const SITE_NAME = 'Austin Seven wiki';
export const REPO = 'https://github.com/chris-88/a7';

export const KINDS = ['reference', 'procedure', 'history', 'guide', 'data'] as const;
export const DIFFICULTIES = ['basic', 'intermediate', 'advanced', 'specialist'] as const;
export type Kind = (typeof KINDS)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];

export interface Source {
  title: string;
  url?: string;
  usedFor?: string;
}

export interface WikiPage {
  id: string;
  section: string;
  slug: string;
  isIndex: boolean;
  url: string;
  title: string;
  description?: string;
  order: number;
  kind?: Kind;
  appliesTo?: string;
  difficulty?: Difficulty;
  sources: Source[];
  filePath?: string;
  entry: CollectionEntry<'pages'>;
}

export interface Section {
  id: string;
  title: string;
  summary: string;
  url: string;
  index?: WikiPage;
  pages: WikiPage[]; // index first, then by order
}

export interface Group {
  id: string;
  title: string;
  sections: Section[];
}

const warned = new Set<string>();
function warn(id: string, message: string) {
  const key = `${id}: ${message}`;
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(`[a7 content] ${key}`);
}

const str = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;

function titleFromSlug(slug: string): string {
  const words = slug.replace(/[-_/]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function sectionTitle(id: string): string {
  const known = (sectionData.sections as Record<string, { title: string }>)[id];
  return known?.title ?? titleFromSlug(id);
}

function normaliseSources(id: string, raw: unknown): Source[] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) {
    warn(id, '`sources` is not a list; ignored');
    return [];
  }
  const out: Source[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && item.trim()) {
      out.push({ title: item.trim() });
      continue;
    }
    if (item && typeof item === 'object') {
      const o = item as Record<string, unknown>;
      const title = str(o.title) ?? str(o.name) ?? str(o.url);
      if (!title) {
        warn(id, 'a source has no title; skipped');
        continue;
      }
      const url = str(o.url);
      const src: Source = { title };
      if (url && /^https?:\/\//.test(url)) src.url = url;
      else if (url) warn(id, `source url "${url}" is not http(s); shown without a link`);
      const usedFor = str(o.used_for) ?? str(o.usedFor);
      if (usedFor) src.usedFor = usedFor;
      out.push(src);
      continue;
    }
    warn(id, 'a source is neither text nor a mapping; skipped');
  }
  return out;
}

function toPage(entry: CollectionEntry<'pages'>): WikiPage | null {
  const id = entry.id;
  const parts = id.split('/');
  if (parts.length < 2) {
    warn(id, 'file is not inside a section folder; not published');
    return null;
  }
  const section = parts[0] as string;
  const rest = parts.slice(1);
  const isIndex = rest.length === 1 && rest[0] === 'index';
  if (rest[rest.length - 1] === 'index') rest.pop();
  const slug = rest.join('/');
  const data = entry.data as Record<string, unknown>;

  let title = str(data.title);
  if (!title) {
    title = isIndex ? sectionTitle(section) : titleFromSlug(slug);
    warn(id, `no title; using "${title}"`);
  }

  let order = isIndex ? 0 : 999;
  const rawOrder = data.order;
  if (typeof rawOrder === 'number' && Number.isFinite(rawOrder)) order = rawOrder;
  else if (
    typeof rawOrder === 'string' &&
    rawOrder.trim() !== '' &&
    !Number.isNaN(Number(rawOrder))
  )
    order = Number(rawOrder);
  else if (rawOrder !== undefined) warn(id, '`order` is not a number; placed last');

  const rawKind = str(data.kind)?.toLowerCase();
  const kind = KINDS.find((k) => k === rawKind);
  if (rawKind && !kind) warn(id, `unknown kind "${rawKind}"; not shown`);

  const rawDifficulty = str(data.difficulty)?.toLowerCase();
  const difficulty = DIFFICULTIES.find((d) => d === rawDifficulty);
  if (rawDifficulty && !difficulty) warn(id, `unknown difficulty "${rawDifficulty}"; not shown`);

  const page: WikiPage = {
    id,
    section,
    slug,
    isIndex: rest.length === 0,
    url: rest.length === 0 ? `/${section}/` : `/${section}/${slug}/`,
    title,
    order,
    sources: normaliseSources(id, data.sources),
    entry,
  };
  const description = str(data.description);
  if (description) page.description = description;
  else warn(id, 'no description');
  if (kind) page.kind = kind;
  if (difficulty) page.difficulty = difficulty;
  const appliesTo = str(data.applies_to) ?? str(data.appliesTo);
  if (appliesTo) page.appliesTo = appliesTo;
  if (entry.filePath) page.filePath = entry.filePath;
  return page;
}

const byOrder = (a: WikiPage, b: WikiPage) =>
  Number(b.isIndex) - Number(a.isIndex) || a.order - b.order || a.title.localeCompare(b.title);

let cached: Promise<{ pages: WikiPage[]; sections: Section[]; groups: Group[] }> | undefined;

async function load() {
  const entries = await getCollection('pages');
  const pages = entries.map(toPage).filter((p): p is WikiPage => p !== null);

  // Two files can map to one URL (engine/index.md and engine.md style mistakes); keep the first.
  const seen = new Map<string, WikiPage>();
  for (const p of pages) {
    if (seen.has(p.url)) warn(p.id, `duplicates ${p.url}; skipped`);
    else seen.set(p.url, p);
  }
  const unique = [...seen.values()];

  const knownIds = Object.keys(sectionData.sections);
  const foundIds = [...new Set(unique.map((p) => p.section))];
  const allIds = [...knownIds, ...foundIds.filter((s) => !knownIds.includes(s))];
  const summaries = sectionData.sections as Record<string, { title: string; summary: string }>;

  const sections: Section[] = allIds.map((id) => {
    const sectionPages = unique.filter((p) => p.section === id).sort(byOrder);
    const index = sectionPages.find((p) => p.isIndex);
    const s: Section = {
      id,
      title: sectionTitle(id),
      summary: summaries[id]?.summary ?? index?.description ?? '',
      url: `/${id}/`,
      pages: sectionPages,
    };
    if (index) s.index = index;
    return s;
  });

  const groups: Group[] = sectionData.groups.map((g) => ({
    id: g.id,
    title: g.title,
    sections: g.sections
      .map((id) => sections.find((s) => s.id === id))
      .filter((s): s is Section => s !== undefined),
  }));
  const grouped = new Set(sectionData.groups.flatMap((g) => g.sections));
  const others = sections.filter((s) => !grouped.has(s.id));
  if (others.length > 0) groups.push({ id: 'other', title: 'Other sections', sections: others });

  return { pages: unique, sections, groups };
}

export function wiki() {
  cached ??= load();
  return cached;
}

/** Pages of a section other than its index. */
export const articles = (s: Section) => s.pages.filter((p) => !p.isIndex);

export function editUrl(page: WikiPage): string | undefined {
  return page.filePath ? `${REPO}/edit/main/${page.filePath}` : undefined;
}

export function issueUrl(title: string, url: string): string {
  const params = new URLSearchParams({
    title: `Correction: ${title}`,
    body: `Page: https://a7.chrisquinn.ie${url}\n\nWhat is wrong, and the source that says otherwise:\n`,
  });
  return `${REPO}/issues/new?${params.toString()}`;
}

const KIND_LABEL: Record<Kind, string> = {
  reference: 'Reference',
  procedure: 'Procedure',
  history: 'History',
  guide: 'Guide',
  data: 'Data',
};

const COMMON_FIRST_WORDS =
  /^(all|any|every|each|cars|models|engines|early|late|later|earlier|the|most|some|saloons|tourers|chassis|coupled|uncoupled|two|three|four|open|closed|sports|magneto|coil)$/i;

/** The quiet line under a title, as one short sentence. */
export function metaLine(page: WikiPage): string | undefined {
  const bits: string[] = [];
  if (page.kind && page.difficulty)
    bits.push(`${KIND_LABEL[page.kind]}, ${page.difficulty} difficulty.`);
  else if (page.kind) bits.push(`${KIND_LABEL[page.kind]}.`);
  else if (page.difficulty) bits.push(`Difficulty ${page.difficulty}.`);
  if (page.appliesTo) {
    let a = page.appliesTo.replace(/\.$/, '');
    const first = a.split(/\s/)[0] ?? '';
    if (COMMON_FIRST_WORDS.test(first)) a = a.charAt(0).toLowerCase() + a.slice(1);
    bits.push(`Applies to ${a}.`);
  }
  return bits.length ? bits.join(' ') : undefined;
}
