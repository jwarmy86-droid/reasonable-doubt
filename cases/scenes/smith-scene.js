// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for HM Advocate v. Madeleine Smith (cases/smith.js,
// id "smith-1857"). Framing: Jeri and Cass review the ARCHIVED scene record; the street is a reconstruction drawn from
// the 1857 Report. Every hotspot restates facts given in evidence at the trial (its `source` names the witness and the
// printed page of the Report) and points only at evidence that already exists in the case file. No new clues, no new
// testimony. Nothing here says that Madeleine Smith met L'Angelier that night or gave him anything: the record does not.
// The decoy is Cass's own tennis ball (brought from home), not anything in the record. Logic: src/scene.js.
const REPORT = "Report of the Trial of Madeleine Smith (1857), https://archive.org/stream/reportoftrialofm00smit/reportoftrialofm00smit_djvu.txt";
export default {
  caseId: "smith-1857",
  title: "Archived scene record: 7 Blythswood Square, Glasgow, 1857",
  note: "Jeri and Cass walk the corner of Blythswood Square and Mains Street as the trial evidence describes it. A reconstruction from the record; nothing here is new evidence.",
  background: "street_1890",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "The Smith house stood on the corner of Blythswood Square and Mains Street. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "bedroom-window", label: "Bedroom windows", x: 12, y: 38, w: 16, h: 34, finds: "declaration",
      source: REPORT + " - Charles O'Neill, the plan of the house (Report pp. 71-72); the declaration of 31 March 1857 (pp. 72-73)",
      text: "The architect's plan marks two sunk-floor windows on Mains Street 'Madeleine's bed-room', with iron gratings and stanchions; the glass is about six inches from the street. In her declaration she said the last time she saw L'Angelier, about three weeks before his death, she talked to him from this window and did not go out to him, and that there was no tapping at it on the Saturday or the Sunday night." },
    { id: "back-gate", label: "Back gate", x: 29, y: 48, w: 12, h: 26, finds: "haggart",
      source: REPORT + " - Christina Haggart (Report pp. 101-103)",
      text: "The house had a back door to an inner area that opened into a lane. The servant, Christina Haggart, said L'Angelier came to the back gate at night more than once, though she did 'not think more than three or four times', and that 'I did not see Miss Smith go out to him' (Report p. 101). On one night she described, some weeks before the arrest (perhaps about two months), Miss Smith asked her to open the back-door and stay in the kitchen a little 'because she was to see her friend', and she heard footsteps coming through the gate (p. 102). Of Sunday 22 March she said she left Miss Smith in the dining-room and did not see her that evening." },
    { id: "franklin-road", label: "Road to Franklin Place", x: 43, y: 28, w: 16, h: 40, finds: "jenkins-record",
      source: REPORT + " - the declaration (p. 72: L'Angelier 'lodged at 11, Franklin Place'); the landlady (pp. 29-34)",
      text: "L'Angelier lodged at 11 Franklin Place. His landlady said he went out about nine on Sunday 22 March and rang violently at about half-past two in the morning, very ill. She said she did not know who the lady was, or where she lived." },
    { id: "sauchiehall-corner", label: "Sauchiehall corner", x: 62, y: 40, w: 16, h: 30, finds: "register",
      source: REPORT + " - the chemist's assistant (pp. 79-80); Murdoch (pp. 78-79); the declaration (p. 73: the apothecary's shop in Sauchiehall Street)",
      text: "Two of the arsenic purchases, on 6 and 18 March, were made at Currie's, the chemist's in Sauchiehall Street, and entered in the poison register over the signature 'M. H. Smith'. The chemist's assistant agreed both purchases were made quite openly." },
    { id: "window-sill", label: "Window grating", x: 12, y: 74, w: 16, h: 16, finds: "envelopes", hidden: true,
      source: REPORT + " - O'Neill (p. 71: anything let fall inside the railings lands at the window sill); Haggart (p. 102: 'She said she would receive letters in at the window'); the Post Office comptroller and the Lord Justice-Clerk's charge (p. 293)",
      text: "O'Neill told the court that anything let fall inside these railings lands at the level of the sill and can be picked up by opening the window. Haggart said Miss Smith told her she would receive letters in at the window. The letters read at the trial were mostly undated. The Report summarises the Lord Justice-Clerk as saying that most of the letters, though not in their own envelopes, were of such a nature that the precise date mattered comparatively little, apart from the letters at the close, whose dates he said were sufficiently ascertained from their contents (p. 293)." },
    { id: "tennis-ball", label: "Cass's tennis ball", x: 45, y: 76, w: 14, h: 16, finds: null, hidden: true,
      decoy: "Cass's own tennis ball, which rolled out of Jeri's satchel. Cass is sure it cracks the whole archive open. It is just her ball. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the railings and follows a line no one else can see.",
    "Cass sneezes at the coal smoke, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... her own TENNIS BALL. Her tail goes wild.",
};
