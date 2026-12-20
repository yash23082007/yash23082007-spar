# Script Wars 2026 — Solutions

Five standalone projects, pure vanilla HTML/CSS/JS (no frameworks, no libraries, no build step).

| # | Folder | Pts |
|---|--------|-----|
| 1 | `01-cadence-lock` | 100 |
| 2 | `02-pixel-replay` | 100 |
| 3 | `03-portal-tab` | 200 |
| 4 | `04-logstream-50k` | 200 |
| 5 | `05-gatecraft` | 400 |

Each folder has its own `index.html`, a copy of `base.css`, and a `README.md` with the algorithm notes and the answers to the README questions.

## Run locally
`npx serve .` (or `python3 -m http.server`) from this folder, then open `http://localhost:3000/` (or `:8000`). PortalTab needs an http(s) origin because of BroadcastChannel.

## Deploy
1. Push this folder (including `vercel.json`) to a GitHub repo.
2. In Vercel, choose **Add New Project** and import the repo. Select Framework Preset **Other**, leave the build command empty, and set the output directory to `.`.
3. Deploy the single Vercel project. The root page links to all five applications:
   * `https://<project>.vercel.app/cadence-lock`
   * `https://<project>.vercel.app/pixel-replay`
   * `https://<project>.vercel.app/portal-tab`
   * `https://<project>.vercel.app/logstream-50k`
   * `https://<project>.vercel.app/gatecraft`
   
   `vercel.json` routes each clean URL to its existing numbered project folder, including requests for that project's assets. Trailing-slash URLs redirect to the clean URL. The original folder URLs remain available too.
4. Paste the URLs into each folder's README, add a screenshot or short recording (`screenshot.png`), push again, then submit on the Script Wars site before **12:00 AM IST, 21 Dec 2026**.
