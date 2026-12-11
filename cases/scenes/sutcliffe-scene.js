// SCENE (REAL CASE, DRAFT): optional "Investigate the scene" for the Investigator role of R v Sutcliffe
// (cases/sutcliffe-investigator.js, id "sutcliffe-1981-file"). Framing: Jeri and Cass in the ARCHIVE ROOM of the
// review of the police inquiry. DOCUMENTS ONLY: no crime scene, no place where any woman was attacked, no weapon.
// Every hotspot restates the record (its `source`) and points only at evidence already in the case file.
// The decoy is Jeri's own tea mug, not anything in the record. Logic: src/scene.js.
const HN = "Hansard, House of Lords, 19 January 1982 (the Home Secretary's statement on the review)";
const BY = "The review report, December 1981 (Home Office FOI 1941)";
export default {
  caseId: "sutcliffe-1981-file",
  title: "Archived scene record: the review's archive room, 1981",
  note: "Jeri and Cass go through the boxes the review gathered: interview records, the card index, bank papers, letters and a tape. A reconstruction from the record; nothing here is new evidence, and no crime scene is shown.",
  background: "interview_room",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "1981, the review's archive room. Only documents are here. Tap what the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "index-drawers", label: "Card-index drawers", x: 8, y: 22, w: 18, h: 44, finds: "card-index",
      source: HN + " - 'the major incident room which became overloaded with unprocessed information'",
      text: "Drawer after drawer of handwritten cards from the incident room. The review found the room overloaded with unprocessed information." },
    { id: "interview-folders", label: "Interview records", x: 32, y: 50, w: 16, h: 28, finds: "nine-interviews",
      source: BY + " (nine interviews recorded, paras 31-71); " + HN + " - 'There were nine interviews', said in the debate by an opposition peer; 'he should have been arrested earlier, on the facts associated with his various police interviews'",
      text: "A stack of interview records with the same name on each. Nine interviews, never laid side by side." },
    { id: "tape-box", label: "Letters and tape", x: 54, y: 50, w: 14, h: 26, finds: "hoax-tape",
      source: HN + " - 'excessive credence was given to the letters and tape'",
      text: "Copies of the hoax letters and a cassette in an evidence box. The review found they were given excessive credence." },
    { id: "bank-papers", label: "Bank papers", x: 76, y: 10, w: 16, h: 30, finds: "five-pound-note", hidden: true,
      source: "Review report, December 1981, paras 30-32 and 67-71 - new notes from Midland Bank branches in Manningham, Shipley and Bingley; nearly 8,000 listed for interview, later narrowed to 241; he was interviewed in it",
      text: "A folder from the £5 note inquiry: bank branches, firms, and long lists of men interviewed. One name on the lists is the defendant's." },
    { id: "mug", label: "Jeri's mug", x: 40, y: 82, w: 12, h: 12, finds: null, hidden: true,
      decoy: "Jeri's own tea mug, gone cold on the archive table. Cass noses it, then sits. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass works quietly along the shelves.",
    "Cass stops at a box, looks back at Jeri, and waits.",
  ],
  decoyLine: "Cass's Sniff-Vision settles first on Jeri's mug.",
};
