// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for Commonwealth v. Webster (cases/webster.js,
// id "webster-1850"). Framing: Jeri and Cass, as the Chief Justice's clerk, walk through the ARCHIVED record of the
// Medical College, Boston, as the witnesses described it. Every hotspot restates the record (its `source` names it,
// from docs/CASES_RESEARCH.md section 18) and points only at evidence already in the case file. No new clues.
// The remains are never shown or described; the cellar and the furnace are not hotspots. The decoy is Jeri's own
// notebook, not anything in the record. Cass stays quiet. Logic: src/scene.js.
const W1 = "George Bemis (reporter), Report of the Case of John W. Webster (Boston, 1850), archive.org reportcasejohnw00courgoog";
export default {
  caseId: "webster-1850",
  title: "Archived scene record: the Medical College, Boston, 1849",
  note: "Jeri and Cass walk through the Medical College as the witnesses described it. A reconstruction from the record; nothing here is new evidence.",
  background: "parlour_victorian_b",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "November 1849: a college of lecture rooms and laboratories, and a janitor who knew every door. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "notice-board", label: "Notice board", x: 10, y: 10, w: 16, h: 26, finds: "reward-handbills",
      source: W1 + ", pp. 126, 133-134 (the $3,000 and $1,000 handbills; 'I disavow all claim, henceforth.')",
      text: "Reward handbills for $3,000 and $1,000 were issued in the search for Dr Parkman. The janitor later swore he disavowed all claim to them." },
    { id: "porters-lodge", label: "Janitor's lodge", x: 38, y: 50, w: 16, h: 28, finds: "inquest-turkey",
      source: W1 + ", pp. 111, 125-126 (the turkey order; the day changed between the inquest and the trial)",
      text: "The janitor's rooms. That week the professor gave him an order for a Thanksgiving turkey, the first gift he ever gave him. The day of it changed between the inquest and the trial, by the janitor's own admission." },
    { id: "window", label: "Window on the street", x: 66, y: 12, w: 18, h: 26, finds: "sightings-cross",
      source: W1 + ", pp. 262, 272-274, 476-478 (Mrs Hatch, Miss Rhoades, Mrs Greenough; 'not one of them testifies to having spoken to Dr. Parkman')",
      text: "Witnesses for the defence said they saw Dr Parkman in the streets that afternoon. On cross-examination none had spoken to him, and one only believed she had seen him." },
    { id: "dentist-case", label: "Dentist's case", x: 80, y: 56, w: 14, h: 24, finds: "keep-mould", hidden: true,
      source: W1 + ", pp. 80-87 (Dr Keep; Dr Noble: the label 'Dr. Parkman, Oct., 1846')",
      text: "From the record: Dr Keep's plaster models of the teeth he made in 1846. Mould no. 2 carries a handwritten label, 'Dr. Parkman, Oct., 1846', in his former assistant's hand." },
    { id: "notebook", label: "Jeri's notebook", x: 20, y: 74, w: 14, h: 18, finds: null, hidden: true,
      decoy: "Jeri's own notebook, left on a lecture bench. Cass sits beside it very seriously. It has an alibi: Jeri has carried it all day. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the floorboards and follows a line along the benches.",
    "Cass stops, looks back at Jeri, and tries the far corner.",
  ],
  decoyLine: "Cass's Sniff-Vision settles on... Jeri's NOTEBOOK. She sits beside it, very serious.",
};
