# Swish City: handoff

**Goal:** one-button retro basketball. Hold to charge, release in the green. Three baskets clear a court; eight courts, then endless overtime until you run out of misses. Lives at skippyt.com/swish-city/, listed in `/arcade/`.

- `swish-city/index.html`: the whole game in one file. `swish-city/cover.png`: the arcade poster (3:4).
- Added from Scott's v0.3 package. Gameplay is unchanged. Added: "Back to arcade" on the end screen, a page description, no text selection while holding to shoot, and a full-screen end screen on upright phones (the Play again button was cut off).
- Leaderboard: `/swish-city/api/scores`, served by `duck-api/index.js`. The game only calls it on skippyt.com; anywhere else it saves scores on the device.
- Difficulty: `LEVELS` and `courtAt`.
- Length: simulated players lasted about 90 seconds (loose timing), 130 (decent) and over 4 minutes (sharp). Longer than the other games' 60 seconds. To shorten, lower `MAX_MISSES`.
