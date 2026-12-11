// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for State v. Leo Frank (cases/frank.js,
// id "frank-1913"). Framing: Jeri and Cass walk through the ARCHIVED record of the National Pencil Company factory,
// Atlanta, as witnesses and the Governor's clemency decision of 1915 described it. Every hotspot restates
// the record (its `source` names it) and points only at evidence already in the case file. No new clues.
// Mary Phagan is never described; the basement is named only as the place the notes were found. The decoy is
// Jeri's own notebook, not anything in the record. Cass stays quiet. Logic: src/scene.js.
const SLATON = "The Governor of Georgia, clemency decision, 1915 (as reproduced by Famous Trials) - https://famous-trials.com/leo-frank/35-clemencydecision";
const NOTES = "Famous Trials, notes on the murder notes (excerpts of the Governor's order and the Kansas City Star, 17 January 1915) - https://www.famous-trials.com/leo-frank/36-notes";
export default {
  caseId: "frank-1913",
  title: "Archived scene record: the National Pencil Company, Atlanta, 1913",
  note: "Jeri and Cass walk through the pencil factory as witnesses and the Governor's review described it. A reconstruction from the record; nothing here is new evidence.",
  background: "night_street",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "Saturday, 26 April 1913: a holiday, and the factory almost empty. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "office-clock", label: "Office clock", x: 12, y: 8, w: 14, h: 26, finds: "stover-clock",
      source: SLATON + " (Monteen Stover 'came into Frank's office at 12.04 and remained until 12.10'); George Epps, trial excerpts, Famous Trials (off the streetcar at 12:07)",
      text: "Monteen Stover waited in the superintendent's office for her pay from about 12:05 to 12:10, by this clock, and did not see him. Mary Phagan's companion on the streetcar said they got off near the factory at 12:07." },
    { id: "basement-papers", label: "Basement paper pile", x: 40, y: 56, w: 16, h: 26, finds: "notes-paper",
      source: NOTES + " (the order-blank carbon with the name 'Becker'; such paper common in the basement; a scratch pad near the notes)",
      text: "Old order blanks were sent down here to be burned. One of the two notes was written on such a carbon, bearing the name of a man who left in 1912. Witnesses said this paper and pencils were common in the basement." },
    { id: "metal-room", label: "Metal room lathe", x: 70, y: 30, w: 16, h: 26, finds: "lathe-hair",
      source: SLATON + " ('Dr. Harris compared Mary Phagan's hair with that on the lathe under a microscope'; 'under the impression it was not')",
      text: "The prosecution said hair found on this lathe placed the crime on this floor. The state's own biologist compared it under a microscope and was under the impression it was not hers, though he could not be certain." },
    { id: "elevator-shaft", label: "Elevator shaft", x: 86, y: 52, w: 12, h: 30, finds: "elevator-shaft", hidden: true,
      source: SLATON + " (the shaft found undisturbed; crushed when the elevator next ran, 'demonstrating that the elevator had not been used since Conley had been there')",
      text: "From the Governor's review: what Jim Conley said he had left at the bottom of this shaft was found undisturbed, and the elevator crushed it when it next ran, on the Monday. The Governor concluded the elevator had not been used since Conley was there." },
    { id: "notebook", label: "Jeri's notebook", x: 22, y: 74, w: 14, h: 18, finds: null, hidden: true,
      decoy: "Jeri's own notebook, dropped by the stairs. Cass sits beside it very seriously. It has an alibi: Jeri has carried it all day. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the floorboards and follows a line along the wall.",
    "Cass stops, looks back at Jeri, and tries the far corner.",
  ],
  decoyLine: "Cass's Sniff-Vision settles on... Jeri's NOTEBOOK. She sits beside it, very serious.",
};
