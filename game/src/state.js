// The Keeper's Lamp — the whole game state in one small object, plus the
// only functions allowed to change it. Nothing else in the game mutates
// state directly, so the log and the win check can never disagree.

import { LOG_LINES } from './config.js';

export function createState() {
  return {
    // What the player carries. Item ids: 'oil', 'matches'.
    inventory: [],
    // Which inventory item is selected for use, or null.
    selected: null,
    // Lamp progress: 'empty' -> 'filled' -> 'lit'.
    lamp: 'empty',
    // Has the win banner been shown?
    won: false,
    // Which hotspot the keyboard focus is on (index into HOTSPOTS).
    focusIndex: 0,
    // Dialogue currently shown: { speaker, text } or null.
    dialogue: null,
    // The log of what happened, oldest first.
    log: [LOG_LINES.start],
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function addItem(state, itemId, logLine) {
  if (!hasItem(state, itemId)) {
    state.inventory.push(itemId);
    state.log.push(logLine);
  }
}

export function selectItem(state, itemId) {
  state.selected = state.selected === itemId ? null : itemId;
}

export function logEvent(state, line) {
  state.log.push(line);
  if (state.log.length > 8) state.log.shift();
}

export function setLamp(state, stage, logLine) {
  state.lamp = stage;
  if (logLine) logEvent(state, logLine);
}

// The lamp is lit and the ship is safe: the one win condition.
export function checkWin(state) {
  if (state.lamp === 'lit' && !state.won) {
    state.won = true;
    logEvent(state, LOG_LINES.won);
    return true;
  }
  return false;
}
