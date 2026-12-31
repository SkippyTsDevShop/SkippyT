# Skippy T's Arcade: handoff

**Goal:** a front room at skippyt.com/arcade/ for a growing set of homemade browser games. Layout inspired by arcade.dunn.us (dark carpet, pixel title, hanging High Scores sign, framed living screens); all art, code and text are original.

## Files
- `arcade/index.html`: the whole page in one file, no build step.
- Each game lives in its own top-level folder, for example `duck/`. Hosting notes are in `docs/duck/HANDOFF.md`.

## Games
| Game | Folder | Shared leaderboard |
|---|---|---|
| Duck, Duck, Dodge | `duck/` | Yes, `/duck/api/scores` |
| Food Fight! | `food-fight/` | No, the game has wins and stats but no score |

## Adding a game
1. Put the game in its own folder, for example `newgame/index.html`.
2. In `arcade/index.html`, add one entry to `SECTIONS` near the top of the script: title, note, href, and either `image:'/newgame/poster.png'` (3:4 portrait) or `art`, a small drawing added to `ART`.
3. Lower `soon` by one so a "Coming soon" screen makes way. Set it to 0 to hide them.
4. On the game's game over screen add `<a href="/arcade/">Back to arcade</a>`.
5. Leaderboard, if wanted: the current one serves the duck game only. Extend `duck-api/index.js` and `run_worker_first` in `wrangler.jsonc`, then set `scores` on the game's entry.

More headings: add another `{name:'...',games:[...]}` to `SECTIONS`.

## Decisions
- Font: Press Start 2P (SIL OFL), same as the duck game. Pixelify Sans was tried and dropped: its T reads as an arrow and 5 looks like 8.
- Sound starts off and remembers the visitor's choice.
- Screens hold still for visitors who ask for reduced motion.

## Not done
- No link from the skippyt.com home page yet.
