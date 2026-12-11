// THE COLD ROOM, ADULT PASS (version 2, FICTION). Imported by cases/fiction4.js as `adult`, `diagrams`, `exhibits`.
// EVERYTHING HERE IS INVENTED. There is no real record: the "Medical Examiner's report", "police scene report" and
// other documents cited as sources are fictional documents written for this game, in the documentary register of the
// real-case adult records. Every passage is tagged FICTION (not RECORD) so nobody can mistake it for a real source.
// Consistent with the case (cases/fiction4.js): one death, a forensic engineer in a sealed basement vault when the
// fire-suppression gas was released at 23:40. SPOILER RULE (Ledger review lesson): this file must not name the culprit,
// the motive, the method or anything the locked records (Rook's notebook page, the phone log) or the witness
// contradictions reveal. It says only what a first examination of the vault and the body would say, and it names no
// witness and not the accused. test/fiction4-adult.test.js greps this file for the forbidden strings.
// Tone rules (docs/CONTENT_POLICY.md): clinical wording, no sexualised violence, no gore, no detail for shock,
// the victim is a person (a "who she was" passage), the offender is never glorified.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
const FIC = "FICTION";
const ME = n => `FICTION: invented Medical Examiner's report ${n}, Harrowmere City Mortuary`;
const PS = n => `FICTION: invented Harrowmere Police scene report ${n}`;

