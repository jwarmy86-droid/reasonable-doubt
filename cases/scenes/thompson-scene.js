// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for Rex v. Bywaters and Thompson
// (cases/thompson.js, id "thompson-1922"). Framing: Jeri and Cass review the ARCHIVED scene record; Belgrave Road, Ilford is
// a reconstruction from the evidence printed in Filson Young (ed.), Trial of Frederick Bywaters and Edith Thompson (1923,
// "C1"). Every hotspot restates trial evidence (its `source` names the witness and the printed page, plus or minus one) and
// points only at evidence that already exists in the case file. No new clues, no new testimony. The attack is named,
// never described; no injuries are mentioned. The letters are not quoted. The "archive" hotspots are documents from the
// court record laid out by Jeri; they are not claimed to have been found in the road. The decoy is Jeri's own tram ticket,
// not anything in the record. Logic: src/scene.js.
const C1 = "Filson Young (ed.), Trial of Frederick Bywaters and Edith Thompson, Notable British Trials (1923), https://archive.org/details/in.ernet.dli.2015.126770";
export default {
  caseId: "thompson-1922",
  title: "Archived scene record: Belgrave Road, Ilford, 1922",
  note: "Jeri and Cass walk the road as the witnesses and the police plan described it in court. A reconstruction from the record; nothing here is new evidence.",
  background: "street_1890",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "Just after midnight, 4 October 1922. A dark stretch of Belgrave Road, about 54 yards from 41 Kensington Gardens. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "pavement", label: "The pavement by the wall", x: 10, y: 46, w: 18, h: 30, finds: "help-sought",
      source: C1 + " - The constable's plan, p. 18 (54 yards from 41 Kensington Gardens); Dora Pittard, p. 18, and Percy Clevely, pp. 18-19; Dr Noel Maudsley, p. 20; the sergeant who arrived about 1 a.m., p. 21",
      text: "The police plan puts the spot 54 yards from the Thompsons' house. Dora Pittard met Edith running hard for help; Percy Clevely saw her run back ahead of them; she asked Dr Maudsley, 'Why did you not come sooner and save him?' The sergeant who arrived about 1 a.m. said the marks on her clothes fitted her having held her husband up." },
    { id: "webber-door", label: "Gate in De Vere Gardens", x: 64, y: 10, w: 14, h: 28, finds: "help-sought",
      source: C1 + " - the neighbour, p. 19 ('Oh, don't; oh, don't,' 'in a most piteous manner'; 'sobbing and running hard')",
      text: "A neighbour lived in De Vere Gardens. About 12.30 he heard a woman cry, 'Oh, don't; oh, don't,' in a most piteous manner, and went out. He saw Mrs Thompson 'sobbing and running hard'." },
    { id: "station-table", label: "Station table (archive)", x: 38, y: 40, w: 14, h: 26, finds: "statements-circumstances",
      source: C1 + " - the divisional detective inspector, cross-examination, pp. 40-41 ('The letters were on the table where we took the statement'); Edith Thompson, p. 87; editor's footnote, p. 87",
      text: "From the court record, not the road: Edith was kept at Ilford police station from noon on the 4th to the afternoon of the 5th, and the inspector said her letters lay on the table while she gave her statement. The editor noted 'considerable contradiction and obscurity' about how the statements were taken." },
    { id: "analyst-report", label: "Analyst's report (archive)", x: 82, y: 6, w: 14, h: 26, finds: "no-trace-found", hidden: true,
      source: C1 + " - Dr Bernard Spilsbury, pp. 43-44; John Webster, p. 42",
      text: "From the court record: after the exhumation, Dr Spilsbury found no glass and no scar, and agreed there was no trace 'of any poison ever having been given'. The analyst found only a little morphine, which the household's tincture of opium could explain." },
    { id: "paddington-note", label: "A note about the maid (archive)", x: 40, y: 72, w: 16, h: 20, finds: "next-day-plans", hidden: true,
      source: C1 + " - Edith Thompson, p. 86 (the maid from St Ives at Paddington); her sister, p. 105 (the maid arrived)",
      text: "From the court record: the Thompsons had arranged to meet a new maid from St Ives at Paddington on the 4th. Her sister said the maid did arrive the next day." },
    { id: "tram-ticket", label: "Jeri's tram ticket", x: 66, y: 74, w: 14, h: 18, finds: null, hidden: true,
      decoy: "Jeri's own tram ticket, dropped by the kerb. Cass growls at it as a prime suspect. It has an alibi: it was in Jeri's pocket all evening. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the pavement and follows a line no one else can see.",
    "Cass sneezes at the night air, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... Jeri's TRAM TICKET. Her tail goes wild.",
};
