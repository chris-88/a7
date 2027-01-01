---
title: Cut-out and charging control
description: The cut-outs, fuses and half-charge switching that control the Austin Seven's charging, how to use the charge switch, and how to test and adjust a cut-out.
order: 30
kind: procedure
difficulty: intermediate
sources:
  - title: Austin Seven dynamo and generator circuits (Bruce White pages), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/Bruce_White_Pages/Dynamos_Generators.html
    used_for: Cut-out types CAV E, CF1, CF3 and CFR or GFR with their switches and periods; terminal letters
  - title: Austin Seven handbook, Book No. 352 (mid-1920s magneto edition), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: CAV fuse wire in the switchboard protecting the dynamo
  - title: Austin Seven handbook, 17th edition, February 1928 (Book No. 619), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Cut-out and fuse on one base, fuse strips, sealed cut-out, switch positions M and D
  - title: Handbook of the Austin Seven, Book No. 715F, June 1932
    url: https://a.storyblok.com/f/332646/x/067a9597f6/hb_1932_715f.pdf
    used_for: Cut-out and fuse type CF3, auxiliary fuse, field fuse and half-charge resistance on the dynamo, summer and winter charge positions and when to use them
  - title: Handbook of the Austin Seven, Book No. 1182, August 1934
    url: https://a.storyblok.com/f/332646/x/82c070de4d/hb_1934_1182.pdf
    used_for: Combined cut-out and fuse unit with AUX and DYN fuses and half-charge resistance; full charge during running-in
  - title: Lucas generator and control box tests (Joseph Lucas Ltd service data, via MGA Guru)
    url: https://www.mgaguru.com/mgtech/books/pdf/Lucas_Generator_and_Control_Box_Tests.pdf
    used_for: Cut-in voltage limits of 6.3 to 6.7 volts for later Lucas 6 volt cut-outs; method of testing
  - title: 12 volt electrics for your Austin 7 (John Ashbridge), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/12volts.htm
    used_for: Dynamo voltage with the battery disconnected
---

## What the parts do

- **Cut-out.** A relay with a voltage coil and a current coil. When the dynamo's voltage exceeds the battery's, the contacts close and charging begins; when it falls, reverse current through the current coil helps open them, so the battery does not discharge through the dynamo (1928 and 1932 handbooks).
- **Fuses.** A dynamo fuse protects the dynamo if the battery circuit is broken (without a load, Ashbridge measured nearly 20 volts from a Seven dynamo). An auxiliary fuse protects the horn, wiper and other accessories.
- **Half-charge resistance and switch.** The driver chooses half or full output. Switching the headlamps on selects full output automatically.

There is no voltage regulator on any Seven.

## Types

| Period | Cut-out | Switch | Notes |
|---|---|---|---|
| 1922 to 1923 | CAV type E (terminals CD and CB) | CAV switchboard with ammeter and fuse | Fuse wire in the switch protects the dynamo (handbook 352) |
| 1924 to 1928 | CF1 (terminals A and D, fuse inside) | SM3 | Magneto cars |
| 1928 to 1931 | CF1 | SM5 | Early coil cars. The 1928 handbook shows cut-out and fuse on one base, the fuse a strip held under a knurled nut with spares alongside |
| 1931 to 1933 | CF3 (terminals +, A, D, E) | SM5, then SA1 | Cartridge fuse in the auxiliary (+) feed in the cut-out; field fuse and half-charge resistance in a box on the dynamo yoke |
| 1934 to 1937 | Combined cut-out and fuse unit (the 1934 handbook calls it CFR; the Bruce White diagram labels it GFR or GFR2; terminals F2, F1, D, E, A) | SA1 | Contains the AUX fuse, the DYN (field) fuse and the half-charge resistance |

Periods follow the Bruce White circuit diagrams and the handbooks. The 1934 handbook explains the two fuses: AUX covers the horn, wiper and other units on the AUX terminal; DYN is in the dynamo field circuit. A blown DYN fuse means no charge in daytime running.

<!-- figure: the 1934 cut-out and fuse unit with cover removed, AUX and DYN fuses, spare fuses and terminals labelled -->

## Using the charge switch

The 1932 handbook's advice still holds for an original system:

- Keep the switch at the position for the season: half charge in summer, full charge in winter.
- If in winter the car runs mostly by day and the battery is always full (hydrometer 1.285 or over), use half charge.
- If in summer the starter and lamps are used a lot and the battery stays low (hydrometer 1.200 or under), use full charge.
- Always switch off when the engine stops (on 1928 to 1933 cars the same switch is the ignition switch).
- The 1934 handbook adds: keep full charge throughout running-in, to cover the heavy starter load of a stiff engine.

## Fuses

Fit only the correct fuse. The 1932 and 1934 handbooks say the rating is printed on a coloured paper slip inside the cartridge and warn never to fit any other. The ratings themselves were not given in the sources read; check the old fuse, the Lucas equipment list for your year, or a specialist supplier. Do not bridge a blowing fuse: find the short. The 1928 handbook is explicit that two fuse strips must never be used to stop one blowing. Do not replace the dynamo field fuse with the engine running (1934 handbook).

## Testing and adjusting a cut-out

The Austin handbooks describe the cut-out as set at the works and sealed, needing no adjustment. After ninety years many need cleaning and checking.

1. **Contacts.** With the battery disconnected, remove the cover and look at the contacts. Clean burnt contacts lightly with fine abrasive paper drawn between them, then a clean card.
2. **Cut-in voltage.** Connect a voltmeter between the cut-out's dynamo terminal (D) and earth. Start the engine and raise the speed slowly. The voltage rises and then drops slightly as the contacts close; the reading just before the drop is the cut-in voltage. Later Lucas service data gives 6.3 to 6.7 volts for 6 volt cut-outs. No Austin or Lucas figure specific to the Seven's CF-series cut-outs was found in the sources read; use the later figure as a guide.
3. **Adjustment** (if the unit has an adjusting screw): screw in to raise the setting, out to lower it, a little at a time, re-testing each time (Lucas data). If the contacts will not close at all, fit a replacement.
4. **Reverse current.** With the engine slowing, the ammeter should flick back to zero or slightly discharge as the contacts open. If the ammeter shows a heavy discharge with the engine stopped and the charge switch on, the cut-out has stuck closed: disconnect the battery at once.

## Common faults

| Symptom | Cause |
|---|---|
| No charge by day | Blown field (DYN) fuse; loose connection; dynamo fault; cut-out not closing |
| Horn, wiper, gauge and trafficators dead together | Blown AUX fuse; look for a short in one of them before replacing |
| Ammeter shows discharge with engine stopped and nothing switched on | Cut-out contacts stuck closed; switch left on; earth fault |
| Battery boiling, bulbs blowing | Third brush set too high; charging on full in summer |
| Flat battery despite charging | Half charge in winter; short runs; faulty battery |

See also [dynamo](/electrical/dynamo/) and [electrical faults](/electrical/faults/).
