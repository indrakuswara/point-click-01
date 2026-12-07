// The Keeper's Lamp — deterministic screenshot states. The game reads
// ?shot=start|dialogue|use|win and plays itself into that state before the
// first frame, so a screenshot is a render of the game's own code in a
// known state, never a hand-posed fake.
//
//   start    — the opening scene: dark lamp, ship near the rocks.
//   dialogue — Mara speaking about the lamp, dialogue box open.
//   use      — the oil can picked up and poured in: lamp filled, log shows it.
//   win      — the lamp lit, the beam turning, the ship safe.

import { DIALOGUE, LOG_LINES } from './config.js';
import { addItem, setLamp, checkWin, logEvent } from './state.js';
import { showDialogue } from './dialogue.js';

export function applyShot(state, dialogueBox, shot) {
  if (shot === 'dialogue') {
    showDialogue(dialogueBox, DIALOGUE.lampEmpty);
    return;
  }
  if (shot === 'use') {
    addItem(state, 'oil', LOG_LINES.oilPicked);
    setLamp(state, 'filled', LOG_LINES.oilUsed);
    showDialogue(dialogueBox, DIALOGUE.lampFilled);
    return;
  }
  if (shot === 'win') {
    addItem(state, 'oil', LOG_LINES.oilPicked);
    addItem(state, 'matches', LOG_LINES.matchesPicked);
    setLamp(state, 'filled', LOG_LINES.oilUsed);
    setLamp(state, 'lit', LOG_LINES.matchesUsed);
    checkWin(state);
    logEvent(state, LOG_LINES.won);
    showDialogue(dialogueBox, DIALOGUE.windowWon);
  }
  // 'start' and anything unknown: the plain opening state.
}
