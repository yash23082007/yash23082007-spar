# 02 · PixelReplay — 16×16 Pixel Art Studio with Time-Lapse Replay

Live demo: [PixelReplay](https://yash23082007-spar-script-wars-2026.vercel.app/pixel-replay)

![PixelReplay demo](screenshot.png)

Run: open `index.html` (or `npx serve .`). Vanilla HTML/CSS/JS, no dependencies.

## Data structures
* `pixels` – 256 entries (`'#rrggbb'` or `null`) = the visible artwork.
* `undoStack` – array of **strokes**; a stroke is `{cells:[{i, from, to}]}` (one drag, or one bucket fill).
* `redoStack` – strokes that were undone. `endStroke()` empties it whenever a new edit is committed.
* Replay reads a **snapshot of `undoStack`** flattened to `[{i,to}]` in chronological order, so replay always reproduces exactly the artwork on screen (undone strokes are not replayed).
* Everything (`pixels`, `undoStack`, `redoStack`) is saved to `localStorage` after each stroke.

## README questions
**Q1 – Dragging across 5 cells, and crossing the same cell twice?** One object is pushed to `undoStack`: `{cells:[{i,from,to}×5]}` (built by `beginStroke → setPixel → endStroke`). `setPixel()` looks the cell up in `strokeMap` (a `Map` index → entry). First visit creates `{i, from: <colour before the stroke>, to}`; a second visit finds the entry and **only updates `to`**, so `from` is never overwritten and Undo restores the true original colour. Entries whose `from === to` are dropped in `endStroke()`.

**Q2 – Replay source, speed change, Clear during replay?** It reads a snapshot of `undoStack` (`startReplay()` → `ops`), not a separate log. Only the display is blanked; `pixels` is never touched, so the real data is safe. Speed: `speed` is a variable read on **every** `step()` when scheduling the next timeout, so changing the dropdown mid-replay takes effect on the next cell. Clear Board: its handler calls `stopReplay()` first (`clearTimeout(replayTimer)`, `replaying=false`, unlock UI), then wipes `pixels`, both stacks and storage. Because `step()` starts with `if(!replaying)return`, a stale timer can never paint after a stop. Edits, undo/redo and tools are disabled while replaying.
