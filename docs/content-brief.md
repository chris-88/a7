# Content brief: the Austin Seven wiki

The site at `https://a7.chrisquinn.ie` aims to be the most complete single reference for the Austin Seven (1922 to 1939): history, every model, how each assembly works, how to maintain it, and how to strip and rebuild every part. Readers are owners and restorers with spanners in their hands, and people deciding whether to buy one. Every writer follows this file.

## Where pages live

`~/code/a7/content/<section>/<slug>.md`. One topic per page. Each section has an `index.md` (the overview, `order: 0`) that introduces the assembly or subject and points at its pages. kebab-case filenames. The URL of a page is `/<section>/<slug>/`; a section index is `/<section>/`.

Writers only create or edit files inside their own sections. No git commands, no files outside `content/`.

## Front matter (every page, exactly these keys)

```yaml
---
title: Crankshaft removal and inspection
description: One plain sentence saying what the page covers.
order: 30                      # position inside the section, steps of 10
kind: reference | procedure | history | guide | data
applies_to: "All two-bearing engines, 1922 to 1936"   # optional; say which cars or years when it is not all of them
difficulty: basic | intermediate | advanced | specialist   # procedures only
sources:
  - title: Name of the page, book or document
    url: https://…              # omit the url for a printed book; give author, publisher, year in the title
    used_for: What this source supports on the page
---
```

## Accuracy rules (these matter more than length)

1. Research before writing. Use web search and fetch real pages: the Austin Seven Clubs' Association and its archive, club technical pages (Cornwall A7 Club, Dorset A7 Club, Bristol A7 Club, Pre-War A7 Club, 750 Motor Club, Austin Seven Owners Club London, Scottish A7 Club and others), the factory handbooks and parts lists where they are readable online, the Austin Seven Companion and Woodrow's manual as cited by clubs, supplier technical notes, Wikipedia and Wikimedia Commons, Grace's Guide, museum pages, and period sources. Read widely; at least five distinct sources per substantial page where they exist.
2. Every number a reader might act on (torque, clearance, capacity, thread, dimension, date, chassis or engine number, production figure) must come from a source you actually read in this session and that is listed in `sources`. If two sources disagree, say so and give both. If you cannot find a figure, write that the figure was not verified and say where to look (the handbook, the club archive). Never invent or round from memory. A wrong torque figure wrecks an engine.
3. Where practice differs by year or model, say which. The Seven changed constantly: magneto to coil in 1928, three to four speeds in 1932, synchromesh from 1933, the long wheelbase and low frame, coupled brakes in 1930, semi-Girling in 1936, three-bearing crank in 1936, and so on. Verify each of these against sources before repeating it.
4. Safety: brakes, steering, wheels, fuel and jacking pages open with what can hurt the reader. Say plainly when a job belongs with a specialist (white-metalling, crack testing, crankshaft grinding).
5. Original writing only. Do not copy sentences from any source; read, understand, write it fresh, and cite. Short attributed quotations from period material are fine. No images in this round; where a photo or drawing would help, put a line `<!-- figure: what it should show -->` at that point.

## Voice and shape

- British English. Plain, direct, a knowledgeable club member explaining at the bench. No marketing words, no em dashes, no filler openers, no "in conclusion". Sentence-case headings.
- Imperial first with metric in brackets: `1 5/16 in (33.3 mm)`. Thread forms named (BSF, BSW, BA, cycle thread).
- Start the body at `##` (the title comes from front matter). Tables for data. Numbered lists for steps.
- Procedure pages carry, in this order: what the job is and when it is needed; tools and materials; parts likely to be needed; step-by-step strip; inspection with wear limits and what to reject; rebuild; setting and adjustment; checks before use; common faults and mistakes.
- Reference pages: how it works, how it changed year by year, how to tell variants apart, known weaknesses.
- Length follows substance. Most pages land between 800 and 2,500 words; a full rebuild page may be longer. Do not pad, and do not stop short of what a restorer needs.
- Link to other pages with site paths: `[rear axle](/rear-axle/)`, `[king pins](/front-axle-steering/king-pins/)`. Link to a specific page outside your sections only when it is in the page plan below; otherwise link to the section index.

