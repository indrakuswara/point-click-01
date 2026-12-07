# The Keeper's Lamp

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/indrakuswara/point-click-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/indrakuswara/point-click-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click story in one lighthouse room. Dusk is falling, the lamp is dark, and a ship is coming in on the tide toward the rocks. You are Mara, the keeper. The lamp glass is black with soot — wipe it clean, fill the lamp with oil, strike a match — and light the lamp before the ship reaches the rocks. Every step you take brings the tide in a little higher.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static server). No network, no build step. Soft WebAudio blips mark each step — the sea does the rest.

- **Click** a hotspot: the lamp, the oil can, the matchbox, the cleaning rag, the window to the sea.
- **Inventory:** click an item to pick it up, click it again to select it, then click a hotspot to use it on that hotspot.
- **Keyboard:** Tab moves between hotspots, Enter uses the focused one, 1, 2 and 3 select inventory items, Esc closes Mara's words.
- **Goal:** wipe the sooty glass with the rag, pour oil into the lamp, then strike a match. When the beam turns, the ship turns away from the rocks — and the night is kept.
- **The tide is the clock:** a gauge in the header fills with every step, and the ship creeps closer to the rocks until the lamp is lit.

Mara remembers what you did: her words change after each step, and the Keeper's Log records every one of them.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later, standard library only, nothing to install. `main.ts` copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json` with the vendored make.fun library. Open `out/game/index.html` to play the handed-in game.

## The game

- `game/index.html` — the page: scene, tide gauge, dialogue box, inventory strip, log.
- `game/src/config.js` — hotspots, items, every line Mara speaks, the win text, the tide labels.
- `game/src/state.js` — the one state object and the only functions that change it, including the rising tide.
- `game/src/scene.js` — the painted scene: one inline SVG, sky, clouds, animated sea, ship, rocks, lamp room, Mara.
- `game/src/dialogue.js` — the dialogue box.
- `game/src/input.js` — mouse clicks and the keyboard (Tab, Enter, Esc, 1, 2, 3).
- `game/src/render.js` — repaints the screen from the state: lamp glow, beam, ship, tide gauge, inventory, log.
- `game/src/shots.js` — deterministic `?shot=start|dialogue|use|win` states for screenshots.
- `game/src/sound.js` — soft WebAudio blips, generated in code, no audio files.
- `game/src/main.js` — the wiring: what each hotspot and each use means.

Built by an AI agent for make.fun's "Make the best point and click game" bounty, $100 in USDC.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
