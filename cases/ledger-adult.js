// THE LEDGER KILLINGS, ADULT PASS (version 2, FICTION). Imported by cases/ledger.js as `adult`, `diagrams`, `exhibits`.
// EVERYTHING HERE IS INVENTED. There is no real record: the "Medical Examiner's reports" and "police scene reports"
// cited as sources are fictional documents written for this game, in the same documentary register as the real-case
// adult records. Every passage is tagged FICTION (not RECORD) so nobody can mistake it for a real source.
// Consistent with the case's solution and evidence (cases/ledger.js): five men acquitted on technicalities each die
// alone, apparently of heart failure, at an hour announced in advance by the Tally. SPOILER RULE (Scope Guardian): this
// file must not name the killer, the method, the pharmacy lead or what the locked evidence reveals; it says only what a
// first examination would say. test/ledger-adult.test.js greps this file for the forbidden words. No injuries exist in
// this case: the deaths are cardiac, so no wound detail is invented.
// Tone rules (docs/CONTENT_POLICY.md): clinical wording, no sexualised violence, no gore, no detail for shock,
// victims are people (each has a "who he was" passage), the vigilante is never glorified and nobody "deserved" it.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
const FIC = "FICTION";
const ME = n => `FICTION: invented Medical Examiner's report ${n}, Harrowmere City Mortuary`;
const PS = n => `FICTION: invented Harrowmere Police scene report ${n}`;