## Page plan

Slugs listed here are reserved so other writers can link to them. Writers create every page listed for their sections and add more where the subject needs it (keep the same naming style). `index` is implied in every section.

**history** (writer 1): origins-and-design, herbert-austin, stanley-edge, launch-1922, timeline (year-by-year changes 1922 to 1939), production-figures, longbridge-and-how-it-was-built, pricing-and-the-market, rivals, social-impact, end-of-production-and-successors, motorsport-overview, brooklands-and-records, works-racers (Ulster, rubber ducks, side-valve and twin-cam single-seaters), 750-formula-and-post-war-specials (750 Motor Club, Lotus, Lola, McLaren links), trials-and-hill-climbs, licensed-bmw-dixi, licensed-rosengart, licensed-american-austin-bantam, datsun-question, military-sevens, exports-and-overseas-assembly (including Ireland and Australia), coachbuilders-overview, survival-and-the-club-movement

**models** (writer 2): identification-overview, chassis-numbers-and-dating, engine-numbers, body-numbers-and-type-codes, chummy-tourers-1922-1926, tourers-ad-1926-1929, tourers-1930-1934 (AE, AF, AH, AAK), open-road-tourer-aak-and-aal, two-seaters (B, PD, APD, Opal AC and ACA), fabric-saloons, aluminium-and-steel-saloons-1926-1930 (R types), box-saloons-rk-rl-rm-rn-rp, ruby-arq-and-arr, pearl-cabriolet, sports-1924-brooklands-and-early-sports, ulster-ea-sports, type-65-and-nippy, speedy-75, vans-and-commercials, big-seven, swallow, other-coachbuilt-sevens (Gordon England, Mulliner, Arrow, Boyd-Carpenter, Jarvis, Taylor and others), colours-and-finishes, what-changed-when (model-year change list by chassis number), specifications-compared

**engine** (writer 3): how-it-works, variants-and-changes (magneto and coil crankcases, 1 1/8 and 1 5/16 cranks, two and three bearing, high compression heads), removal-from-car, strip-down, crankcase, crankshaft-two-bearing, crankshaft-three-bearing, main-bearings, connecting-rods-and-white-metal, pistons-rings-and-bores, cylinder-block, valves-guides-and-springs, valve-grinding-and-tappet-adjustment, camshaft-and-followers, timing-gears, cylinder-head-and-gasket, oil-pump, oil-jets-and-lubrication-system, oil-pressure-and-the-button-gauge, flywheel, starter-ring-and-starting-handle, sump-and-gauze, reassembly, running-in, refitting, fault-diagnosis, cracks-and-common-failures, sports-and-ulster-engines, decoke

**fuel-system** (writer 4): how-it-works, gravity-feed-and-scuttle-tank, rear-tank-and-fuel-pump, zenith-22fz, zenith-26va, su-carburettors, inlet-and-exhaust-manifolds, exhaust-system, air-cleaners-and-chokes, fuel-gauge, modern-fuel-and-ethanol, tuning-and-mixture, faults

**ignition** (writer 4): how-it-works, magneto-overview, magneto-service-and-timing, coil-ignition-overview, distributor-dj4-and-dk4, points-condenser-and-coil, ignition-timing, sparking-plugs, advance-and-retard, faults

**cooling** (writer 4): how-it-works, radiator, radiator-cowls-and-shells, fan-and-belt, hoses-and-head-outlet, flushing-and-antifreeze, overheating

**electrical** (writer 4): how-it-works, dynamo, cut-out-and-charging-control, starter-motor, battery, wiring-and-diagrams, switch-panels-and-instruments, lighting, horn-wipers-and-trafficators, twelve-volt-and-alternator-conversions, faults

