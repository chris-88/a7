---
title: Fuel gauge
description: The electric petrol gauge and tank sender of the rear-tank Sevens, how they are wired, how to test them and how to keep one working after a 12 volt conversion.
order: 100
kind: procedure
applies_to: "Rear-tank cars with the electric gauge, 1933 model year onwards"
difficulty: basic
sources:
  - title: Handbook of the Austin Seven, Book No. 1182, August 1934
    url: https://a.storyblok.com/f/332646/x/82c070de4d/hb_1934_1182.pdf
    used_for: Electric gauge made by S. Smith and Sons, works only with ignition on, filling procedure, shared fuse with direction indicators
  - title: Austin Seven handbook, Book No. 1400D, Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Gauge indicates approximate contents; five-gallon capacity; no attention required
  - title: Austin range handbook, Book No. 2230H, Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Gauge works only with the ignition on; check the fuse first; accessory fuse list
  - title: Austin Seven wiring drawing, coil engine, positive earth (Bruce White pages), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/Bruce_White_Pages/Austin_Seven_Wiring_Drawing.html
    used_for: Gauge terminals, tank rheostat, petrol gauge and trafficator fuse, cable colours
  - title: Dynamos, converting to 12 volts (John Williams, South Wales A7 Club), Bristol Austin Seven Club
    url: https://ba7c.org/technical/dynamos-converting-to-12volts/
    used_for: 72 ohm half-watt resistor to run the 6 volt gauge on 12 volts
  - title: When the engine stops (Tony Eldridge), Austin 7 Club
    url: https://www.austin7club.org/How%20To%208.htm
    used_for: Gauges reading wrongly; carry spare petrol
---

## How it works

The rear-tank cars have an electric gauge on the instrument panel and a sender in the tank, which the late wiring drawing labels "petrol tank rheostat": a float arm moves a wiper over a resistance, so the current through the gauge changes with the level. The 1934 handbook names the makers as S. Smith and Sons (M.A.) of Cricklewood. The gauge only works with the ignition on. To watch it while filling, the handbook says to switch off to stop the engine, then switch on again and the needle follows the petrol going in. Book 1400D is candid that it shows the "approximate" contents of the five-gallon tank.

The scuttle-tank cars before the 1933 models are not covered by these handbooks' gauge sections; check the parts list for the year in the Austin Seven Clubs' Association archive for what, if anything, was fitted.

## Wiring

On the late positive-earth drawing the gauge has three terminals. The feed comes from the ignition side of the switch through the "petrol gauge and trafficator fuse" (purple and black), and a purple and blue cable runs back along the car to the tank rheostat, which earths through the tank. Book 1182 says the fuse protecting the indicators and gauge is on the dash near the cut-out; Book 2230H lists the Seven's accessory fuse as covering the petrol gauge, stop light, trafficators, screen wiper, horn and other instruments. See [wiring and diagrams](/electrical/wiring-and-diagrams/).

<!-- figure: simplified circuit: ignition feed, fuse, gauge, cable to tank rheostat, earth -->

## Testing

1. Ignition on, gauge dead: check the fuse first (Book 2230H). If the trafficators also fail, it is almost certainly the shared fuse.
2. Fuse good: check for feed at the gauge's supply terminal with a test lamp or meter.
3. Disconnect the tank lead at the gauge end and briefly earth it: the needle should swing to one end of the scale. Leave it open: the needle should go to the other end. If it does both, the gauge is sound and the fault is in the cable or sender.
4. At the tank, clean the sender's earth and its terminal. A poor earth through a rusty tank flange is a common cause of erratic readings.
5. To test a sender, remove it with the tank nearly empty and the battery disconnected, reconnect it with a fly lead and an earth lead, switch on, and move the float arm slowly by hand while someone watches the gauge. The reading should move smoothly without jumps. Do this away from the open tank.

## Repair

- A sender with a worn resistance track gives jumps and flicks; replace it.
- A punctured float sinks and the gauge reads empty. Replace the float, not by soldering a patch.
- Gauge movements are delicate; if the gauge itself is faulty, have it repaired by an instrument specialist (see [suppliers](/resources/suppliers/)).

## After a 12 volt conversion

The original gauge is a 6 volt instrument. John Williams fits a 72 ohm, half-watt resistor between the ignition feed into the gauge and earth, which he says splits the supply so the gauge sees about 6 volts; any value from 65 to 80 ohms will do. Check the reading against a known quantity of fuel afterwards. See [12 volt and alternator conversions](/electrical/twelve-volt-and-alternator-conversions/).

## Good practice

Tony Eldridge's advice is worth following: gauges read wrongly, so carry a can of spare petrol and note the mileage at each fill. The 1934 handbook gives about 40 mpg as the average consumption, so the trip reading is a useful cross-check.
