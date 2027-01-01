---
title: Wiring and diagrams
description: The Austin Seven's charging and lighting circuits described in words and connection tables for each period, the late positive-earth wiring loom and its colours, and how to rewire.
order: 60
kind: reference
sources:
  - title: Austin Seven dynamo and generator circuits (Bruce White pages), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/Bruce_White_Pages/Dynamos_Generators.html
    used_for: Six charging-circuit diagrams by period with dynamo, cut-out and switch types and terminal letters
  - title: Austin Seven wiring drawing, coil engine, positive earth (Bruce White pages), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/Bruce_White_Pages/Austin_Seven_Wiring_Drawing.html
    used_for: Late full wiring loom, terminals and cable colours
  - title: The Austin Seven Workshop, model chronology
    url: https://theaustinsevenworkshop.com
    used_for: Positive earth from chassis 236210, December 1935
  - title: A7 distributors and capacitors, lathes.co.uk
    url: https://www.lathes.co.uk/austin7-distributors
    used_for: Pre-1935 cars generally negative earth
  - title: Chummy wiring (Peter Booth), Austin 7 Club
    url: https://www.austin7club.org/Peter%20Booth.htm
    used_for: Access to switch panel wiring behind the scuttle tank; loose grub screws
  - title: Handbook of the Austin Seven, Book No. 715F, June 1932
    url: https://a.storyblok.com/f/332646/x/067a9597f6/hb_1932_715f.pdf
    used_for: Single-wire system; headlamps each with a double-filament bulb and a pilot bulb; firing order on the wiring diagram
  - title: Fitting indicators to an Austin 7 (Tony Griffiths), lathes.co.uk
    url: http://www.lathes.co.uk/austin-7-indicators/
    used_for: Cable size for 7 amp loads; separate fused feeds; dedicated earth returns
  - title: Electric switches, dim headlamps v volt drop (John Finch), Bristol Austin Seven Club
    url: https://ba7c.org/technical/electric-switches-dim-headlamps-v-volt-drop/
    used_for: Switch resistance and relays
---

## Reading these circuits

No original wiring diagrams are reproduced on this site. The tables below describe the circuits drawn in the Bruce White diagrams on the Austin Seven Friends site, which reproduce Lucas and CAV drawings. Treat them as a guide and check against the car, because fifty to ninety years of repairs mean few looms are original. All Sevens are single-wire 6 volt systems with the frame as the return.

**Polarity.** Tony Griffiths states that pre-1935 cars are generally negative earth; the Seven Workshop chronology dates positive earth to chassis 236210 in December 1935, and the late drawing is titled "positive earth models".

## Charging circuits by period

<!-- figure: redrawn charging circuit for each period, from the Bruce White diagrams -->

**1922 to 1923: CAV dynamo DF, CAV cut-out type E, CAV switchboard.**

| From | To | Purpose |
|---|---|---|
| Dynamo D (output brush) | Switch terminal D and, through the switch, the cut-out | Charging current |
| Dynamo F (field) | Switch terminal F through the fuse in the switch | Field circuit, opened by the charging switch |
| Cut-out CD | Switch CD | Dynamo side of the cut-out |
| Cut-out CB | Switch CB | Battery side of the cut-out |
| Switch ammeter | Battery | Net charge or discharge |

**1924 to 1928: dynamo DFL, cut-out CF1, switch SM3.**

| From | To |
|---|---|
| Dynamo D | Cut-out D and switch D |
| Dynamo F | Switch F |
| Cut-out A | Switch A (to ammeter and battery) |
| Cut-out | Internal fuse between the coils; earth |

**1928 to 1931: dynamo DEL, cut-out CF1, switch SM5.** As above, but the switch has terminals A, B (to battery), SH (shunt, the field) and D. Dynamo SH to switch SH; dynamo D to switch D and cut-out D; cut-out A to switch A.

**1931 to 1932: C35A dynamo, cut-out CF3, switch SM5.**

