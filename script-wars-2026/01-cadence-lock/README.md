# 01 · CadenceLock (Lite) — Keystroke Rhythm Authenticator

Live demo: [CadenceLock](https://yash23082007-spar-script-wars-2026.vercel.app/cadence-lock)

![CadenceLock demo](screenshot.png)

Run: open `index.html` (or `npx serve .`). Vanilla HTML/CSS/JS, no dependencies.

## How the similarity algorithm works
1. **Profile** – the passphrase is typed 3×. For each gap between characters the three `performance.now()` deltas are averaged → `profile.intervals`, saved to `localStorage`.
2. **Per-gap error** – `r = |actual − expected| / max(expected, 1)`.
3. **Per-gap score** – `score = exp(−(r / t)²)` where `t` is the tolerance slider (20–100 %). Smooth, deterministic, 1.0 when perfect.
4. **Similarity** – `Σ score / expectedGaps × 100` (gaps not typed count as 0).
5. **Unlock** – only if the text equals the passphrase **and** similarity ≥ 70 %. Normalized mode first scales all actual gaps by `Σexpected / Σactual` so only the *shape* of the rhythm matters.

## README questions
**Q1 – 5 letters, Backspace ×2, then Shift + letter?** `makeRecorder()` keeps one timestamp per character. In the `keydown` handler a printable key (`e.key.length === 1`) pushes `performance.now()`; `Backspace` runs `rec.stamps.pop()`. Shift on its own has `e.key === 'Shift'`, so it never creates a stamp, while Shift+a arrives as `'A'` (length 1) → exactly one stamp. After every `input` event `syncToText()` forces `stamps.length === input.value.length` (trims word-deletes/cut, pads IME input), so the array can never drift from the text. Held keys (`e.repeat`) are `preventDefault`-ed, so they neither type nor stamp. Result for the scenario: 5 → 3 → 4 stamps with the text length 4.

**Q2 – saved 200 ms, typed 300 ms?** In `analyse()`: `r = |300−200| / 200 = 0.5`. With the default tolerance 50 % (`t = 0.5`): `score = exp(−(0.5/0.5)²) = e⁻¹ = 0.368` → **36.8 %** for that gap. Dragging the slider to 100 % gives `exp(−0.25) = 0.779` (77.9 %); to 25 % gives `exp(−4) = 0.018` (1.8 %). The overall percentage is the mean of all gaps, compared with the fixed 70 % pass mark.
