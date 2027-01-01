---
title: Electrical data
description: Voltage, polarity, dynamo, battery, fuses, bulbs and ignition data for the Austin Seven, taken from the factory handbooks with unverified items marked.
order: 60
kind: data
sources:
  - title: Austin Motor Co., Handbook of the Austin Seven, publication 352R (16th edition, September 1927)
    url: https://archive.a7ca.org/wp-content/uploads/HB_A7_352R.pdf
    used_for: Single-wire system with frame return, third brush dynamo, switchbox that earths the magneto in the off position, inspection lamp socket, dynamo lubrication
  - title: Austin Motor Co., Handbook of the Austin Seven, publication 1182 (28th edition, August 1934)
    url: https://a.storyblok.com/f/332646/x/82c070de4d/hb_1934_1182.pdf
    used_for: Charging switch positions, dynamo field fuse and auxiliary fuse, cut-out and fuse unit CFR, ammeter reasoning (about 2 A for ignition), battery specific gravities, electrolyte mixing, warning lamp bulb, indicator bulb, HT cable, electric dipping reflector and its fuse
  - title: Austin Motor Co., Handbook of the Austin Seven, publication 1400D (April 1937)
    url: https://archive.a7ca.org/wp-content/uploads/HB_A7_1400D.pdf
    used_for: 6-volt battery, charging switch marked High and Low charge
  - title: Bruce White, Austin Seven Technical Information index (austinsevenfriends.co.uk)
    url: https://austinsevenfriends.co.uk/Bruce/1%20Technical%20Information.htm
    used_for: Wiring drawing titled for coil engine positive earth models
  - title: Tony Press, The Austin Seven Tools (Austin 7 Club Inc., Victoria)
    url: https://www.austin7club.org/Austin%20Seven%20Tools%20version%207.pdf
    used_for: Lucas ignition gauge with 12 thou feeler, magneto spanner with 14 thou feeler
  - title: "Austin Motor Co., Handbook of the Austin Seven, publication 352 (early 1920s), A7CA Online Archive"
    url: https://archive.a7ca.org/wp-content/uploads/HB_A7_352.pdf
    used_for: "Tappet clearance 0.003 in; plug and magneto contact gaps 0.014 to 0.016 in; sump about three pints; gearbox about 2 to 3 pints; cooling 9 pints"
  - title: "Austin Light Cars Running and Maintenance Instructions, publication 2230H, March 1950 (Austin Motor Co.), A7CA Online Archive"
    url: https://archive.a7ca.org/wp-content/uploads/HB_2230H.pdf
    used_for: "Tappet clearance 0.004 in; coil contact gap 0.012 in; plug gap 0.018 to 0.020 in (as read for the ignition and engine pages)"
---

## System

| Item | Figure | Source |
|---|---|---|
| Wiring | Single-wire, current returns through the frame; every unit must be in metallic contact with the frame | 352R; 1182 |
| Voltage | 6 volts (stated in 1937 handbook) | 1400D; earlier handbooks checked do not state voltage in the passages read |
| Polarity | Positive earth on coil-engine models (Bruce White's wiring drawing is titled for "coil engine, positive earth models") | White; not confirmed for every year |
| Dynamo | Third-brush, self-regulating, gear-driven | 352R; 1182 |
| Charging control | Switch selects half or full charge: "Summer half charge" and "Winter full charge" (1934); "High" and "Low" charge (1937) | 1182; 1400D |
| Cut-out | Sealed, set at the works; on 1934 cars combined with two fuses and the half-charge resistance in the Lucas unit type CFR on the engine side of the dash | 1182 |
| Magneto cars | The "off" position of the lighting and charging switch earths the magneto, so there is no separate ignition switch | 352R |
| Inspection lamp | The 1927 switchbox has an adapter for the Lucas inspection lamp | 352R |

## Fuses (1934 cars)

| Fuse | Protects | Sign it has blown |
|---|---|---|
| "DYN" (dynamo field) | Dynamo field circuit | Ammeter shows no charge at normal daytime running |
| "AUX" | Horn, wiper, indicators, fuel gauge and other accessories | All those units dead |
| Dipper fuse (with the headlamp dipping unit) | Electrically operated dipping reflector | Reflector fails to dip |

The handbook says fit only the Lucas fuse of the rating printed on the coloured slip inside it, and never replace the dynamo fuse with the engine running. Fuse ratings in amps are not verified here.

## Battery

| Item | Figure | Source |
|---|---|---|
| Fully charged specific gravity | 1.285 | 1182 |
| Low state, change charging switch to full | 1.200 or under | 1182 |
| Keep switch on half charge if winter battery stays at | 1.285 or over | 1182 |
| Acid for topping up after spillage | Dilute sulphuric acid of 1.320 SG | 1182 |
| New electrolyte | One part concentrated sulphuric acid to three parts distilled water by volume, acid added to water, never the reverse | 1182 |
| Level | To the top of the separators, with distilled water, at least monthly | 1182 |
| Capacity (ampere-hours) | Not verified | |

## Current draw (1934 handbook's worked example)

| Load | Figure |
|---|---|
| Ignition coil at normal speeds | About 2 A, higher when starting |
| Dim (side) lamps and tail lamp, example | 2 A |
| Example dynamo output | 7 A, leaving 3 A to charge in that example |

The handbook's method for finding dynamo output: switch on all lights, note the ammeter, and add about 2 A for the ignition. The ammeter does not show the starter current.

## Bulbs

| Lamp | Bulb | Source |
|---|---|---|
| Ignition warning lamp (1934) | 2.5 V 0.2 A, screw cap, No. 252 MES | 1182 |
| Direction indicators (1934) | T63F, 3 W festoon | 1182 |
| Head, side, tail, stop, dash (1934) | Lucas/BAS numbers printed in the handbook are not legible in the scan read | 1182 |
| 1932 headlamps | Lucas-Graves double-filament bulbs; the type numbers in the scan are not reliably legible | 715F |

## Ignition figures

| Item | Figure | Source |
|---|---|---|
| Coil test | Strong regular spark across about 1/4 in from the coil lead to earth while the engine is turned | 1182 |
| Points test | Ammeter needle rises and falls as the points close and open with the ignition on and the engine turned | 1182 |
| Contact breaker gap | Coil: 0.012 in maximum opening (1400D, 1937; also 2230H, 1950); magneto: 0.014 to 0.016 in fully open (352, early 1920s); the 1932 and 1934 books give no figure; the Lucas ignition gauge in later tool kits has a 0.012 in feeler; the magneto spanner has a 0.014 in feeler | Press |
| HT leads | 7 mm rubber-covered cable | 1182 |

For wiring diagrams and conversions see [wiring and diagrams](/electrical/wiring-and-diagrams/) and [twelve-volt and alternator conversions](/electrical/twelve-volt-and-alternator-conversions/).
