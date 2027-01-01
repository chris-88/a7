---
title: How ignition works
description: The principles of magneto and battery-coil ignition as fitted to the Austin Seven, from the contact breaker to the spark, and how the drive and timing reach the distributor.
order: 10
kind: reference
sources:
  - title: Austin Seven, magneto ignitions (Globe and Simpson article, Bruce White pages), Austin Seven Friends
    url: https://austinsevenfriends.co.uk/Bruce_White_Pages/Magnetos.html
    used_for: Magneto principles, armature positions, contact breaker, two sparks per revolution, distributor at half speed, advance range of cam rings
  - title: Some thoughts on the Austin 7 magneto (Allan Hale), Austin 7 Club
    url: https://www.austin7club.org/MagnetoAlanHale.htm
    used_for: Rotating armature, rotating magnet and ML types; slip rings; internal timing
  - title: Technical torque, capacitors, Dorset Austin Seven Club
    url: https://www.da7c.co.uk/technical_torque_articles/capacitors.htm
    used_for: Role of the condenser, primary and secondary voltages, Lucas 0.4 microfarad value
  - title: Ignition timing and Bosch distributor (Terry Griffin), Bristol Austin Seven Club
    url: https://ba7c.org/technical/ignition-timing-and-bosch-distributor/
    used_for: Gear train from crankshaft to distributor on coil engines
  - title: Handbook of the Austin Seven, Book No. 1182, August 1934
    url: https://a.storyblok.com/f/332646/x/82c070de4d/hb_1934_1182.pdf
    used_for: Centrifugal automatic advance, ammeter test of the low-tension circuit, warning lamp
  - title: Austin Seven handbook, 17th edition, February 1928 (Book No. 619), Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Magneto vernier coupling; charging switch earthing the magneto
---

## The job of the ignition

Each cylinder needs a spark of several thousand volts across the plug gap, once every two crankshaft revolutions, a little before the piston reaches the top of its compression stroke. The Seven's four cylinders fire in the order 1, 3, 4, 2. Whatever generates the spark, the same three things decide how well the engine runs: the strength of the spark, its timing, and its consistency from one firing to the next.

## Coil ignition (September 1928 onwards)

1. **Low-tension (primary) circuit.** Current flows from the battery through the ignition switch to the coil's primary winding, then to the contact breaker points in the distributor and to earth. While the points are closed, current builds up and the coil stores energy in its magnetic field.
2. **The break.** A cam on the distributor spindle opens the points. The primary current collapses and the collapsing field induces a very high voltage in the coil's secondary winding, which has many more turns. The Dorset club's article on capacitors gives the primary peak as about 100 to 200 volts and the secondary as 7,000 to 14,000 volts.
3. **The condenser.** Connected across the points, it absorbs the surge as they open so the current falls fast and cleanly instead of arcing across the gap. Lucas specified 0.4 microfarad for the Seven (Dorset article). Without it the points burn and the spark is weak.
4. **High-tension distribution.** The HT lead from the coil's centre terminal feeds the rotor arm, which sweeps past four electrodes in the distributor cap, one per plug lead.

On the ammeter, the 1934 handbook points out, the needle should swing slightly as the engine is turned by hand with the ignition on, rising and falling as the points close and open; if it does not, the low-tension circuit or the points are at fault. A red warning lamp on the panel lights when the ignition is on and the dynamo is not charging, as a reminder not to leave the ignition on with the engine stopped.

### The drive

On the coil engines the distributor stands on the end of the dynamo. Terry Griffin counts five gears between crankshaft and distributor: crankshaft gear to camshaft gear; camshaft gear to the dynamo by a skew gear; and a worm at the far end of the dynamo driving the distributor gear. Wear in any of them, or in the distributor bushes, makes the timing wander, which shows as a jumping mark under a strobe. See [timing gears](/engine/timing-gears/) and [distributors](/ignition/distributor-dj4-and-dk4/).

## Magneto ignition (1922 to 1928)

A magneto makes its own primary current, so it needs no battery. In the common rotating-armature type, a coil with primary and secondary windings spins between the poles of a permanent horseshoe magnet. The flux through the armature core reverses twice per revolution. The contact breaker, carried on the armature spindle, opens the primary circuit at the moment the flux is changing fastest; the collapse induces the high voltage in the secondary winding, which is collected by a slip ring and brush and passed to a distributor gear running at half speed. A four-cylinder magneto therefore gives two sparks per revolution and runs at engine speed.

Allan Hale distinguishes three types found on Sevens:

- **Rotating armature** (the coil turns): has slip rings; the contact breaker is keyed to the armature.
- **Rotating magnet** (the BLIC): no slip ring.
- **The ML RF4**: a revolving-field type with a rotating cam; the 1928 handbook notes there is no brush holder or slip ring at the far end.

The spark is strongest only when the points open at the right moment relative to the armature's position. Advancing and retarding a magneto moves the cam ring, and so changes that relationship; the spark at full retard is weaker, which is why extended pole pieces were later used to improve it (Hale). See [magneto overview](/ignition/magneto-overview/).

### The drive and the switch

The magneto on a Seven is coupled to its driving shaft by a patented vernier coupling: a rubber disc with 20 teeth on one face and 19 on the other, giving adjustment in steps of 1/380 of a revolution (1928 handbook). The magneto is switched off by earthing its primary circuit. The early cars had a separate magneto switch; by 1928 the "off" position of the charging switch on the switchbox earthed the magneto.

## Advance and retard

Burning takes a roughly fixed time, so the faster the engine turns the earlier the spark must come. On magneto cars and the coil cars up to 1933 the driver did this with the lever on the steering wheel. From 1934 the Lucas distributor carried a centrifugal mechanism which, as the 1934 handbook explains, advances the ignition in proportion to engine speed and relieves the driver of constant adjustment. See [advance and retard](/ignition/advance-and-retard/).
