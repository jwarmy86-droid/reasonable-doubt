// THE VERDICT MACHINE, ADULT PASS (version 2, FICTION). Imported by cases/fiction3.js as `adult`, `diagrams`, `exhibits`.
// EVERYTHING HERE IS INVENTED. There is no real record: the "Medical Examiner's report", "police scene report" and
// other documents cited as sources are fictional documents written for this game, in the same documentary register as
// the real-case adult records. Every passage is tagged FICTION (not RECORD) so nobody can mistake it for a real source.
// Consistent with the case's solution and evidence (cases/fiction3.js): Councillor Hollis Dray dies at the foot of the
// Council House archive stairs on the night of 3 March. SPOILER RULE (Scope Guardian, Ledger lesson): this file must not
// name the culprit, motive or method, and must not reveal or pre-empt any evidence item (the door log, the coat button,
// the diary, the score histories, the contract motion, the pilot review). It says only what a first examination and a
// first scene report would say. It never says whether the fall was an accident, and never says how he came to fall.
// test/fiction3-adult.test.js greps this file for the locked-clue strings.
// Tone rules (docs/CONTENT_POLICY.md): clinical wording, no sexualised violence, no gore, no detail for shock,
// the victim is a person (a "who he was" passage), nobody is glorified. Injuries are the ordinary injuries of a fall.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
const FIC = "FICTION";
const ME = "FICTION: invented Medical Examiner's report 1, Harrowmere City Mortuary";
const PS = "FICTION: invented Harrowmere Police scene report 1";

