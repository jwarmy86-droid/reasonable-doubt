// SCENE (FICTION): optional pre-inquest investigation for "The Verdict Machine" (cases/fiction3.js, id "harrowmere-3").
// Original fiction, like the case. Every hotspot points at evidence that already exists in the case file; the scene adds
// no new facts to the inquest, only a place where Jeri and Cass find the records. Logic: src/scene.js.
// Coordinates are percent of the scene stage (x, y = top-left corner). hidden: true = only Cass's Sniff-Vision reveals it.
export default {
  caseId: "harrowmere-3",
  title: "Harrowmere Council House: the empty chamber",
  note: "11 p.m., the night before the inquest. The Surety screen still glows red over the clerk's desk. (Fiction.)",
  background: "courtroom",       // the case's own stage background key, standing in for the council chamber under a dark overlay
  sniffs: 2,
  decoyOnSniff: 1,               // the goofy flaw: on her first sniff Cass faces down a cardboard owl before the real clue
  intro: "The city has a number for everyone in this building. Jeri wants records instead. Tap anything that looks out of place, or let Cass sniff for what you cannot see.",
  hotspots: [
    { id: "side-door", label: "Side door card reader", x: 3, y: 30, w: 12, h: 22, finds: "door-log",
      text: "The side door's reader keeps a log of every card after hours. Jeri prints the night of 3 March." },
    { id: "agenda", label: "Papers on the front bench", x: 18, y: 64, w: 22, h: 22, finds: "council-agenda",
      text: "An agenda for 5 March, still on the bench. Item 4 has been circled in pencil." },
    { id: "dais-seat", label: "Councillor's seat on the dais", x: 42, y: 36, w: 16, h: 18, finds: "dray-diary", hidden: true,
      text: "Slipped down behind the seat cushion, a desk diary. The next morning's page has an appointment, and a line underlined twice." },
    { id: "shredder", label: "Shredder bin", x: 64, y: 14, w: 17, h: 22, finds: "pell-history", hidden: true,
      text: "Half a printout survived the shredder: a score history, a manual entry at 06:10 on 4 March, and an administrator login." },
    { id: "cloakroom", label: "Cloakroom hatch", x: 84, y: 44, w: 13, h: 26, finds: "button-match",
      text: "One grey overcoat still hangs behind the cloakroom hatch. Jeri checks the cuffs, then the ticket." },
    { id: "owl", label: "Cardboard Surety owl", x: 63, y: 64, w: 16, h: 22, finds: null, hidden: true,
      decoy: "A life-size cardboard cut-out of Surety's smiling mascot owl. Cass has decided it is the mastermind. It is cardboard." },
  ],
  sniffLines: [
    "Cass puts her nose to the floorboards and follows a trail no one else can see.",
    "Cass sneezes at the dust, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... a cardboard OWL. She stares it down, hackles up, until it loses.",
};
