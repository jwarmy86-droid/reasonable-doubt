// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for R v Myles Joyce (cases/maamtrasna.js,
// id "maamtrasna-1882"). Framing: Jeri and Cass walk through the ARCHIVED record of the Dublin courtroom of November
// 1882 as the newspaper reports, the Crown brief extracts and the official memorandum describe it (all reprinted in
// Harrington, 1884). Every hotspot restates the record (its `source` names it) and points only at evidence already in
// the case file. No new clues. The family's home is NOT a scene: the attack is never shown or described.
// The interpreter and the other officials appear by title only (standing rule). The decoy is Jeri's own notebook, not
// anything in the record. Cass stays quiet. Logic: src/scene.js.
const HARR = "Timothy Harrington MP, Impeachment of the Trials (Dublin, 1884; partisan author, reprinting the Freeman's Journal reports, Crown brief extracts and the official memorandum) - https://archive.org/details/maamtrasnamassac00harr";
export default {
  caseId: "maamtrasna-1882",
  title: "Archived scene record: the courtroom, Dublin, November 1882",
  note: "Jeri and Cass walk through the courtroom as the 1882 reports described it. A reconstruction from the record; nothing here is new evidence.",
  background: "night_street",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "Green Street, Dublin, November 1882. The trial is in English; the man in the dock speaks Irish. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "dock", label: "The dock", x: 10, y: 30, w: 18, h: 34, finds: "reporter-notes",
      source: HARR + " (Freeman's Journal, Appendix pp. 29, 34-35: 'he did not appear to have the slightest knowledge of the language in which his trial is being conducted')",
      text: "Myles Joyce stood here through a trial in a language he did not speak. The reporter wrote that he seemed to have only the vaguest notion of what was going on, until the verdict was put to him in Irish." },
    { id: "jury-box", label: "Jury box", x: 72, y: 20, w: 20, h: 30, finds: "jury-minutes",
      source: HARR + " (Introduction pp. iv-v; Appendix pp. 28-29, 35: juries out about 8, 12 and 6 minutes)",
      text: "Three juries sat here in turn. They were out for about 8, 12 and 6 minutes. The six minutes were for Myles Joyce." },
    { id: "crown-table", label: "Crown table", x: 36, y: 62, w: 18, h: 24, finds: "ten-or-twelve",
      source: HARR + " (pp. 20-21 and Appendix p. 38: the relatives and Philbin swore to ten; Casey's deposition said two more joined)",
      text: "The Crown's papers. The relatives and one approver swore to ten men; the other approver's deposition said twelve. The judge left it to the jury." },
    { id: "witness-table", label: "Witness table", x: 58, y: 58, w: 16, h: 26, finds: "younger-son-declaration",
      source: HARR + " (pp. 41-42: the boy was put up but not examined; his declaration of 18 August 1882)",
      text: "A young boy was brought up here and then not examined. In his declaration he had said he did not know any of the men who came in." },
    { id: "interpreter-chair", label: "Interpreter's chair", x: 30, y: 24, w: 12, h: 26, finds: "interpreter-roll", hidden: true,
      source: HARR + " (Freeman's Journal, Appendix p. 35: the interpreter was a constable)",
      text: "From the trial report: the one man carrying words between Irish and English in this room was a serving police constable." },
    { id: "notebook", label: "Jeri's notebook", x: 84, y: 70, w: 12, h: 18, finds: null, hidden: true,
      decoy: "Jeri's own notebook, left on the public bench. Cass sits beside it very seriously. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass walks the length of the benches, nose low, and stops by the dock.",
    "Cass looks back at Jeri, then tries the far side of the room.",
  ],
  decoyLine: "Cass's Sniff-Vision settles on... Jeri's NOTEBOOK. She sits beside it, very serious.",
};
