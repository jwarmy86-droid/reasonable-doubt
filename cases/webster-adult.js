// WEBSTER / PARKMAN, ADULT PASS (version 2, draft). Imported by cases/webster.js as `adult`, `diagrams` and `exhibits`.
// Source of every fact: docs/ADULT_RESEARCH_webster_bartlett.md Part 1, rows rated A or B only, re-verified by grep against the
// raw archive.org text of W (below) on 2026-11-15 (builder W5-A). NOT used: any row rated C (W-68, the sentence date).
// Restraint (docs/CONTENT_POLICY.md): the research recommends no itemised dismemberment on screen. Summary and Record levels
// keep to "remains found in separate places, examined by a named committee, identified by the teeth". Itemised findings
// (absent organs, the head separated) appear ONLY at the Full level, in the committee's own clinical words (Chair decision: Full is the
// explicit tier the owner asked for). Nothing beyond that: no saw, no discolouration, no body diagram. Evidence is shown as redacted exhibit cards and a plan of the vault.
// The report's editor, George Bemis, was associate counsel for the Government, so its framing is not neutral; testimony is quoted.
// Webster's later confessional statement is paraphrased only, tagged DISPUTED, and never used as proof. This is NOT a wrongful-
// conviction case and the file never says so. No killer point of view.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = witnesses or sides differ (the text says who). `rating` is the research file's grade.
// `page` = printed page of W (OCR text, plus or minus 1; the OCR running heads are noisy, see the research file).
const W = "Bemis (reporter), Report of the Case of John W. Webster (Boston, 1850), archive.org reportcasejohnw00courgoog";
export const adult = {
  remembrance: "The janitor of the Medical College told the court he had known Dr George Parkman for twenty years. The Government's opening said he was last seen alive entering the Medical College in Grove Street at \"fifteen minutes before two o'clock\" on Friday 23 November 1849, and a Harvard professor told the court that the Parkman professorship of anatomy was named in his honour. A medical witness remembered him as a great walker, and a fast one. He is the reason this file exists. Everything below is what the 1850 trial report says, in the words of the witnesses, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. John W. Webster was convicted of the murder of Dr George Parkman and hanged on 30 August 1850. The report it comes from was edited by George Bemis, who sat as associate counsel for the Government, so its framing is not neutral; the testimony is quoted as printed. Points the record leaves open, or where witnesses differ, are marked DISPUTED, with who says what.",
  sections: [
    { id: "discovery", title: "The discovery and the scene", passages: [
      { id: "vault-found", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", the Government's opening (Attorney General); Ephraim Littlefield, janitor", page: "14; 114",
        summary: "On 30 November 1849 human remains were found in the vault under the privy of Professor Webster's laboratory.",
        record: "The Government's opening said that on Friday 30 November, \"in a vault of the privy connected with the prisoner's laboratory at the Medical College, were found certain parts of a human body\". The janitor, Ephraim Littlefield, said he began breaking through the cellar wall \"about three o'clock\"." },
      { id: "route-and-opening", tag: "DISPUTED", graphic: false, rating: "A",
        source: W + ", the City Marshal; Ephraim Littlefield (direct)", page: "49; 118",
        summary: "Police and the janitor reached the vault through an opening in a cellar wall; the two witnesses give its size differently.",
        record: "The Marshal said that after going down through a trap-door \"we crawled along upon the ground underneath the floor, some sixty feet, to the back or north wall of the building\", where a hole was pierced through the cross wall, \"about eighteen inches square\". Littlefield, describing the same opening, said: \"The aperture is about eighteen inches one way, and perhaps ten or twelve inches the other.\" The two sizes are not reconciled in the report." },
      { id: "first-sight", tag: "RECORD", graphic: true, rating: "A",
        source: W + ", Ephraim Littlefield; the City Marshal; Dr H. J. Bigelow (as reported by the Marshal)", page: "117-118; 50",
        summary: "Parts of a body lay in the vault, with water running over them from the sink above. A doctor confirmed they were human.",
        record: "Littlefield said that when he held his light forward \"the first thing which I saw, was the pelvis of a man, and two parts of a leg.\" The Marshal said \"the water from the sink was running down and spattering over them.\" The remains lay not directly under the privy opening but \"had fallen outwards, towards the outer, or northern wall.\" Dr Bigelow, asked whether they were parts of a human body, said yes, and said the place was not one for dissecting-room material.",
        full: "Littlefield said that when he held his light forward \"the first thing which I saw, was the pelvis of a man, and two parts of a leg.\" The Marshal said \"the water from the sink was running down and spattering over them\", and that they \"passed out three or four pieces of a body\" on a board: \"a pelvis, a thigh and a leg.\" The remains lay not directly under the privy opening but \"had fallen outwards, towards the outer, or northern wall.\" Dr Bigelow, asked whether they were parts of a human body, said yes, and when asked whether they were from a dissecting-room, said \"it was not the place for them\"." },
      { id: "tea-chest-found", tag: "RECORD", graphic: true, rating: "A",
        source: W + ", the Government's opening; Kingsley (agent for the Parkman estate); the police officer who opened the tea-chest", page: "15; 39 (inferred); 172",
        summary: "The next day a tea-chest in a corner of the laboratory was turned out. It held further remains packed in tan, and a knife.",
        record: "The Government's opening said that on the Saturday there was found in a remote corner of the laboratory a tea-chest, containing \"imbedded in a quantity of tan, and covered with minerals\" further remains, and \"a hunting-knife of a peculiar description\". A witness for the Parkman family said \"A large knife fell out of the tan ; I should call it a jack-knife.\" The officer who turned the chest out said the knife was found in it.",
        full: "The Government's opening said that on the Saturday there was found in a remote corner of the laboratory a tea-chest, containing \"imbedded in a quantity of tan, and covered with minerals, the thorax or chest of a human body, the left thigh from the hip to the knee, and a hunting-knife of a peculiar description.\" Kingsley said that \"A large knife fell out of the tan ; I should call it a jack-knife.\" The police officer who opened the tea-chest said the trunk \"tumbled out, with one of the thighs placed inside of it\", the thigh \"tied round with a piece of twine at one end.\"" },
      { id: "privy-key", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Kingsley; the Government's opening", page: "39 (inferred); 15",
        summary: "A key to the privy was found; it did not fit.",
        record: "Kingsley said a key was found and two men went down to try it: \"They came back, saying that it did not fit\". The opening said some parts were never found at all: the report lists them as the head, the arms, the hands, the feet and one lower leg." },
    ] },
    { id: "remains", title: "The committee's examination and the identification", passages: [
      { id: "committee-findings", tag: "RECORD", graphic: true, rating: "A",
        source: W + ", Report of the Medical Committee (Drs Lewis, Gay and Stone), read by Dr Winslow Lewis Jr", page: "62-65",
        summary: "A committee of three doctors examined the remains and concluded they were parts of one body.",
        record: "The committee \"examined five portions of a human subject, viz. : a thorax, a pelvis, two thighs, and a left leg.\" Dr Lewis said: \"There is not the least doubt, that the five parts belonged to one and the same human body.\" The report put the age of the person \"between fifty and sixty years\".",
        full: "The committee \"examined five portions of a human subject, viz. : a thorax, a pelvis, two thighs, and a left leg.\" In the report's clinical words: \"Fracture of the fifth right rib, apparently recent\"; \"Heart and diaphragm, wanting.\"; \"No liver, right kidney, pancreas, stomach, or intestines.\" Dr Lewis said \"The head had been separated from the trunk, just below what is called the Adam's-apple\" and \"There is not the least doubt, that the five parts belonged to one and the same human body.\" The committee put the age \"between fifty and sixty years\"." },
      { id: "lewis-caution", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Dr Winslow Lewis Jr (cross-examination)", page: "65",
        summary: "Dr Lewis said that without being told Parkman was missing he would not have thought the remains were his.",
        record: "On cross-examination Dr Lewis said: \"If I had not been told that he was missing, I should not have spontaneously conceived the idea, that this was his body.\" and \"There were no peculiar marks, that I discovered, about the remains.\"" },
      { id: "dissecting-room", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Dr James W. Stone; Prof. Oliver W. Holmes", page: "67; 98",
        summary: "Doctors said the remains did not look like dissecting-room material, and one said whoever did it knew anatomy.",
        record: "Dr Stone said \"There was but little appearance of these remains having been parts of a subject for dissection.\" Professor Holmes said: \"It showed that the person knew where to cut. I should say, generally, that there was no botching about the business.\" That is an opinion given in court." },
      { id: "teeth-identification", tag: "DISPUTED", graphic: false, rating: "A",
        source: W + ", Dr Nathan C. Keep (pp. 80-85); Dr W. T. G. Morton for the defence (pp. 258-260); the Chief Justice's charge (p. 465); Prof. Jeffries Wyman (p. 94)", page: "80-85; 258-260; 465; 94",
        summary: "Identity rested mainly on the teeth. The dentist who made them said they were Parkman's; the defence dentist said they bore no particular marks.",
        record: "Dr Keep, who made a set of teeth for Dr Parkman in 1846, said of the blocks recovered from the furnace: \"I recognized them, as the teeth which I had made for Dr. Parkman, in 1846.\" He said he had \"ground the inside of the lower blocks, next to the tongue, so as to make more room\", and \"I recognized them at once, without the moulds\". For the defence Dr Morton said: \"I see no particular marks about these teeth, by which to identify them.\" But he also said \"I never saw a set thus complete, made for one person, that would answer for another ; the case might happen ; once, in a thousand times.\" The Chief Justice told the jury that identity by size and shape alone \"would be equivocal and fail in the character of conclusiveness upon the point of identity\".",
        full: "Dr Keep, who made a set of teeth for Dr Parkman in 1846, said of the blocks recovered from the furnace: \"I recognized them, as the teeth which I had made for Dr. Parkman, in 1846.\" He said he had \"ground the inside of the lower blocks, next to the tongue, so as to make more room\", and \"I recognized them at once, without the moulds\"; the right lower block he took \"from exclusion\". The chemist Dr Jackson said the furnace held \"a human tooth, with a hole in it\" and \"three blocks of mineral teeth, with platinum rivets\". For the defence Dr Morton said: \"I see no particular marks about these teeth, by which to identify them.\" His own spare block fitted the cast: \"it fits as perfectly as I could make it.\" He also said \"I never saw a set thus complete, made for one person, that would answer for another ; the case might happen ; once, in a thousand times.\" The Chief Justice told the jury that identity by size and shape alone \"would be equivocal and fail in the character of conclusiveness upon the point of identity\"." },
      { id: "furnace-finds", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Dr Charles T. Jackson (deposition)", page: "74",
        summary: "Fragments, teeth and small objects were recovered from the assay furnace.",
        record: "Dr Jackson listed \"numerous fragments of a human skull\", the tooth and the blocks of mineral teeth described above, and \"A pearl shirt-button was also found in the furnace, partially calcined.\" From the ashes he reported: \"In the portion of ashes and cinders, worked by me, 30 grains of gold were found.\"" },
    ] },
    { id: "disputes", title: "What the record leaves open", passages: [
      { id: "chest-hole", tag: "DISPUTED", graphic: true, rating: "A",
        source: W + ", Drs Strong, Lewis, Stone and Wyman; the police officer who opened the tea-chest; another police officer on the search", page: "70; 66; 68; 97; 172; 98",
        summary: "A hole in the chest wall was argued over: some doctors said a knife, others said they could not tell, or that it was made by something else.",
        record: "Dr Strong found, \"on the under side of the sixth rib, exactly under the hole, a clean cut on the ribs.\" Against that, Dr Lewis said \"I could not say that the hole in the left side was a stab\" and that it \"might have been made by pushing a finger through\". Dr Stone said \"The edges of the aperture were rough, as if the hole had been made by a stick.\" Professor Wyman said \"I saw a hole in the left side of the thorax, and inferred, that it was not made with a knife.\" The police officer who opened the tea-chest said he \"supposed that the knife I had, would fit the hole ; but I did not try it.\" Another police officer on the search said it was about the size of the jack-knife. Dr Lewis could not say whether it was made \"before, or after, death\". The record does not settle this.",
        full: "The committee report described \"An opening, slightly ragged, about one and a half inches in length, under the left nipple, between the sixth and seventh ribs, extending into the cavity of the chest.\" Dr Strong found, \"on the under side of the sixth rib, exactly under the hole, a clean cut on the ribs.\" Against that, Dr Lewis said \"I could not say that the hole in the left side was a stab\" and that it \"might have been made by pushing a finger through\". Dr Stone said \"The edges of the aperture were rough, as if the hole had been made by a stick.\" Professor Wyman said \"I saw a hole in the left side of the thorax, and inferred, that it was not made with a knife.\" The police officer who opened the tea-chest said he \"supposed that the knife I had, would fit the hole ; but I did not try it.\" Another police officer on the search said \"saw the hole there, already cut\" and that it was \"about the size of the jack-knife\". Professor Holmes said a stab there \"would not necessarily occasion a great effusion of blood, externally.\" Dr Lewis could not say whether it was made \"before, or after, death\". The record does not settle this." },
      { id: "skull-fragments", tag: "DISPUTED", graphic: true, rating: "A",
        source: W + ", Prof. Jeffries Wyman (catalogue read, and cross-examination); defence closing", page: "94; 96; 303",
        summary: "Whether some skull fragments were broken before the furnace was argued; the expert called his own sign only presumptive.",
        record: "Professor Wyman's catalogue said some fragments \"do not present the appearance of having been fractured by the process of calcination, but by mechanical violence, previous to the calcination.\" He then said \"I do not consider the sign as absolute, but only presumptive evidence.\" On cross-examination he allowed that violence in removing the bones from the furnace \"may have been the cause of the appearance in question.\" In its closing the defence said Professor Holmes was of the opinion \"that no satisfactory conclusion could be formed\" either way. Closing speeches are argument, not evidence. The record does not settle this." },
      { id: "leg-inconsistency", tag: "DISPUTED", graphic: false, rating: "A",
        source: W + ", the Government's opening; Kingsley; the Medical Committee", page: "14; 39 (inferred); 62",
        summary: "The report is not consistent about which leg lay in the vault; the committee's list is the post-mortem record.",
        record: "The Government's opening described \"the left leg from the knee to the ankle\" in the vault. Kingsley said \"a pelvis, the right thigh, and right leg ; I think it was the right thigh and right leg\", and hedged with \"I think\". The committee, which examined the portions, listed \"two thighs, and a left leg\". The game does not build a contradiction on the leg." },
      { id: "burning-time", tag: "DISPUTED", graphic: false, rating: "A",
        source: W + ", Dr Winslow Lewis Jr", page: "66",
        summary: "A doctor gave a time for how long a furnace would take, then said it deserved little reliance.",
        record: "Dr Lewis said it would take \"perhaps, two hours. But this would depend upon the kind, and quantity, of fuel used.\" He then said of his own estimate that he gave it \"with very great hesitation, and as worthy of but little reliance.\"" },
      { id: "manner-of-death", tag: "DISPUTED", graphic: false, rating: "B",
        source: W + ", Dr Woodbridge Strong (direct and cross-examination); the Chief Justice's charge", page: "70-71; 470",
        summary: "No witness saw how Dr Parkman died. A doctor inferred bleeding from violence; the charge said the fact of the killing had to be proved.",
        record: "Dr Strong said: \"My inference from this would be, that the person bled to death from violence.\" On cross-examination he said death \"might ensue immediately\" from such a wound \"and the bleeding have been wholly internal.\" The Chief Justice told the jury: \"The evidence must establish the corpus delicti\", the offence as charged. The report records no eyewitness to the killing, and the trial rested on circumstantial evidence; that is this file's reading of the record. The later confessional statement is dealt with below." },
    ] },
    { id: "outcome", title: "The verdict, the later statement and what followed", passages: [
      { id: "verdict", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", the verdict", page: "497",
        summary: "The jury found John W. Webster guilty of murder.",
        record: "The foreman's answer was recorded as: \"Foreman, — Guilty !\" The Chief Justice had told the jury earlier: \"It is not sufficient that it is probable only ; it must be reasonably and morally certain.\"" },
      { id: "later-statement", tag: "DISPUTED", graphic: false, rating: "A",
        source: W + ", Webster's confessional statement to the Governor's Council (his own account, in a petition to reduce his sentence), and the report's later summary of it", page: "566; 686 (inferred)",
        summary: "After the trial Webster said he had struck one blow in sudden anger and denied planning it. That is his own account, not a finding.",
        record: "In a statement made after the verdict, while seeking to have his sentence reduced, Webster admitted that he had killed Dr Parkman, saying that he struck a single blow with a piece of wood in a moment of anger during a quarrel, with no plan beforehand. This is his own account, put forward to ask for mercy. It was not tested by cross-examination, and the game does not treat it as proof of anything beyond what he claimed. The trial verdict had already been given on the evidence." },
      { id: "execution", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Warrant and the Sheriff's return", page: "591",
        summary: "The sentence was carried out on 30 August 1850.",
        record: "The Sheriff's return states that the warrant \"was duly executed on him by that officer\" on \"the said thirtieth day of August, eighteen hundred and fifty\". (The year is misprinted \"1860\" in places in the plain-text copy; the return itself says 1850.)" },
      { id: "editor-note", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Table of Contents and the Chief Justice's order admitting counsel", page: "contents list; 100",
        summary: "The report's editor was one of the prosecuting lawyers, so its framing is not neutral.",
        record: "The report's own contents list \"Admission of Mr. Bemis as Associate Counsel for the Government\". The same George Bemis then examined witnesses for the Commonwealth and is named on the title page as the report's author. His testimony pages are used here as printed; his framing is not neutral." },
    ] },
  ],
};