| From | To |
|---|---|
| Dynamo D | Cut-out D and switch D |
| Dynamo F, through the field fuse and half-charge resistance in the box on the yoke | Switch SH |
| Cut-out A | Switch A |
| Switch B | Battery |
| Cut-out + | Auxiliary feed through the cut-out's fuse |
| Cut-out E | Earth |

**1932 to 1933: early C35A, cut-out CF3, switch SA1.** The SA1 switch has A (to ammeter and battery), D, F1 and F2. The field connects through F1 and F2 so that switch positions select half or full charge; the field fuse and resistance remain on the dynamo.

**1934 to 1937: late C35A and all C35M, combined cut-out and fuse unit, switch SA1.** The unit's terminals are F2, F1, D, E and A. It contains the field fuse (in the F2 line), the half-charge resistance between F1 and D, and the cut-out between D and A. Dynamo D and F go to the unit; the switch F1 and F2 terminals select the charge; unit A goes to the switch A, ammeter and battery.

## The late full loom (positive earth)

The Bruce White drawing for a coil-engine, positive-earth Seven with rear tank, trafficators and electric gauge shows:

| Component | Terminals | Cable colours shown |
|---|---|---|
| Dynamo and distributor | F, D | F green; D yellow |
| Cut-out and junction box | A, F1, AUX, E, D, F2 | Black, green, yellow, purple and white, yellow; E to earth |
| Lighting and ignition switch | F2, D, IG, F1, L, T, A, H | Loom to cut-out, lamps, ammeter, coil |
| Ignition coil | SW, CB | SW white (from the switch); CB to distributor |
| Petrol gauge | T, centre, B | Purple and black feed; purple and blue to the tank rheostat |
| Petrol gauge and trafficator fuse | In line | Purple and black, white |
| Trafficator switch (on the steering wheel, with horn button) | Four leads | Green, pink, red, yellow |
| Stop light switch | Two | Purple; purple and black |
| Stop and tail lamp | | Fed through the rear loom alongside the tank rheostat cable |
| Dip switch | | Loom to headlamps |
| Headlamps | | Blue and white; blue; red and black |
| Battery, starter switch, starter | Heavy cables | Yellow and black on the starter feed |
| Horn, screen wiper, panel lights, ignition warning light, ammeter | | Shown connected to the switch and cut-out AUX circuits |

The 1932 handbook's diagram notes that each headlamp then held two bulbs: one with main and dipping filaments and a pilot bulb for parking or town driving.

## Rewiring

1. **Photograph and label** every connection before removing the old loom. On scuttle-tank cars Peter Booth found the switch-panel connections only reachable with the tank out, and many grub screws loose.
2. **Reproduction looms** in period cotton-braided cable and the original colours are made by specialists (see [suppliers](/resources/suppliers/)).
3. **Cable size.** The original cable sizes were not found in the sources read. Size new cable for the current it carries with little voltage drop, remembering that at 6 volts a given wattage draws twice the current it would at 12 volts. Tony Griffiths suggests 1.5 mm core wire for a 7 amp circuit and notes that thicker cable is safer.
4. **Earths.** Clean every earth point to bright metal. On 6 volt cars with LED lamps, Griffiths recommends running earth wires back to the battery rather than relying on the body.
5. **Relays.** John Finch found the early 1930s dip switch, an edge-contact device, cannot carry the current of two modern headlamps, and that old switches waste voltage as heat. He fitted 30 amp relays for ignition and headlamps and a changeover relay for dip, with the original switches only working the relays. See [lighting](/electrical/lighting/).
6. **Fuses.** Add an in-line fuse for any new circuit. Keep the original fuse arrangement for the original circuits.

## Common mistakes

- Reconnecting the battery the wrong way round after rewiring.
- Joining a lamp's earth to a painted bracket.
- Routing cables where they chafe on the bulkhead edge or the steering column.
