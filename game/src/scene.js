// The Keeper's Lamp — the painted scene. One inline SVG, drawn by code:
// a dusk sky, the sea with a ship, the rocks, and the lamp room itself with
// Mara the keeper standing by the great lamp. No external images, no
// network: every shape is a vector below, so the game loads from its own
// files alone.

import { HOTSPOTS } from './config.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(name, attrs, parent) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attrs || {})) {
    node.setAttribute(key, value);
  }
  if (parent) parent.appendChild(node);
  return node;
}

function paintSky(svg) {
  const defs = el('defs', {}, svg);
  const sky = el('linearGradient', { id: 'sky', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0', 'stop-color': '#2c2a55' }, sky);
  el('stop', { offset: '0.55', 'stop-color': '#b65c4d' }, sky);
  el('stop', { offset: '1', 'stop-color': '#e8a35c' }, sky);
  const sea = el('linearGradient', { id: 'sea', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0', 'stop-color': '#3d4a6b' }, sea);
  el('stop', { offset: '1', 'stop-color': '#1d2740' }, sea);
  const lampGlow = el('radialGradient', { id: 'lampglow', cx: '0.5', cy: '0.5', r: '0.5' }, defs);
  el('stop', { offset: '0', 'stop-color': '#ffe9a8', 'stop-opacity': '0.95' }, lampGlow);
  el('stop', { offset: '1', 'stop-color': '#ff9d2e', 'stop-opacity': '0' }, lampGlow);

  el('rect', { x: 0, y: 0, width: 1280, height: 300, fill: 'url(#sky)' }, svg);
  // Low sun, half down behind the sea.
  el('circle', { cx: 1080, cy: 250, r: 46, fill: '#ffd98a', opacity: '0.9' }, svg);
  el('circle', { cx: 1080, cy: 250, r: 70, fill: '#ffd98a', opacity: '0.25' }, svg);
  // Stars coming out in the dark half of the sky.
  for (const [x, y, r] of [[90, 50, 2], [210, 90, 1.6], [330, 40, 2.2], [470, 80, 1.5], [620, 45, 2], [760, 95, 1.6], [900, 55, 2.1], [1180, 80, 1.8]]) {
    el('circle', { cx: x, cy: y, r, fill: '#fff6d8' }, svg);
  }
  el('rect', { x: 0, y: 300, width: 1280, height: 120, fill: 'url(#sea)' }, svg);
  // Drifting clouds, slow enough to read as weather, not weather effects.
  const cloudA = el('g', { class: 'cloud cloud-a' }, svg);
  el('ellipse', { cx: 300, cy: 90, rx: 90, ry: 22, fill: '#d8c9e8', opacity: '0.35' }, cloudA);
  el('ellipse', { cx: 360, cy: 78, rx: 60, ry: 18, fill: '#e8dff2', opacity: '0.3' }, cloudA);
  const cloudB = el('g', { class: 'cloud cloud-b' }, svg);
  el('ellipse', { cx: 950, cy: 130, rx: 110, ry: 20, fill: '#c9b8d8', opacity: '0.3' }, cloudB);
  el('ellipse', { cx: 1010, cy: 118, rx: 70, ry: 16, fill: '#ddd2e8', opacity: '0.28' }, cloudB);
  // Sea waves: long crests that slide sideways, so the water never sits still.
  for (const [y, len, cls] of [[325, 300, 'wave w1'], [352, 240, 'wave w2'], [380, 320, 'wave w3'], [405, 200, 'wave w4']]) {
    el('path', { d: `M-80 ${y} q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`, fill: 'none', stroke: '#7d8fb5', 'stroke-width': 3, opacity: '0.45', class: cls }, svg);
  }
  // Keep one shimmer line near the low sun for the sunset glitter.
  el('rect', { x: 980, y: 340, width: 220, height: 3, rx: 1.5, fill: '#ffd98a', opacity: '0.35' }, svg);
}

function paintShipAndRocks(svg) {
  // The rocks the ship must not reach.
  el('path', { d: 'M60 420 L150 330 L240 420 Z', fill: '#232838' }, svg);
  el('path', { d: 'M180 420 L250 355 L330 420 Z', fill: '#2e3450' }, svg);
  el('path', { d: 'M1060 420 L1140 340 L1230 420 Z', fill: '#232838' }, svg);
  // The ship, sails dark against the sunset.
  const ship = el('g', { id: 'ship', transform: 'translate(880 300)' }, svg);
  el('path', { d: 'M0 60 L120 60 L105 85 L15 85 Z', fill: '#1a1d2e' }, ship);
  el('rect', { x: 56, y: 0, width: 5, height: 62, fill: '#1a1d2e' }, ship);
  el('path', { d: 'M61 4 L61 50 L105 50 Z', fill: '#e8dcc0', opacity: '0.9' }, ship);
  el('path', { d: 'M56 10 L56 48 L22 48 Z', fill: '#d8c9a3', opacity: '0.85' }, ship);
  // White water at the bow.
  el('path', { d: 'M-14 86 q30 10 60 0 q-30 12 -60 0', fill: '#cdd8ea', opacity: '0.7' }, ship);
}

function paintRoom(svg) {
  // The lamp room: wooden floor, back wall, window frame on the left.
  el('rect', { x: 0, y: 420, width: 1280, height: 300, fill: '#4a3226' }, svg);
  el('rect', { x: 0, y: 420, width: 1280, height: 10, fill: '#5d4030' }, svg);
  for (let x = 0; x < 1280; x += 160) {
    el('rect', { x, y: 430, width: 4, height: 290, fill: '#3a271d', opacity: '0.6' }, svg);
  }
  // Big round window on the left wall, looking out to the sea.
  el('circle', { cx: 210, cy: 160, r: 105, fill: '#20263f', stroke: '#6b4a2f', 'stroke-width': 14 }, svg);
  el('circle', { cx: 210, cy: 160, r: 88, fill: 'url(#sky)' }, svg);
  el('rect', { x: 122, y: 152, width: 176, height: 8, fill: '#6b4a2f' }, svg);
  el('rect', { x: 202, y: 72, width: 8, height: 176, fill: '#6b4a2f' }, svg);
  // Shelf with the oil can, right of the window.
  el('rect', { x: 150, y: 380, width: 170, height: 14, rx: 4, fill: '#6b4a2f' }, svg);
  el('rect', { x: 165, y: 394, width: 10, height: 26, fill: '#54371f' }, svg);
  el('rect', { x: 295, y: 394, width: 10, height: 26, fill: '#54371f' }, svg);
  paintOilCan(svg, 195, 300);
  // Desk with the matchbox, far right.
  el('rect', { x: 990, y: 500, width: 200, height: 16, rx: 4, fill: '#6b4a2f' }, svg);
  el('rect', { x: 1000, y: 516, width: 14, height: 120, fill: '#54371f' }, svg);
  el('rect', { x: 1166, y: 516, width: 14, height: 120, fill: '#54371f' }, svg);
  el('rect', { x: 1020, y: 516, width: 140, height: 44, rx: 4, fill: '#7a5236' }, svg);
  paintMatchbox(svg, 1030, 440);
  // A brass kettle steaming on the desk, and a wall chart of the coast.
  const kettle = el('g', { id: 'kettle', transform: 'translate(1130 458)' }, svg);
  el('path', { d: 'M0 30 q0 -22 18 -22 q18 0 18 22 Z', fill: '#3a3a3a', stroke: '#1c1c1c', 'stroke-width': 2 }, kettle);
  el('path', { d: 'M36 12 L48 4', fill: 'none', stroke: '#3a3a3a', 'stroke-width': 4, 'stroke-linecap': 'round' }, kettle);
  el('path', { d: 'M0 18 q-10 4 -6 14', fill: 'none', stroke: '#3a3a3a', 'stroke-width': 4, 'stroke-linecap': 'round' }, kettle);
  el('path', { d: 'M14 -8 q4 -10 0 -18 M24 -8 q4 -10 0 -18', fill: 'none', stroke: '#cdd8ea', 'stroke-width': 2.5, opacity: '0.6', class: 'steam' }, kettle);
  el('rect', { x: 770, y: 450, width: 130, height: 96, rx: 6, fill: '#e8dcc0', stroke: '#6b4a2f', 'stroke-width': 5 }, svg);
  el('path', { d: 'M785 530 q20 -18 40 -8 q20 12 45 -6 q15 -10 15 -28', fill: 'none', stroke: '#3d4a6b', 'stroke-width': 3 }, svg);
  el('circle', { cx: 800, cy: 500, r: 5, fill: '#a03d2d' }, svg);
  el('circle', { cx: 855, cy: 480, r: 5, fill: '#a03d2d' }, svg);
  el('text', { x: 835, y: 470, 'text-anchor': 'middle', 'font-size': 12, 'font-family': 'Georgia, serif', fill: '#5d4a26' }, svg).textContent = 'THE COAST';
  // A worn rug under the lamp, and the rag on its peg by the window.
  el('ellipse', { cx: 640, cy: 690, rx: 210, ry: 22, fill: '#7a2d20', opacity: '0.55' }, svg);
  el('ellipse', { cx: 640, cy: 690, rx: 150, ry: 14, fill: '#a03d2d', opacity: '0.5' }, svg);
  el('circle', { cx: 370, cy: 350, r: 6, fill: '#c9963c' }, svg);
  paintRag(svg, 338, 356);
}

function paintRag(svg, x, y) {
  const rag = el('g', { id: 'rag-art', transform: `translate(${x} ${y})` }, svg);
  el('path', { d: 'M8 0 L58 0 L52 100 q-22 10 -44 0 Z', fill: '#9a9a92', stroke: '#6d6d64', 'stroke-width': 2.5 }, rag);
  el('path', { d: 'M14 20 q18 12 36 0 M12 50 q20 12 40 0 M14 78 q18 10 36 0', fill: 'none', stroke: '#7a7a70', 'stroke-width': 2.5 }, rag);
  el('circle', { cx: 33, cy: 4, r: 5, fill: '#6d6d64' }, rag);
}

function paintOilCan(svg, x, y) {
  const can = el('g', { id: 'oilcan-art', transform: `translate(${x} ${y})` }, svg);
  el('rect', { x: 0, y: 25, width: 70, height: 55, rx: 10, fill: '#8a6d3b', stroke: '#5d4a26', 'stroke-width': 3 }, can);
  el('rect', { x: 22, y: 8, width: 26, height: 20, rx: 4, fill: '#6d5630' }, can);
  el('path', { d: 'M70 35 L105 12 L112 22 L76 48 Z', fill: '#a8854a', stroke: '#5d4a26', 'stroke-width': 2 }, can);
  el('path', { d: 'M6 40 q-16 6 -12 22', fill: 'none', stroke: '#5d4a26', 'stroke-width': 6 }, can);
}

function paintMatchbox(svg, x, y) {
  const box = el('g', { id: 'matchbox-art', transform: `translate(${x} ${y})` }, svg);
  el('rect', { x: 0, y: 0, width: 80, height: 44, rx: 5, fill: '#a03d2d', stroke: '#6d281d', 'stroke-width': 3 }, box);
  el('rect', { x: 8, y: 10, width: 64, height: 24, rx: 3, fill: '#e8dcc0' }, box);
  el('text', { x: 40, y: 28, 'text-anchor': 'middle', 'font-size': 15, 'font-family': 'Georgia, serif', fill: '#7a2d20' }, box).textContent = 'MATCHES';
}

function paintLamp(svg) {
  // The great brass lamp, centre of the room: pedestal, glass, cap, glow.
  const lamp = el('g', { id: 'lamp-art' }, svg);
  el('rect', { x: 590, y: 560, width: 100, height: 90, rx: 8, fill: '#3a2a1c' }, lamp);
  el('rect', { x: 575, y: 540, width: 130, height: 24, rx: 8, fill: '#6b4a2f' }, lamp);
  el('path', { d: 'M560 540 L580 330 L700 330 L720 540 Z', fill: '#c9963c', stroke: '#7a5a1e', 'stroke-width': 4 }, lamp);
  el('circle', { id: 'lamp-glow', cx: 640, cy: 225, r: 120, fill: 'url(#lampglow)', opacity: '0' }, lamp);
  el('ellipse', { id: 'lamp-glass', cx: 640, cy: 225, rx: 62, ry: 95, fill: '#2c3248', stroke: '#7a5a1e', 'stroke-width': 5 }, lamp);
  // Wick at the foot of the glass, and the flame that only burns once lit.
  el('rect', { x: 636, y: 292, width: 8, height: 22, rx: 3, fill: '#1d1a12' }, lamp);
  el('path', { id: 'lamp-flame', d: 'M640 296 q-16 -18 0 -38 q16 20 0 38', fill: '#ffcf4d', stroke: '#e07b12', 'stroke-width': 2, opacity: '0' }, lamp);
  el('path', { d: 'M600 130 L680 130 L660 108 L620 108 Z', fill: '#8a6d3b', stroke: '#5d4a26', 'stroke-width': 3 }, lamp);
  // The light beam, hidden until the lamp is lit.
  const beam = el('g', { id: 'beam', opacity: '0' }, svg);
  el('path', { d: 'M640 225 L1280 60 L1280 330 Z', fill: '#ffe9a8', opacity: '0.28' }, beam);
  el('path', { d: 'M640 225 L0 120 L0 300 Z', fill: '#ffe9a8', opacity: '0.18' }, beam);
  // A brighter core to the beam that breathes once the lamp burns.
  el('path', { d: 'M640 225 L1280 170 L1280 270 Z', fill: '#ffe9a8', class: 'beam-sweep' }, beam);
}

function paintKeeper(svg) {
  // Mara the keeper: yellow oilskin coat and sou'wester hat, readable by
  // silhouette against the dark wall, standing left of the lamp.
  const mara = el('g', { id: 'keeper' }, svg);
  el('ellipse', { cx: 480, cy: 648, rx: 60, ry: 12, fill: '#000', opacity: '0.3' }, mara);
  // Coat: a long bell shape.
  el('path', { d: 'M480 470 L440 640 Q480 660 520 640 L500 470 Z', fill: '#d9a521', stroke: '#8a6d12', 'stroke-width': 3 }, mara);
  el('rect', { x: 472, y: 470, width: 16, height: 170, fill: '#b8891a' }, mara);
  // Arms: one resting, one pointing toward the lamp.
  el('path', { d: 'M452 500 q-28 30 -14 62', fill: 'none', stroke: '#d9a521', 'stroke-width': 16, 'stroke-linecap': 'round' }, mara);
  el('path', { d: 'M508 500 q30 6 52 -14', fill: 'none', stroke: '#d9a521', 'stroke-width': 16, 'stroke-linecap': 'round' }, mara);
  el('circle', { cx: 566, cy: 482, r: 9, fill: '#e8b88a' }, mara);
  // Head and sou'wester hat.
  el('circle', { cx: 480, cy: 440, r: 26, fill: '#e8b88a', stroke: '#b98a5e', 'stroke-width': 2 }, mara);
  el('path', { d: 'M448 438 q32 -52 64 0 l6 10 q-38 -14 -76 0 Z', fill: '#d9a521', stroke: '#8a6d12', 'stroke-width': 3 }, mara);
  el('circle', { cx: 471, cy: 438, r: 3, fill: '#2c2417' }, mara);
  el('circle', { cx: 490, cy: 438, r: 3, fill: '#2c2417' }, mara);
  el('path', { d: 'M472 452 q8 6 16 0', fill: 'none', stroke: '#7a4a2a', 'stroke-width': 2.5 }, mara);
  // Grey braid over one shoulder.
  el('path', { d: 'M456 462 q-6 40 4 70', fill: 'none', stroke: '#c9c2b4', 'stroke-width': 7, 'stroke-linecap': 'round' }, mara);
}

// Build the whole scene into the #scene svg and add one invisible-but-
// focusable hotspot button per hotspot, positioned over its shape.
export function buildScene(svg) {
  svg.setAttribute('viewBox', '0 0 1280 720');
  paintSky(svg);
  paintShipAndRocks(svg);
  paintRoom(svg);
  paintLamp(svg);
  paintKeeper(svg);
  const layer = document.createElementNS(SVG_NS, 'g');
  layer.setAttribute('id', 'hotspot-layer');
  svg.appendChild(layer);
  for (const spot of HOTSPOTS) {
    const r = el('rect', {
      x: spot.shape.x,
      y: spot.shape.y,
      width: spot.shape.w,
      height: spot.shape.h,
      rx: 18,
      fill: '#ffd98a',
      opacity: '0',
      'data-hotspot': spot.id,
      class: 'hotspot',
    }, layer);
    r.style.cursor = 'pointer';
    r.setAttribute('tabindex', '0');
    r.setAttribute('role', 'button');
    r.setAttribute('aria-label', spot.label);
    const title = el('title', {}, r);
    title.textContent = spot.label;
  }
}