// Schematic diagram (src/diagram.js, spec.schematic: true): generic dashed shapes and relative placement only, no scale, no north arrow,
// no numerals drawn. The record gives only these, and they appear as quoted wording in the legend: the crawl of "some sixty feet" from the
// trap-door to the back or north wall; the cross wall meeting the back wall at right angles; the opening "about eighteen inches square"
// "within a foot or two of the back wall"; the privy-hole "not more than eighteen inches or two feet from the rear wall"; the opening "about
// half way from the ground to the floor"; remains "fallen outwards, towards the outer, or northern wall"; the tea-chest "in a remote corner
// of the laboratory". Room sizes and every marker position along a wall are NOT recorded and are inventions of the drawing: shapes are dashed.
// No body diagram: the research and the content policy recommend redacted exhibit cards instead.
export const diagrams = {
  note: "Schematic, not to scale. The record gives distances from the back (north) wall (the crawl was \"some sixty feet\" to it; the privy-hole was some eight or nine feet above the ground and the opening about half way from the ground to the floor) but no overall dimensions, and does not say on which side of the cross wall the vault lay. The shapes, their sizes and where each marker sits along a wall are the drawing's, not the record's; the laboratory (which lay above) is drawn beside; dashed items are reconstruction.",
  items: [
    { id: "vault-plan", kind: "scene", title: "The space under the laboratory: the vault wall opening",
      spec: { title: "Space beneath the laboratory (schematic)", schematic: true,
        rooms: [
          { name: "Space beneath the laboratory", x: 0, y: 0, w: 10, h: 4, inferred: true },
          { name: "Laboratory, above (drawn beside; layout not recorded)", x: 0, y: 5, w: 6, h: 4, inferred: true },
        ],
        objects: [
          { kind: "furniture", x: 0, y: 0, w: 0.2, h: 4 },
          { kind: "furniture", x: 0, y: 2.3, w: 2.4, h: 0.2 },
        ],
        markers: [
          { n: 1, x: 1.3, y: 3.1, label: "Opening in the cross wall, about eighteen inches square, within a foot or two of the back wall (a second witness: eighteen inches one way, ten or twelve the other)", ref: "The City Marshal, W p. 49; Littlefield, W p. 118" },
          { n: 2, x: 1.3, y: 1.55, label: "The privy-hole above, not more than eighteen inches or two feet from the rear wall. Its place along the wall is not recorded", ref: "The City Marshal (cross-examination), W p. 51; Littlefield, W p. 118", inferred: true },
          { n: 3, x: 2.8, y: 3.3, label: "Remains lay fallen outwards, towards the northern wall. Which side of the cross wall is not recorded", ref: "Littlefield, W p. 118", inferred: true },
          { n: 4, x: 9.0, y: 1.0, label: "Trap-door, where the crawl of \"some sixty feet\" to the back wall began. Its place is not recorded", ref: "The City Marshal, W p. 49", inferred: true },
          { n: 5, x: 4.5, y: 7.2, label: "Tea-chest, in a remote corner of the laboratory. Which corner is not recorded", ref: "Government's opening, W p. 15", inferred: true },
          { n: 6, x: 0.2, y: 3.6, label: "Back (north) wall, where the crawl ended. The cross wall met it at right angles", ref: "The City Marshal, W p. 49 (\"the back or north wall of the building\")" },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Descriptions are the record's own text; no image of any person or body.
export const exhibits = [
  { id: "1", kind: "object", title: "The tea-chest", location: "A corner of the laboratory, Medical College", notReproduced: true,
    description: { tag: "RECORD", source: W + ", the Government's opening; Kingsley; the police officer who opened the tea-chest", page: "15; 39 (inferred); 172",
      summary: "A tea-chest packed with tan and minerals, found on the Saturday.",
      record: "The Government's opening described \"a tea-chest, containing imbedded in a quantity of tan, and covered with minerals\" in a remote corner of the laboratory. It was turned out on the Saturday.",
      full: "The Government's opening described \"a tea-chest, containing imbedded in a quantity of tan, and covered with minerals\" in a remote corner of the laboratory, and said it held the thorax, the left thigh and a knife. The police officer who opened the tea-chest said when it was turned over \"the trunk of a human body tumbled out, with one of the thighs placed inside of it\"." } },
  { id: "2", kind: "object", title: "The knife", location: "Found in the tea-chest", notReproduced: true,
    description: { tag: "RECORD", source: W + ", the Government's opening; Kingsley; the police officer who opened the tea-chest", page: "15; 39 (inferred); 172",
      summary: "A knife found in the tea-chest.",
      record: "The opening called it \"a hunting-knife of a peculiar description\"; a witness for the Parkman family said \"I should call it a jack-knife.\" Whether it made the hole in the chest was disputed (see the chest-hole passage).",
      full: "The opening called it \"a hunting-knife of a peculiar description\"; Kingsley said \"A large knife fell out of the tan ; I should call it a jack-knife.\" The police officer who opened the tea-chest said he \"supposed that the knife I had, would fit the hole ; but I did not try it.\" Dr Lewis said \"I could not say that the hole in the left side was a stab.\" The record does not settle whether this knife made it." } },
  { id: "3", kind: "object", title: "The blocks of mineral teeth", location: "Recovered from the assay furnace", notReproduced: true,
    description: { tag: "RECORD", source: W + ", Dr Charles T. Jackson; Dr Nathan C. Keep; Dr W. T. G. Morton", page: "74; 80-85; 258-260",
      summary: "Dental work recovered from the furnace, the main evidence of identity.",
      record: "Dr Jackson listed \"three blocks of mineral teeth, with platinum rivets\". Dr Keep said \"I recognized them, as the teeth which I had made for Dr. Parkman, in 1846.\" The defence dentist, Dr Morton, said \"I see no particular marks about these teeth, by which to identify them.\"",
      full: "Dr Jackson listed \"a human tooth, with a hole in it\" and \"three blocks of mineral teeth, with platinum rivets\". Dr Keep said \"I recognized them, as the teeth which I had made for Dr. Parkman, in 1846\", and that he had \"ground the inside of the lower blocks, next to the tongue, so as to make more room.\" Dr Morton said \"I see no particular marks about these teeth, by which to identify them\", and that his own spare block \"fits as perfectly as I could make it.\"" } },
];
