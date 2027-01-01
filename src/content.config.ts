import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { wikiLoader } from './lib/loader';

// The writers' front matter contract is docs/content-brief.md. The loader repairs or skips broken
// YAML and the schema accepts anything, so one bad file never fails the build; src/lib/wiki.ts
// normalises each entry and prints `[a7 content]` warnings instead.
const pages = defineCollection({
  loader: wikiLoader(),
  schema: z.looseObject({}),
});

export const collections = { pages };
