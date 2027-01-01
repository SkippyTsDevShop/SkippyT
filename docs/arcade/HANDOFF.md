# Skippy T's Arcade: handoff

**Goal:** a front room at skippyt.com/arcade/ for a growing set of homemade browser games. Layout inspired by arcade.dunn.us (pixel title, hanging High Scores sign, framed living screens), credited with a link in the footer; all art, code and text are original.

## Files
- `arcade/index.html`: the whole page in one file, no build step.
- Each game lives in its own top-level folder, for example `duck/`. Hosting notes are in `docs/duck/HANDOFF.md`.

## Games
| Game | Folder | Shared leaderboard |
|---|---|---|
| Duck, Duck, Dodge | `duck/` | Yes, `/duck/api/scores` |
| Food Fight! | `food-fight/` | No, the game has wins and stats but no score |
| Crawfish Escape | `crawfish/` | Yes, `/crawfish/api/scores` |
| Pothole Patrol | `pothole-patrol/` | Yes, `/pothole-patrol/api/scores` |
| Swish City | `swish-city/` | Yes, `/swish-city/api/scores` |

## Adding a game
1. Put the game in its own folder, for example `newgame/index.html`.
2. In `arcade/index.html`, add one entry to `SECTIONS` near the top of the script: title, note, href, and either `image:'/newgame/poster.png'` (3:4 portrait) or `art`, a small drawing added to `ART`.
3. `soon` sets how many "Coming soon" screens follow the games. It is 0 now that five games fill the row.
4. On the game's game over screen add `<a href="/arcade/">Back to arcade</a>`.
5. Leaderboard, if wanted: add the address to `BOARDS` in `duck-api/index.js` and to `run_worker_first` in `wrangler.jsonc`, then set `scores` on the game's entry. Give it a `step` (every score must be a multiple of it, 1 for any score). Scores must stay under about 200 a second to pass the server's checks.

More headings: add another `{name:'...',games:[...]}` to `SECTIONS`.

## Decisions
- Backdrop (31 Dec 2026): smooth 80s school-binder neon, not pixelated. Moving parts: rolling grid, swaying palms, drifting shapes, twinkling stars, a comet about every 11 seconds. All hold still for visitors who ask for reduced motion. Colors are in `NEON`, drawing in `paintBackdrop`. All original art; no Trapper Keeper names or designs.
- Keep the Andrew's Arcade shoutout in the footer.
- Fonts, all SIL OFL and embedded: Mr Dafoe (title), Righteous (everything else), Press Start 2P (words inside the pixel game screens).
- Sound starts off and remembers the visitor's choice.
- Screens hold still for visitors who ask for reduced motion.

## Not done
- No link from the skippyt.com home page yet.