export const adult = {
  remembrance: "FICTION. Councillor Hollis Dray and everything said about him below are invented for this game; no real person is described. He was a councillor for nineteen years, a widower who kept a tin of peppermints in his pocket for other people's children, and a man who disliked being photographed. The city spent three days looking at a number with his name on it. This record tries to look at him instead.",
  notice: "FICTION: not based on real events. The reports quoted here are invented documents, labelled FICTION wherever they appear. Nothing here says who is responsible or how the councillor came to fall: that is for you to find out by pressing the statements and presenting the evidence. The clinical wording is shown only because you chose the adult record. Surety is ordinary software and nothing supernatural happens in this case.",
  sections: [
    { id: "dray-person", title: "Who he was: Councillor Hollis Dray (61)", passages: [
      { id: "dray-person-profile", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 1",
        summary: "Hollis Dray, 61, a city councillor for nineteen years and a widower.",
        record: "Hollis Dray, 61, had sat on Harrowmere City Council for nineteen years. His wife had died six years before. He lived in a terraced house with a cat called Quorum and a garden he described as mostly intentions. His daughter said he answered every constituent letter by hand.",
        full: "Hollis Dray, 61, had sat on Harrowmere City Council for nineteen years. His wife had died six years before. He lived in a terraced house with a cat called Quorum and a garden he described as mostly intentions. His daughter said he answered every constituent letter by hand, usually late at night, and that he hated being photographed. When she was told, she asked the officer to make sure the cat was fed. The family asked that he be remembered for the letters." },
      { id: "dray-person-number", tag: FIC, graphic: false,
        source: "FICTION: invented summary of public Surety displays", page: "summary 1",
        summary: "The city's score displays showed his number at 94 in his last days.",
        record: "The city's public Surety displays showed Councillor Dray's number at 94 for the last days of his life. Constituents stopped him in the street to ask about it. He told his daughter that he did not think a number should be allowed to describe a person.",
        full: "The city's public Surety displays showed Councillor Dray's number at 94 for the last days of his life. Constituents stopped him in the street to ask about it. He told his daughter that he did not think a number should be allowed to describe a person. This record does not say what the number meant: the inquest will decide that." },
    ] },
    { id: "dray-scene", title: "The scene: the archive stairs, the morning of 4 March", passages: [
      { id: "stairs-layout", tag: FIC, graphic: false,
        source: PS, page: "report 1, section 1",
        summary: "A stone stairwell leads from the ground-floor corridor up to the archive.",
        record: "The archive stairs are a single stone flight of fourteen steps with a half-landing and an iron handrail on the left going up. They link the ground-floor corridor to the archive on the first floor. The stairwell has one electric light on a time switch and no camera.",
        full: "The archive stairs are a single stone flight of fourteen steps with a half-landing and an iron handrail on the left going up. They link the ground-floor corridor to the archive on the first floor. The stairwell has one electric light on a time switch and no camera. The treads are worn in the middle and were dry." },
      { id: "dray-found", tag: FIC, graphic: true,
        source: PS, page: "report 1, section 2",
        summary: "He was found at the foot of the stairs by an early cleaner.",
        record: "An early cleaner found Councillor Dray at about 05:30, lying on his back on the stone floor at the foot of the stairs, with his head toward the corridor wall and his legs on the lowest step. His glasses lay a short way from his right hand. Paramedics confirmed that he had died.",
        full: "An early cleaner found Councillor Dray at about 05:30, lying on his back on the stone floor at the foot of the stairs, with his head toward the corridor wall and his legs on the lowest step. His glasses lay a short way from his right hand and one shoe had come off. Paramedics confirmed that he had died and that he had been dead for some hours. The scene was secured at 05:50. The cleaner was sent home with a police officer and a cup of tea." },
      { id: "dray-pockets", tag: FIC, graphic: false,
        source: PS, page: "report 1, section 4",
        summary: "His belongings were listed and nothing appeared to be missing.",
        record: "A wallet with cards and cash, a phone, a bunch of keys and a paper bag of peppermints were listed as found on the body or beside it. The officer recorded that nothing appeared to be missing.",
        full: "A wallet with cards and cash, a phone, a bunch of keys and a paper bag of peppermints were listed as found on the body or beside it. The officer recorded that nothing appeared to be missing and that no search of his clothing had taken place. The scene report leaves open why he was in the building so late and does not guess." },
    ] },
    { id: "dray-me", title: "The Medical Examiner: first report", passages: [
      { id: "dray-me-findings", tag: FIC, graphic: true,
        source: ME, page: "report 1, sections 3 and 4",
        summary: "The injuries were those of a fall: to the head and the chest.",
        record: "The examiner found a laceration with bruising above the right ear, a fracture beneath it, and three fractured ribs on the right. The injuries are of the kind seen after a fall down stairs. There were no cuts from a blade and no gunshot wound.",
        full: "The examiner found a laceration with bruising above the right ear and a fracture of the skull beneath it, and three fractured ribs on the right with a bruise to the lung. The injuries are of the kind seen after a fall down stairs. There were no cuts from a blade and no gunshot wound. Stomach contents were a small meal and tea." },
      { id: "dray-me-time", tag: FIC, graphic: true,
        source: ME, page: "report 1, sections 5 and 6",
        summary: "Death was fast, and the time was put at the evening before.",
        record: "The examiner put the time of death at between 21:30 and 22:00 on 3 March and gave the cause as head injury. He recorded that death would have followed within minutes and that he had probably not been conscious for long afterwards.",
        full: "The examiner put the time of death at between 21:30 and 22:00 on 3 March and gave the cause as head injury. He recorded that death would have followed within minutes and that he had probably not been conscious for long afterwards. The examiner left the manner of death 'for the inquest', because the injuries alone do not say how the fall began. Further tests were requested and are not yet reported." },
    ] },
  ],
};

