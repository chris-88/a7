---
title: Dynamo
description: Identification, removal, testing, overhaul and charge-rate setting of the gear-driven third-brush dynamos fitted to Austin Sevens from 1922 to 1939.
order: 20
kind: procedure
difficulty: advanced
sources:
  - title: Generators on Austin Sevens (Allan Hale), Austin 7 Club
    url: https://www.austin7club.org/Generator.htm
    used_for: CAV, C35A and C35M types and dates, Lucas code letters, BN marking, date stamps, serial numbers, pole-shoe screw sizes, 6 volt only, gear drive
  - title: Austin Seven dynamo and generator circuits (Bruce White pages), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/Bruce_White_Pages/Dynamos_Generators.html
    used_for: DF, DFL, DEL, C35A and C35M dynamo circuits and their periods
  - title: Dynamo housings, endangered species (Ian Moorcraft), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamo-housings-endangered-species/
    used_for: Magneto and coil dynamo housings, CAV coil-engine dynamos 1928 to 1931, slotted later dynamos, removal without breaking the housing
  - title: More on dynamo housings and the little tin cover (Ron Hayhurst), Bristol Austin Seven Club
    url: https://ba7c.org/technical/more-on-dynamo-housings-and-the-little-tin-cover/
    used_for: Measuring backlash between cam and dynamo gears through the tin cover; measured values; grinding the housing base
  - title: Dynamo (John McKay), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamo/
    used_for: No-charge fault finding, open-circuit test, restoring residual magnetism, bench overhaul, motoring to set polarity
  - title: Dynamos for dummies (Richard Rowe), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamos-for-dummies/
    used_for: Third brush opposite the earth brush; slotted brush carrier; setting the charge rate to 5 amps
  - title: Handbook of the Austin Seven, Book No. 715F, June 1932
    url: https://a.storyblok.com/f/332646/x/067a9597f6/hb_1932_715f.pdf
    used_for: Commutator and brush care, grease-packed bearings, field fuse and half-charge resistance on the yoke
  - title: Austin Seven handbook, Book No. 352 (mid-1920s magneto edition), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Lubricator at each end of the CAV dynamo, a drop or two every thousand miles
  - title: Austin range handbook, Book No. 2230H, Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Commutator-end lubricator filled with petroleum jelly every 10,000 miles; bearings packed with grease at overhaul
  - title: Ignition timing and Bosch distributor (Terry Griffin), Bristol Austin Seven Club
    url: https://ba7c.org/technical/ignition-timing-and-bosch-distributor/
    used_for: Skew-gear drive from the camshaft gear and surfacing the housing base to improve mesh
  - title: 12 volt electrics for your Austin 7 (John Ashbridge), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/12volts.htm
    used_for: Dynamo rated at 9 amps
---

## What the job is

The Seven's dynamo is gear driven and its housing is part of the engine, so removing it is an engine job, not a belt job. It also drives the distributor on coil cars, so removing it disturbs the ignition timing. Overhaul is needed when it will not charge, charges erratically, is noisy, or throws oil on to its commutator.

## Identification

| Type | Period | Notes |
|---|---|---|
| CAV DF | 1922 to 1923 | With CAV type E cut-out and CAV switchboard containing the fuse (Bruce White diagram) |
| DFL | 1924 to 1928 | Magneto cars; with CF1 cut-out and SM3 switch (diagram) |
| DEL | 1928 to 1931 | First coil cars; CF1 cut-out, SM5 switch (diagram). Moorcraft identifies three CAV versions: late 1928 with a two-piece steel and aluminium end cap; 1929 with a one-piece aluminium cap; late 1930 to 1931 with a one-piece steel cap. All are flat at the gear end. |
| Lucas C35A | 1931 to about mid-1936 | Swinging-arm brushes on holders held by screws. Half-charge resistance and field fuse in a box on the yoke on the early versions. Pole shoes held by 5/16 in BSF countersunk screws. Numbers about 220088 or lower (Hale). |
| Lucas C35M | From about June to August 1936, with the three-bearing engine | Brushes in box holders with pigtails. Pole shoes held by 3/8 in BSF countersunk slotted screws. Numbers around 2200298 (Hale). |

Hale decodes the Lucas markings: C, concentrically mounted armature; 35, 3 1/2 in diameter; A or M, the brush arrangement; BN, made for Austin. The date is usually stamped on the housing, for example "2 37" for February 1937. He also states that all Seven generators were 6 volt. Ashbridge gives the rating as 9 amps.

<!-- figure: C35A and C35M end views showing swinging-arm and box brush holders, third brush and terminals -->

## Housings and removal

