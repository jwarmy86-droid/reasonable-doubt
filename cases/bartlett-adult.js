// R v ADELAIDE BARTLETT, ADULT PASS (version 2, draft). Imported by cases/bartlett.js as `adult`, `diagrams` and `exhibits`.
// Source of every fact: docs/ADULT_RESEARCH_webster_bartlett.md Part 2, rows rated A or B only, re-checked word for word
// by grep against the raw OCR text of the printed trial report (archive.org item trialadelaideba00bealgoog):
// Edward Beal (ed.), The Trial of Adelaide Bartlett for Murder (London: Stevens and Haynes, 1886), "B" below.
// NOT used: any row rated C; the Stevenson "insuperable difficulty" exchange (the print is garbled and was not confirmed);
// the Webster rows; any account of how the chloroform got into the stomach, because the record never settles it.
// Crown counsel are not named (standing names rule): the Attorney-General appears by title only.
// ACQUITTED: Adelaide Bartlett was found Not Guilty on 17 April 1886; the minister was acquitted on the judge's direction on
// day one. Neither is shown or implied to be guilty. "Grave suspicion" appears only inside the foreman's full sentence,
// next to the acquittal.
// There are no wounds in this record, so there is NO body diagram: the delta is the scene, the body and the findings.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = witnesses or sides differ (the text says who). `rating` is the research file's grade.
// `page` = printed page of B (OCR text, plus or minus 1).
const B = "Trial of Adelaide Bartlett (Beal, ed., 1886)";
const VERDICT_WORDS = "although we think grave suspicion is attached to the prisoner, we do not think there is sufficient evidence to show how or by whom the chloroform was administered";
export const adult = {
  remembrance: "Thomas Edwin Bartlett, called Edwin, was 40 and a grocer and provision dealer. His father told the court that he was in business with a partner. He and his wife, Adelaide, lived at 85 Claverton Street, Pimlico. Everything below is what the 1886 trial record says, in the words of the witnesses, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. Adelaide Bartlett was tried for murder and ACQUITTED on 17 April 1886: the jury found her Not Guilty. The minister, charged with her, was acquitted on the first day on the judge's direction after the Crown offered no evidence against him. Neither is shown or implied to be guilty. There are no wounds in this case: the record is about a room, a body and what doctors found. The record never settles how the chloroform came to be in the stomach, or whether it caused the death; those points are marked DISPUTED, with who says what.",
  sections: [
    { id: "scene", title: "The room and where Edwin Bartlett lay", passages: [
      { id: "the-room", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", Dr Leach (examination and cross-examination); the landlord", page: "44; 137; 139",
        summary: "He lay on a camp-bedstead in the front drawing-room, near the window, with its head close to the fireplace wall.",
        record: "The landlord found him on the bed in the front drawing-room, in the corner \"next to the fireplace\". Dr Alfred Leach, who had treated him, said he lay \"In a camp-bedstead, where I had always seen him\", \"Near the window\". Dr Leach said the head of the bed was in a shallow alcove formed by the projecting fireplace wall, \"as near the mantel-piece as the alcove will allow it to be\", and that the table was not near the bed: \"the table was in the middle of the room\"." },
      { id: "on-the-bed", tag: "DISPUTED", graphic: true, rating: "A",
        source: B + ", the landlord; Dr Leach; Dr Leach reporting Mrs Bartlett", page: "44; 137; 143-144",
        summary: "Two witnesses gave two positions for the body, and Mrs Bartlett's account differs again.",
        record: "The landlord, who went in at about ten past four, said: \"He was lying on his back with his left hand on his breast.\" Dr Leach, arriving at about half past four, said: \"On his back, with his arms across the abdomen.\" The landlord asked whether she had closed his eyes, and said that she answered that she had, and had put him in the position in which he then was. The record does not say what the position was before she did.",
        full: "The landlord, who went in at about ten past four, said: \"He was lying on his back with his left hand on his breast.\" Dr Leach, arriving at about half past four, said: \"On his back, with his arms across the abdomen.\" The landlord asked whether she had closed his eyes, and said that she answered that she had, and had put him in the position in which he then was. The record does not say what the position was before she did. Dr Leach reported Mrs Bartlett as saying that she woke with cramp in her arm and \"saw him lying on his face in an uncomfortable position\". This is Dr Leach's report of her words; the record read here has no testimony from her. The record does not reconcile the three accounts." },
      { id: "the-body-at-the-scene", tag: "RECORD", graphic: true, rating: "A",
        source: B + ", the landlord; Dr Leach", page: "44; 137-138",
        summary: "He was cold and pale; his face looked natural. The doctor judged he had been dead about three hours.",
        record: "The landlord said his nightshirt was pulled back and his breast was bare, and that he was perfectly cold; his jaw was dropping. Dr Leach found the skin \"very pallid and very cold\" and \"the tongue very white\", and said: \"The face was pale, but the expression was natural.\" He gave the time since death as \"three hours is as nearly accurate as I can give.\"",
        full: "The landlord said his nightshirt was pulled back and his breast was bare, and that he was perfectly cold; his jaw was dropping. Dr Leach found the skin \"very pallid and very cold\" and \"the tongue very white\", and said: \"The face was pale, but the expression was natural.\" He put the time since death at \"three hours is as nearly accurate as I can give.\" Dr Leach first said two or three hours, then, after thinking it over, thought it possible it was longer. The landlord said Dr Leach told him he could see nothing to account for the death." },
      { id: "the-smells", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", the landlord; Dr Leach", page: "45; 138",
        summary: "The landlord smelt something like chloric ether in the room. Dr Leach found no odour at the mouth.",
        record: "The landlord said: \"there was a strong smell when I went into the room.\" and \"It struck me as being chloric ether.\" Dr Leach said: \"The mouth had no odour whatever. I smelt that first.\" He found the chest smelt slightly of brandy, and described the room as having \"that naturally close odour of a sleeping-room, the odour of supper and of condiments, and of brandy and of gas\". The two accounts were not reconciled in the record." },
      { id: "the-table-and-mantel", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", the landlord; Dr Leach", page: "45; 140",
        summary: "A tray with tumblers and the remains of supper on the table; a bottle of chlorodyne near the fireplace.",
        record: "The landlord: \"There was a tray, with some tumblers\", on the table. Dr Leach: \"On the table there were the remains of supper and a brandy bottle, a bottle containing some white stuff\". On the mantel-shelf: \"A looking-glass, a clock, some vases, and a small bottle of chlorodyne.\" The chlorodyne bottle was about an ounce in size, and Dr Leach said it was either on the mantel-shelf or on a small stand on the side away from the bed." },
      { id: "her-account", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", Dr Leach reporting what Mrs Bartlett told him", page: "143-144",
        summary: "Dr Leach reported her saying she slept in the easy-chair at the foot of the bed.",
        record: "Dr Leach reported that she told him she was sitting \"beside his foot\" in the easy-chair, \"where she always, slept\", that she heard \"a peculiar kind of snore\", and that she later saw him lying on his face in an uncomfortable position. The record read here has no testimony from Adelaide Bartlett; this account reached the court through Dr Leach." },
    ] },
    { id: "postmortem", title: "The post-mortem and what the doctors found", passages: [
      { id: "pm-notes", tag: "RECORD", graphic: true, rating: "A",
        source: B + ", Dr Leach reading his notes of the post-mortem; cross-examination", page: "146",
        summary: "The post-mortem was held 38 hours after death. The notes record no external injury.",
        record: "Dr Leach, who attended, read his notes: \"Examination, thirty-eight hours p.m.\" He said Dr Green was the principal. The notes recorded \"no appearance of subcutaneous haemorrhage or external injury.\" The lower part of the gullet was \"abnormally vascular and irregularly denuded of its epithelium.\" The notes said the pharynx, upper gullet and windpipe \"present nothing abnormal\", and that the stomach contents \"smells strong, pungent ethereal odour resembling a combination of chloroform and garlic.\"",
        full: "Dr Leach, who attended, read his notes: \"Examination, thirty-eight hours p.m.\" He said Dr Green was the principal. The notes recorded \"no appearance of subcutaneous haemorrhage or external injury.\" The lower part of the gullet was \"abnormally vascular and irregularly denuded of its epithelium.\" The pharynx, upper gullet and windpipe \"present nothing abnormal\". The stomach contents \"smells strong, pungent ethereal odour resembling a combination of chloroform and garlic.\" The stomach was tied at both ends and removed, and its contents were put in \"a clean stoppered bottle\"." },
      { id: "green-stomach", tag: "RECORD", graphic: true, rating: "A",
        source: B + ", Dr Thomas Henry Green, deposition read at trial", page: "129-130",
        summary: "Dr Green found a small area of the stomach lining lost, and thought death was most likely due to the stomach contents.",
        record: "Dr Green described \"a distinct loss of substance\", about \"the size of a shilling\", at the lowest part of the stomach. He said the contents \"smelt very much like chloroform\". His conclusion: \"I concluded that death was most likely due to the contents of the stomach.\" He described Edwin Bartlett as \"a strong, well-nourished, healthy-looking man, powerful, well developed\".",
        full: "Dr Green described \"a distinct loss of substance\", about \"the size of a shilling\", at the lowest part of the stomach. He said the contents \"smelt very much like chloroform\" and compared it to a mixture of chloroform and garlic. His conclusion: \"I concluded that death was most likely due to the contents of the stomach.\" He described Edwin Bartlett as \"a strong, well-nourished, healthy-looking man, powerful, well developed\". In cross-examination he agreed: \"All the appearances in the deceased's corpse were consistent with natural disease except the appearance of the stomach.\"" },
      { id: "murray-findings", tag: "RECORD", graphic: true, rating: "A",
        source: B + ", Dr Montague Murray", page: "193-194",
        summary: "Dr Murray found a well-nourished body and a small amount of dark fluid in the stomach.",
        record: "Dr Murray: \"The general condition of the body showed that it was exceedingly well nourished.\" The blood and the lining of the heart \"were not quite what one would have expected from health.\" In the stomach: \"a small amount, above an ounce, of a dark-brown fluid\" that \"smelt very strongly of chloroform\". The change in the lining \"suggested the action of a mild irritant.\"" },
      { id: "stevenson-analysis", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", Dr Thomas Stevenson, Home Office analyst", page: "201-205",
        summary: "The analyst found chloroform and nothing else in what was sent to him.",
        record: "Dr Stevenson found \"Eleven grains and a quarter\" of chloroform. He found no chloral and no trace of any other alkaloid; asked whether anything else was present, he said \"Nothing except chloroform\". He said: \"I did not analyze the stomach itself for chloroform.\" His view was that \"he must have swallowed a large dose.\"",
        full: "Dr Stevenson found \"Eleven grains and a quarter\" of chloroform. He found no chloral, no trace of any other alkaloid and no trace of chlorodyne, and said \"Nothing except chloroform\". He said: \"I did not analyze the stomach itself for chloroform.\" His view was that \"he must have swallowed a large dose.\" He tested the smell on the stomach contents and \"found they lost their smell in the course of an hour very greatly by exposure.\" He described the liquid: \"It is very hot and very sweet and burning.\"" },
    ] },
    { id: "disputes", title: "What the doctors disagreed about", passages: [
      { id: "irritant-or-chloroform", tag: "DISPUTED", graphic: true, rating: "A",
        source: B + ", Dr Green (cross-examination and re-examination); Dr Murray; Dr Stevenson", page: "130-131; 194; 205",
        summary: "Dr Green said the stomach change was not due to chloroform but to an irritant; Dr Stevenson said a large dose of chloroform.",
        record: "In cross-examination Dr Green said: \"I do not consider those appearances due to chloroform, but to some irritant\" and \"I could not say from chloroform.\" On re-examination he said the ulceration was due to the \"recent action of an irritant poison.\" He also said he had never had a case of poisoning by liquid chloroform. Dr Murray called the change \"a mild irritant\". Dr Stevenson said the man \"must have swallowed a large dose\". The jury heard all three; the record does not make them agree." },
      { id: "inflamed-or-congested", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", Dr Leach (cross-examination); Dr Green; Dr Stevenson", page: "129; 147; 203",
        summary: "Dr Leach said his notes meant congested, not inflamed. Dr Green and Dr Stevenson spoke of inflammation.",
        record: "Dr Leach said of his note about the stomach: \"Not inflamed ; inflamed would have been put there if we had meant it — not inflamed, congested.\" Dr Green, by contrast, said: \"The whole of the stomach was slightly inflamed.\" Dr Stevenson spoke of inflammation that \"extended three inches up the gullet\". Whether the lining was inflamed or congested is a point on which the doctors are recorded as differing." },
      { id: "burning-but-natural-throat", tag: "DISPUTED", graphic: true, rating: "A",
        source: B + ", Dr Stevenson; Dr Green (cross-examination); Dr Murray", page: "206; 130; 195",
        summary: "A burning liquid, but the upper throat looked natural. Dr Murray said the lower gullet was like the stomach, which the defence called new matter.",
        record: "Dr Stevenson said of the liquid: \"It is very hot and very sweet and burning.\" Dr Green on cross-examination: \"I noticed the pharynx was quite natural, and the upper part of the oesophagus.\" Dr Leach's notes also found the windpipe nothing abnormal. Dr Murray then said that the lower part of the gullet \"was just in the same condition as the adjoining part of the stomach\", and in cross-examination the defence said: \"This is new matter.\"" },
      { id: "no-recorded-case", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", Dr Stevenson (cross-examination)", page: "209; 220",
        summary: "Asked for any recorded case of murder by liquid chloroform, the analyst could name none, and called giving it a hard method.",
        record: "Dr Stevenson was asked: \"Can you refer me to any recorded case, anywhere, of murder by the administration of liquid chloroform\" and answered \"No.\" Asked whether there had ever been such a case, he said he knew of none. On the difficulty of giving a liquid to a sleeping man he said it \"would often fail, and might often succeed\" and that he would be \"afraid of pouring it down the windpipe\"." },
      { id: "how-it-got-there", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", the foreman of the jury", page: "312",
        summary: "How the chloroform came to be in the stomach was never established. The jury said so.",
        record: "How the liquid chloroform came to be in Edwin Bartlett's stomach, and whether it caused the death, was not settled by the evidence. The jury's own words are in the verdict below. The game does not offer a method, and does not say who, if anyone, gave it." },
    ] },
    { id: "outcome", title: "The verdict", passages: [
      { id: "dyson-acquitted", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", the Attorney-General's statement and the foreman; first day", page: "1-2",
        summary: "On the first day the Crown offered no evidence against the minister, and he was acquitted on the judge's direction.",
        record: "The Crown's leading counsel told the court \"there is no case to be submitted to the Jury upon which we could properly ask them to convict [the minister]\". The judge told the jury it was their duty to say at once that he was Not Guilty, and the foreman answered \"Not Guilty, my Lord.\" The minister was acquitted, and is never implied to be guilty." },
      { id: "verdict", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", the foreman, the clerk and the judge", page: "312",
        summary: "Adelaide Bartlett was found NOT GUILTY on 17 April 1886. She was acquitted.",
        record: "The jury retired at seven minutes to three on 17 April 1886. The foreman said: \"" + VERDICT_WORDS + "\". The clerk asked: \"Then you say that the prisoner is Not Guilty, gentlemen\". The verdict was Not Guilty: Adelaide Bartlett was acquitted. When the court cheered, the judge said: \"This conduct is an outrage.\"" },
    ] },
  ],
};

