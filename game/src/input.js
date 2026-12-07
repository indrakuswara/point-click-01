// The Keeper's Lamp — every way the player talks to the game: mouse
// clicks on hotspots and inventory, and the keyboard (Tab to move between
// hotspots, Enter to use the focused one, 1 and 2 to pick inventory items,
// Escape to close the dialogue). The module only reports what happened;
// main.js decides what it means.

export function bindHotspots(svg, onActivate) {
  svg.addEventListener('click', (event) => {
    const target = event.target.closest('[data-hotspot]');
    if (target) onActivate(target.getAttribute('data-hotspot'));
  });
  svg.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target.closest('[data-hotspot]');
    if (target) {
      event.preventDefault();
      // Do not let the key reach the document handler, or the hotspot
      // would activate twice (once here, once via Tab focus + Enter).
      event.stopPropagation();
      onActivate(target.getAttribute('data-hotspot'));
    }
  });
}

export function bindInventory(strip, onSelect) {
  strip.addEventListener('click', (event) => {
    const slot = event.target.closest('[data-item]');
    if (slot) onSelect(slot.getAttribute('data-item'));
  });
}

// Tab cycles focus through the hotspots in scene order; Enter activates the
// focused one; Escape closes dialogue; 1 and 2 select inventory items.
export function bindKeyboard(doc, hooks) {
  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      hooks.onEscape();
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      hooks.onTab(event.shiftKey ? -1 : 1);
      return;
    }
    if (event.key === 'Enter') {
      hooks.onEnter();
      return;
    }
    if (event.key === '1' || event.key === '2' || event.key === '3') {
      hooks.onNumber(Number(event.key));
    }
  });
}
