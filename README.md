# Austin Seven wiki

An independent reference for the Austin Seven, 1922 to 1939: history, models, maintenance and rebuilds, every page citing its sources. Live at [a7.chrisquinn.ie](https://a7.chrisquinn.ie).

## Working on it

```bash
npm install
npm run dev          # http://localhost:4321 (search needs a build)
npm run build        # Astro build, then the Pagefind search index, into dist/
npm run preview
npm run check:links  # internal links to pages not written yet
```

Pages are Markdown in `content/<section>/<slug>.md`. The front matter contract and writing rules are in [`docs/content-brief.md`](docs/content-brief.md). Push to `main` to publish.

## Corrections

Found something wrong? [Open an issue](https://github.com/chris-88/a7/issues) with the page and the source that says otherwise, or use the "Edit or correct this page" link at the foot of any page.

Not affiliated with any Austin Seven club or with the owners of the Austin name.
