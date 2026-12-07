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
import { addItem, setLamp, checkWin, logEvent, advanceTide } from './state.js';
import { showDialogue } from './dialogue.js';

export function applyShot(state, dialogueBox, shot) {
  if (shot === 'dialogue') {
    showDialogue(dialogueBox, DIALOGUE.lampSooty);
    return;
  }
  if (shot === 'use') {
    addItem(state, 'rag', LOG_LINES.ragPicked);
    setLamp(state, 'cleaned', LOG_LINES.ragUsed);
    addItem(state, 'oil', LOG_LINES.oilPicked);
    advanceTide(state);
    setLamp(state, 'filled', LOG_LINES.oilUsed);
    advanceTide(state);
    showDialogue(dialogueBox, DIALOGUE.lampFilled);
    return;
  }
  if (shot === 'win') {
    addItem(state, 'rag', LOG_LINES.ragPicked);
    setLamp(state, 'cleaned', LOG_LINES.ragUsed);
    addItem(state, 'oil', LOG_LINES.oilPicked);
    advanceTide(state);
    setLamp(state, 'filled', LOG_LINES.oilUsed);
    advanceTide(state);
    addItem(state, 'matches', LOG_LINES.matchesPicked);
    advanceTide(state);
    setLamp(state, 'lit', LOG_LINES.matchesUsed);
    checkWin(state);
    logEvent(state, LOG_LINES.won);
    showDialogue(dialogueBox, DIALOGUE.windowWon);
  }
  // 'start' and anything unknown: the plain opening state.
}
