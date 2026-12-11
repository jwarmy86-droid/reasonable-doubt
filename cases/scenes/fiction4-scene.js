// SCENE (FICTION): optional pre-trial investigation for "The Cold Room" (cases/fiction4.js, id "harrowmere-4").
// Original fiction, like the case. Every hotspot points at evidence that already exists in the case file; the scene adds
// no new facts to the trial, only a place where Jeri and Cass find the records. Logic: src/scene.js.
// Coordinates are percent of the scene stage (x, y = top-left corner). hidden: true = only Cass's Sniff-Vision reveals it.
export default {
  caseId: "harrowmere-4",
  title: "Kestrel Quay: the night desk and the Cold Room",
  note: "Midnight, a week after the shutdown. The vault door stands open on a forced lock; the servers hum in the dark. (Fiction.)",
  background: "night_street",    // the case's night backdrop standing in for the quay building under a dark overlay
  sniffs: 2,
  decoyOnSniff: 1,               // the goofy flaw: on her first sniff Cass faces down a robot vacuum before the real clue
  intro: "The machine is switched off, but the building still remembers everything. Tap anything that looks out of place, or let Cass sniff for what you cannot see.",
  hotspots: [
    { id: "vault-door", label: "Cold Room door panel", x: 3, y: 28, w: 14, h: 30, finds: "vault-log",
      text: "The vault door's panel keeps its own log: every card, and every command sent to it. Jeri prints the night of 9 June." },
    { id: "floor-tile", label: "Loose raised-floor tile", x: 24, y: 30, w: 14, h: 18, finds: "rook-notes", hidden: true,
      text: "Under a floor tile that does not sit flat, a single notebook page, folded twice. Somebody wrote this down on purpose." },
    { id: "console", label: "Security console key slot", x: 20, y: 60, w: 20, h: 22, finds: "override-key",
      text: "The console's key slot logs every key turned in it. Beside it, the key register, with one line never signed back." },
    { id: "exchange", label: "Phone exchange cabinet", x: 44, y: 14, w: 16, h: 24, finds: "phone-log", hidden: true,
      text: "Behind a panel marked TELECOMS, the internal exchange printer. Taped to the cabinet, the viewing room's sign-in sheet." },
    { id: "vacuum", label: "Robot vacuum", x: 62, y: 64, w: 16, h: 20, finds: null, hidden: true,
      decoy: "A round robot vacuum, bumping patiently into the skirting board. Cass has decided it is the culprit. It is a vacuum cleaner." },
    { id: "wand-cradle", label: "Patrol wand cradle", x: 84, y: 40, w: 13, h: 24, finds: "patrol-wand",
      text: "Mr Ash's patrol wand sits in its charging cradle. Jeri downloads the night's checkpoints." },
  ],
  sniffLines: [
    "Cass puts her nose to the cold floor and follows a trail no one else can see.",
    "Cass sneezes at the server dust, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... a robot VACUUM. She growls at it until it reverses into a corner and gives up.",
};
