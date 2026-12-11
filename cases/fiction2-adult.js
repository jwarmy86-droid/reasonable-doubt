// THE SECOND GAVEL, ADULT PASS (version 2, FICTION). Imported by cases/fiction2.js as `adult`, `diagrams`, `exhibits`.
// EVERYTHING HERE IS INVENTED. There is no real record: the "Medical Examiner's reports" and "police scene reports"
// cited as sources are fictional documents written for this game, in the documentary register of the real-case adult
// records. Every passage is tagged FICTION (not RECORD) so nobody can mistake it for a real source.
// SPOILER RULE (lesson of the Ledger review): this file must not reveal the culprit, motive, method or any locked clue
// (the three locked records listed in test/fiction2-adult.test.js) before the player finds it. It says only what a first
// examination would say: three men on parole died alone, apparently of cardiac failure, at an hour announced the night
// before. test/fiction2-adult.test.js greps this file for the forbidden strings. No injuries exist in this case.
// Tone rules (docs/CONTENT_POLICY.md): clinical wording, no sexualised violence, no gore, no detail for shock, victims
// are people (each has a "who he was" passage), nobody "deserved" it, and the accused is not presumed guilty here.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
const FIC = "FICTION";
const ME = n => `FICTION: invented Medical Examiner's report ${n}, Harrowmere City Mortuary`;
const PS = n => `FICTION: invented Harrowmere Police scene report ${n}`;
const LI = n => "FICTION: invented Harrowmere Probation Service liaison file, profile " + n;
const P = (id, graphic, source, page, summary, record, extra) => ({ id, tag: FIC, graphic, source, page, summary, record, full: record + " " + extra });

