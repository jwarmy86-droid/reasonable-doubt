// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for R v Adelaide Bartlett (cases/bartlett.js,
// id "bartlett-1886"). Framing: Jeri and Cass, as juniors for the defence, walk the ARCHIVED record through the streets
// of Pimlico and Putney, January 1886. Every hotspot restates the record (its `source` names it, from
// docs/CASES_RESEARCH.md section 20) and points only at evidence already in the case file. No new clues.
// The lodgings' rooms are not a hotspot: no bedside scene, no medical examination, nothing given to anyone. The chemist's
// register and the bookseller's book are invented props, labelled so. The decoy is Jeri's own umbrella, not anything in
// the record. Cass stays quiet. Logic: src/scene.js.
const B1 = "Edward Beal (ed.), The Trial of Adelaide Bartlett for Murder (London, 1886), archive.org trialadelaideba00bealgoog";
export default {
  caseId: "bartlett-1886",
  title: "Archived scene record: Pimlico and Putney, January 1886",
  note: "Jeri and Cass walk the streets the witnesses described. A reconstruction from the record; nothing here is new evidence.",
  background: "street_1890_alley",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "January 1886: gaslit streets, a doctor's door, chemists' counters. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "doctor-door", label: "Doctor's door", x: 8, y: 14, w: 16, h: 30, finds: "leach-mouth",
      source: B1 + ", p. 138 (Dr Alfred Leach: 'The mouth had no odour whatever.')",
      text: "The attending doctor's door. Dr Leach told the court that when he examined the mouth, 'The mouth had no odour whatever.'" },
    { id: "bookseller", label: "Bookseller's window", x: 36, y: 12, w: 18, h: 26, finds: "stevenson-precedent",
      source: B1 + ", p. 209 (Dr Thomas Stevenson, cross-examined: 'I know of none.')",
      text: "A toxicology book open in a bookseller's window (an invented prop). The Crown's analyst, asked for any recorded case of murder by liquid chloroform, answered: 'I know of none.'" },
    { id: "laboratory", label: "Analyst's laboratory", x: 66, y: 12, w: 18, h: 28, finds: "stevenson-cross",
      source: B1 + ", pp. 220-221 (Dr Stevenson on cross-examination: 'delicate'; 'an operation which would often fail, and might often succeed')",
      text: "The Home Office analyst's laboratory. On cross-examination he called pouring liquid chloroform down a sleeping man's throat 'delicate', an operation that 'would often fail, and might often succeed'." },
    { id: "chemist", label: "Chemist's counter", x: 40, y: 56, w: 18, h: 26, finds: "poison-register", hidden: true,
      source: B1 + ", pp. 72-74 (the minister: three shops, four bottles, 'For taking out grease stains.')",
      text: "A reconstructed poison register (an invented prop). On his own evidence the minister bought chloroform at three shops, and told one chemist it was 'For taking out grease stains.'" },
    { id: "court-steps", label: "Court-house steps", x: 76, y: 56, w: 16, h: 28, finds: "green-note", hidden: true,
      source: B1 + ", pp. 130-131 (Dr Green's deposition: 'I noticed the pharynx was quite natural, and the upper part of the oesophagus.')",
      text: "Depositions taken before the trial were read to the jury. Dr Green's said the pharynx and the upper gullet were 'quite natural'." },
    { id: "umbrella", label: "Jeri's umbrella", x: 12, y: 70, w: 14, h: 20, finds: null, hidden: true,
      decoy: "Jeri's own umbrella, propped against a lamp-post. Cass sits beside it very seriously. It has an alibi: it has been raining since noon. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the wet pavement and follows a line along the shopfronts.",
    "Cass stops, looks back at Jeri, and tries the far side of the street.",
  ],
  decoyLine: "Cass's Sniff-Vision settles on... Jeri's UMBRELLA. She sits beside it, very serious.",
};