**Magneto engines.** Remove the Bennett oiler under the small fan bracket first: it doubles as the dynamo's locating spigot. Moorcraft finds nine out of ten magneto housings cracked from the end of the clamp slot because owners forced a screwdriver in to spread it. If the whole housing is coming off, leave the single front nut (hidden behind the dynamo) until last; it jams against the timing case, and carrying on can jack the housing off and break a foot or the timing cover.

**Coil engines.** Remove the distributor cap and distributor (mark its position first), disconnect the leads, remove the fan belt, then the three dynamo bolts. On many post-1930 dynamos the long housing bolt passes through a half-slot in the dynamo's bearing housing and locks it in; that bolt must come out too. Two later designs avoid this (one has a flat ground on the slot, one a conical bearing housing). The CAV dynamos of 1928 to 1931 are flat at the gear end and lift straight out. Moorcraft suggests cutting a broad screwdriver slot in the heads of the two awkward side bolts for refitting.

Set the engine at TDC on No. 1 before removal and do not turn it while the dynamo is out, so the timing can be restored (see [ignition timing](/ignition/ignition-timing/)).

## Testing on the car (no charge)

John McKay's sequence:

1. Disconnect the F and D leads at the dynamo and bridge the two dynamo terminals with a short wire.
2. With a good voltmeter between the bridged terminals and earth, run the engine at the equivalent of about 30 mph. A healthy dynamo gives 30 to 40 volts off load. (A 12 volt bulb in place of the meter shows simply whether there is output.)
3. If there is output, the fault is elsewhere: cut-out, fuses, connections or switch panel.
4. If there is none, look at the commutator and brushes. If they look clean, the field may have lost its residual magnetism: reconnect the leads, run the engine with a few extra revs, select full charge, and briefly touch a lead from the live battery terminal to the dynamo's output terminal.
5. Oil or grease on the commutator points to a worn bearing or the wrong lubricant reaching it from the distributor gears; McKay recommends a high-melting-point graphite grease there.

Check the fuses before anything else: see [cut-out and charging control](/electrical/cut-out-and-charging-control/).

## Overhaul

Dynamo rewinding and armature testing are specialist work. McKay outlines what is involved:

1. Remove the brushes, the lead from D to the first brush and the lead from the field to the third brush, then the distributor drive gear and the end plate.
2. Test the commutator for insulation from segment to shaft, and for even resistance between adjacent segments (a torch battery and ammeter will do).
3. Skim a worn commutator true in a lathe and undercut the mica between segments.
4. Test the field coils for continuity and insulation, paying attention to the leads.
5. Reassemble with new brushes, bedding them in with fine or worn emery cloth wrapped round the commutator.
6. Repack the bearings with grease (1932 and late handbooks).

**Polarity.** Before refitting, "motor" the dynamo on the bench to set its polarity to suit the car: bridge F and D, and on a positive earth car connect battery positive to the casing and negative to the bridged terminals (reverse for negative earth). It should spin smoothly, spark-free, in its correct direction; McKay runs it for two or three hours to bed the brushes, drawing about 8 amps.

**Gear mesh.** Ron Hayhurst measures the backlash between the camshaft gear and the dynamo gear with a feeler through the opening under the small tin cover on the housing. Five dynamos in the same housing gave 2, 3, 4, 7 and 8 thousandths of an inch. He suggests about 2 thou as a minimum; the mesh is closed up by removing metal from the base of the housing (Griffin and Hayhurst) and opened by an extra gasket. Gear noise and timing scatter follow excessive backlash.

## Setting the charge rate

The third brush sets the maximum output. On the C35A its holder sits on a carrier with slotted holes; turning the carrier changes the output. Richard Rowe notes that the third brush sits opposite the earth brush, not where some diagrams show it, and that after a rebuild his dynamo only charged properly once he rotated the brush carrier to the right position. He set his charge to a modest 5 amps. Whatever figure you choose, set it with an accurate ammeter, the battery in good condition and the engine warm, then check on a road run, and aim for a small positive charge with the lights on and no overcharging by day. The handbook ammeter figures are on [how the electrical system works](/electrical/how-it-works/).

## Routine lubrication

| Period | Attention |
|---|---|
| Mid-1920s CAV | A drop or two of engine oil in the lubricator at each end every thousand miles or so |
| 1932 | Bearings grease-packed; no oiling; repack at overhaul |
| Late 1930s | Fill the commutator-end lubricator cap with petroleum jelly if the wick is dry, every 10,000 miles |

More trouble comes from too much oil than too little.

## Common mistakes

- Breaking the housing by forcing the dynamo out.
- Refitting without checking polarity.
- Turning the engine with the dynamo out and losing the ignition timing.
- Winding up the third brush to cure a flat battery that is really a bad connection or a failed cell.