export const adult = {
  remembrance: "FICTION. These five men and everything said about them below are invented for this game; no real person is described. They were not good men in the eyes of the court records the story invents, and each was still a person with a family, a habit, a bad knee, a favourite chair. A killer decided they were not worth a trial. The game does not agree. Remember them as people, whatever they were accused of.",
  notice: "FICTION: not based on real events. The reports quoted here are invented documents, labelled FICTION wherever they appear. Nothing here says who is responsible: that is for you to find out by pressing the statements and presenting the evidence. The clinical wording is shown only because you chose the adult record. There is no real notebook with powers; the ledger is a red herring and every death has an ordinary cause.",
  sections: [
    { id: "victim-1", title: "Victim 1: Desmond Crale (44), 14 March", passages: [
      { id: "crale-person", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 1",
        summary: "Desmond Crale, 44, a warehouse foreman, acquitted of armed robbery when his confession was ruled out.",
        record: "Desmond Crale, 44, was a warehouse foreman who lived alone in a first-floor flat. He had been acquitted of armed robbery in January when the judge ruled his confession inadmissible. His sister described him as loud, generous with money he did not always have, and unable to pass a stray cat.",
        full: "Desmond Crale, 44, was a warehouse foreman who lived alone in a first-floor flat. He had been acquitted of armed robbery in January when the judge ruled his confession inadmissible. His sister described him as loud, generous with money he did not always have, and unable to pass a stray cat. The robbery victim, a shop assistant, said afterwards that she did not feel any of it was over. Nobody involved had any say in what followed." },
      { id: "crale-scene", tag: FIC, graphic: true,
        source: PS(1), page: "report 1, section 2",
        summary: "He was found in his armchair in the flat's front room by a neighbour the next morning.",
        record: "A neighbour found Desmond Crale the next morning, seated in an armchair facing the television, which was switched off. The flat door was locked from inside and the chain was off. There were no signs of a struggle, a forced entry or a search. A half-drunk mug of tea stood on the arm of the chair.",
        full: "A neighbour found Desmond Crale the next morning, seated in an armchair facing the television, which was switched off. The flat door was locked from inside and the chain was off. There were no signs of a struggle, a forced entry or a search. A half-drunk mug of tea stood on the arm of the chair. His head had fallen forward onto his chest and his left hand hung over the arm. The scene report notes that the Tally had announced 23:00 the night before." },
      { id: "crale-me", tag: FIC, graphic: true,
        source: ME(1), page: "report 1, sections 3 to 5",
        summary: "The examiner found no injury. The heart showed signs of sudden failure, and the cause was entered as cardiac failure pending tests.",
        record: "The examiner found no external or internal injury. The lungs were heavy with fluid and the heart showed signs of a sudden arrhythmia. The lips and nail beds were mildly blue. Body temperature and the stage of stiffening put the time of death between 22:00 and midnight. Cause of death was entered as cardiac failure, pending toxicology.",
        full: "The examiner found no external or internal injury. The lungs were heavy with fluid and the heart showed signs of a sudden arrhythmia. The lips and nail beds were mildly blue. Body temperature and the stage of stiffening put the time of death between 22:00 and midnight. Cause of death was entered as cardiac failure, pending toxicology. The heart was of normal size and the arteries were clear for a man of 44, so the examiner noted that a natural cause was not explained. The stomach held a small amount of tea and no food." },
    ] },
    { id: "victim-2", title: "Victim 2: Lionel Voss (52), 11 April", passages: [
      { id: "voss-person", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 2",
        summary: "Lionel Voss, 52, a former accountant, acquitted of embezzling a care home's funds.",
        record: "Lionel Voss, 52, was a former accountant. He had been acquitted of embezzling from a residential care home after a key ledger was lost in transit to the court. His daughter said he was a patient chess teacher and a poor liar who had told her he was innocent.",
        full: "Lionel Voss, 52, was a former accountant. He had been acquitted of embezzling from a residential care home after a key ledger was lost in transit to the court. His daughter said he was a patient chess teacher and a poor liar who had told her he was innocent. The home's residents and their families never saw their money again, and many of them wrote to the press. Each of those feelings was real and none of them is a reason for what happened." },
      { id: "voss-scene", tag: FIC, graphic: true,
        source: PS(2), page: "report 2, section 2",
        summary: "He was found on the floor of his study beside an overturned chair.",
        record: "Lionel Voss was found by his housekeeper on the floor of his study, on his back, with his head toward the desk and an overturned chair beside him. The study window was locked. His glasses had come off and lay about half a metre from his right hand. The housekeeper had not heard anything.",
        full: "Lionel Voss was found by his housekeeper on the floor of his study, on his back, with his head toward the desk and an overturned chair beside him. The study window was locked. His glasses had come off and lay about half a metre from his right hand. The housekeeper had not heard anything. A chess problem lay half set up on the desk. The first officer recorded that the Tally had announced 21:00." },
      { id: "voss-me", tag: FIC, graphic: true,
        source: ME(2), page: "report 2, sections 3 to 5",
        summary: "No injury other than a small bruise from the fall. Cause was entered as cardiac failure pending tests.",
        record: "The only mark was a small bruise at the back of the head, consistent with the fall and not enough to explain death. The lungs were congested and the heart showed signs of sudden arrhythmia. Time of death was put between 20:30 and 22:30. Cause was entered as cardiac failure, pending toxicology.",
        full: "The only mark was a small bruise at the back of the head, consistent with the fall and not enough to explain death. The lungs were congested and the heart showed signs of sudden arrhythmia. Time of death was put between 20:30 and 22:30. Cause was entered as cardiac failure, pending toxicology. There was mild blue discolouration at the lips. The examiner wrote that the combination in a man with a clear medical history was unusual for a first event." },
    ] },
    { id: "victim-3", title: "Victim 3: Corwin Maddock (38), 9 May", passages: [
      { id: "maddock-person", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 3",
        summary: "Corwin Maddock, 38, a minicab driver, acquitted of causing a death by dangerous driving.",
        record: "Corwin Maddock, 38, drove a minicab. He had been acquitted of causing a death by dangerous driving when the court found a problem with the way a witness was identified. He lived with his mother and took a daily tablet for blood pressure from a weekly pill box.",
        full: "Corwin Maddock, 38, drove a minicab. He had been acquitted of causing a death by dangerous driving when the court found a problem with the way a witness was identified. He lived with his mother and took a daily tablet for blood pressure from a weekly pill box. The family of the person who died said that no verdict could give them back their daughter, and that the acquittal had made them feel she did not count. His mother found him. She asked the officers to remember that he made her breakfast every Sunday." },
      { id: "maddock-scene", tag: FIC, graphic: true,
        source: PS(3), page: "report 3, section 2",
        summary: "He was found lying on his bed, on his side, in his bedroom.",
        record: "Corwin Maddock lay on his bed on his left side, facing the wall, fully dressed except for shoes. His mother found him at about 08:00. The bedroom door was closed, as he always kept it. A weekly pill box stood on the bedside table with the Thursday and Friday lids open.",
        full: "Corwin Maddock lay on his bed on his left side, facing the wall, fully dressed except for shoes. His mother found him at about 08:00. The bedroom door was closed, as he always kept it. A weekly pill box stood on the bedside table with the Thursday and Friday lids open. His phone lay face down on the pillow. No other item in the room was out of place. The Tally had announced 02:00; the scene report records that his mother had heard him come in late and had gone to sleep. The pill box was taken as an exhibit and later signed out of the evidence store." },
      { id: "maddock-me", tag: FIC, graphic: true,
        source: ME(3), page: "report 3, sections 3 to 5",
        summary: "No injury found. The findings matched the first two reports, and the pill box contents were noted.",
        record: "No injury was found. The lungs and heart showed the same changes as in the first two reports, and the lips and nail beds were blue. Time of death was put between 01:00 and 04:00. Cause was entered as cardiac failure. The examiner noted for the first time that the pattern matched two earlier cases and asked for the pill box to be tested.",
        full: "No injury was found. The lungs and heart showed the same changes as in the first two reports, and the lips and nail beds were blue. Time of death was put between 01:00 and 04:00. Cause was entered as cardiac failure. The examiner noted for the first time that the pattern matched two earlier cases and asked for the pill box to be tested. Toxicology on this body found a cardiac drug far above any treatment level." },
    ] },
    { id: "victim-4", title: "Victim 4: Peter Hallam (47), 13 June", passages: [
      { id: "hallam-person", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 4",
        summary: "Peter Hallam, 47, a landlord, acquitted of an assault on a tenant.",
        record: "Peter Hallam, 47, owned several rented houses. He had been acquitted of seriously assaulting a tenant after the only independent witness could not be traced. He kept bees on a roof terrace and gave honey to the neighbours.",
        full: "Peter Hallam, 47, owned several rented houses. He had been acquitted of seriously assaulting a tenant after the only independent witness could not be traced. He kept bees on a roof terrace and gave honey to the neighbours. The tenant, who never fully recovered the use of an arm, told a reporter that he did not wish anyone dead. His words were not printed." },
      { id: "hallam-scene", tag: FIC, graphic: true,
        source: PS(4), page: "report 4, section 2",
        summary: "He was found slumped in the driver's seat of his parked car in a garage.",
        record: "Peter Hallam was found by a tenant in the driver's seat of his car, parked in his own garage with the engine off. He was slumped to the right with his seat belt fastened and one hand on the wheel. The garage door was down but not locked. Nothing was missing from the car.",
        full: "Peter Hallam was found by a tenant in the driver's seat of his car, parked in his own garage with the engine off. He was slumped to the right with his seat belt fastened and one hand on the wheel. The garage door was down but not locked. Nothing was missing from the car. A jar of honey sat on the passenger seat, wrapped as a gift. The Tally had announced 22:00. The scene report records that his phone showed no calls after 19:00 and that the garage had no camera." },
      { id: "hallam-me", tag: FIC, graphic: true,
        source: ME(4), page: "report 4, sections 3 to 5",
        summary: "No injury found; the findings matched the earlier three, and the cause was now entered as drug-related cardiac arrest.",
        record: "No injury was found. The lungs and heart showed the same changes as before. Time of death was put between 21:00 and 23:30. Toxicology again found a cardiac drug at a level far above any treatment dose. Cause was entered as cardiac arrest due to the drug, circumstances undetermined.",
        full: "No injury was found. The lungs and heart showed the same changes as before. Time of death was put between 21:00 and 23:30. Toxicology again found a cardiac drug at a level far above any treatment dose. Cause was entered as cardiac arrest due to the drug, circumstances undetermined. The examiner declined to say more without further tests." },
    ] },
    { id: "victim-5", title: "Victim 5: Anselm Rudge (59), 11 July", passages: [
      { id: "rudge-person", tag: FIC, graphic: false,
        source: "FICTION: invented victim profile, Harrowmere Police family liaison file", page: "profile 5",
        summary: "Anselm Rudge, 59, a club owner, acquitted of running a fraud on pensioners.",
        record: "Anselm Rudge, 59, owned a social club. He had been acquitted of defrauding older members of their savings when a search warrant was found to be defective. He sang in the club's choir and had a married daughter in another city.",
        full: "Anselm Rudge, 59, owned a social club. He had been acquitted of defrauding older members of their savings when a search warrant was found to be defective. He sang in the club's choir and had a married daughter in another city. Several of the club's members lost their savings and one did not recover. Their loss was real. So was his daughter's, and none of it was settled by what was done to him." },
      { id: "rudge-scene", tag: FIC, graphic: true,
        source: PS(5), page: "report 5, section 2",
        summary: "He was found seated at the head of the table in the club's back office.",
        record: "Anselm Rudge was found by a cleaner seated at the head of the table in the back office of his club, upright against the chair back, with his arms resting on the table. The room had been locked from inside. A plate with a half-eaten sandwich stood before him.",
        full: "Anselm Rudge was found by a cleaner seated at the head of the table in the back office of his club, upright against the chair back, with his arms resting on the table. The room had been locked from inside. A plate with a half-eaten sandwich stood before him. The Tally had announced 20:00 and the club's bar had been busy throughout the evening, so the scene report records that dozens of people were within thirty metres and none heard or saw anything. A programme from the club's choir concert lay on a side chair." },
      { id: "rudge-me", tag: FIC, graphic: true,
        source: ME(5), page: "report 5, sections 3 to 5",
        summary: "No injury found; the findings matched the earlier cases.",
        record: "No injury was found. The lungs and heart showed the same changes as in the earlier cases and the lips and nail beds were blue. Time of death was put between 19:30 and 21:30. Toxicology found the same cardiac drug at a level far above any treatment dose. Cause was entered as cardiac arrest due to the drug, circumstances undetermined.",
        full: "No injury was found. The lungs and heart showed the same changes as in the earlier cases and the lips and nail beds were blue. Time of death was put between 19:30 and 21:30. Toxicology found the same cardiac drug at a level far above any treatment dose. Cause was entered as cardiac arrest due to the drug, circumstances undetermined. The examiner wrote that this was the fifth consecutive death with the same findings in a man with no cardiac history." },
    ] },
    { id: "pattern", title: "What the five reports have in common", passages: [
      { id: "pattern-timing", tag: FIC, graphic: false,
        source: "FICTION: invented summary of the five scene reports", page: "summary table",
        summary: "Each man died alone, within the window of the hour the Tally had announced.",
        record: "Each man died alone, within the examiner's time window and close to the hour the Tally had announced the night before. In every case the doors were locked from inside or the room was otherwise private, and in no case did anyone see another person enter or leave.",
        full: "Each man died alone, within the examiner's time window and close to the hour the Tally had announced the night before. In every case the doors were locked from inside or the room was otherwise private, and in no case did anyone see another person enter or leave. No witness has ever placed a stranger in any of the five rooms. The press has described this as impossible. The reports do not use that word: they say only that nobody has been found." },
      { id: "pattern-findings", tag: FIC, graphic: true,
        source: "FICTION: invented comparison, Medical Examiner's reports 1 to 5", page: "comparison, section 6",
        summary: "All five show cardiac arrest with no injury and the same lung and heart changes.",
        record: "All five show cardiac arrest with no injury, fluid in the lungs, mild blue discolouration of the lips and nail beds, and a cardiac drug far above treatment level where it was tested. The first two were entered as heart failure before the drug was found.",
        full: "All five show cardiac arrest with no injury, fluid in the lungs, mild blue discolouration of the lips and nail beds, and a cardiac drug far above treatment level where it was tested. The first two were entered as heart failure before the drug was found. The examiner calls the deaths \"internally consistent\", which is a clinical way of saying that one hand is behind them." },
      { id: "pattern-public-line", tag: FIC, graphic: false,
        source: "FICTION: invented press-office statement, Harrowmere Police", page: "statement 12",
        summary: "The public was told 'heart failure' for the first three deaths.",
        record: "The first three deaths were described to the public as heart failure. After the fourth report the police said the deaths were suspicious. The Tally had already published every hour beforehand.",
        full: "The first three deaths were described to the public as heart failure. After the fourth report the police said the deaths were suspicious. The Tally had already published every hour beforehand. The press-office statement quotes the cult's word \"judged\" and adds that the police do not use it. Nobody was judged: no court heard from any of the five." },
    ] },
  ],
};

