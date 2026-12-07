// The Keeper's Lamp — the wiring. It builds the scene, binds the input,
// and decides what every hotspot and inventory use means. The story logic
// is small on purpose: four hotspots, two items, one lamp, one win.

import { HOTSPOTS, ITEMS, DIALOGUE, LOG_LINES, WIN_TEXT } from './config.js';
import { createState, hasItem, addItem, selectItem, setLamp, checkWin, logEvent, advanceTide } from './state.js';
import { buildScene } from './scene.js';
import { showDialogue, hideDialogue, dialogueOpen } from './dialogue.js';
import { bindHotspots, bindInventory, bindKeyboard } from './input.js';
import { renderAll } from './render.js';
import { applyShot } from './shots.js';
import { blip } from './sound.js';

const state = createState();
const svg = document.getElementById('scene');
const dialogueBox = document.getElementById('dialogue');
const strip = document.getElementById('inventory');

buildScene(svg);
renderAll(state);

function say(text) {
  showDialogue(dialogueBox, text);
  blip(330, 0.05);
  renderAll(state);
}

// What happens when a hotspot is used. If an inventory item is selected,
// the click is a use; otherwise it is a look, and Mara answers.
function activateHotspot(id) {
  if (state.won && id !== 'window') {
    say(DIALOGUE.lampLitAgain);
    return;
  }
  if (state.selected) {
    useItemOn(id, state.selected);
    return;
  }
  switch (id) {
    case 'lamp':
      if (state.lamp === 'lit') say(DIALOGUE.lampLit);
      else if (state.lamp === 'filled') say(DIALOGUE.lampFilled);
      else if (state.lamp === 'cleaned') say(DIALOGUE.lampCleaned);
      else say(DIALOGUE.lampSooty);
      break;
    case 'oilcan':
      if (hasItem(state, 'oil')) {
        say(DIALOGUE.oilPickedAgain);
      } else {
        addItem(state, 'oil', LOG_LINES.oilPicked);
        advanceTide(state);
        blip(660, 0.07);
        say(DIALOGUE.oilPicked);
      }
      renderAll(state);
      break;
    case 'matches':
      if (hasItem(state, 'matches')) {
        say(DIALOGUE.matchesPickedAgain);
      } else {
        addItem(state, 'matches', LOG_LINES.matchesPicked);
        advanceTide(state);
        blip(660, 0.07);
        say(DIALOGUE.matchesPicked);
      }
      renderAll(state);
      break;
    case 'rag':
      if (hasItem(state, 'rag')) {
        say(DIALOGUE.ragPickedAgain);
      } else {
        addItem(state, 'rag', LOG_LINES.ragPicked);
        blip(660, 0.07);
        say(DIALOGUE.ragPicked);
      }
      renderAll(state);
      break;
    case 'window':
      if (state.won) say(DIALOGUE.windowWon);
      else if (state.lamp === 'lit') say(DIALOGUE.windowLit);
      else if (state.tide >= 2) say(DIALOGUE.windowNear);
      else say(DIALOGUE.windowEarly);
      break;
    default:
      say(DIALOGUE.generic);
  }
}

function useItemOn(hotspotId, itemId) {
  const item = ITEMS.find((entry) => entry.id === itemId);
  state.selected = null;
  if (hotspotId === 'lamp' && itemId === 'rag') {
    if (state.lamp === 'empty') {
      setLamp(state, 'cleaned', LOG_LINES.ragUsed);
      blip(520, 0.08);
      say(DIALOGUE.ragUsed);
    } else if (state.lamp === 'cleaned') {
      say(DIALOGUE.lampCleaned);
    } else {
      say(DIALOGUE.ragWrong);
    }
  } else if (hotspotId === 'lamp' && itemId === 'oil') {
    if (state.lamp === 'cleaned') {
      setLamp(state, 'filled', LOG_LINES.oilUsed);
      advanceTide(state);
      blip(520, 0.08);
      say(DIALOGUE.oilUsed);
    } else if (state.lamp === 'empty') {
      say(DIALOGUE.lampSooty);
    } else {
      say(DIALOGUE.oilWrong);
    }
  } else if (hotspotId === 'lamp' && itemId === 'matches') {
    if (state.lamp === 'filled') {
      setLamp(state, 'lit', LOG_LINES.matchesUsed);
      const won = checkWin(state);
      blip(880, 0.15);
      say(won ? `${DIALOGUE.matchesUsed} ${WIN_TEXT}` : DIALOGUE.matchesUsed);
    } else if (state.lamp === 'lit') {
      say(DIALOGUE.lampLitAgain);
    } else {
      say(DIALOGUE.matchesWrong);
    }
  } else if (hotspotId === 'window' && itemId === 'matches') {
    say(DIALOGUE.matchesWrong);
  } else if (itemId === 'rag') {
    say(DIALOGUE.ragWrong);
  } else {
    logEvent(state, `Tried the ${item.name} on the ${hotspotId}. Nothing happened.`);
    say(DIALOGUE.generic);
  }
  renderAll(state);
}

function focusHotspot(index) {
  state.focusIndex = (index + HOTSPOTS.length) % HOTSPOTS.length;
  const spot = HOTSPOTS[state.focusIndex];
  const node = svg.querySelector(`[data-hotspot="${spot.id}"]`);
  if (node) node.focus();
  renderAll(state);
}

bindHotspots(svg, activateHotspot);
bindInventory(strip, (itemId) => {
  if (!hasItem(state, itemId)) {
    say(`Mara: "I do not have that yet. Look around the room."`);
    return;
  }
  selectItem(state, itemId);
  renderAll(state);
});
bindKeyboard(document, {
  onEscape: () => {
    if (dialogueOpen(dialogueBox)) hideDialogue(dialogueBox);
    state.selected = null;
    renderAll(state);
  },
  onTab: (step) => focusHotspot(state.focusIndex + step),
  onEnter: () => {
    const spot = HOTSPOTS[state.focusIndex];
    activateHotspot(spot.id);
  },
  onNumber: (n) => {
    const item = ITEMS[n - 1];
    if (item && hasItem(state, item.id)) {
      selectItem(state, item.id);
      renderAll(state);
    }
  },
});

// Deterministic screenshot states: ?shot=start|dialogue|use|win
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  applyShot(state, dialogueBox, shot);
  renderAll(state);
}

// Expose the state for play-testing in the browser console.
window.__keeper = { state, activateHotspot };