// Floor plan and body diagram. Neutral pictograms; every marker cites an invented FICTION report.
export const diagrams = {
  note: "FICTION: these diagrams show an invented scene from invented reports. Schematic only; dashed items are reconstruction (the invented reports do not give sizes or exact places).",
  items: [
    { id: "dray-body", kind: "body", title: "FICTION: Councillor Dray, findings as reported",
      spec: { title: "FICTION: Councillor Dray (invented)", pose: "lying on the back at the foot of a staircase", facing: "front", wounds: [
        { x: 36, y: 8, view: "front", type: "Head", label: "laceration and fracture above the right ear (invented finding)", ref: "FICTION: invented Medical Examiner's report 1, section 3" },
        { x: 40, y: 38, view: "front", type: "Chest", label: "three fractured ribs on the right (invented finding)", ref: "FICTION: invented Medical Examiner's report 1, section 3" },
      ] } },
    { id: "archive-stairs", kind: "scene", title: "FICTION: the archive stairs (invented), as found",
      spec: { title: "FICTION: archive stairs (invented, schematic)", schematic: true, scale: 80,
        rooms: [{ name: "Stairwell", x: 0, y: 0, w: 3.4, h: 6.0, inferred: true, doors: [{ wall: "s", at: 1.2, w: 1.0 }] }],
        objects: [
          { kind: "furniture", x: 0.3, y: 1.1, w: 1.6, h: 3.0, inferred: true },
          { kind: "body", x: 0.5, y: 4.4, w: 0.6, h: 1.4 },
        ],
        markers: [
          { n: 1, x: 0.8, y: 5.1, label: "Councillor Dray on his back at the foot of the stairs, legs on the lowest step (invented)", ref: "FICTION: invented Harrowmere Police scene report 1, section 2" },
          { n: 2, x: 1.1, y: 2.6, label: "Fourteen stone steps with a half-landing, drawn in outline (invented)", ref: "FICTION: invented scene report 1, section 1", inferred: true },
          { n: 3, x: 1.7, y: 5.7, label: "Corridor door; the stairwell has no camera (invented)", ref: "FICTION: invented Harrowmere Police scene report 1, section 1" },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Three invented exhibits. Descriptions are invented documents' own text.
export const exhibits = [
  { id: "F1", kind: "scene-photo", title: "Scene photograph, the foot of the stairs", location: "Council House ground-floor corridor (invented)", notReproduced: true,
    description: { tag: FIC, source: PS, page: "report 1, exhibit list",
      summary: "A photograph of the foot of the archive stairs as found.",
      record: "The photograph shows the stone floor at the foot of the stairs, the lowest step, a pair of spectacles and a numbered evidence marker. It was taken from the corridor before the body was moved.",
      full: "The photograph shows the stone floor at the foot of the stairs, the lowest step, a pair of spectacles and a numbered evidence marker. It was taken from the corridor before the body was moved. The scene officer noted that the stairwell light was on its time switch. This exhibit is invented for the game, and so is the building." } },
  { id: "F2", kind: "autopsy-report", title: "Examiner's report on Councillor Dray", location: "Harrowmere City Mortuary (invented)", notReproduced: true,
    description: { tag: FIC, source: ME, page: "report 1, front page and summary",
      summary: "The examiner's first report, with the manner of death left to the inquest.",
      record: "The report records the injuries of a fall, a time of death between 21:30 and 22:00, and head injury as the cause. The manner of death is left for the inquest.",
      full: "The report records the injuries of a fall, a time of death between 21:30 and 22:00, and head injury as the cause. The manner of death is left for the inquest. Parts of the measurements table are blacked out in this copy. This exhibit is invented for the game, and so is the examiner who wrote it." } },
  { id: "F3", kind: "document", title: "Paramedic crew record", location: "Harrowmere Ambulance Service (invented)", notReproduced: true,
    description: { tag: FIC, source: "FICTION: invented Harrowmere Ambulance Service crew record", page: "record 1, page 1",
      summary: "The paramedics' record of finding the councillor at 05:41.",
      record: "The record gives the time of arrival as 05:41, notes that the patient was cold and stiff, and records that no resuscitation was attempted. The crew's names are redacted.",
      full: "The record gives the time of arrival as 05:41, notes that the patient was cold and stiff, and records that no resuscitation was attempted. The crew's names are redacted and the cleaner's call is given as the original report. This exhibit is invented for the game, and so are the crew." } },
];
