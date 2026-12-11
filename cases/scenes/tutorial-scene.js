// SCENE (FICTION): optional guided investigation for the tutorial case (cases/tutorial.js, id "tutorial-0").
// Three visible spots, one hidden spot only Sniff-Vision reveals (it finds the locked gate book, the same record
// Fetch would find in court), and the goofy decoy. Logic: src/scene.js; coach marks: src/tutorial.js.
// Coordinates are percent of the scene stage (x, y = top-left corner).
export default {
  caseId: "tutorial-0",
  title: "Blackwater Street Courthouse: the evidence room",
  note: "An hour before the hearing. One bulb, one torch, one dog. (Fiction.)",
  background: "courtroom",
  sniffs: 1,
  decoyOnSniff: 1,
  intro: "Shelves, a desk, a notice board, and a door to the porter's lodge. Tap a marked spot to search it, or let Cass sniff for what you cannot see.",
  hotspots: [
    { id: "shelf", label: "Empty shelf 14", x: 4, y: 18, w: 22, h: 34, finds: "shelf-photo",
      text: "A clean rectangle in the dust where box 14 stood. Jeri takes a photograph. Cass adds a paw print." },
    { id: "desk", label: "Archivist's desk", x: 34, y: 56, w: 26, h: 28, finds: "release-slip",
      text: "Under the lamp, the carbon copy of the release slip: 'T. Asher', the judge's stamp, 9:15 p.m." },
    { id: "rota", label: "Duty rota board", x: 70, y: 12, w: 24, h: 28, finds: "duty-rota",
      text: "Pinned to the board: Tuesday's night rota. Asher's shift ended at half past eight." },
    { id: "lodge", label: "Porter's lodge hatch", x: 68, y: 56, w: 26, h: 30, finds: "gate-book", hidden: true,
      text: "Through the hatch, on the porter's shelf: the gate book. Every arrival and departure after dark." },
    { id: "biscuits", label: "Tin of biscuits", x: 34, y: 16, w: 18, h: 24, finds: null, hidden: true,
      decoy: "A tin of shortbread on the filing cabinet. Cass is certain it is the key to the whole case. It is not. (She may have one.)" },
  ],
  sniffLines: ["Cass puts her nose to the floor and follows a trail no one else can see."],
  decoyLine: "Cass's Sniff-Vision locks on... a BISCUIT TIN. Her tail goes wild.",
};
