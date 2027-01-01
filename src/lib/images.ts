import data from '../data/images.json';

export interface ImageRecord {
  kind: 'photo' | 'diagram';
  file: string;
  width: number;
  height: number;
  widths?: number[];
  title?: string;
  source?: string;
  author?: string;
  authorUrl?: string;
  licence?: string;
  licenceUrl?: string;
  description?: string;
}

export const IMAGES = (data as { images: Record<string, ImageRecord> }).images;

export function imageRecord(id: string): ImageRecord | undefined {
  return IMAGES[id];
}

/** src, srcset and the intrinsic size of the smallest rendition of a photo. */
export function photoSources(rec: ImageRecord) {
  const base = `/images/${rec.file.replace(/\.[a-z0-9]+$/i, '')}`;
  const widths = rec.widths && rec.widths.length > 0 ? rec.widths : [rec.width];
  const smallest = widths[0] ?? rec.width;
  return {
    src: `${base}-${smallest}.webp`,
    srcset: widths.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
    width: smallest,
    height: Math.round((rec.height / rec.width) * smallest),
  };
}

/** Image ids used in a Markdown body. */
export function imageIdsIn(body: string | undefined): string[] {
  if (!body) return [];
  const ids = new Set<string>();
  for (const m of body.matchAll(/\]\(\s*\/images\/([^)\s"]+)/g)) {
    const path = m[1] ?? '';
    ids.add(path.replace(/\.[a-z0-9]+$/i, ''));
  }
  return [...ids];
}
