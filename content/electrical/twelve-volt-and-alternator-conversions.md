---
title: 12 volt and alternator conversions
description: Converting an Austin Seven from 6 to 12 volts with the original dynamo, the parts that must change, electronic charge controllers, and what to weigh up before fitting an alternator.
order: 100
kind: procedure
difficulty: advanced
sources:
  - title: Generators on Austin Sevens (Allan Hale), Austin 7 Club
    url: https://www.austin7club.org/Generator.htm
    used_for: No Seven left the factory with 12 volts
  - title: Dynamos, converting to 12 volts (John Williams, South Wales A7 Club), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamos-converting-to-12volts/
    used_for: Third brush linked to earth brush, field resistance figures, added resistor, RB106 control box and terminals, parts to change, fuel gauge resistor
  - title: 12 volt electrics for your Austin 7 (John Ashbridge), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/12volts.htm
    used_for: Third-brush method, charge figures, field resistor, cut-out options, electronic regulators and polarity, battery fitting the box
  - title: Dynamos for dummies (Richard Rowe), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamos-for-dummies/
    used_for: Two-brush 12 volt conversion with an electronic controller; brush carrier position; 5 amp charge setting
  - title: Austin Seven starter motors 1929 to 1932 (Ray Moses), Bristol Austin Seven Club
    url: https://ba7c.org/technical/austin-seven-starter-motors-1929-32/
    used_for: Ruby armatures withstanding regular use at 12 volts; earlier armatures failing
  - title: Fitting indicators to an Austin 7 (Tony Griffiths), lathes.co.uk
    url: http://www.lathes.co.uk/austin-7-indicators/
    used_for: A warning light fault on a 12 volt conversion with flashers
---

## Should you convert?

Allan Hale is clear that every Seven left the factory on 6 volts. A well-kept 6 volt system with clean connections, a good battery and LED bulbs is adequate for most use, and keeps the car original. The case for 12 volts is better availability of bulbs, coils, batteries and accessories, and a brisker start. The cost is a modified dynamo, a control box, and new bulbs, coil, gauge arrangements and possibly wiper and horn. Keep the original parts if you convert.

## What has to change

| Item | What to do | Source |
|---|---|---|
| Dynamo | Convert to two-brush working with external control, or reset the third brush and add a field resistor (see below) | Williams; Ashbridge; Rowe |
| Control | A 12 volt control box (Williams uses a Lucas RB106), or an electronic controller | Williams; Rowe; Ashbridge |
| Battery | 12 volt; Ashbridge found a lawnmower battery fits the standard box under the seat | Ashbridge |
| All bulbs, including the warning lamp | 12 volt equivalents | Williams; Ashbridge |
| Ignition coil | 12 volt coil | Williams; Ashbridge |
| Starter | The original 6 volt starter works happily on 12 volts (Williams). Ray Moses finds Ruby armatures stand regular 12 volt use but earlier 1929 to 1932 armatures tend to fail from insulation breakdown. | Williams; Moses |
| Horn | An original Rist or late Ruby horn works on 12 volts; others need replacing | Williams |
| Wiper motor | Best replaced | Williams |
| Fuel gauge | Fit a 72 ohm, half-watt resistor between the gauge's ignition feed and earth (65 to 80 ohms will do) so the 6 volt gauge sees about 6 volts | Williams |
| Ammeter | Works on either voltage | |

## Method 1: two-brush dynamo with a Lucas control box (John Williams)

1. Start with a completely sound dynamo.
2. Remove the third (thin) brush and its spring. Leave its lead on its original terminal and add a link from that terminal to the earth brush box. (Graham Macintyre's original method removed the third brush and connected its lead to the earth brush.)
3. Measure the field resistance between the field lead and the dynamo body. Williams measured 1.6 ohms, which would draw 8 amps at 12 volts, far too much.
4. Add a resistor in the field lead to bring the total to about 6 ohms (he needed 3.4 ohms), giving a field current of about 2 amps at 12 volts, which he says are the values Lucas used on its 12 volt two-brush dynamos. He winds resistance wire from an electric fire element round a 5/16 in BSF thread; six or seven turns was about right. Trim by experiment.
5. Replace the two-terminal block with a three-terminal block: D lead straight through; F lead to the resistor; resistor to the internal field lead.
6. Fit a Lucas RB106 control box in place of the cut-out. Terminals: E to earth; D to the dynamo D and the ignition warning lamp; F to the dynamo F; A to the A terminal of the ignition and lighting switch; A1 not used. Check inside the box before fitting.

Richard Rowe's 1928 Chummy had a two-brush 12 volt conversion with an electronic controller. After rebuilding the dynamo it would only charge after being "woken" with 12 volts; the cure was to rotate the brush carrier on its slotted holes until output rose, because field distortion moves the best brush position. He then set 5 amps.

<!-- figure: third brush box with brush removed and link to the earth brush box; three-terminal block with field resistor -->

## Method 2: keep the third brush (John Ashbridge)

Ashbridge's dynamo, rated at 9 amps on 6 volts, could charge a 12 volt battery at 19 amps with the third brush set for maximum, because a 12 volt output needs roughly twice the design field current. He set the third brush so there was a small charge with all lights on; his setting gave about 14 amps on high charge with the lights off, falling as the dynamo warmed. Increasing the field resistor under the dynamo terminal cover reduces the charge; reducing it increases the charge. He warns that with the battery disconnected the dynamo can reach almost 20 volts.

For control he gives three routes:

- The simplest: fit a 12 volt cut-out, or measure the resistance of the 6 volt cut-out's voltage coil and add a resistor of the same value in series (his coil was 30 ohms, so he added 30 ohms).
- A 12 volt combined cut-out and mechanical regulator, which works with good spark suppression but needs its points filed often.
- An electronic 4TR-type regulator from an early alternator. These switch the field to earth, the reverse of a third-brush dynamo. On positive earth connect it as marked (negative to dynamo output, positive to earth, F to field) and remove the dynamo's field resistor. On his negative earth car he rebuilt the regulator's electronics with complementary transistors. This is a job for someone comfortable with electronics.

## Alternators

An alternator charges at lower speeds and needs no cut-out. On a Seven the dynamo is gear driven in a housing that is part of the engine and also drives the distributor, so an alternator cannot simply replace it on the same mounting; it needs its own drive and bracket, and the dynamo (or a dummy housing) must stay to drive the distributor. No Seven-specific alternator installation was documented in the sources read for this page. Ask the specialist suppliers and clubs (see [suppliers](/resources/suppliers/)) what is currently made, and check the belt drive, the polarity the alternator needs against your car's, and the wiring of the warning lamp before buying.

## Checks after conversion

- Charge rate with the lights off and on, measured with an accurate ammeter on a road run.
- No bulbs blowing and the battery not gassing after a long run.
- The fuel gauge reads correctly against a known quantity of fuel.
- Ignition warning lamp goes out when the dynamo charges.
- If flashing indicators are fitted, check their warning light separately: Griffiths found one on a 12 volt conversion stayed on constantly until he fed the warning lights directly from the switch outputs instead of the flasher's warning terminal.
- Label the car (bonnet and battery box) as 12 volt, with its polarity, for anyone who works on it later.
