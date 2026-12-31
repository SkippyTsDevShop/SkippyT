# Duck, Duck, Dodge: handoff

**Goal:** a free retro browser game at skippyt.com/duck/ with a public high score table. Reverse duck hunt: the player is the duck and survives each round until the hunters run out of shells.

## Files
| File | Purpose |
|---|---|
| `duck/index.html` | The whole game: art, sound, font and logic in one file. No build step. |
| `functions/duck/api/scores.js` | Leaderboard. Cloudflare Pages Function at `/duck/api/scores`. |
| `docs/duck/HANDOFF.md` | This file. |

`functions/` must sit at the top level of the repo (the Pages project root), not inside the build output folder if that is different. `duck/` goes wherever the site's other pages are served from.

## One-time Cloudflare setup
1. Storage & Databases > D1 > create a database, for example `duck-scores`.
2. Workers & Pages > the skippyt.com project > Settings > Bindings > add D1 database. Variable name: `DUCK_DB`. Pick the database.
3. Redeploy; bindings apply to new deployments only.

If the repo has a Wrangler config file that Pages uses, add the D1 binding there instead of in the dashboard. Tables are created on first use. No secrets are needed.

## Test after deploy
- `/duck/api/scores` returns `{"scores":[...]}`. `DUCK_DB is not bound` means step 2 or 3 is missing. A web page or 404 means `functions/` is in the wrong place.
- Play, enter initials, then look at the scores on another device.
- Local: `npx wrangler pages dev . --d1 DUCK_DB=test`, then open `/duck/`.

## Decisions
- Three initials only: arcade feel, and no names or personal data stored. A short blocklist covers rude ones.
- If the leaderboard is unreachable the game still works and keeps scores on the device.
- Each game gets a single-use ticket, and scores must be possible in the time played. This stops casual cheating, not a determined cheater.
- Art and title are original. No Nintendo names, characters, sprites or sounds.
- Font: Press Start 2P, SIL Open Font License, embedded.

## Changing things
- Difficulty: the `TUNE` block near the top of the script.
- Colors: `SKIES`. Characters: the letter grids under "Sprites".
- Remove a score: D1 console, `DELETE FROM scores WHERE name = 'ABC' AND score = 1234;`

## Not done
- No link from the skippyt.com home page yet. No background music.
- No rate limiting on the score API beyond the tickets.
