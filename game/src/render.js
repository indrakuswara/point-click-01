// The Keeper's Lamp — repaint the screen from the state, and nothing else.
// Every visible change (lamp glow, beam, ship, inventory, log, hotspot
// hints) goes through here, so a screenshot always shows the true state.

import { HOTSPOTS, ITEMS, TIDE_LABELS } from './config.js';

function byId(id) {
  return document.getElementById(id);
}

export function renderAll(state) {
  renderLamp(state);
  renderShip(state);
  renderInventory(state);
  renderLog(state);
  renderHints(state);
  renderWin(state);
  renderTide(state);
}

function renderLamp(state) {
  const glow = byId('lamp-glow');
  const glass = byId('lamp-glass');
  const flame = byId('lamp-flame');
  const beam = byId('beam');
  if (!glow || !glass || !beam) return;
  if (state.lamp === 'lit') {
    glow.setAttribute('opacity', '0.9');
    glass.setAttribute('fill', '#ffe9a8');
    if (flame) flame.setAttribute('opacity', '1');
    beam.setAttribute('opacity', '1');
    beam.classList.add('sweeping');
  } else if (state.lamp === 'filled') {
    glow.setAttribute('opacity', '0.12');
    glass.setAttribute('fill', '#5a4a2a');
    if (flame) flame.setAttribute('opacity', '0');
    beam.setAttribute('opacity', '0');
    beam.classList.remove('sweeping');
  } else if (state.lamp === 'cleaned') {
    glow.setAttribute('opacity', '0.06');
    glass.setAttribute('fill', '#4a5468');
    if (flame) flame.setAttribute('opacity', '0');
    beam.setAttribute('opacity', '0');
    beam.classList.remove('sweeping');
  } else {
    glow.setAttribute('opacity', '0');
    glass.setAttribute('fill', '#2c3248');
    if (flame) flame.setAttribute('opacity', '0');
    beam.setAttribute('opacity', '0');
    beam.classList.remove('sweeping');
  }
}

function renderShip(state) {
  const ship = byId('ship');
  if (!ship) return;
  // Until the lamp is lit the ship creeps toward the rocks with the tide:
  // each story beat brings it visibly closer. Once lit it turns away.
  if (state.lamp === 'lit') {
    ship.setAttribute('transform', 'translate(1000 296)');
    ship.setAttribute('opacity', '0.95');
  } else {
    const x = 880 + state.tide * 22;
    ship.setAttribute('transform', `translate(${x} ${300 - state.tide})`);
    ship.setAttribute('opacity', '1');
  }
}

// The tide gauge in the header: four pips, one per story beat, and a
// label that says how close the ship is to the rocks.
function renderTide(state) {
  const gauge = byId('tide-gauge');
  if (!gauge) return;
  const pips = gauge.querySelectorAll('.pip');
  pips.forEach((pip, i) => pip.classList.toggle('on', i < state.tide));
  const label = byId('tide-label');
  if (label) label.textContent = state.lamp === 'lit' ? 'The ship is safe.' : TIDE_LABELS[state.tide];
  gauge.classList.toggle('danger', state.tide >= 2 && state.lamp !== 'lit');
}

function renderInventory(state) {
  const strip = byId('inventory');
  if (!strip) return;
  const slots = strip.querySelectorAll('[data-item]');
  for (const slot of slots) {
    const itemId = slot.getAttribute('data-item');
    const item = ITEMS.find((entry) => entry.id === itemId);
    const owned = state.inventory.includes(itemId);
    slot.classList.toggle('owned', owned);
    slot.classList.toggle('selected', state.selected === itemId);
    slot.setAttribute('aria-disabled', owned ? 'false' : 'true');
    const name = slot.querySelector('.item-name');
    if (name) name.textContent = owned ? item.name : '???';
  }
}

function renderLog(state) {
  const log = byId('log');
  if (!log) return;
  log.innerHTML = '';
  for (const line of state.log) {
    const entry = document.createElement('li');
    entry.textContent = line;
    log.appendChild(entry);
  }
}

function renderHints(state) {
  const hint = byId('hint');
  if (!hint) return;
  const spot = HOTSPOTS[state.focusIndex % HOTSPOTS.length];
  hint.textContent = state.selected
    ? `Using ${ITEMS.find((i) => i.id === state.selected).name} — click a hotspot, or press 1 / 2 / 3 to put it away.`
    : `Focused: ${spot.label} — ${spot.hint} (Tab to move, Enter to use.)`;
}

function renderWin(state) {
  const banner = byId('win-banner');
  if (!banner) return;
  banner.classList.toggle('show', state.won);
}
