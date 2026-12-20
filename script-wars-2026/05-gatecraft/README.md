# 05 · GateCraft (Lite) — Digital Logic Simulator

Live demo: [GateCraft](https://yash23082007-spar-script-wars-2026.vercel.app/gatecraft)

![GateCraft demo](screenshot.png)

Run: open `index.html` (or `npx serve .`). Vanilla HTML/CSS/JS + SVG, no dependencies.

## Features
Fixed 50×30 grid (20 px cells). Components: Toggle Input, Clock, AND, OR, NOT, XOR (+ NAND, NOR), LED. Place (pick a tool, click the board), drag (snaps to grid), delete (Delete key / right-click / button), wire (output pin → input pin, click a wire to delete it). HIGH = glowing green on wires/pins/LEDs. Play / Pause / Step / speed slider. Presets: **SR-Latch**, **Half Adder**, **Oscillator**. Export/import JSON, autosave to `localStorage`. The SR-Latch preset is loaded on first visit for instant verification.

## Tick loop
`stepSimulation()`: pass 1 computes the next output of **every** gate from the *current* outputs (`inVal()` reads `byId.get(wire.from).out`) into a `Map` (`next`); pass 2 commits all values; `tick++`. There is no recursion, so feedback loops are safe. Toggle Inputs update their output immediately; every other component has a one-tick delay (LEDs included).

## JSON schema
```json
{ "version": 1, "tick": 0,
  "gates": [ { "id": 1, "type": "AND|OR|NOT|XOR|NAND|NOR|INPUT|CLOCK|LED", "x": 40, "y": 60, "on": 0, "out": 0 } ],
  "wires": [ { "id": 7, "from": 1, "to": 3, "pin": 0 } ] }
```
`from` = id of the gate whose output drives the wire, `to`/`pin` = target gate and input pin index. Import validates types, ids, pin ranges and drops duplicate wires into the same pin.

## README questions
**Q1 – Two ticks of an SR-Latch, and what breaks without a second buffer?** NOR latch: `N1 (Q) = NOR(R, Qn)`, `N2 (Qn) = NOR(S, Q)`; start Q=0, Qn=1, R=0, then toggle S=1. *Tick 1:* `next.set(N1, NOR(0, N2.out=1)) = 0`, `next.set(N2, NOR(1, N1.out=0)) = 0` → commit → Q=0, Qn=0. *Tick 2:* `next.set(N1, NOR(0, 0)) = 1`, `next.set(N2, NOR(1, 0)) = 0` → commit → Q=1, Qn=0 (latched; stays after S=0). If values were written directly to `gate.out` during the loop, the second gate would read the first gate's *new* value in the same tick, so the result would depend on array order (placement order), the symmetric Q=Qn=0 race would silently resolve to an arbitrary state instead of oscillating like real hardware, and the “one gate delay per tick” timing would be lost.

**Q2 – Deleting a gate with 3 wires; ID clashes after import?** `removeGate(id)` removes the gate from `gates`, filters **every** wire where `w.from === id || w.to === id` out of `wires` (the 3 wires), clears `selected`/`wiring`/`drag` if they point at it, rebuilds `byId` and `inWire` through `reindex()`, saves to `localStorage` and re-renders the SVG from state (so the wire paths and pins disappear on screen too); the status line reports how many wires went with it. On import `load()` keeps the file's gate ids and sets `nextId = 1 + max(all imported gate ids)`; wires get fresh ids from the same counter, so a newly placed gate can never reuse an imported id.
