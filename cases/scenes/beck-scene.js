// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for Regina v. Adolf Beck (cases/beck.js,
// id "beck-1896"). Framing: Jeri and Cass review the ARCHIVED scene record; Beck's rooms at 139 Victoria Street,
// Westminster, are a reconstruction from the evidence printed in E. R. Watson (ed.), Adolf Beck (1877-1904), Notable
// British Trials (1924, "W1"). Every hotspot restates trial evidence (its `source` names the witness and the printed
// page, by OCR, plus or minus one) and points only at evidence that already exists in the case file. No new clues, no
// new testimony. Items marked "(archive)" are documents from the court record laid out by Jeri; they are not claimed to
// have been found in the rooms. The decoy is Jeri's own umbrella, not anything in the record. Logic: src/scene.js.
const W1 = "Watson (ed.), Adolf Beck (1877-1904), Notable British Trials 1924, https://archive.org/details/adolfbeck187719000beck";
export default {
  caseId: "beck-1896",
  title: "Archived scene record: 139 Victoria Street, Westminster, 1895",
  note: "Jeri and Cass walk through Adolf Beck's rooms as the constable described them in court. A reconstruction from the record; nothing here is new evidence.",
  background: "parlour_victorian",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "16 December 1895. Adolf Beck has just been detained, and the constable has the keys to his rooms. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "wardrobe", label: "Wardrobe", x: 4, y: 10, w: 14, h: 40, finds: "wardrobe",
      source: W1 + " - The constable, p. 143 (six or seven suits, a black frock-coat, new patent boots never worn); the tailor, pp. 150-151; the chambermaid, pp. 151-152",
      text: "The constable found six or seven suits, a black frock-coat, two overcoats and a new pair of patent boots that had never been worn. Beck's tailor said he had never seen him in a white waistcoat until he made dress waistcoats in September 1895; the hotel chambermaid never saw him wear white spats." },
    { id: "pocket-book", label: "Pocket-book", x: 30, y: 52, w: 12, h: 22, finds: "search",
      source: W1 + " - The constable, pp. 142-144 ('I found no promissory note or bill form'; 'no single article of property')",
      text: "Found on Beck when he was searched, then laid out here by Jeri: a brown leather pocket-book with the initials 'A. B.', two banknotes and some visiting cards. In the pocket-book and the rooms the constable found no entry of the name and address of any of the women, no cheque and no bill form, and no article of their property was ever traced to Beck." },
    { id: "window", label: "Window on Victoria Street", x: 54, y: 6, w: 14, h: 34, finds: "identifications",
      source: W1 + " - Leading Dates, p. 109 (16 December 1895); the constable, pp. 142, 144",
      text: "On 16 December 1895 a woman who had been robbed saw Beck in Victoria Street and accused him. At the police station about fifteen or sixteen women looked at him; ten swore to him, three said they could not see the man there, and another did not think he was the man." },
    { id: "evening-paper", label: "Evening paper (archive)", x: 74, y: 52, w: 14, h: 22, finds: "scar-record",
      source: W1 + " - Mrs B., pp. 134-135 (the Evening News; 'I do not see it now'); the warder, p. 149",
      text: "From the court record, not the rooms: Mrs B. came forward after reading in the Evening News about a man with a scar. She had not mentioned the mark to the police or the magistrate. In court she said 'I do not see it now', and the prison warder could not call Beck's mark a scar." },
    { id: "exhibits-folder", label: "1877 exhibits (archive)", x: 84, y: 10, w: 12, h: 30, finds: "smith-exhibits", hidden: true,
      source: W1 + " - Gurrin's report of 29 January 1896, p. 196 ('in the self-same handwriting'); the ruling, pp. 148-149; Colonel Harris, p. 153",
      text: "From the court record, not the rooms: Gurrin's own report says the 1877 papers of 'Smith, alias Willoughby' are in the self-same handwriting as the 1895 cheques. Witnesses knew Beck in Peru in those years. The judge kept the question from the jury." },
    { id: "umbrella", label: "Jeri's umbrella", x: 42, y: 78, w: 14, h: 16, finds: null, hidden: true,
      decoy: "A silver-topped umbrella, Jeri's own, leaning by the door. Cass is sure it is a clue. It is Jeri's umbrella. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass noses along the hem of a frock-coat and sneezes at the starch.",
    "Cass sniffs the writing table, then the door, then looks very serious.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... Jeri's UMBRELLA. Her tail goes wild.",
};
