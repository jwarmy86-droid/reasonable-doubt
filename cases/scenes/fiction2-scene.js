// SCENE (FICTION): optional pre-trial investigation for "The Second Gavel" (cases/fiction2.js, id "harrowmere-2").
// Original fiction, like the case. Every hotspot points at evidence that already exists in the case file; the scene adds
// no new facts to the trial, only a place where Jeri and Cass find the records. Logic: src/scene.js.
// Coordinates are percent of the scene stage (x, y = top-left corner). hidden: true = only Cass's Sniff-Vision reveals it.
export default {
  caseId: "harrowmere-2",
  title: "Greywater General: the third-floor pharmacy",
  note: "Midnight, the night before the defense opens. The court has granted Jeri one look at the sealing room; the strip lights hum. (Fiction.)",
  background: "ledger_city",     // stage background key in assets/cast/manifest.json, drawn under a dark overlay
  sniffs: 2,
  decoyOnSniff: 1,               // the goofy flaw: on her first sniff Cass declares war on a mop before the real clue
  intro: "Everyone in Harrowmere is sure who did this. Certainty is not evidence. Tap anything that looks out of place, or let Cass sniff for what you cannot see.",
  hotspots: [
    { id: "staff-door", label: "Staff door badge reader", x: 3, y: 28, w: 13, h: 22, finds: "badge-dead",
      text: "The staff door keeps a log of every card that tries it, rejected ones too. Jeri prints the page for Corin Hale's old card." },
    { id: "order-book", label: "Order book on the counter", x: 20, y: 62, w: 22, h: 22, finds: "coating-order",
      text: "The pharmacy order book lies open. One June line orders a capsule coating, on an account Jeri copies down carefully." },
    { id: "sealer-tray", label: "Printer tray under the blister sealer", x: 44, y: 50, w: 20, h: 30, finds: "sealer-log", hidden: true,
      text: "Wedged under the sealing machine, its override printout. Three late-night entries, all under the same login." },
    { id: "staff-terminal", label: "Staff network terminal", x: 68, y: 56, w: 22, h: 26, finds: "upload-route",
      text: "A terminal on the hospital's staff network. The network address on its sticker matches the one in the broadcast upload record." },
    { id: "box-file", label: "Box file on the top shelf", x: 74, y: 10, w: 20, h: 24, finds: "venn-record", hidden: true,
      text: "Pushed behind the stock ledgers, a box file of Venn trial papers. A page of testimony is folded down at one name." },
    { id: "mop", label: "Mop in a bucket", x: 46, y: 12, w: 15, h: 24, finds: null, hidden: true,
      decoy: "A wet mop in a squeaky bucket. Cass is certain it is a suspect and barks for a full confession. The mop has nothing to say." },
  ],
  sniffLines: [
    "Cass puts her nose to the lino and follows a trail no one else can see.",
    "Cass sneezes at the disinfectant, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... a MOP. She growls at it, very bravely.",
};
