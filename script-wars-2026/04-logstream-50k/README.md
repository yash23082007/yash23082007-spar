# 04 · LogStream 50K (Lite) — Zero-Jank Virtualized Terminal

Live demo: [LogStream 50K](https://yash23082007-spar-script-wars-2026.vercel.app/logstream-50k)

![LogStream 50K demo](screenshot.png)

Run: open `index.html` (or `npx serve .`). `generator.js` is a local stand-in for the starter generator (same API shape). If the organisers' generator uses different field names, `norm()` in `index.html` maps `id / ts|timestamp / level|severity / service|source / message|msg`.

## Virtualization approach
* `logs` holds every log; `filtered` holds indexes of logs passing the level filter; `matches` holds positions inside `filtered`.
* `#spacer` gets `height = filtered.length × 22px` (accurate scrollbar). `#rows` is translated by `start × 22px`.
* `render()` (batched through `requestAnimationFrame` via `schedule()`) computes `start = floor(scrollTop/22) − overscan` and repaints a **fixed pool** of row nodes with `textContent` only (no `innerHTML`, XSS-safe).
* Incoming logs are appended to `logs` and, if they pass the filter, to `filtered`/`matches` – no re-filtering of old data.
* Memory: when `logs` exceeds 300 000 entries the oldest 10 % are dropped (`trim()`).

## README questions
**Q1 – Updating `.log-row` on scroll; 60-node guarantee?** A fixed pool: `pool` is filled by `makeRow()` and each `render()` re-uses the same elements via `paint(pool[k], position)`; unused ones get `hidden`. The pool size is `want = Math.min(CAP, ceil(viewportHeight/22) + 2·OVER)` with `CAP = 60`, so the loop `while(pool.length < want)` can never create a 61st node. Zooming out can't break it: the viewport height is CSS `min(66vh, 900px)`, so at most `ceil(900/22)+8 = 50` rows are wanted, and even if that were larger the `Math.min(CAP, …)` still clamps. The live stat “Active DOM Nodes” is `document.querySelectorAll('.log-row').length`.

**Q2 – Scrolling up vs auto-scroll, and Next Match under a filter?** Auto-scroll goes through `setScroll()`, which sets `programmatic = true` (cleared on the next animation frame). The `scroll` handler only recomputes `pinned` (`scrollHeight − scrollTop − clientHeight < 3`) when `programmatic` is false, so our own jumps never un-pin. Genuine user intent is also caught by the `wheel` listener (`deltaY < 0` → `pinned = false` immediately) and shows the **Jump to Latest** button. Next Match: `matches` stores positions in the **filtered** array (rebuilt by `rebuild()/rematch()` when a level is toggled), so `goMatch()` sets `scrollTop = matches[cur]·22 − viewportHeight/2 + 11` – the filter is already baked into the position.