export const adult = {
  remembrance: "FICTION. Tamsin Rook and everything said about her below are invented for this game; no real person is described. She was a forensic engineer who went into a basement room to do careful work for a court, because she thought the people the machine had marked deserved to see the truth. She had a flat, a sister, a cello she played badly and a habit of labelling her lunch. Remember her as that, not as the way she died.",
  notice: "FICTION: not based on real events. The reports quoted here are invented documents, labelled FICTION wherever they appear. Nothing here says who is responsible or how the room was sealed: that is for you to find out by pressing the statements and presenting the records. The clinical wording is shown only because you chose the adult record. Nothing supernatural happens in this case.",
  sections: [
    { id: "victim-1", title: "The victim: Tamsin Rook (36), 9 June", passages: [
      { id: "rook-person", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 1",
        summary: "Tamsin Rook, 36, a forensic data engineer, was making the court's copy of the Surety drives.",
        record: "Tamsin Rook, 36, was a forensic data engineer who worked for the City Auditor's office. She lived alone in a rented flat near the harbour. Her sister described her as precise, dry-humoured and stubborn about doing a job properly, and said that she taught an evening class on digital evidence for the pleasure of it.",
        full: "Tamsin Rook, 36, was a forensic data engineer who worked for the City Auditor's office. She lived alone in a rented flat near the harbour. Her sister described her as precise, dry-humoured and stubborn about doing a job properly, and said that she taught an evening class on digital evidence for the pleasure of it. She played the cello badly and loudly, and wrote the date on her lunch. She had told her sister that the copying was the most important thing she had ever been asked to do. Her sister asked that she be remembered for her work and not for her last hour." },
      { id: "rook-scene", tag: FIC, graphic: true,
        source: PS(1), page: "report 1, section 2",
        summary: "She was found on the vault floor near the door by the fire crew, who forced it open.",
        record: "The fire crew forced the vault door at 23:58 and found Tamsin Rook on the floor of the Cold Room, about two metres inside the door, lying on her left side with her face toward it. A laptop stood open on a trolley at the copy station with its screen lit. A cardigan lay folded on a stool. There was no sign of a fight or of anyone else in the room.",
        full: "The fire crew forced the vault door at 23:58 and found Tamsin Rook on the floor of the Cold Room, about two metres inside the door, lying on her left side with her face toward it. A laptop stood open on a trolley at the copy station with its screen lit. A cardigan lay folded on a stool. There was no sign of a fight or of anyone else in the room. The crew's first note records that the room's air was thin and that breathing apparatus was needed to enter. Resuscitation was tried at the scene for twelve minutes and was unsuccessful. A thermos and a half-eaten sandwich stood on the trolley beside the laptop." },
      { id: "rook-me", tag: FIC, graphic: true,
        source: ME(1), page: "report 1, sections 3 to 5",
        summary: "The examiner found no injury from another person. Death was due to lack of oxygen in a sealed room.",
        record: "The examiner found no injury from any other person. There was light bruising to the knuckles of both hands and the outer edges of both palms, consistent with striking a hard flat surface. The lips and nail beds were blue and the lungs were heavy and congested. Death was put between 23:40 and 00:15 and the cause entered as asphyxia due to oxygen deprivation in an enclosed space. The manner of death was left undetermined pending the inquiry.",
        full: "The examiner found no injury from any other person. There was light bruising to the knuckles of both hands and the outer edges of both palms, consistent with striking a hard flat surface. The lips and nail beds were blue and the lungs were heavy and congested. Death was put between 23:40 and 00:15 and the cause entered as asphyxia due to oxygen deprivation in an enclosed space. The manner of death was left undetermined pending the inquiry. The examiner wrote that unconsciousness in these conditions comes within a few minutes, and that the findings fit a person who tried to leave and could not. Toxicology found no alcohol or drug. The stomach held a small amount of sandwich and tea." },
    ] },
    { id: "vault", title: "The vault on Kestrel Quay", passages: [
      { id: "vault-room", tag: FIC, graphic: false,
        source: PS(1), page: "report 1, section 1",
        summary: "The Cold Room is a windowless basement vault holding the Surety servers, with one door.",
        record: "The Cold Room is a windowless basement vault of about six metres by five, below the Voss Analytic building on Kestrel Quay. It holds twelve racks of servers, a copy station on a trolley and one steel door with a card reader. The room is kept cold for the machines and is protected against fire by an inert-gas system that lowers the oxygen in the room.",
        full: "The Cold Room is a windowless basement vault of about six metres by five, below the Voss Analytic building on Kestrel Quay. It holds twelve racks of servers, a copy station on a trolley and one steel door with a card reader. The room is kept cold for the machines and is protected against fire by an inert-gas system that lowers the oxygen in the room. The building's safety notice warns that the room must never be occupied after a release. The scene report records that the walls and ceiling showed no sign of any other way in or out." },
      { id: "vault-release", tag: FIC, graphic: false,
        source: PS(1), page: "report 1, section 4",
        summary: "At 23:40 the gas was released. The scene report records what the fire crew found, not how.",
        record: "The gas was released at 23:40 and the fire crew was called by the building's alarm. The scene report records that the alarm sounded and that the door would not open for the crew until it was forced. It does not say how the release was started. That is a question for the building's own records and for the inquiry.",
        full: "The gas was released at 23:40 and the fire crew was called by the building's alarm. The scene report records that the alarm sounded and that the door would not open for the crew until it was forced. It does not say how the release was started. That is a question for the building's own records and for the inquiry. The report adds that the building had been cleared of staff at 23:00 except for the night guard and the people taking part in the copying." },
    ] },
    { id: "first-account", title: "The first police account", passages: [
      { id: "first-charge", tag: FIC, graphic: false,
        source: "FICTION: invented Harrowmere Police charge sheet", page: "sheet 1",
        summary: "The police charged the public observer of the copying, citing a card and fingerprints.",
        record: "The police charged the public observer of the copying with causing the death. The charge sheet cites the observer's access card to the vault earlier that night and fingerprints found on the manual release lever beside the vault door. It states that the accused denies any part in it.",
        full: "The police charged the public observer of the copying with causing the death. The charge sheet cites the observer's access card to the vault earlier that night and fingerprints found on the manual release lever beside the vault door. It states that the accused denies any part in it. The sheet is a first account only. It lists what the police had found by the morning and does not say that the account is complete, and the defence has asked for every log the building keeps." },
      { id: "first-city", tag: FIC, graphic: false,
        source: "FICTION: invented press-office statement, Harrowmere Police", page: "statement 3",
        summary: "The city had already decided what it thought of the accused once, and was ready to do so again.",
        record: "The press office told reporters that an arrest had been made. Several newspapers recalled that the accused had once been ranked by the Surety machine. Nobody quoted the engineer's sister, who asked that the court wait for the records.",
        full: "The press office told reporters that an arrest had been made. Several newspapers recalled that the accused had once been ranked by the Surety machine. Nobody quoted the engineer's sister, who asked that the court wait for the records. A number is not evidence, and neither is a headline: the invented statement is included here so that the reader can see how fast a story hardens." },
    ] },
  ],
};

