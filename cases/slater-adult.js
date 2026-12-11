// OSCAR SLATER, ADULT PASS (version 2, draft). Imported by cases/slater.js as `adult`, `diagrams` and `exhibits`.
// Source of every fact: docs/ADULT_RESEARCH_crippen_slater.md (Slater sections), rows rated A or B only, re-checked
// against the raw archive.org text of the verbatim trial report (and a second scan for every figure):
// W. Roughead (ed.), Trial of Oscar Slater, Notable Scottish Trials, 2nd ed. (Hodge, 1915), "S" below.
// Page = the printed page the quotation falls on (OCR footer markers; plus or minus 1 where a footer was lost, shown as a range).
// Roman pages (Leading Dates, Introduction) are approximate.
// NOT used: any row rated C; the release date and compensation figure (not confirmed in a raw text); the 1914 inquiry's
// allegation about another man (one unnamed private person, untested, and the witness called it absolutely false: left out entirely).
// No named official other than the witnesses the case already names; the police and court officers appear by their role.
// The game never presents Slater as guilty: the verdict was by a majority, the sentence was commuted, the conviction was
// quashed in 1928, and a quashing is not a declaration of innocence. The record does not settle who killed Miss Gilchrist.
// Injuries are given in the doctors' own clinical words, Summary level kept to cause and weapon; the eye, brain and teeth
// details of the report are not reproduced. No image of her body; the plan is a schematic.
// tag RECORD = stated in the cited source; DISPUTED = the sides differ (the text says who). `rating` is the research file's grade.
const S = "Trial of Oscar Slater (Roughead, ed., Notable Scottish Trials, 2nd ed. 1915)";
const LD = S + ", Leading Dates in the Slater Case";
export const adult = {
  remembrance: "Marion Gilchrist was an unmarried lady of independent means who lived at 15 Queen's Terrace, West Princes Street, Glasgow. The editor of the 1915 trial report gives her age as eighty-two and says she had been tenant of the house for upwards of thirty years; a former servant, asked at the trial, thought about eighty-three. She kept one servant, the maid, and the editor calls her life very retired. A Glasgow jeweller told the court she had been a customer of his firm for about twenty years or more, and her maid said she wore a ring and a brooch every day. She died on 21 December 1908. Everything below is what the 1909 trial record says, in the words of the witnesses, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. Oscar Slater was convicted by a majority verdict on 6 May 1909 and sentenced to death. The sentence was commuted on 25 May 1909, and his conviction was quashed in July 1928 because of the trial judge's misdirection. A quashing is not a declaration of innocence; it means the 1909 verdict does not stand. The record does not settle who killed Miss Gilchrist, and the game does not say. Points the record disputes are marked DISPUTED, with who says what.",
  sections: [
    { id: "scene", title: "Miss Gilchrist's home and the evening of 21 December 1908", passages: [
      { id: "household", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", the maid (examined by the Lord Advocate); the neighbour", page: "50; 78",
        summary: "Miss Gilchrist lived with her maid in a first-floor flat; a neighbour lived directly below.",
        record: "Her maid the maid said: \"She and I were the only occupants of the house.\" She said the house was one of six apartments and a kitchen, and that \"Miss Gilchrist had not very many visitors\". The neighbour lived next door at No. 14; he said \"Her dining-room is just over my dining-room\" and that he \"knew Miss Gilchrist as a neighbour only\"." },
      { id: "lambie-errand", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", the maid (examined by the Lord Advocate)", page: "51",
        summary: "At about seven o'clock her maid went out for a newspaper and was away about ten minutes.",
        record: "The maid said: \"I looked at the kitchen clock just before I went out and I saw that it was just seven o'clock.\" She was \"away from the house about ten minutes altogether\". Before she left, she said, \"I saw Miss Gilchrist sitting on a chair at the dining-room table, with her back to the fire.\"" },
      { id: "adams-heard", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", the neighbour (examined by the Lord Advocate)", page: "78",
        summary: "A neighbour heard a thud and knocks from the flat above and went up to ring.",
        record: "The neighbour said that about seven o'clock he \"heard a sound like a thud, and three distinct knocks\" above, in Miss Gilchrist's dining-room. He went up and rang the bell hard. Waiting at the door he heard what he took to be the maid breaking sticks: \"It seemed as if it was some one chopping sticks — not heavy blows.\" He went down, was sent back up by his sister, and met the maid coming in." },
      { id: "return-and-man", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", the maid (examined by the Lord Advocate)", page: "51-52",
        summary: "When her maid unlocked the door, a man came out past her and went downstairs.",
        record: "The maid said that on her return \"the door at the close mouth was open, and was not as I had left it\". The neighbour was on the landing. She said: \"When I unlocked the door I saw a man coming, and I stepped back.\" The man \"went downstairs\", and \"He did not go down rapidly; he went deliberately.\"" },
      { id: "found-in-dining-room", tag: "RECORD", graphic: true, rating: "A",
        source: S + ", the maid; the neighbour (examined by the Lord Advocate)", page: "52; 79",
        summary: "Her maid found her on the dining-room rug; she had been fatally injured.",
        record: "The maid: \"Then I went into the dining-room and saw Miss Gilchrist lying on the rug in front of the fire. The rug was over her head. I did not see her face.\" The neighbour went in with a constable: \"We uncovered the body and found she had been battered to death, but she was breathing — just breathing.\" The record does not say more about her last minutes.",
        full: "The maid: \"Then I went into the dining-room and saw Miss Gilchrist lying on the rug in front of the fire. The rug was over her head. I did not see her face.\" The neighbour went in with a constable: \"We uncovered the body and found she had been battered to death, but she was breathing — just breathing.\" He ran for a doctor. The maid said that later in the evening she was shown the dining-room again and saw the body exactly as before: \"She was quite dead.\" The record does not say more about her last minutes." },
      { id: "dining-room-scene", tag: "RECORD", graphic: true, rating: "A",
        source: S + ", Prof. John Glaister and Dr Hugh Galt, report of 22 Dec 1908 (read by Glaister)", page: "109",
        summary: "The scene report places her on the hearth rug and found the room otherwise much as it had been.",
        record: "The report says the dining-room \"is a fairly large apartment\" and \"Along the east wall of the room is the fireplace\". On a carpet rug in front of it \"the head was pointing diagonally to the fireplace, and the feet towards the dining-room door\". A chair and a hair rug had been displaced and a coal scuttle slightly moved; \"all the other contents of the room were in their respective positions\". Her spectacles were \"on the table in front of an open magazine\". The fire-irons, grate and fire-bars were bespattered with blood.",
        full: "The report says the dining-room \"is a fairly large apartment\" and \"Along the east wall of the room is the fireplace\". On a carpet rug in front of it \"the head was pointing diagonally to the fireplace, and the feet towards the dining-room door\". A chair and a hair rug had been displaced and a coal scuttle slightly moved; \"all the other contents of the room were in their respective positions\". Her spectacles were \"on the table in front of an open magazine\". The fire-irons, grate, fire-bars, some chair legs and the coal scuttle were bespattered with blood, and the doctors concluded \"that the injuries had been inflicted in the neighbourhood of where the body was found lying\". A complete gold plate of artificial upper teeth lay between the head and the fender." },
      { id: "spare-room-and-brooch", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", the maid (examined by the Lord Advocate)", page: "52",
        summary: "Papers had been scattered in the spare bedroom and a brooch was missing; a ring was left.",
        record: "In the spare bedroom the maid found that \"The papers had been taken out of the box and were scattered about on the floor.\" She missed a brooch that night: \"It was a diamond crescent brooch, and about the size of half a crown.\" She had seen it in its dish on the Sunday, the day before. Beside it was \"a gold and diamond ring which was left, while the brooch was taken\"." },
    ] },
    { id: "injuries", title: "The injuries and the post-mortem (as the doctors reported them)", passages: [
      { id: "pm-general", tag: "RECORD", graphic: true, rating: "A",
        source: S + ", Glaister and Galt, joint post-mortem report of 23 Dec 1908", page: "110-111",
        summary: "Two doctors examined her the next day and reported fatal injuries to the head and chest.",
        record: "The report describes \"a well-nourished elderly woman\" and says: \"Generally speaking, the face and head were both badly smashed.\" It lists wounds on the right cheek, around the right eye and brow, and on the right side of the head, with fractures of the jaws, cheek bones and the bones around the nose and forehead, and a wound on the upper left temple with a linear fracture of the skull vault.",
        full: "The report describes \"a well-nourished elderly woman\" and says: \"Generally speaking, the face and head were both badly smashed.\" It lists wounds on the right cheek, around the right eye and brow, and on the right side of the head, with fractures of the jaws, cheek bones and the bones around the nose and forehead, and a wound on the upper left temple with a linear fracture of the skull vault. Internally \"the skull was fractured through its base\". The report numbers the wounds and gives their sizes; the game does not list them." },
      { id: "pm-chest", tag: "RECORD", graphic: true, rating: "A",
        source: S + ", Glaister and Galt, joint post-mortem report", page: "112",
        summary: "The chest was also injured.",
        record: "On opening the chest the doctors found that \"the breast bone had been fractured completely through its entire thickness\", and \"fractures of the third, fourth, fifth, and sixth ribs were found\" on the right side, with a fracture of the fourth rib on the left. They found both lungs healthy.",
        full: "On opening the chest the doctors found that \"the breast bone had been fractured completely through its entire thickness\", and \"fractures of the third, fourth, fifth, and sixth ribs were found\" on the right side, with a fracture of the fourth rib on the left. They found both lungs healthy and noted that the right breast was slightly discoloured from bruising." },
      { id: "cause-of-death", tag: "RECORD", graphic: true, rating: "A",
        source: S + ", Glaister and Galt, Opinion", page: "112",
        summary: "The doctors gave head and chest injuries, with shock and bleeding, as the cause of death.",
        record: "The doctors' opinion: the cause of death \"was extensive wounds and fractures of bones of face and skull, already described, and fractures of breast bone and ribs, together with shock and bleeding therefrom\", produced \"by forcible contact with a blunt weapon\" with \"considerable force\"." },
      { id: "kneeling-view", tag: "RECORD", graphic: true, rating: "A",
        source: S + ", Prof. John Glaister (examination-in-chief)", page: "113",
        summary: "One doctor gave his view of how the chest injuries arose.",
        record: "Glaister said: \"my view is that the assailant knelt on the woman's chest\" and struck at the head, and that the weight and the force accounted for the rib fractures. He added that the bones of a person over eighty are much more brittle than a younger person's. This is his inference from the injuries and the blood-spatter, not an observation." },
    ] },
    { id: "weapon", title: "The weapon question: the hammer (DISPUTED)", passages: [
      { id: "no-implement-found", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", Glaister; Glaister and Galt, scene report", page: "112; 110",
        summary: "No implement of the killing was found in the dining-room.",
        record: "Glaister: \"I did not find in the dining-room any implement which looked as if it had been used for the purpose of murdering Miss Gilchrist.\" The scene report found that none of the fire-irons or mantelpiece ornaments appeared to have been used. It also records that \"a piece of a large auger or screw-bit\" found in the back green carried several grey hairs and \"what seemed to be blood\"; the game does not draw a conclusion from it." },
      { id: "crown-hammer", tag: "DISPUTED", graphic: false, rating: "A",
        source: S + ", Prof. John Glaister (examination-in-chief and cross-examination)", page: "113; 116",
        summary: "The Crown's surgeon said a hammer could have caused the injuries; under cross-examination he said he could not say it was used.",
        record: "Shown a hammer (label 47), Glaister said: \"This hammer could, in my opinion, in the hands of a strong man and forcibly wielded, have produced the injuries found on that body.\" Cross-examined for the defence he said: \"I cannot say positively that the hammer was used.\" Asked whether he could say there was any blood on it: \"I cannot say it positively.\"" },
      { id: "defence-hammer", tag: "DISPUTED", graphic: false, rating: "A",
        source: S + ", Dr Alexander Veitch (defence surgeon)", page: "196",
        summary: "A defence surgeon called the hammer an unlikely instrument and found no blood on it or on the coat.",
        record: "Dr Veitch, called by the defence, said he examined the hammer for blood: \"I found absolutely no appearance of blood whatsoever.\" He said: \"I consider the hammer that has been produced to be an unlikely instrument to inflict the extensive injuries which are narrated in the report.\" Asked if it could possibly have done so: \"I should say conceivably, but there is absolutely no evidence in my mind to support it.\" Of the coat that was produced: \"I have seen no semblance of a blood stain on the coat.\"" },
      { id: "hammer-origin", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", a saleswoman at the shop; a Sheriff officer who went to New York; Leading Dates", page: "107; 95; lxxiii",
        summary: "The Crown showed that the hammer was one of a set of household tools bought on 10 November and later found in luggage.",
        record: "A saleswoman said a customer came to her shop on 10 November and \"bought a set of tools\", and that she identified the hammer shown to her \"as the one I had sold him\". The Leading Dates list: \"10 November — Slater buys hammer and other household tools.\" A Sheriff officer who went to New York said of the luggage he took charge of: \"No. 47 is a hammer\", \"found in a black leather travelling case\". Whether this hammer was the weapon is the dispute in the passages above." },
    ] },
    { id: "identification", title: "Identification, the brooch and the pawn ticket", passages: [
      { id: "lambie-description", tag: "RECORD", graphic: false, rating: "A",
        source: S + ", the maid (examined by the Lord Advocate)", page: "52",
        summary: "The maid described the man as wearing a dark cap and a fawn overcoat.",
        record: "The maid: \"He was wearing a dark cap, a fawn overcoat, and dark trousers.\" \"He was about 5 feet 7 or 5 feet 8 high.\" She noticed his walk: \"I noticed a peculiarity about his walk; it was a little shaky.\"" },
      { id: "lambie-corridor", tag: "DISPUTED", graphic: false, rating: "A",
        source: S + ", the maid (examination and cross-examination); Leading Dates", page: "53; 58; lxxiii",
        summary: "The maid picked out Slater in a corridor in New York; the defence questioned how.",
        record: "On 26 January 1909, in a corridor outside the New York court, the maid saw three men come along it and said to a detective: \"There is the man that passed me in the hall.\" The Leading Dates say she and the message girl identified Slater there. She said: \"I recognised him by his height and his walk.\" In cross-examination the defence put it to her that the man \"was walking down between the assistant marshal of the United States Court and a man with a large badge\", and that she was there to identify him. She answered that she did not know he was coming: \"I picked him out myself.\"",
        full: "On 26 January 1909, in a corridor outside the New York court, the maid saw three men come along it and said to a detective: \"There is the man that passed me in the hall.\" The Leading Dates say she and the message girl identified Slater there. She said: \"I recognised him by his height and his walk.\" In cross-examination the defence put it to her that the man \"was walking down between the assistant marshal of the United States Court and a man with a large badge\", and that she was there to identify him. She answered that she did not know he was coming: \"I picked him out myself.\" The defence case was that this was not a fair identification. The jury heard both." },
      { id: "adams-identification", tag: "DISPUTED", graphic: false, rating: "A",
        source: S + ", the neighbour (examination and cross-examination)", page: "79; 80",
        summary: "The neighbour said only that Slater closely resembled the man he saw.",
        record: "The neighbour could not be sure of the man's face: \"I cannot exactly swear to his moustache, but if he had any it was very little.\" Of the identification in New York he said: \"I pointed out Slater, but I did not say that he was the man. I said he closely resembled the man.\"" },
      { id: "barrowman", tag: "DISPUTED", graphic: false, rating: "A",
        source: S + ", the message girl (examined by the Lord Advocate; cross-examined)", page: "91-92",
        summary: "A witness who had seen a man in the street identified Slater in court; the defence cross-examined her on what she saw.",
        record: "The message girl, who had seen a man in the street that evening, was asked in court to look at the prisoner: \"Yes, that is the man who knocked against me that night.\" The defence cross-examined her on how fast the man was running and how far his hat was pulled down over his eyes." },
      { id: "the-brooch", tag: "DISPUTED", graphic: false, rating: "A",
        source: S + ", William Sorley (jeweller, examination and cross-examination); " + "Leading Dates", page: "9; lxxiii",
        summary: "The brooch Slater pawned was not Miss Gilchrist's; he had pledged it a month before the killing.",
        record: "The jeweller William Sorley, whose firm had known Miss Gilchrist for twenty years or more, said the last time her diamond crescent brooch was in his possession was in March 1908, when it was cleaned, and that it was the only one she had. Cross-examined, he said the police showed him a brooch with three rows of diamonds: \"How many rows of diamonds had the brooch the police produced to you? — Three rows.\" Asked \"It was no brooch of Miss Gilchrist's at all?\" he answered \"No.\" The Leading Dates record that on 18 November 1908 Slater pledged a diamond crescent brooch with a pawnbroker for £20, a month before the killing." },
    ] },
    { id: "return-and-trial", title: "The return to Scotland and the trial", passages: [
      { id: "return", tag: "RECORD", graphic: false, rating: "A",
        source: LD, page: "lxxiii-lxxiv",
        summary: "Slater was arrested in New York and agreed through his counsel to return for trial.",
        record: "The Leading Dates record that on 26 December Slater and a companion sailed for New York; that on 2 January 1909 he was arrested on the arrival of the Lusitania at New York; and that on 6 February \"Slater by his counsel consents to return to Scotland for trial\". The book does not give his reasons. He sailed for Glasgow on 14 February and on 20 April pleaded \"Not Guilty\"." },
    ] },
    { id: "outcome", title: "The verdict and what followed", passages: [
      { id: "verdict", tag: "RECORD", graphic: false, rating: "A/B",
        source: S + ", verdict and sentence; Appendix III (memorial on Slater's behalf, by his legal advisers)", page: "246; 259",
        summary: "On 6 May 1909 a jury convicted him by a majority and the sentence was death. This verdict was later quashed.",
        record: "The trial ran from 3 to 6 May 1909 in the High Court of Justiciary in Edinburgh. The jury \"returned in an hour and ten minutes\"; the foreman said: \"The jury, by a majority, find the prisoner guilty as libelled.\" The court's record gives no count. A memorial later written by Slater's own legal advisers says the majority was \"nine to six\" (their figure, not the court's). Slater then said: \"You are convicting an innocent man.\" The sentence was execution on Thursday, 27 May. The conviction was quashed in 1928 (below)." },
      { id: "commutation", tag: "RECORD", graphic: false, rating: "A",
        source: LD, page: "lxxiv",
        summary: "The death sentence was commuted on 25 May 1909; an official inquiry was ordered in 1914.",
        record: "The Leading Dates record: \"25 May — Capital sentence commuted to penal servitude for life.\" On 8 July 1909 \"Slater removed from Duke Street Prison to Peterhead\". On 8 April 1914 an \"Inquiry ordered by the Secretary for Scotland\" was held in Glasgow; on 17 June the Scottish Secretary said no case had been established which would justify interference with the sentence.",
        full: "The Leading Dates record: \"25 May — Capital sentence commuted to penal servitude for life.\" On 8 July 1909 \"Slater removed from Duke Street Prison to Peterhead\". On 8 April 1914 an \"Inquiry ordered by the Secretary for Scotland\" was held in Glasgow; on 17 June the Scottish Secretary said no case had been established which would justify interference with the sentence. The inquiry's evidence was issued as a Parliamentary Paper on 26 June. The game does not repeat the allegations made at that inquiry; they were untested." },
      { id: "conviction-quashed", tag: "RECORD", graphic: false, rating: "B",
        source: "Oscar Slater, Wikipedia (secondary: the two sentences quoted below); the same ruling in the primary: Roughead (ed.), Trial of Oscar Slater, 3rd ed. (1929), Introduction pp. liv-lvi and Appendix X", page: "Wikipedia, no page; 3rd ed. liv-lvi, 322-323",
        summary: "In July 1928 the Court of Criminal Appeal quashed the conviction because of the judge's misdirection; that is not a declaration of innocence.",
        record: "A 1927 book led the Solicitor General for Scotland \"to conclude that it was no longer proven that Slater was guilty\". Slater's conviction \"was quashed in July 1928 on the grounds that [the trial judge] had failed to direct the jury about the irrelevance of allegations relating to Slater's previous character\" (the judge's name is withheld here). That is a quashing for misdirection: it set the 1909 verdict aside, and it is not a finding that Slater was innocent or that anyone else did it. No other person was convicted." },
    ] },
  ],
};