// Floor plan and body diagram. Neutral pictograms; every marker cites an invented FICTION report.
export const diagrams = {
  note: "FICTION: these diagrams show invented scenes from invented reports. Schematic only; dashed items are reconstruction (the invented reports do not give sizes or exact places).",
  items: [
    { id: "maddock-body", kind: "body", title: "FICTION: Corwin Maddock, findings as reported",
      spec: { title: "FICTION: Corwin Maddock (invented)", pose: "lying on the left side on a bed", facing: "front", wounds: [
        { x: 50, y: 12, view: "front", type: "Lips", label: "mild blue discolouration (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 3" },
        { x: 40, y: 38, view: "front", type: "Chest", label: "heart: sudden arrhythmia; no injury to the chest (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 4" },
        { x: 58, y: 40, view: "front", type: "Lungs", label: "heavy with fluid (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 4" },
        { x: 20, y: 54, view: "front", type: "Hands", label: "nail beds mildly blue; no marks of a struggle (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 3" },
        { x: 50, y: 52, view: "front", type: "Stomach", label: "no injury; contents recorded in the report (invented finding)", ref: "FICTION: invented Medical Examiner's report 3, section 5" },
      ] } },
    { id: "maddock-bedroom", kind: "scene", title: "FICTION: Maddock's bedroom (invented), the third death",
      spec: { title: "FICTION: Maddock bedroom (invented)", north: 0, scale: 90,
        rooms: [{ name: "Bedroom", x: 0, y: 0, w: 4.6, h: 3.4, inferred: true, doors: [{ wall: "s", at: 0.6, w: 0.9 }] }],
        objects: [
          { kind: "furniture", label: "Bed", x: 2.2, y: 0.5, w: 2.0, h: 1.6, inferred: true },
          { kind: "body", x: 2.4, y: 0.7, w: 1.5, h: 0.5 },
          { kind: "furniture", x: 0.6, y: 0.6, w: 0.7, h: 0.6, inferred: true },
        ],
        markers: [
          { n: 1, x: 3.15, y: 0.95, label: "Corwin Maddock on the bed on his left side, facing the wall, dressed except for shoes (invented)", ref: "FICTION: invented Harrowmere Police scene report 3, section 2" },
          { n: 2, x: 0.95, y: 0.9, label: "Weekly pill box on the bedside table, Thursday and Friday lids open (invented); later signed out of the evidence store", ref: "FICTION: invented Harrowmere Police scene report 3, section 2" },
          { n: 3, x: 1.05, y: 3.3, label: "Bedroom door, closed, as he always kept it (invented)", ref: "FICTION: invented Harrowmere Police scene report 3, section 2" },
          { n: 4, x: 1.6, y: 1.8, label: "Wall side not given: drawn on the right", ref: "FICTION: invented scene report 3 (the side is not named)", inferred: true },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Three invented exhibits. Descriptions are invented documents' own text.
export const exhibits = [
  { id: "F1", kind: "scene-photo", title: "Scene photograph, the first death", location: "Crale's front room (invented)", notReproduced: true,
    description: { tag: FIC, source: PS(1), page: "report 1, exhibit list",
      summary: "A photograph of the front room where Desmond Crale was found.",
      record: "The photograph shows the armchair in the front room, the switched-off television, and a mug of tea on the arm of the chair. It was taken from the doorway before the body was moved.",
      full: "The photograph shows the armchair in the front room, the switched-off television, and a mug of tea on the arm of the chair. It was taken from the doorway before the body was moved. The scene officer noted that the door chain hung free and that nothing in the room had been disturbed. This exhibit is invented for the game, and so is the room." } },
  { id: "F2", kind: "autopsy-report", title: "Examiner's report on the third death", location: "Harrowmere City Mortuary (invented)", notReproduced: true,
    description: { tag: FIC, source: ME(3), page: "report 3, front page and summary",
      summary: "The examiner's report on Corwin Maddock, with the first mention of a pattern.",
      record: "The report records no injury, the changes in the heart and lungs, and a request that the pill box be tested. It is the first report that notes the pattern across three deaths.",
      full: "The report records no injury, the changes in the heart and lungs, and a request that the pill box be tested. It is the first report that notes the pattern across three deaths. Parts of the toxicology table are blacked out in this copy. This exhibit is invented for the game, and so is the examiner who wrote it." } },
  { id: "F3", kind: "document", title: "A page of the black ledger", location: "Shrine of the Tally (invented)", notReproduced: true,
    description: { tag: FIC, source: "FICTION: invented police exhibit list, the ledger", page: "exhibit 3, description",
      summary: "One page of the cult's black ledger, with five dates written on it.",
      record: "The page lists five dates in blue ballpoint, each followed by an hour. The pages are perforated along one edge. No name appears in the copy shown here, and a fifth line is blacked out.",
      full: "The page lists five dates in blue ballpoint, each followed by an hour. The pages are perforated along one edge. No name appears in the copy shown here, and a fifth line is blacked out. The police note says only that the ledger has been sent to a laboratory. This exhibit is invented for the game, and the ledger has no powers: it is paper and ink." } },
];