**clutch** (writer 5): how-it-works, variants, removal-and-strip, relining, rebuild-and-adjustment, faults

**gearbox** (writer 5): how-it-works, three-speed, four-speed-crash, synchromesh-boxes, identification, removal, strip-and-inspection, rebuild, gear-lever-and-remote, speedometer-drive, ratios, faults

**propshaft** (writer 5): how-it-works, fabric-coupling, hardy-spicer-joints, torque-tube-and-ball, overhaul

**rear-axle** (writer 5): how-it-works, variants-and-ratios, removal, strip-down, crown-wheel-and-pinion, differential, half-shafts-hubs-and-bearings, rebuild-and-meshing, oil-seals-and-leaks, faults

**front-axle-steering** (writer 6): how-it-works, front-axle-beam, king-pins, stub-axles-and-hubs, radius-arms, steering-box, steering-column-and-wheel, drag-link-and-track-rod, geometry-and-tracking, overhaul, faults (wander, shimmy)

**suspension** (writer 6): how-it-works, front-transverse-spring, rear-quarter-elliptics, spring-overhaul, shock-absorbers-friction, shock-absorbers-hydraulic, ride-height-and-lowering

**brakes** (writer 6): how-they-work, uncoupled-brakes-1922-1930, coupled-brakes-1930-1936, semi-girling-1936-1939, handbrake, cables-and-cross-shaft, drums-shoes-and-relining, adjustment, overhaul, hydraulic-conversions, faults

**wheels-tyres** (writer 6): wheels-and-hubs, wire-wheel-rebuilding, tyres-and-sizes, pressures, jacking-and-safety

**chassis** (writer 7): frame-types (short, long, low frame, extended), inspection-and-repair, cross-members-and-mountings, body-mounting, chassis-lubrication-points

**body** (writer 7): construction-overview, ash-framing, panels-aluminium-and-steel, fabric-bodies, rust-repair, doors-locks-and-hinges, wings-and-running-boards, bonnet-and-scuttle, windscreens-and-glass, floors, paint, plating-and-brightwork

**trim** (writer 7): seats, upholstery-materials, door-cards-and-headlining, carpets-and-mats, hoods-and-sidescreens, sunroofs, dashboards

**restoration** (writer 7): assessing-a-car, planning-and-budget, workshop-and-tools, threads-and-fasteners, strip-down-sequence, recording-and-storage, rolling-chassis-rebuild, body-off-rebuild-sequence, final-assembly, first-start-and-shakedown, originality-versus-usability, finding-parts

**maintenance** (writer 8): schedule, lubrication-chart, oils-and-greases, weekly-checks, annual-service, tune-up, winter-storage, recommissioning-a-laid-up-car, roadside-toolkit-and-spares, troubleshooting (symptom to cause table across the whole car), starting-procedure

**data** (writer 8): general-specification, capacities, torque-and-clearances, engine-data, gear-and-axle-ratios, electrical-data, dimensions-and-weights, thread-and-spanner-sizes, bearing-and-seal-sizes, performance-figures

**ownership** (writer 8): buying-guide, what-to-pay-and-values, driving-a-seven, safety-on-modern-roads, registration-tax-and-testing-uk, registration-tax-and-testing-ireland, insurance, touring-and-long-distance, events-and-rallies, children-and-new-drivers

**specials-tuning** (writer 8): overview, building-a-special, ulster-replicas, engine-tuning, suspension-and-handling, brakes-upgrades, 750-formula-rules-history, period-tuning-firms (Cambridge, Super Accessories, Speedex and others)

**resources** (writer 8): clubs (worldwide, by country), archives-and-registers, suppliers, books (annotated bibliography), handbooks-and-parts-lists, museums-and-collections, websites-and-forums, glossary (a long A to Z of Seven and period terms), faq
