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
    id: 'rag',
    label: 'Cleaning Rag',
    hint: 'A grey rag hanging on a peg by the window.',
    shape: { x: 325, y: 350, w: 100, h: 120 },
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
  {
    id: 'rag',
    name: 'Cleaning Rag',
    blurb: 'Grey, stiff with salt, but it wipes soot clean.',
  },
];

// Mara the keeper speaks differently as the night goes on: she remembers
// what the player has already done.
export const DIALOGUE = {
  lampEmpty:
    'Mara: "The lamp is dry as a bone. No oil, no light — and that ship out there will not wait for morning."',
  lampSooty:
    'Mara: "Look at the glass — black with a winter of soot. No flame could shine through that. It needs a wipe first."',
  lampCleaned:
    'Mara: "Glass clear as a mountain spring. Now the lamp can drink oil — and then, a spark."',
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
  oilPickedAgain:
    'Mara: "Still half full, still faithful. The lamp is the thirsty one, not me."',
  oilUsed:
    'Mara: "Glug, glug. The lamp drinks it down. Now it only wants a spark."',
  oilWrong:
    'Mara: "Oil on the lamp, not on the floor. Careful — this is the only can I have."',
  matchesPicked:
    'Mara: "Matches. Dry, thank the stars. One strike is all a lamp ever asks for."',
  matchesPickedAgain:
    'Mara: "Dry as ever. I have struck a thousand of these, and every one of them mattered."',
  matchesUsed:
    'Mara: "One strike — and the wick catches! Light, at last, light!"',
  matchesWrong:
    'Mara: "Do not strike a match at nothing. The sea wind takes them faster than I can make them."',
  ragPicked:
    'Mara: "The rag. Grey, stiff with salt — but it has wiped a hundred winters of soot off this glass."',
  ragPickedAgain:
    'Mara: "Same rag, same soot. It knows the lamp better than I do."',
  ragUsed:
    'Mara: "There — the soot comes off in grey ribbons. The glass is clear. The lamp can breathe again."',
  ragWrong:
    'Mara: "A rag wipes glass, not wood or sea. Save it for the lamp."',
  windowEarly:
    'Mara: "A ship, close to the rocks and blind in the dark. It is coming in on the tide, and the lamp is our only voice."',
  windowNear:
    'Mara: "Closer now — I can see its bow wave. The tide is doing its worst and the lamp is still dark."',
  windowLit:
    'Mara: "Look — the ship is turning away from the rocks. It saw the light. It saw us."',
  windowWon:
    'Mara: "Safe. The ship is past the rocks and into open water. Another night kept, another crew alive."',
  generic:
    'Mara: "The night is short and the sea is not patient. Light the lamp."',
};

export const LOG_LINES = {
  start: 'Dusk. The lamp is dark. A ship is coming in on the tide.',
  ragPicked: 'Took the cleaning rag from its peg.',
  ragUsed: 'Wiped the soot from the lamp glass. It shines again.',
  oilPicked: 'Picked up the oil can.',
  matchesPicked: 'Picked up the matchbox.',
  oilUsed: 'Poured oil into the lamp. The wick is wet.',
  matchesUsed: 'Struck a match. The lamp is lit!',
  tideRise: 'The tide creeps in. The ship draws closer to the rocks.',
  won: 'The beam sweeps the sea. The ship turns away from the rocks. The night is kept.',
};

export const TIDE_LABELS = [
  'The tide is still out.',
  'The tide is coming in.',
  'The tide is rising — the ship is near the rocks.',
  'High tide! The ship is almost on the rocks!',
];

export const WIN_TITLE = 'The light is lit — the ship is safe.';
export const WIN_TEXT =
  'The beam turns over the dark water, and the ship slides past the rocks into open water. Mara leans on the rail and smiles. Another night kept.';