// Plan and body diagram. Neutral pictograms; every marker cites an invented FICTION report.
export const diagrams = {
  note: "FICTION: these diagrams show an invented scene from invented reports. Schematic only, not to scale; dashed items are reconstruction (the invented reports do not give sizes or exact places).",
  items: [
    { id: "rook-body", kind: "body", title: "FICTION: Tamsin Rook, findings as reported",
      spec: { title: "FICTION: Tamsin Rook (invented)", pose: "lying on the left side on the floor", facing: "front",
        caption: "Outline only: her position (left side, facing the door) is in the scene plan. No injury to the chest was found (invented report 1, section 4).", wounds: [
        { x: 50, y: 12, view: "front", type: "Lips", label: "blue discolouration (invented finding)", ref: "FICTION: invented Medical Examiner's report 1, section 3" },
        { x: 58, y: 40, view: "front", type: "Lungs", label: "heavy and congested (invented finding)", ref: "FICTION: invented Medical Examiner's report 1, section 4" },
        { x: 12, y: 65, view: "front", type: "Hands", label: "light bruising to the knuckles and outer edge of the palm (invented finding)", ref: "FICTION: invented Medical Examiner's report 1, section 3" },
        { x: 88, y: 65, view: "front", type: "Hands", label: "same finding, other hand (invented finding)", ref: "FICTION: invented Medical Examiner's report 1, section 3" },
      ] } },
    { id: "cold-room-plan", kind: "scene", title: "FICTION: the Cold Room (invented), schematic",
      spec: { title: "FICTION: Cold Room (invented)", schematic: true, scale: 60,
        rooms: [{ x: 0, y: 0, w: 6, h: 5, inferred: true, doors: [{ wall: "s", at: 0.7, w: 1.0 }] }],
        objects: [
          ...[0.4, 1.2].flatMap(y => [0, 1, 2, 3, 4, 5].map(i => ({ kind: "furniture", x: 0.4 + i * 0.85, y, w: 0.7, h: 0.6, inferred: true }))),   // 12 racks, two rows of six
          { kind: "furniture", x: 3.4, y: 2.3, w: 1.4, h: 0.8, inferred: true },
          { kind: "body", x: 1.3, y: 3.3, w: 1.5, h: 0.5 },
        ],
        markers: [
          { n: 1, x: 2.05, y: 3.55, label: "Tamsin Rook on her left side, face toward the door (invented)", ref: "FICTION: invented Harrowmere Police scene report 1, section 2" },
          { n: 2, x: 4.1, y: 2.7, label: "Copy station: laptop on a trolley, screen lit (invented)", ref: "FICTION: invented Harrowmere Police scene report 1, section 2" },
          { n: 3, x: 1.2, y: 4.8, label: "Steel vault door with card reader; forced by the fire crew at 23:58 (invented)", ref: "FICTION: invented Harrowmere Police scene report 1, section 1" },
          { n: 4, x: 5.62, y: 1.0, label: "Cold Room: twelve server racks, drawn as two rows of six along the far wall (placement not given)", ref: "FICTION: invented scene report 1 (racks are named but their position is not)", inferred: true },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Three invented exhibits. Descriptions are the invented documents' own text.
export const exhibits = [
  { id: "F1", kind: "scene-photo", title: "Scene photograph, the Cold Room", location: "Cold Room, Kestrel Quay (invented)", notReproduced: true,
    description: { tag: FIC, source: PS(1), page: "report 1, exhibit list",
      summary: "A photograph of the Cold Room taken from the doorway after the door was forced.",
      record: "The photograph shows the racks, the copy station with its lit laptop and the floor inside the door. It was taken by the scene officer before the room was cleared.",
      full: "The photograph shows the racks, the copy station with its lit laptop and the floor inside the door. It was taken by the scene officer before the room was cleared. The scene officer noted that the thermos and sandwich had not been moved. The body is not reproduced in this copy. This exhibit is invented for the game, and so is the room." } },
  { id: "F2", kind: "autopsy-report", title: "Examiner's report, the first and only death", location: "Harrowmere City Mortuary (invented)", notReproduced: true,
    description: { tag: FIC, source: ME(1), page: "report 1, front page and summary",
      summary: "The examiner's report on Tamsin Rook, with the cause and the manner of death.",
      record: "The report records no injury from another person, the bruising to both hands, the congested lungs and the cause of death as oxygen deprivation in an enclosed space. It leaves the manner of death undetermined.",
      full: "The report records no injury from another person, the bruising to both hands, the congested lungs and the cause of death as oxygen deprivation in an enclosed space. It leaves the manner of death undetermined. Parts of the toxicology table are blacked out in this copy. This exhibit is invented for the game, and so is the examiner who wrote it." } },
  { id: "F3", kind: "document", title: "Copy station transfer receipt", location: "Cold Room copy station (invented)", notReproduced: true,
    description: { tag: FIC, source: "FICTION: invented police exhibit list, the copy station", page: "exhibit 3, description",
      summary: "A printout showing the copy of the Surety drives stopped before it was finished.",
      record: "The printout lists the drives copied and the drive in progress when the copy stopped. A handwritten tick marks each completed drive in blue ballpoint. Several lines are blacked out in this copy.",
      full: "The printout lists the drives copied and the drive in progress when the copy stopped. A handwritten tick marks each completed drive in blue ballpoint. Several lines are blacked out in this copy. The police note says only that the incomplete copy has been sent to a laboratory. This exhibit is invented for the game, and the printout shows paper and ink, not a verdict." } },
];
