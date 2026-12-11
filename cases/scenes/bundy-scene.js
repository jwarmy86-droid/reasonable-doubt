// SCENE (REAL CASE, DRAFT): optional "Investigate the scene" for the Investigator role of State of Florida v. Bundy
// (cases/bundy-investigator.js, id "bundy-1979-file"). Framing: Jeri and Cass review the ARCHIVED file outside the
// house and in the evidence box; a reconstruction from the 1984 opinion (455 So. 2d 330). Every hotspot restates the
// record (its `source`) and points only at evidence already in the case file. No new clues, no new testimony.
// SENSITIVITY: no gore, no description of what happened inside; the women's rooms are never hotspots and the house's
// interior is not shown; only the front door (where the returning student saw a man leave) and archive documents.
// The decoy is Jeri's own notebook, not anything in the record. Logic: src/scene.js.
const OP = "Bundy v. State, 455 So. 2d 330 (Fla. 1984), https://www.hallapproved.com/fl/cases/supreme/1984/1719324";
export default {
  caseId: "bundy-1979-file",
  title: "Archived scene record: Tallahassee, January 1978",
  note: "Jeri and Cass go through the archived police file, standing outside the house and at the evidence box. A reconstruction from the court record; nothing here is new evidence.",
  background: "interview_room",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "Tallahassee, January 1978, as the file records it. Only the front door and the archive box are part of this review. Tap what the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "front-door", label: "Front door", x: 10, y: 26, w: 16, h: 40, finds: "first-description",
      source: OP + " - the man 'held a club in his right hand, had his left hand on the doorknob'; 'One of the officers dispatched to the scene took a description of the intruder'",
      text: "At about 3 a.m. a returning student saw a man here at the front door, holding a club, his hand on the doorknob. She saw his right profile for a few seconds. One of the officers sent to the house took her description that night." },
    { id: "tape-box", label: "Audio tape (archive)", x: 34, y: 52, w: 14, h: 26, finds: "hypnosis-session",
      source: OP + " - hypnosis on 23 January 1978, recorded 'only on audio-tape'",
      text: "From the archive box, not the house: the audio tape of the hypnosis session of 23 January 1978. There is no video." },
    { id: "lab-folder", label: "Lab report (archive)", x: 54, y: 52, w: 14, h: 26, finds: "hair-evidence",
      source: OP + " - hairs 'had the same characteristics as' his 'and could have come from him'",
      text: "From the archive box: the hair examiner's conclusion that hairs found in a stocking in the Dunwoody Street apartment had the same characteristics as the defendant's and 'could have come from him'." },
    { id: "street-map", label: "Street map (archive)", x: 76, y: 8, w: 16, h: 30, finds: "joinder-ruling", hidden: true,
      source: OP + " - the crimes 'occurred within a few blocks of each other and within the space of a couple of hours'",
      text: "A street map from the file. The duplex apartment on Dunwoody Street, where a woman was attacked later that night and survived, is within a few blocks of here." },
    { id: "notebook", label: "Jeri's notebook", x: 40, y: 82, w: 14, h: 14, finds: null, hidden: true,
      decoy: "Jeri's own notebook, set down on the archive box. Cass noses it, then sits. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass works quietly along the edge of the archive box.",
    "Cass lifts her head, listens, and points.",
  ],
  decoyLine: "Cass's Sniff-Vision settles first on Jeri's notebook.",
};