// Schematic diagrams (src/diagram.js). Facts only: a marker without a record citation is not drawn.
// The record gives relationships (bed near the window, head in the alcove by the mantel, table in the middle of the room)
// but no measurements, so the room and every item are drawn dashed as a reconstruction. There is no body diagram: the record
// has no wounds and no recorded positions on the body beyond the two witnesses' words.
export const diagrams = {
  note: "Schematic, not to scale. Only the relations come from the record: the bed near the window with its head in the alcove by the mantel, the table in the middle of the room, the chair by the foot of the bed. The record gives no measurements, no compass direction, no door and no count of windows, so none is drawn: the room and every item are dashed and generic, a reconstruction.",
  items: [
    { id: "drawing-room", kind: "scene", title: "The front drawing-room, Claverton Street (reconstruction)",
      spec: { title: "The front drawing-room (schematic, a reconstruction)", schematic: true, scale: 60,
        rooms: [{ name: "Front drawing-room", x: 0, y: 0, w: 5.2, h: 4.2, inferred: true }],
        objects: [
          { kind: "furniture", x: 1.3, y: 0, w: 1.6, h: 0.4, inferred: true },
          { kind: "furniture", x: 0.3, y: 0.6, w: 0.8, h: 1.9, inferred: true },
          { kind: "furniture", x: 0.3, y: 2.7, w: 0.6, h: 0.6, inferred: true },
          { kind: "furniture", x: 2.0, y: 1.9, w: 1.4, h: 0.9, inferred: true },
          { kind: "furniture", x: 3.3, y: 0, w: 0.4, h: 0.4, inferred: true },
        ],
        markers: [
          { n: 1, x: 0.7, y: 1.5, label: "The camp-bedstead, near the window, its head in the alcove by the mantel", ref: "Dr Leach, B pp. 137, 139", inferred: false },
          { n: 2, x: 0.6, y: 3.0, label: "The easy-chair beside the foot of the bed, where Mrs Bartlett said she slept (her account as Dr Leach reported it)", ref: "Dr Leach, B p. 143", inferred: false },
          { n: 3, x: 2.7, y: 2.35, label: "The table in the middle of the room: the tray with tumblers, the remains of supper, a brandy bottle, a bottle with some white stuff", ref: "The landlord, B p. 45; Dr Leach, B pp. 139-140", inferred: false },
          { n: 4, x: 2.1, y: 0.2, label: "The mantel-shelf: a looking-glass, a clock, some vases and a small bottle of chlorodyne, about an ounce", ref: "Dr Leach, B p. 140", inferred: false },
          { n: 5, x: 3.5, y: 0.2, label: "A small stand on the other side, away from the bed: the chlorodyne bottle was on the mantel-shelf or on this", ref: "Dr Leach, B p. 140", inferred: true },
        ] } },
  ],
};

