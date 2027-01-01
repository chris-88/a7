---
title: Points, condenser and coil
description: Setting and cleaning the contact breaker points, testing and replacing the condenser, and testing the ignition coil on coil-ignition Sevens.
order: 60
kind: procedure
applies_to: "Coil-ignition cars, 1928 to 1939"
difficulty: basic
sources:
  - title: Handbook of the Austin Seven, Book No. 715F, June 1932
    url: https://a.storyblok.com/f/332646/x/067a9597f6/hb_1932_715f.pdf
    used_for: Adjusting the DJ4 points with locknut and screw, coil test, ammeter test
  - title: Handbook of the Austin Seven, Book No. 1182, August 1934
    url: https://a.storyblok.com/f/332646/x/82c070de4d/hb_1934_1182.pdf
    used_for: Adjusting the DK4 points by moving the contact plate
  - title: Austin Seven handbook, Book No. 1400D, Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Gap 0.012 in maximum opening; heel bedding in during the first 500 miles
  - title: Austin range handbook, Book No. 2230H, Austin Seven Clubs' Association archive
    url: https://archive.a7ca.org/collections/handbooks-and-parts-lists/
    used_for: Gap 0.012 in; cleaning burned contacts with a fine stone or emery
  - title: Ignition timing, from Meshing Point June 2001, Bristol Austin Seven Club
    url: https://ba7c.org/technical/ignition-timing/
    used_for: Contact gap 0.012 in
  - title: Ignition timing and Bosch distributor (Terry Griffin), Bristol Austin Seven Club
    url: https://ba7c.org/technical/ignition-timing-and-bosch-distributor/
    used_for: Bosch 009 gap 0.016 to 0.018 in; effect of gap on timing and spark
  - title: Technical torque, capacitors, Dorset Austin Seven Club
    url: https://www.da7c.co.uk/technical_torque_articles/capacitors.htm
    used_for: Condenser value 0.2 to 0.4 microfarad, Lucas 0.4 microfarad, failure modes, testing, get-you-home condenser
  - title: A7 distributors and capacitors, lathes.co.uk
    url: https://www.lathes.co.uk/austin7-distributors
    used_for: Condenser spark test, modern polypropylene replacement part numbers and voltage ratings, coil reliability
  - title: When the engine stops (Tony Eldridge), Austin 7 Club
    url: https://www.austin7club.org/How%20To%208.htm
    used_for: Burnt points pointing to a failing condenser; coil failure without warning
---

## What the job is

The points wear and pit, the fibre heel wears so the gap closes, the condenser fails suddenly or intermittently, and coils eventually break down. Check and reset the points at each service; replace the condenser when the points burn or a misfire appears hot; carry a spare coil and condenser.

## Figures

| Item | Figure | Source |
|---|---|---|
| Lucas DJ4 and DK4 point gap | 0.012 in at maximum opening | Handbooks 1400D and 2230H; Meshing Point |
| Bosch 009 replacement distributor point gap | 0.016 to 0.018 in | Griffin |
| Condenser | 0.2 to 0.4 microfarad, not critical; Lucas specified 0.4 | Dorset article |
| Replacement condenser voltage rating | At least 630 V; 1000 V types available | lathes.co.uk |

Forum owners quote 0.012 to 0.015 in for Lucas distributors; the handbook figure sits at the bottom of that range. The 1932 and 1934 Austin handbooks refer only to the gauge on the ignition spanner; the later editions give the figure.

## Tools and materials

Feeler gauges, the ignition screwdriver, a fine contact file or carborundum stone, a little petrol on a clean rag, new points and condenser, a test lamp, a meter if you have one, a known-good spare condenser with flying leads.

## Setting the points

1. Remove the distributor cap by springing the two clips.
2. Turn the engine by the starting handle until the points are fully open, with the heel on the peak of a cam lobe.
3. Measure the gap with a clean feeler.
4. To adjust:
   - **DJ4 (1932 handbook):** slacken the locknut on the adjustable point with the ignition spanner, turn the screw until the gap matches the gauge, re-tighten the locknut.
   - **DK4 (1934 and later handbooks):** slacken the two screws on the contact plate and move the plate until the gap matches the gauge, then tighten the screws.
