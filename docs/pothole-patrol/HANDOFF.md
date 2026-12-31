# Pothole Patrol: handoff

**Goal:** drive St. Charles Avenue as far as you can on three tires. Dodge potholes, streetcars and parade floats. Lives at skippyt.com/pothole-patrol/, listed in `/arcade/`.

- `pothole-patrol/index.html`: the whole game in one file. No build step.
- Added to the arcade from Scott's v0.2 file. Gameplay is unchanged. Added: the arcade name links to `/arcade/`, "Back to arcade" on the end screen, a page description, and the shared leaderboard.
- Leaderboard: `/pothole-patrol/api/scores`, served by `duck-api/index.js`. It is a separate script at the bottom of the page that listens for the game's `pothole-patrol:gameover` event, so new versions of the game can keep it as is.
- Simulated players lasted 55 to 75 seconds and scored about 1,150 to 1,750.
- Arcade poster: `ART.pothole` in `arcade/index.html`.
