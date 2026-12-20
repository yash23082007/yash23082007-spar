# 03 · PortalTab (2-Window Edition) — Cross-Window Physics Handoff

Live demo: [PortalTab](https://yash23082007-spar-script-wars-2026.vercel.app/portal-tab)

![PortalTab demo](screenshot.png)

## Setup
1. Open the live URL in a browser window; a ball spawns in the first window.
2. Open the **same URL in a second window** (same browser, same site). HUD turns 🟢 once they discover each other.
3. Snap the windows side by side (Win/Cmd + arrow keys). Edges that touch glow green. Drag & flick the ball towards the glowing edge.
4. Close one window → the glow disappears within ~1.75 s and the edge is a solid wall again. “Reset / Spawn Ball” respawns it if the ball was lost.

Local testing needs `http://localhost` (e.g. `npx serve .`), not `file://`, because BroadcastChannel needs a real origin.

## How it works
* `bounds()` converts a window to desktop coordinates: `screenX + side border`, `screenY + (outerHeight − innerHeight − side border)`, `innerWidth/innerHeight`.
* `heartbeat()` runs every 250 ms: prune peers not heard from for 1.5 s, broadcast own bounds (`presence`). Also sent on resize and on `hello`.
* `neighbour(dir)` = a peer whose facing edge is within 90 px and whose vertical range overlaps mine.
* `step(dt)` moves the ball with delta-time; walls bounce unless a neighbour exists **and** the ball's global y is inside that neighbour's vertical span.

## README questions
**Q1 – What is sent on crossing, and the y-offset?** `handoff()` posts `{type:'handoff', from, hid, to, dir, gy, vx, vy}` where `hid` is a fresh UUID, `to` the neighbour window id, `dir` the side, `vx/vy` the unchanged velocity, and `gy = bounds().y + ball.y` – the ball's **global** screen y. In `receive()` the other window computes `y = clamp(m.gy − bounds().y, R, H − R)`. So if Window B sits 120 px lower than A, `gy − B.y` is 120 px smaller and the ball lines up on the real screen. x is set to the receiving edge (0 or W).

**Q2 – The frame the ball hits the edge, and duplicate prevention?** In `step()`, when the ball centre reaches `x ≥ W` (moving right) and `portal` is true, `handoff()` runs. Inside it the ball is turned into a visual-only `ghost` and `ball = null` **in the same frame**. `step()` is only called `if(ball)`, so no later frame can send a second message. On the receiving side `receive()` records `hid` in the `seen` set and ignores repeats, and only the window whose id equals `to` accepts it. A ghost (no physics, never transmitted) keeps drawing the outgoing half of the ball until it fully leaves, so the motion looks continuous.