5. Re-check after tightening and on the other three lobes.
6. On a new set, re-check after the first few hundred miles: handbook 1400D notes that most of the heel's bedding-in happens in the first 500 miles.

Griffin's explanation of what the gap does applies to the Lucas units too: too small a gap retards the timing and shortens the time the coil has to build up, giving a weak spark; too large advances the timing and may cause a misfire. Any change of gap changes the timing, so re-check the timing after setting the points.

<!-- figure: DK4 contact breaker with points fully open, feeler in the gap, the two contact-plate screws arrowed -->

## Cleaning the contacts

Keep them free from grease and oil. If they are burned or blackened, clean them with a very fine carborundum stone or fine emery cloth and polish with a cloth moistened in petrol, then wipe away every particle of dust (late handbook). Badly pitted contacts should be renewed rather than filed flat. Tony Eldridge's rule is that burned or pitted points usually mean a failing condenser: renew both.

## The condenser

**How it fails.** The Dorset club's article describes the old waxed-paper condensers breaking down through their insulation, and later polyester types developing corroded or high-resistance end connections that cause intermittent misfires, especially when hot or shaken. A condenser too small in value increases arcing at the points; too large slows the current change and lowers the spark voltage; a missing or open-circuit one causes severe arcing and a weak spark.

**Testing.** A meter may show leakage or a short in a failed paper condenser, but many faults only appear at working voltage, and a capacitance meter often reads normal even when the end connection is at fault. The practical test is substitution on a running engine (Dorset article). Tony Griffiths' spark test: with the cap and rotor off, the points closed and the ignition on, hold the coil's HT lead a few millimetres from a cylinder head nut and flick the points open. A strong spark means all is well; a weak yellow spark or none points to the condenser. Disconnect the old condenser and connect a known-good one temporarily: a strong blue spark confirms the diagnosis. A shorted condenser stops all sparks, so always disconnect the suspect one first.

**Replacing.** Lathes.co.uk recommends modern polypropylene film capacitors and names part numbers 598-224PPB102K (1000 V) and QXK2J224KTP, and CBB21 types rated at 630 V as the minimum. He warns that some overseas reproduction condensers are poor. Mount the replacement securely with a good earth.

**Get-you-home condenser.** Carry a tested condenser with two leads about a foot long and crocodile clips. Clip it between the distributor's LT terminal (or the coil's CB terminal) and earth. If that cures a misfire, the original has failed (Dorset article).

## The coil

**Testing.** With the ignition on, pull the coil lead out of the distributor cap centre, hold it about 1/4 in from clean metal and turn the engine. A strong regular spark means the coil is sound (1932 handbook). Clean the top of the coil and tighten its terminals first: dirt on the moulding lets the HT track across it.

**Low-tension check.** With the ignition on, turn the engine by hand and watch the ammeter: it should flicker as the points close and open. If not, look for a break or short in the LT wiring or points that do not close (1932 handbook).

**Failure.** Eldridge reports that coils fail completely and without warning, usually through internal breakdown of the HT winding insulation, though some last for decades. Griffiths reports modern replacement coils failing prematurely and many original coils still working. Carry a spare and fit it to the original bracket with the polarity correct (see [coil ignition overview](/ignition/coil-ignition-overview/)).

## Checks before use

- Gap correct on all four lobes.
- Timing re-checked.
- The engine starts readily and does not misfire when hot.

## Common mistakes

- Setting the gap on a worn distributor whose spindle rocks: the gap changes as you press on it. See [distributors](/ignition/distributor-dj4-and-dk4/).
- Fitting a condenser with a poor earth to the base plate.
- Leaving the ignition on with the engine stopped: the coil overheats and the battery drains.
