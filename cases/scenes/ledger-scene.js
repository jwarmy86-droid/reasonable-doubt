// SCENE (FICTION): optional pre-trial investigation for "The Ledger Killings" (cases/ledger.js, id "ledger-fiction").
// Original fiction, like the case. Every hotspot points at evidence that already exists in the case file; the scene adds
// no new facts to the trial, only a place where Jeri and Cass find the records. Logic: src/scene.js.
// Coordinates are percent of the scene stage (x, y = top-left corner). hidden: true = only Cass's Sniff-Vision reveals it.
export default {
  caseId: "ledger-fiction",
  title: "Greywater General: pharmacy office",
  note: "2 a.m., the night before the hearing. The lights are off; Jeri has a torch and Cass has her nose. (Fiction.)",
  background: "harrowmere_office",     // stage background key in assets/cast/manifest.json, drawn under a dark overlay
  sniffs: 2,
  decoyOnSniff: 1,               // the goofy flaw: on her first sniff Cass locks onto the sandwich before the real clue
  intro: "The pharmacy office smells of disinfectant and old paper. Tap anything that looks out of place, or let Cass sniff for what you cannot see.",
  hotspots: [
    { id: "badge-reader", label: "Door badge reader", x: 3, y: 26, w: 13, h: 22, finds: "badge-log",
      text: "The badge reader on the compounding suite door keeps a printed log. Jeri tears off the last strip." },
    { id: "release-bins", label: "Release Pack bins", x: 19, y: 60, w: 25, h: 24, finds: "register",
      text: "Sealed Release Packs wait in labelled bins, each one ticked off in a register on the shelf." },
    { id: "clipboard", label: "Clipboard on a hook", x: 46, y: 14, w: 15, h: 24, finds: "seal-sheet", hidden: true,
      text: "Behind the door, a clipboard of sealing sheets. The second-checker column is already signed, for weeks ahead." },
    { id: "machine", label: "Machine under a dust cover", x: 66, y: 52, w: 23, h: 30, finds: "encapsulator",
      text: "Under the cover: a capsule-filling machine, still warm. A booking sheet is taped to its side." },
    { id: "fax-tray", label: "Fax recycling tray", x: 78, y: 10, w: 18, h: 22, finds: "coating-note", hidden: true,
      text: "Crumpled in the recycling tray: a faxed copy of the pathologist's note about capsule coatings." },
    { id: "sandwich", label: "Half-eaten sandwich", x: 47, y: 64, w: 15, h: 20, finds: null, hidden: true,
      decoy: "A half-eaten cheese sandwich on a box of gloves. Cass is certain it is the key to the whole case. It is not." },
  ],
  sniffLines: [
    "Cass puts her nose to the floor and follows a trail no one else can see.",
    "Cass sneezes, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... a SANDWICH. Her tail goes wild.",
};
