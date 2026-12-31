# Duck, Duck, Dodge: handoff

**Goal:** a free retro browser game at skippyt.com/duck/ with a public high score table. Reverse duck hunt: the player is the duck and survives each round until the hunters run out of shells.

## Files
| File | Purpose |
|---|---|
| `duck/index.html` | The whole game: art, sound, font and logic in one file. No build step. |
| `duck-api/index.js` | Leaderboard code for every arcade game, not only this one. |
| `arcade/index.html` | The arcade front room at `/arcade/`. See `docs/arcade/HANDOFF.md`. |
| `wrangler.jsonc` | Deploy settings for ALL of skippyt.com, not only the game. |
| `docs/duck/HANDOFF.md` | This file. |

## How hosting works
- skippyt.com is a Cloudflare **Worker with static assets** (Worker name `skippytdesignshop`), built from the `main` branch. It is not a Pages project.
- Before the game there was no Wrangler config; Cloudflare worked out the settings on each deploy. `wrangler.jsonc` now sets them.
- Do not add a Pages-style `functions/` folder. That is what broke the 30 Dec 2026 deploys. Any `functions/` folder left in the repo is unused and safe to delete.
- Scores are in a SQLite Durable Object, created by the first deploy. No dashboard bindings, IDs or secrets.
- Bindings must be added in `wrangler.jsonc`. Ones added only in the dashboard can be removed by the next deploy.
- The `build` line stops `.git`, docs and server code being published. Keep it.
- The root `worker.js` is older, is not used by this setup, and was left alone.

## Test after deploy
- `/duck/api/scores` returns `{"scores":[...]}`.
- Play, enter initials, then look at the scores on another device.
- Check the homepage and one client folder still load.
- Local: `npx wrangler dev`, then open `/duck/`.

## Decisions
- Three initials only: arcade feel, and no names or personal data stored. A short blocklist covers rude ones.
- If the leaderboard is unreachable the game still works and keeps scores on the device.
- Each game gets a single-use ticket, and scores must be possible in the time played. This stops casual cheating, not a determined cheater.
- Durable Object instead of D1: no manual setup.
- Art and title are original. No Nintendo names, characters, sprites or sounds.
- Font: Press Start 2P, SIL Open Font License, embedded.

- The game over screen links back to `/arcade/`.

- Works upright or sideways and resizes itself; turning the device pauses the game. iPhones do not let web pages force sideways, so an upright phone shows a tip instead.
- The play area is the same size on every sharp screen. Older rounding made difficulty depend on screen sharpness.
- Narrow upright screens get 3 shotgun pellets instead of 5, plus slower shots and longer reloads, so one leaderboard is fair for all. In simulated play every screen shape averages about round 6.
- Hunters stay out of the bottom right corner on touch screens, where the Splat button is.

## Changing things
- Difficulty: the `TUNE` block near the top of the game script. Colors: `SKIES`. Characters: the letter grids under "Sprites".
- Remove a score: add it to `REMOVE` in `duck-api/index.js` and deploy.
- Undo everything: remove `wrangler.jsonc`, `duck-api/` and `functions/`. Do not reuse the migration tag `duck-v1` for anything else.

## Not done
- No background music.
- No rate limiting on the score API beyond the tickets.
