# Design brief: Austin Seven wiki

Written from `~/code/house/brief.md` (house 1.0.1) before the UI was built. The shipped pages are graded against `~/code/house/tells.md`.

## 1. Subject

- **What it is:** a public wiki at a7.chrisquinn.ie covering the Austin Seven (1922 to 1939): history, every model, how each assembly works, and how to maintain, strip and rebuild it, every page citing its sources.
- **Who reads it, and in what state of mind:** owners and restorers with dirty hands and a phone or a printout on the bench, looking for one figure or the next step; and people deciding whether to buy one, reading at leisure.
- **Its one job:** get a reader to the right page fast and make a long technical page easy to follow: find the figure, follow the steps, see the source.
- **The subject's world:** the factory instruction book and parts lists, works drawings with dimension lines, BSF spanners, white metal, ash frames, brass-edged radiators, club magazines, the garage wall with a printed procedure taped to it.

## 2. Identity

- **Whose identity is this?** Chris's own. Palette `palettes/chris.css`, copied unmodified to `src/styles/palette.css`; grammar `css/house.css` copied unmodified to `src/styles/house.css`.
- **Three words it should feel like, and one it must not:** exact, calm, workmanlike. Not nostalgic (no sepia, no period script faces, no faux-aged paper).
- **A real reference that is not a website:** the Austin factory instruction book and the works drawing. From the handbook we take the plain numbered steps and the data tables set for reading, not decoration; from the drawing, the dimension line: a thin rule with arrowheads and end ticks that states one measurement.

## 3. Palette

The house palette for Chris, unchanged. Forest green is the one hue: links, focus, the current page in the section list, selection, and the home page hero block (the one large filled area). Step numerals, table rules and metadata are grey, never green.

| Role     | Hex     | Ratio on paper |
| -------- | ------- | -------------- |
| paper    | #ffffff | n/a            |
| ink      | #1c2620 | 15.6           |
| ink-2    | #48544d | 7.9            |
| ink-3    | #5f6d67 | 5.4            |
| hue      | #245538 | 8.6            |
| hue-deep | #132f1e | 11.7 on tint   |
| hue-tint | #dcebe0 | background     |

White text on the hue (hero) is 8.6:1; hue-tint on the hue (the dimension line) is above 6:1.

## 4. Type

- **Text face:** Red Hat Text, self-hosted from `@fontsource-variable/red-hat-text`. Humanist, reads well at 16 to 17px for long procedures, and its figures are clear for fractions and clearances.
- **Display face:** Red Hat Display at 600 for headings and the hero.
- **Mono:** JetBrains Mono, only for numeric table cells (sizes, clearances, torques) and code, with tabular figures. Never for labels or chrome.
- **Departures from the grammar scale:** inside articles, `h2` is `xl` (1.5rem) and `h3` is `lg` (1.25rem) rather than `2xl`/`xl`: a procedure has ten or more `h2`s and they must not shout over the steps. Both are steps on the grammar's scale. Tables drop to `sm` from 640px up so a five-column data table fits the column.

## 5. Layout

- **Concept:** a reading column with the section's pages beside it, like a handbook open at the right chapter with its contents in the margin.
- **First screen, phone (390):**

```
+----------------------------------+
| Austin Seven wiki  All pages About|
| [ Search the wiki              ] |
|##################################|
|## The Austin Seven,            ##|
|## 1922 to 1939                 ##|
|## A workshop reference for ... ##|
|## Read how the Seven came about##|
|## Identify a car  See every page##|
|## |<---- Wheelbase 6 ft 3 in -->|#|
|##################################|
| The car and its history          |
| History                          |
|  How Herbert Austin and ...      |
```

- **First screen, laptop (1280), article page:**

```
+----------------------------------------------------------------+
| Austin Seven wiki                  All pages  About  [search ] |
|----------------------------------------------------------------|
| Engine               | Home / Engine / Decarbonising the engine |
| > Decarbonising ...  | Decarbonising the engine  (h1)           |
|   | What the job is  | Taking the head off ... (description)    |
|   | Tools            | Procedure, intermediate difficulty. ...  |
|   | Parts            |                                          |
| Crankcase            | What the job is and when it is needed    |
| Crankshaft ...       | prose at 40rem                           |
|                      | table at full column width, scrolls      |
+----------------------------------------------------------------+
```

- **Alignment:** left everywhere.
- **The one bold element:** the works-drawing dimension line in the home page's forest-green hero: a thin rule with end ticks and arrowheads spanning the full width of the block, labelled "Wheelbase 6 ft 3 in, long chassis 6 ft 9 in". It is a real measurement of the car, drawn the way the factory drawings state one, and it sits inside the single green block so the whole hero reads as one drawing-office moment. The Open Graph image repeats it.
- **What stays quiet:** every other page. No green blocks, no imagery, no decorative rules. Article pages are type, a grey section list and thin table rules. Step numbers are grey display numerals hanging in the margin. Section lists on the home page are plain text under group names, not cards.

## 6. Review against the brief

- **Would I have landed here with no brief?** Probably on a docs-site template: a left nav, a right "on this page" rail, grey callout boxes with icons, a hero with a search bar and feature cards. Replaced: the on-page contents nests under the current page in the section list (so the layout stays within 64rem and the reading column keeps its measure), callouts are a plain fill with no icon, and the home page lists sections as text under eight group names rather than cards.
- **Closest tells and what keeps us clear:** 8 (cards in a row with icons): the home sections are text, no boxes, no icons. 6 (broadsheet hairlines): rules appear only in tables, between home groups and above the sources; radii are on controls, the pager and the fills. 16 (decorative mono): mono only for numeric table cells and code; the dimension label was moved from mono to the text face for this reason. 17 (numbered markers on non-sequences): numbers only on real steps and the sources list.
- **Grammar rules bent:** none. The heading sizes inside articles are smaller steps of the same scale (section 4).
- **What changed as a result:** dropped a right-hand contents rail; dropped green step numerals (the hue is for interaction, so the numerals are ink-3); dropped the mono dimension label.

## 7. Before shipping

- Screenshots at 390 and 1280 of the home page, a section index, a long procedure page and search in use, in `docs/screenshots/` (not committed). Builder's own score is in the report to the orchestrator; the orchestrator grades.
- **Removed before shipping:** a row of three "start here" links styled as buttons in the hero. Three plain links say where they go and keep the dimension line as the thing you look at.