export const adult = {
  remembrance: "FICTION. These three men and everything said about them below are invented for this game; no real person is described. Each was on parole after a conviction the story invents, and each was still a person with a family, a habit, a favourite chair. Whatever happened to them, the game does not treat it as justice. Remember them as people, whatever they were convicted of.",
  notice: "FICTION: not based on real events. The reports quoted here are invented documents, labelled FICTION wherever they appear. Nothing here says who is responsible, and the man on trial is presumed innocent: that is for you to test by pressing the statements and presenting the records. The clinical wording is shown only because you chose the adult record. Nothing supernatural happens in this story; every death has an ordinary cause that the reports have not yet explained.",
  sections: [
    { id: "victim-1", title: "Victim 1: Gideon Lowe (46), 2 October", passages: [
      P("lowe-person", false, LI(1), "profile 1",
        "Gideon Lowe, 46, a delivery driver on parole after a conviction for armed robbery.",
        "Gideon Lowe, 46, drove a delivery van. He was released on parole in the summer after serving part of a sentence for armed robbery. His brother described him as stubborn, quick to joke and in the habit of ringing his mother every Sunday.",
        "The shop worker he had threatened said she still checked the door twice before closing. Neither the harm he had done nor the grief that followed his death is made smaller by the other."),
      P("lowe-scene", true, PS(1), "report 1, section 2",
        "He was found seated on the sofa of his rented flat by his parole officer the next morning.",
        "His parole officer found Gideon Lowe the next morning, seated upright on the sofa in the front room, facing a television that was switched off. The flat door was locked from inside. There were no signs of a struggle, a forced entry or a search.",
        "His head rested against the back cushion and both hands lay open on his thighs. The scene report notes that the Second Gavel had announced 23:00 the night before, and that the flat was under no police watch."),
      P("lowe-me", true, ME(1), "report 1, sections 3 to 5",
        "The examiner found no injury. The heart showed signs of sudden failure and the cause was entered as cardiac failure pending tests.",
        "The examiner found no external or internal injury. The lungs were heavy with fluid and the heart showed signs of a sudden arrhythmia. The lips and nail beds were mildly blue. Body temperature and the stage of stiffening put the time of death between 22:00 and 01:00. Cause was entered as cardiac failure, pending toxicology.",
        "The heart was of normal size and the arteries were clear for a man of 46, so the examiner noted that a natural cause was not fully explained. The stomach held a small amount of liquid and no food."),
    ] },
    { id: "victim-2", title: "Victim 2: Raymond Tull (58), 16 October", passages: [
      P("tull-person", false, LI(2), "profile 2",
        "Raymond Tull, 58, a former bookkeeper on parole after a conviction for fraud.",
        "Raymond Tull, 58, was a former bookkeeper released on parole after a conviction for defrauding a small charity. His daughter described him as precise, tidy and ashamed. He had begun volunteering at a library reading room.",
        "The charity he had defrauded closed a youth project as a result. That loss was real. So was his daughter's, and neither was settled by how he died."),
      P("tull-scene", true, PS(2), "report 2, section 2",
        "He was found on the floor of his kitchen beside a pushed-back chair.",
        "Raymond Tull was found by a neighbour on the kitchen floor, on his right side, with a chair pushed back from the table. The back door was locked from inside. His reading glasses lay about half a metre from his outstretched hand and a newspaper was open on the table.",
        "The kitchen was tidy and a plate was set for one. The first officer recorded that the Second Gavel had announced 21:30 the night before, and that the neighbour had heard nothing through the wall."),
      P("tull-me", true, ME(2), "report 2, sections 3 to 5",
        "The only mark was a small bruise from the fall. The cause was entered as cardiac failure pending tests.",
        "The only mark was a small bruise on the right side of the head, consistent with the fall and not enough to explain death. The lungs were congested and the heart showed signs of a sudden arrhythmia. Time of death was put between 20:30 and 23:00. Cause was entered as cardiac failure, pending toxicology.",
        "There was mild blue discolouration at the lips. The examiner wrote that the combination in a man with a clear medical history was unusual for a first event, and that it resembled the earlier report."),
    ] },
    { id: "victim-3", title: "Victim 3: Felix Garner (34), 23 October", passages: [
      P("garner-person", false, LI(3), "profile 3",
        "Felix Garner, 34, a warehouse worker on parole after a conviction for a violent assault.",
        "Felix Garner, 34, worked nights at a warehouse. He was on parole after a conviction for a violent assault outside a bar. He lived with a girlfriend and a young son and had finished an anger-management course three weeks earlier.",
        "The man he injured never regained full use of one hand. His son was told that his father had had a bad heart."),
      P("garner-scene", true, PS(3), "report 3, section 2",
        "He was found lying on a bed, on his side, in the bedroom.",
        "Felix Garner lay on the bed on his left side, facing the wall, fully dressed except for shoes. His girlfriend found him at about 07:30 when she returned from a night shift. The bedroom door was closed and the window latched. His phone lay face down on the pillow.",
        "No other item in the room was out of place. The Second Gavel had announced 02:00; the scene report records that a neighbour had heard nothing from the flat that night. A radio in the kitchen was still playing quietly."),
      P("garner-me", true, ME(3), "report 3, sections 3 to 5",
        "No injury was found. The findings matched the first two reports and the examiner asked for wider tests.",
        "No injury was found. The lungs and heart showed the same changes as in the first two reports, and the lips and nail beds were blue. Time of death was put between 01:00 and 04:00. Cause was entered as cardiac failure. The examiner noted for the first time that the pattern matched two earlier cases.",
        "Toxicology found a substance not expected on a first examination, and the examiner asked for the three reports to be reviewed together. The note adds that the circumstances remain undetermined."),
    ] },
    { id: "pattern", title: "What the three reports have in common", passages: [
      P("pattern-timing", false, "FICTION: invented summary of the three scene reports", "summary table",
        "Each man died alone, close to the hour the Second Gavel had announced the night before.",
        "Each man died alone, within the examiner's time window and close to the hour announced the night before. In each case the door was locked from inside or the room was otherwise private, and no one reported seeing another person enter or leave.",
        "No witness has placed a stranger in any of the three homes. The press has called this impossible. The reports do not use that word: they say only that no one has yet been identified."),
      P("pattern-findings", true, "FICTION: invented comparison, Medical Examiner's reports 1 to 3", "comparison, section 6",
        "All three show cardiac arrest with no injury and the same lung and heart changes.",
        "All three show cardiac arrest with no injury, fluid in the lungs, mild blue discolouration of the lips and nail beds, and, in the third, a substance not expected on a first examination. The first two were entered as heart failure before that finding was reached.",
        "The examiner calls the deaths \"internally consistent\", a clinical way of saying that the same cause is likely in all three."),
      P("pattern-public-line", false, "FICTION: invented press-office statement, Harrowmere Police", "statement 21",
        "The public was told 'heart failure' for the first two deaths.",
        "The first two deaths were described to the public as heart failure. After the third report the police said the deaths were suspicious and announced an arrest. A broadcast by a voice calling itself the Second Gavel had named the hour each time.",
        "The press-office statement adds that the police do not use the broadcaster's word \"judged\". Nobody was judged: no hearing was held for any of the three, and the man now charged is presumed innocent."),
    ] },
  ],
};

