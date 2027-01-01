---
title: How the electrical system works
description: The charging, starting, ignition and lighting circuits of the 6 volt Austin Seven, the third-brush dynamo and cut-out, and how to read the ammeter.
order: 10
kind: reference
sources:
  - title: Third-brush dynamo, Wikipedia
    url: https://en.wikipedia.org/wiki/Third-brush_dynamo
    used_for: Three-brush circuit, high and low charge by field resistance, lights switching to high charge, poor regulation
  - title: Handbook of the Austin Seven, Book No. 715F, June 1932
    url: https://a.storyblok.com/f/332646/x/067a9597f6/hb_1932_715f.pdf
    used_for: Single-wire system, third-brush dynamo, field fuse and half-charge resistance, switch positions, ammeter arithmetic, cut-out operation
  - title: Austin Seven handbook, 17th edition, February 1928 (Book No. 619), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Ammeter readings of 6 to 8 amps charge at 25 mph; lamp loads of about 2 and 7 amps
  - title: Austin Seven handbook, Book No. 352 (mid-1920s magneto edition), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: CAV ammeter readings of 5 to 6 amps charge and 4 to 5 amps discharge
  - title: Austin range handbook, Book No. 2230H, Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: High and low charge on the Seven; one or two amps charge with all lights on at 30 mph; fuses
  - title: Dynamos for dummies (Richard Rowe), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamos-for-dummies/
    used_for: Field distortion and the position of the brush carrier
  - title: 12 volt electrics for your Austin 7 (John Ashbridge), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/12volts.htm
    used_for: Dynamo rating of 9 amps; near 20 volts with the battery disconnected
  - title: Generators on Austin Sevens (Allan Hale), Austin 7 Club
    url: https://www.austin7club.org/Generator.htm
    used_for: Gear drive at right angles, distributor at commutator end, all 6 volt
---

## Single-wire, 6 volts

Each unit has one insulated feed; the return is through the frame and engine. A poor earth anywhere (a rusty lamp bracket, a painted mounting, a loose battery strap) behaves like a break in the circuit. The handbooks insist all units are in metallic contact with the frame. Until December 1935 the negative pole was generally earthed; after that, the positive (see [wiring and diagrams](/electrical/wiring-and-diagrams/)).

## The charging circuit

The dynamo is gear driven from the camshaft gear at right angles to the engine, with the distributor (on coil cars) standing on its commutator end (Hale). It has three brushes on the commutator: one earthed, one feeding the output (D), and a smaller third brush feeding the field winding (F) (Wikipedia). Because the field is fed from a brush placed part of the way round the commutator, its voltage depends on how the magnetic field in the machine distorts as the armature current rises. Richard Rowe found that the field pattern moves round as the armature turns, which is why the brush carrier has slotted fixing holes: turning it changes the output. The effect is that output rises with speed at first and then levels off. Moving the third brush sets the maximum.

This gives only rough regulation. The dynamo does not sense the battery's state of charge, so a battery that is already full keeps being charged (Wikipedia). Austin's answer was a switch:

- **Half charge** (called "Summer ½ Charge" on the 1932 switch, "Low Charge" later): a resistance in the field circuit reduces output.
- **Full charge** ("Winter Full C", "High Charge"): the resistance is shorted out.
- Switching on the lamps automatically selects full charge (1932 handbook).

On the 1931 to 1933 dynamos the half-charge resistance and a cartridge field fuse sit in a small box on the dynamo yoke; from 1934 they are in the combined cut-out and fuse unit on the engine side of the dash (1932 and 1934 handbooks). The field fuse protects the dynamo if the charging circuit is broken, for example by a loose battery connection. John Ashbridge measured nearly 20 volts from a Seven dynamo with the battery disconnected, enough to damage 6 volt bulbs and the coil, which is why the field fuse matters.

The **cut-out** is a relay. When the dynamo's voltage rises above the battery's, it closes and connects them; when the dynamo slows and its voltage falls, it opens so the battery cannot discharge back through the dynamo. See [cut-out and charging control](/electrical/cut-out-and-charging-control/).

![Charging circuit: the dynamo main brush feeds the cut-out, then the loads and the ammeter to the battery; the third brush feeds the field winding through the field fuse and the half-charge resistance, which the charge switch shorts out for full charge; everything returns through earth.](/images/diagrams/charging-circuit.svg "The six volt third-brush charging circuit, simplified.")

## Reading the ammeter

The centre-zero ammeter shows the net current into or out of the battery. It does not show starter current. The 1932 handbook's worked example: if the side and tail lamps take 2 amps and the coil 2 amps, and the dynamo is producing 7 amps, the ammeter shows 3 amps charge.

| Handbook | Condition | Expected reading |
|---|---|---|
| Mid-1920s (352), CAV | Running, no lamps | 5 to 6 amps charge |
| Mid-1920s (352), CAV | Engine stopped, lamps on | 4 to 5 amps discharge |
| February 1928 (619) | About 25 mph, no lamps, charging on | 6 to 8 amps charge |
| February 1928 (619) | Engine stopped, dim lamps and tail | About 2 amps discharge |
| February 1928 (619) | Engine stopped, bright head lamps and tail | About 7 amps discharge |
| Late 1930s (2230H) | About 30 mph, all lights on | 1 or 2 amps charge |

To find the dynamo's actual output, switch off all lights and add about 2 amps for the ignition to the ammeter reading (1932 handbook). Ashbridge gives the dynamo's rating as 9 amps. With headlamps on, there is little to spare: keep the battery in good condition and do not add large loads without thinking about the charge balance.

## Starting

The starter is fed directly from the battery through a heavy cable and a switch: a floor or dashboard push switch on the earlier cars, and a switch on the starter itself on the post-1932 cars. See [starter motor](/electrical/starter-motor/).

## Ignition and accessories

The coil (from 1928) is fed from the ignition side of the switch panel. Horn, wiper, trafficators, stop lamp and petrol gauge are fed through an accessory fuse in the cut-out unit; the late handbook lists two fuses on the Seven, the dynamo field fuse and one covering petrol gauge, stop light, trafficators, screen wiper, horn and other instruments.
