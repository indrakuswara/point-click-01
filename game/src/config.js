// The Keeper's Lamp — one scene, one goal: light the lamp before the ship
// reaches the rocks. All text, hotspot shapes and tuning live here so the
// rest of the game never hard-codes a line of story.

export const GAME_TITLE = "The Keeper's Lamp";
export const GAME_TAGLINE = 'A point-and-click story in one lighthouse room.';

export const HOTSPOTS = [
  {
    id: 'lamp',
    label: 'The Lamp',
    hint: 'The great brass lamp. It is dark and cold.',
    // Oval over the lamp glass in the SVG scene (viewBox 0 0 1280 720).
    shape: { x: 560, y: 120, w: 160, h: 210 },
  },
  {
    id: 'oilcan',
    label: 'Oil Can',
    hint: 'A dented oil can on the shelf.',
    shape: { x: 180, y: 300, w: 110, h: 90 },
  },
  {
    id: 'matches',
    label: 'Matchbox',
    hint: 'A box of matches on the desk.',
    shape: { x: 1010, y: 430, w: 110, h: 70 },
  },
  {
    id: 'window',
    label: 'The Window',
    hint: 'The sea window. A ship is out there.',
    shape: { x: 60, y: 60, w: 300, h: 200 },
  },
];

export const ITEMS = [
  {
    id: 'oil',
    name: 'Oil Can',
    blurb: 'Heavy, sloshing, half full of lamp oil.',
  },
  {
    id: 'matches',
    name: 'Matches',
    blurb: 'Dry matches. One strike each, if you are lucky.',
  },
];

// Mara the keeper speaks differently as the night goes on: she remembers
// what the player has already done.
export const DIALOGUE = {
  lampEmpty:
    'Mara: "The lamp is dry as a bone. No oil, no light — and that ship out there will not wait for morning."',
  lampNoOil:
    'Mara: "I need oil first. There is a can on the shelf, if my memory is worth anything."',
  lampFilled:
    'Mara: "Oil in, wick wet. Now a spark. The matchbox is on the desk — steady hands, Mara."',
  lampLit:
    'Mara: "There she burns! Hold steady, little flame. The ship can see us now."',
  lampLitAgain:
    'Mara: "The lamp is lit and the beam is turning. That is the whole job, and it is enough."',
  oilPicked:
    'Mara: "The oil can. Dented, faithful, half full. Just like every keeper before me."',
  oilUsed:
    'Mara: "Glug, glug. The lamp drinks it down. Now it only wants a spark."',
  oilWrong:
    'Mara: "Oil on the lamp, not on the floor. Careful — this is the only can I have."',
  matchesPicked:
    'Mara: "Matches. Dry, thank the stars. One strike is all a lamp ever asks for."',
  matchesUsed:
    'Mara: "One strike — and the wick catches! Light, at last, light!"',
  matchesWrong:
    'Mara: "Do not strike a match at nothing. The sea wind takes them faster than I can make them."',
  windowEarly:
    'Mara: "A ship, close to the rocks and blind in the dark. It is coming in on the tide, and the lamp is our only voice."',
  windowLit:
    'Mara: "Look — the ship is turning away from the rocks. It saw the light. It saw us."',
  windowWon:
    'Mara: "Safe. The ship is past the rocks and into open water. Another night kept, another crew alive."',
  generic:
    'Mara: "The night is short and the sea is not patient. Light the lamp."',
};

export const LOG_LINES = {
  start: 'Dusk. The lamp is dark. A ship is coming in on the tide.',
  oilPicked: 'Picked up the oil can.',
  matchesPicked: 'Picked up the matchbox.',
  oilUsed: 'Poured oil into the lamp. The wick is wet.',
  matchesUsed: 'Struck a match. The lamp is lit!',
  won: 'The beam sweeps the sea. The ship turns away from the rocks. The night is kept.',
};

export const WIN_TITLE = 'The light is lit — the ship is safe.';
export const WIN_TEXT =
  'The beam turns over the dark water, and the ship slides past the rocks into open water. Mara leans on the rail and smiles. Another night kept.';
