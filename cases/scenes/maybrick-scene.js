// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for R v. Florence Maybrick (cases/maybrick.js,
// id "maybrick-1889"). Framing: Jeri and Cass review the ARCHIVED scene record; Battlecrease House is a reconstruction
// from the evidence printed in H. B. Irving (ed.), Trial of Mrs Maybrick (1912, "C1"). Every hotspot restates trial
// evidence (its `source` names the witness and the printed page, plus or minus one) and points only at evidence that
// already exists in the case file. No new clues, no new testimony. Mr Maybrick's illness is named, never described.
// The game does not say Florence Maybrick was guilty or innocent.
// The decoy is Cass's own squeaky duck (brought from home), not anything in the record. Logic: src/scene.js.
const C1 = "H. B. Irving (ed.), Trial of Mrs Maybrick, Notable British Trials (1912), https://archive.org/details/cihm_75137";
export default {
  caseId: "maybrick-1889",
  title: "Archived scene record: Battlecrease House, Aigburth, Liverpool, 1889",
  note: "Jeri and Cass walk through the Maybricks' home as the servants and the family described it in court. A reconstruction from the record; nothing here is new evidence.",
  background: "parlour_victorian",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "May 1889. James Maybrick, a cotton broker, was ill at home for about two weeks before he died on the 11th. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "front-door", label: "Hall (letter to post)", x: 62, y: 42, w: 12, h: 34, finds: "yapp-reasons",
      source: C1 + " - the children's nurse, pp. 66-71 (handed the letter to post on Wednesday 8 May; 'I did not post it'; the dirt and the 'clean envelope')",
      text: "On Wednesday 8 May Mrs Maybrick gave the children's nurse a letter to post. The nurse did not post it: she opened it and gave it to her husband's brother. On the stand she said it had fallen in the dirt, and also that she opened it 'to put it in a clean envelope'." },
    { id: "sick-room", label: "The sick-room", x: 12, y: 4, w: 14, h: 28, finds: "humphreys-diagnoses",
      source: C1 + " - Dr R. Humphreys, pp. 88-92 and 98",
      text: "Dr Humphreys attended Mr Maybrick here in his last weeks. Along the way he called it 'chronic dyspeptic' and 'congestion of the stomach', and on 8 May he formed 'a hopeful prognosis'. Asked later whether the symptoms pointed to arsenic, he said they were 'consistent, taking the symptoms collectively'." },
    { id: "kitchen-sill", label: "Kitchen window sill", x: 12, y: 40, w: 14, h: 34, finds: "cook-sill",
      source: C1 + " - the cook, p. 79",
      text: "The cook said 'no fly-papers had been used in the house', and then that in October she found about half a dozen fly-papers on this window sill in the kitchen." },
    { id: "pantry-tray", label: "Pantry tray", x: 82, y: 22, w: 14, h: 32, finds: "inquest-line", hidden: true,
      source: C1 + " - the housemaid, pp. 75-76 ('In the butler's pantry'; 'Behind a tray'; 'About five or six'; burned in the kitchen)",
      text: "The housemaid had charge of the pantry. A few days before Mr Maybrick died she found five or six fly-papers behind a tray here ('I think they had been there a good bit') and burned them in the kitchen. She agreed she had not mentioned it at the inquest or before the magistrates." },
    { id: "washstand-drawer", label: "Washstand drawer", x: 28, y: 12, w: 12, h: 24, finds: "pill-box", hidden: true,
      source: C1 + " - the dead man's brother recalled, p. 226 (found it in the drawer of the washstand of the bedroom); the label as read to the court, p. 226",
      text: "His brother found a pill box in the drawer of the washstand in the bedroom, a week or two after the death, and kept it until 1 August. Its label: 'Taylor Brothers... Norfolk, Virginia', 'Iron, quinine, and arsenic', 'Mr. Maybrick'." },
    { id: "squeaky-duck", label: "Cass's squeaky duck", x: 44, y: 74, w: 14, h: 18, finds: null, hidden: true,
      decoy: "Cass's own squeaky rubber duck, smuggled in under Jeri's coat. Cass presents it like a star witness. It squeaks. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the floorboards and follows a line no one else can see.",
    "Cass sneezes at the dust, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... her own SQUEAKY DUCK. Her tail goes wild.",
};
