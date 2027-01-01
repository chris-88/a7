import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idFromPath } from './plugins/routes.mjs';

// The writers' front matter contract is docs/content-brief.md. The schema here accepts anything so a
// bad optional key never fails the build; src/lib/wiki.ts normalises each entry and warns instead.
const pages = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: process.env.A7_CONTENT_DIR ?? './content',
    generateId: ({ entry }) => idFromPath(entry),
  }),
  schema: z.looseObject({}),
});

export const collections = { pages };