// Schematic diagrams (src/diagram.js). Facts only: a marker without a record citation is not drawn.
// The record gives the dining-room's contents and the body's position relative to the fireplace and door, but no
// dimensions and no door wall, so the room outline is a reconstruction (dashed) and unplaced items are inferred.
export const diagrams = {
  note: "Schematic only: positions come from the record where it gives them; dashed items are reconstruction. The record names the east wall for the fireplace and says the body lay on the hearth rug with the head diagonally towards the fireplace and the feet towards the door. It gives no room dimensions, so the scale bar is not a measurement, and it does not say which wall holds the door or the windows. The angle of the figure is schematic.",
  items: [
    { id: "dining-room", kind: "scene", title: "The dining-room, 15 Queen's Terrace (plan is a reconstruction)",
      spec: { title: "The dining-room (plan is a reconstruction)", north: 0, scale: 80,
        rooms: [{ name: "Dining-room", x: 0, y: 0, w: 6, h: 4.6, inferred: true, doors: [{ wall: "w", at: 3.4, w: 0.9 }] }],
        objects: [
          { kind: "furniture", label: "Fireplace", x: 5.55, y: 1.4, w: 0.45, h: 1.8 },
          { kind: "furniture", x: 3.5, y: 1.0, w: 1.9, h: 2.4 },
          { kind: "furniture", label: "Table", x: 1.8, y: 0.5, w: 1.3, h: 0.8, inferred: true },
          { kind: "body", x: 3.7, y: 2.1, w: 1.6, h: 0.45, angle: 150 },
        ],
        markers: [
          { n: 1, x: 4.5, y: 2.3, label: "Miss Gilchrist, on the hearth rug in front of the fireplace (the rug is the large rectangle): head diagonally towards the fireplace, feet towards the dining-room door", ref: "Glaister and Galt, scene report, S p. 109; the maid, S p. 52" },
          { n: 2, x: 5.2, y: 1.25, label: "Fireplace, on the east wall: fire-irons, grate and fire-bars bespattered with blood; a complete plate of artificial upper teeth lay between the head and the fender", ref: "Glaister and Galt, scene report, S p. 109" },
          { n: 3, x: 2.45, y: 0.9, label: "Her spectacles on the table in front of an open magazine; the chair that stood there was found displaced. The table's place in the room is not given", ref: "Glaister and Galt, scene report, S p. 109", inferred: true },
          { n: 4, x: 2.6, y: 4.0, label: "A coal scuttle, slightly moved, and chair legs nearby were spattered with blood; their places are not given", ref: "Glaister and Galt, scene report, S p. 109", inferred: true },
          { n: 5, x: 0.4, y: 3.85, label: "Dining-room door: the feet pointed towards it; which wall it is in is not given, so it is drawn on the west", ref: "Glaister and Galt, scene report, S p. 109", inferred: true },
          { n: 6, x: 5.6, y: 0.3, label: "Two windows look into West Princes Street; which wall they are in is not given, so none is drawn and this note sits at the edge of the plan", ref: "The maid, S p. 50; Glaister and Galt, scene report, S p. 109", inferred: true },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Descriptions are the record's own text; no image of any person or body.
export const exhibits = [
  { id: "47", kind: "object", title: "A hammer (label 47)", location: "Crown production list; found in luggage in New York", notReproduced: true,
    description: { tag: "DISPUTED", source: S + ", Prof. Glaister; Dr Veitch; a saleswoman; a Sheriff officer", page: "113; 196; 107; 95",
      summary: "A hammer the Crown's surgeon said could have caused the injuries; a defence surgeon called it unlikely.",
      record: "The Crown's surgeon said the hammer \"could\" have produced the injuries; the defence surgeon called it \"an unlikely instrument\" and found \"absolutely no appearance of blood whatsoever\" on it. A saleswoman said it was one of a set of tools sold on 10 November.",
      full: "The Crown's surgeon said the hammer \"could\" have produced the injuries but, cross-examined, \"I cannot say positively that the hammer was used\". The defence surgeon called it \"an unlikely instrument\" and found \"absolutely no appearance of blood whatsoever\" on it. A saleswoman said it was one of a set of tools sold on 10 November, and a Sheriff officer said it was found in a black leather travelling case among luggage recovered in New York." } },
  { id: "51", kind: "object", title: "Diamond crescent 3-row brooch (label 51)", location: "Crown production list; pledged with a pawnbroker on 18 November 1908", notReproduced: true,
    description: { tag: "DISPUTED", source: S + ", list of productions; William Sorley (cross-examination); Leading Dates", page: "3-4; 9; lxxiii",
      summary: "A three-row diamond crescent brooch; the jeweller said it was not Miss Gilchrist's.",
      record: "The production list describes it as a \"Diamond crescent 3-row brooch\". The jeweller William Sorley said it had three rows of diamonds and \"No\" when asked whether it was any brooch of Miss Gilchrist's at all.",
      full: "The production list describes it as a \"Diamond crescent 3-row brooch\". The jeweller William Sorley said it had three rows of diamonds and \"No\" when asked whether it was any brooch of Miss Gilchrist's at all. The Leading Dates record that on 18 November 1908, a month before the killing, Slater pledged a diamond crescent brooch with a pawnbroker for £20." } },
  { id: "52", kind: "document", title: "Pawn ticket for the brooch (label 52)", location: "Found in a pocket-book on Slater when searched", notReproduced: true,
    description: { tag: "RECORD", source: S + ", list of productions; a Sheriff officer who searched Slater; Leading Dates", page: "3-4; 95; lxxiii",
      summary: "The pawn ticket for the three-row brooch.",
      record: "The production list gives \"Pawn ticket for same\" after the three-row brooch. A Sheriff officer who searched Slater said he found a pocket-book that held a pawn ticket, \"production No. 52\".",
      full: "The production list gives \"Pawn ticket for same\" after the three-row brooch. A Sheriff officer who searched Slater said he found a pocket-book that held a pawn ticket, \"production No. 52\". The ticket relates to the brooch pledged on 18 November 1908; the jeweller said that brooch was not Miss Gilchrist's." } },
];