// Redacted exhibit cards (src/exhibit.js). Descriptions are the record's own text; no image of any person or body.
export const exhibits = [
  { id: "chlorodyne", kind: "object", title: "A small bottle of chlorodyne", location: "Mantel-shelf, drawing-room", notReproduced: true,
    description: { tag: "RECORD", source: B + ", Dr Leach; Dr Stevenson", page: "140; 202",
      summary: "A small bottle of chlorodyne stood near the fireplace.",
      record: "Dr Leach listed it among the things on the mantel-shelf: \"A looking-glass, a clock, some vases, and a small bottle of chlorodyne.\" It was about an ounce in size, and either on the shelf or on a small stand on the side away from the bed.",
      full: "Dr Leach listed it among the things on the mantel-shelf: \"A looking-glass, a clock, some vases, and a small bottle of chlorodyne.\" It was about an ounce in size, and either on the shelf or on a small stand on the side away from the bed. Dr Stevenson said chlorodyne is \"composed of chloroform and other ingredients\", and that he found no chlorodyne among the things he examined." } },
  { id: "7", kind: "object", title: "A brandy bottle, sealed", location: "Examined by the analyst", notReproduced: true,
    description: { tag: "RECORD", source: B + ", Dr Stevenson (examined by the Attorney-General); Dr Leach", page: "201; 138; 140",
      summary: "A sealed brandy bottle containing some fluid went to the analyst.",
      record: "Dr Stevenson: \"No. 7 was a brandy bottle, sealed, containing some fluid\". A brandy bottle was also among the things on the table, and Dr Leach found the chest smelt slightly of brandy.",
      full: "Dr Stevenson: \"No. 7 was a brandy bottle, sealed, containing some fluid\". A brandy bottle was also among the things on the table, and Dr Leach found the chest smelt slightly of brandy. The passage used here does not say that the sealed bottle and the table bottle are the same bottle." } },
  // NOTE: this exhibit card deliberately repeats the content of the "pm-notes" passage above (the card is the redacted document view of the same record).
  { id: "pm-notes", kind: "document", title: "Dr Leach's notes of the post-mortem", location: "Read at trial", notReproduced: true,
    description: { tag: "RECORD", source: B + ", Dr Leach (cross-examination)", page: "146-147",
      summary: "Notes made at the post-mortem, 38 hours after death.",
      record: "Dr Leach read them at trial: \"Examination, thirty-eight hours p.m.\" They record \"no appearance of subcutaneous haemorrhage or external injury.\" The stomach contents were put in a clean stoppered bottle.",
      full: "Dr Leach read them at trial: \"Examination, thirty-eight hours p.m.\" They record \"no appearance of subcutaneous haemorrhage or external injury.\" The stomach contents were put in a clean stoppered bottle. He said of the word he chose for the cardiac end of the stomach: \"Not inflamed ; inflamed would have been put there if we had meant it — not inflamed, congested.\"" } },
];
