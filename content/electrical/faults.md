---
title: Electrical faults
description: Symptom-to-cause fault finding for the Austin Seven's 6 volt charging, starting, lighting and accessory circuits, with simple tests.
order: 110
kind: guide
sources:
  - title: Handbook of the Austin Seven, Book No. 715F, June 1932
    url: https://a.storyblok.com/f/332646/x/067a9597f6/hb_1932_715f.pdf
    used_for: Ammeter checks, field fuse, starter pinion jamming, poor battery state checks, fuse faults
  - title: Handbook of the Austin Seven, Book No. 1182, August 1934
    url: https://a.storyblok.com/f/332646/x/82c070de4d/hb_1934_1182.pdf
    used_for: AUX and DYN fuses, horn faults, trafficator and gauge fuse
  - title: Austin Seven handbook, 17th edition, February 1928 (Book No. 619), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: No charge checks; low or fluctuating output from worn brushes or dirty commutator
  - title: Dynamo (John McKay), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamo/
    used_for: Dynamo open-circuit test and restoring residual magnetism
  - title: Electric switches, dim headlamps v volt drop (John Finch), Bristol Austin Seven Club
    url: https://ba7c.org/technical/electric-switches-dim-headlamps-v-volt-drop/
    used_for: Voltage lost in switches and connections
  - title: Starter motor inspection and cleaning (Ron Hayhurst), Bristol Austin Seven Club
    url: https://ba7c.org/technical/starter-motor-inspection-and-cleaning/
    used_for: Slow cranking causes beyond the battery
  - title: Starter motor switch, Lucas S2 (Ian Moorcraft), Bristol Austin Seven Club
    url: https://ba7c.org/technical/starter-motor-switch-lucas-s2/
    used_for: Worn S2 switch contacts and shorts
  - title: Austin Seven LED lighting and bulbs (Tony Griffiths), lathes.co.uk
    url: https://lathes.co.uk/austin7-2/page18.html
    used_for: Lamp load versus dynamo output; LED earth advice
---

## Tools

A cheap multimeter (volts and ohms), a test lamp made from a 6 volt bulb and two leads with clips, an accurate moving-coil ammeter if you can borrow one, and a jump lead for temporary earths.

## The golden rule: earths first

On a single-wire car most "electrical faults" are poor earths or loose connections. Before anything else: clean and tighten both battery terminals, the battery earth strap at the frame end, the starter cable, the dynamo and cut-out terminals and the switch panel connections. John Finch's arithmetic shows why: at 6 volts and 6 amps, half an ohm of resistance in a connection leaves only 3 volts at the lamps.

## Voltage-drop test

With the circuit working (lamps on, or starter turning), measure the voltage across each connection and switch in turn: across a good joint it should be a tiny fraction of a volt. Any reading of more than a few tenths of a volt marks a bad joint or switch. This finds faults a resistance meter misses.

## Symptom table

| Symptom | Check |
|---|---|
| Nothing works at all | Battery flat or disconnected; battery earth strap; main feed to the switch panel |
| Starter clicks or turns slowly | Battery low; terminals and earth strap; starter cable; starter switch contacts worn (the S2 on 1926 to 1928 cars, Moorcraft); worn starter brushes or dirty commutator (Hayhurst) |
| Starter spins but does not turn the engine | Bendix pinion sticking (clean it, do not oil it heavily); worn ring gear teeth |
| Starter pinion jammed in mesh | Early cars: top gear and rock the car (handbooks). Later: turn the armature back by the squared end or screwdriver slot under the end cap |
| No charge in daytime running | Field (DYN) fuse blown; loose D or F lead; cut-out not closing; dynamo fault (handbooks) |
| Low or fluctuating charge | Worn brushes, dirty or oily commutator (1928 handbook); slipping third-brush carrier; loose terminals |
| Dynamo produces nothing | Bridge F and D and measure: 30 to 40 volts at about 30 mph when healthy (McKay). No voltage with clean brushes may mean lost residual magnetism; re-excite it |
| Heavy discharge with engine stopped and nothing switched on | Cut-out stuck closed: disconnect the battery; short to earth in the loom |
| Battery always flat | Short runs with lights on; charge switch on half in winter; lights drawing more than the dynamo can supply (Griffiths); a slow leak to earth (ammeter shows a small discharge with everything off) |
| Battery boils, bulbs blow | Third brush set too high; full charge used in summer |
| Lamps dim, switch warm | High resistance in the switch or connections (Finch) |
| Lamps flicker over bumps | Loose bulb holder, poor lamp earth, chafed cable |
| Horn, wiper, gauge, trafficators all dead | Accessory (AUX) fuse blown (1934 handbook) |
| Horn chokes or will not sound | Battery low, loose connection, blown fuse, or the horn loose on its mounting (1934 handbook) |
| Dip does not work on a dip-and-switch car | Dipper solenoid fuse blown; sticky solenoid plunger or pivots |
| Trafficator arm will not rise | Bulb circuit or solenoid; dry pivot; fuse shared with the gauge |

## Finding a short

1. Disconnect the battery earth strap and put a test lamp between the strap and the battery terminal.
2. If the lamp lights with everything switched off, something is drawing current.
3. Pull fuses and disconnect circuits one at a time; when the lamp goes out, the fault is in the last circuit disconnected.
4. Inspect that circuit's wiring where it passes through bulkheads, along the chassis, and at the steering column.

Never fit a larger fuse or bridge one to stop it blowing; the handbooks are emphatic.

See also [ignition faults](/ignition/faults/), [cut-out and charging control](/electrical/cut-out-and-charging-control/) and [troubleshooting](/maintenance/troubleshooting/).
