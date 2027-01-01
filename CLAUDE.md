# CLAUDE.md

Guidance for the agent working on this project. Read it fully before changing anything, and treat the **Definition of Done** as the bar for every task.

## What this is

The Austin Seven wiki at `https://a7.chrisquinn.ie`: a public, static reference for the Austin Seven (1922 to 1939) covering history, every model, how each assembly works, and how to maintain, strip and rebuild it. Every page cites its sources. Readers are owners and restorers at the bench and people thinking of buying one. It is independent, written from cited sources with AI assistance and edited by Chris Quinn.

| Concern    | Choice                                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| Build      | Astro 7 (static output), TypeScript strict with `noUncheckedIndexedAccess`, no `any`                      |
| Content    | Markdown in `content/<section>/<slug>.md`, one collection (`pages`) read by `src/lib/loader.ts`           |
| Markdown   | `@astrojs/markdown-remark` (unified) with `src/plugins/rehype-wiki.mjs`                                   |
| Search     | Pagefind, indexed after `astro build` (`npm run build` runs both); custom UI in `src/pages/search.astro`  |
| Styling    | Plain CSS on the house grammar: `src/styles/palette.css` and `house.css` (copies), `global.css` (ours)    |
| Fonts      | Red Hat Text, Red Hat Display, JetBrains Mono via `@fontsource-variable`, self-hosted                     |
| Lint       | ESLint (typescript-eslint, eslint-plugin-astro); Prettier with `prettier-plugin-astro`                    |
| Hosting    | GitHub Pages via GitHub Actions on push to `main`, custom domain `a7.chrisquinn.ie` (Cloudflare DNS-only) |
| Node / npm | `.nvmrc` = 24, npm                                                                                        |

No backend, no Supabase, no client framework. Every page is a real HTML file at `/<section>/<slug>/` (a section index at `/<section>/`), so it is indexable.

## Content

- The contract for writers is `docs/content-brief.md`: front matter keys, accuracy rules, voice, the section list and the page plan. Read it before touching content.
- `content/` is written by writer agents. Do not reformat it (Prettier ignores it), move it or rewrite it without being asked.
- The build tolerates imperfect front matter. `src/lib/loader.ts` repairs invalid YAML (usually an unquoted colon) or drops it with a warning, the schema in `src/content.config.ts` accepts anything, and `src/lib/wiki.ts` normalises each entry and prints `[a7 content]` warnings (no title, bad `order`, unknown `kind` or `difficulty`, malformed `sources`) instead of failing. Read the warnings after a build.
- Sections, their order, group names and the one-line summaries on the home page live in `src/data/sections.json`. A new section folder still builds (it lands under "Other sections"); add it to the JSON to place it.
- Every known section gets a page even before its `index.md` exists. Section pages are ordered by `order`, then title.
- Internal links to pages not written yet render with a dotted underline and never fail the build. `npm run check:links` lists them (`--strict` exits 1).
- `<!-- figure: … -->` comments are placeholders for images not found yet; they stay as HTML comments and are invisible.
- Figures: a Markdown image on a line of its own whose path starts with `/images/` becomes a figure with caption and credit: `![Alt text saying what the picture shows](/images/models/ruby-side.webp "The caption.")`. The alt text describes the picture for someone who cannot see it; the title in quotes is the visible caption. `src/plugins/figures.mjs` looks the image up in `src/data/images.json` (the one manifest: file, size, author, licence, source page) and writes the credit line, `srcset`, width, height and lazy loading. Photos live in `public/images/<section>/<name>-800.webp` and `-1280.webp`; diagrams are SVG in `public/images/diagrams/` using the `dg-*` classes in `global.css` and are inlined so they use the site fonts. `/credits/` is generated from the manifest and lists the pages that use each image. The content cache does not notice a manifest change, so after editing `images.json` build clean (`rm -rf node_modules/.astro && npm run build`); CI always builds clean. A section's lead photo (index page and home) is set in `src/data/sections.json` (`image`, `imageAlt`, `imageCaption`; `home` for the home page).
- Photographs come only from Wikimedia Commons or other sources that state public domain, CC0, CC BY or CC BY-SA on the file page. Record the file page, author and licence from the Commons API (extmetadata), never a guess; caption only what the picture shows and say "described on Commons as" where identification rests on the uploader.
- Adding content: commit files under `content/` and push. The deploy rebuilds the site and the search index.

## Design

Chris's own surface: house grammar and `palettes/chris.css`, light only. `docs/design-brief.md` is the brief; the one bold element is the works-drawing dimension line in the home hero. Tokens only in components and CSS (no hex values outside the copied palette and the favicon). Never edit `src/styles/palette.css` or `house.css`: a change to either is a change in `~/code/house`, copied back with its version header. Grade screenshots at 390 and 1280 against `~/code/house/tells.md` before shipping UI changes.

## Definition of Done

- [ ] `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build` pass.
- [ ] No new `[a7 content]` warnings caused by code changes; content warnings are reported, not hidden.
- [ ] Pages work at 390px with no horizontal page scroll (tables scroll inside their own region), keyboard focus is visible, contrast is AA, `lang="en-IE"`.
- [ ] Print of a procedure page is readable (no header, sidebar or pager; tables unclipped).
- [ ] UI changes graded against the house tells at 390 and 1280.
- [ ] Conventional commit, one concern, no drive-by reformatting.

## Deploy

Rolling deploy (Chris, 2026-11-03): commit, push to `main`, watch the Actions run and the Pages deploy, then report it live. Never force-push. The workflow gate is typecheck, lint, format check, build; `check:links` runs as information only.