// Scene plan and body diagram. Neutral pictograms; every marker cites an invented FICTION report.
export const diagrams = {
  note: "FICTION: these diagrams show invented scenes from invented reports. Schematic only; dashed items are reconstruction (the invented reports do not give sizes or exact places).",
  items: [
    { id: "garner-body", kind: "body", title: "FICTION: Felix Garner, findings as reported",
      spec: { title: "FICTION: Felix Garner (invented)", pose: "pictogram only, not the pose", facing: "front", wounds: [
        { x: 50, y: 12, view: "front", type: "Lips", label: "mild blue discolouration (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 3" },
        { x: 40, y: 38, view: "front", type: "Chest", label: "heart: sudden arrhythmia; no injury to the chest (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 4" },
        { x: 58, y: 40, view: "front", type: "Lungs", label: "heavy with fluid (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 4" },
        { x: 20, y: 54, view: "front", type: "Hands", label: "nail beds mildly blue; no marks of a struggle (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 3" },
      ] } },
    { id: "garner-bedroom", kind: "scene", title: "FICTION: Garner's bedroom (invented), the third death",
      spec: { title: "FICTION: Garner bedroom (invented)", north: 0, scale: 90,
        rooms: [{ name: "Bedroom", x: 0, y: 0, w: 4.6, h: 3.4, inferred: true, doors: [{ wall: "s", at: 0.6, w: 0.9 }] }],
        objects: [
          { kind: "furniture", label: "Bed", x: 2.2, y: 0.5, w: 2.0, h: 1.6, inferred: true },
          { kind: "body", x: 2.4, y: 0.7, w: 1.5, h: 0.5 },
        ],
        markers: [
          { n: 1, x: 3.15, y: 1.55, label: "Felix Garner on the bed on his left side, facing the wall, dressed except for shoes (invented)", ref: "FICTION: invented Harrowmere Police scene report 3, section 2" },
          { n: 2, x: 1.05, y: 3.3, label: "Bedroom door, closed (invented)", ref: "FICTION: invented Harrowmere Police scene report 3, section 2" },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Three invented exhibits.
export const exhibits = [
  { id: "G1", kind: "scene-photo", title: "Scene photograph, the first death", location: "Lowe's front room (invented)", notReproduced: true,
    description: { tag: FIC, source: PS(1), page: "report 1, exhibit list",
      summary: "A photograph of the front room where Gideon Lowe was found.",
      record: "The photograph shows the sofa in the front room, the switched-off television. It was taken from the doorway before the body was moved.",
      full: "The photograph shows the sofa in the front room, the switched-off television. It was taken from the doorway before the body was moved. The scene officer noted that nothing in the room had been disturbed. This exhibit is invented for the game, and so is the room." } },
  { id: "G2", kind: "autopsy-report", title: "Examiner's report on the third death", location: "Harrowmere City Mortuary (invented)", notReproduced: true,
    description: { tag: FIC, source: ME(3), page: "report 3, front page and summary",
      summary: "The examiner's report on Felix Garner, with the first mention of a pattern.",
      record: "The report records no injury, the changes in the heart and lungs and the first note that the pattern matches two earlier deaths. Parts of the toxicology table are blacked out in this copy.",
      full: "The report records no injury, the changes in the heart and lungs and the first note that the pattern matches two earlier deaths. Parts of the toxicology table are blacked out in this copy. This exhibit is invented for the game, and so is the examiner who wrote it." } },
  { id: "G3", kind: "document", title: "A page of a black notebook", location: "Police property store (invented)", notReproduced: true,
    description: { tag: FIC, source: "FICTION: invented police exhibit list, the notebook", page: "exhibit 3, description",
      summary: "One page of a black notebook, with a column of names written in blue ink.",
      record: "The page lists names in a single column in blue ballpoint. No dates appear in the copy shown here and the lower lines are blacked out. The police note describes it as a list and draws no conclusion about its purpose.",
      full: "The page lists names in a single column in blue ballpoint. No dates appear in the copy shown here and the lower lines are blacked out. The police note describes it as a list and draws no conclusion about its purpose. This exhibit is invented for the game, and the notebook has no powers: it is paper and ink." } },
];
