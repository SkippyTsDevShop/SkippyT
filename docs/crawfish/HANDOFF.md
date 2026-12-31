# Crawfish Escape: handoff

**Goal:** one-thumb pixel game at skippyt.com/crawfish/. You are the crawfish: get out of the pot, out of the yard and into the bayou.

## Levels (repeat, harder each time)
| Level | Place | What chases you | What is in the way |
|---|---|---|---|
| 1, 4, 7... | Boiling pot, marked in gallons (20, then 25, 30, 40) | The boil | Falling food, a gloved hand |
| 2, 5, 8... | Patio | The cook | Tables, coolers, chairs, people |
| 3, 6, 9... | Backyard | The cook | People, bean bag boards, tables, a dog |

Reaching the bayou is worth 1,000, then a net drops you in a bigger pot.

- `crawfish/index.html`: the whole game in one file. Leaderboard: `/crawfish/api/scores`, served by `duck-api/index.js`.
- Difficulty: the `TUNE` block near the top of the script. Pots: `GALLONS`, `POTS`. Obstacle rows: `layout`. Drawings: letter grids under "Sprites", and `person`, `prop`, `dog`, `cook`.
- Aim: an average game of about 60 seconds. Simulated players averaged 70 to 80 seconds, a skilled one about 110, someone not playing about 9. To shorten games raise `water`; to lengthen them lower it.
- A hit does not cost a life; it knocks you back toward the boil or the cook. Hot sauce gives a flick (dash, smash food, hop tables, pinch hands and people). Ice stops the boil or trips the cook.
- Scoring: 25 per 20 pixels of progress, 50 a pickup, smash or hop, 25 a close call, 200 a pinch, 250 + 50 x level for clearing the pot or patio, 1,000 for the bayou.
- The play area is always 180 game pixels wide, so every screen plays the same. Upright is best on phones.
- Arcade poster: `ART.craw` in `arcade/index.html`.

## Decisions
- Pot height is shown in gallons, not feet, because no pot is 50 feet tall (31 Dec 2026).
