// The Keeper's Lamp — the dialogue box at the bottom of the screen. One
// line at a time, Mara speaking, with a close button. Showing a line is
// the game's only way to answer a click, so it must never fail silently.

export function showDialogue(box, text) {
  box.textContent = text;
  box.classList.add('open');
  box.setAttribute('aria-live', 'polite');
}

export function hideDialogue(box) {
  box.classList.remove('open');
  box.textContent = '';
}

export function dialogueOpen(box) {
  return box.classList.contains('open');
}
