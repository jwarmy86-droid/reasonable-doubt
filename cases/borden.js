// CASE 001 (TUTORIAL): Commonwealth v. Lizzie Borden, New Bedford, June 1893.
// Historical facts: Andrew and Abby Borden were killed in their Fall River home on
// 4 Aug 1892. Lizzie Borden was tried and ACQUITTED on 20 June 1893. No one else was
// ever convicted; the crime officially remains unsolved.
//
// DRAMATIZATION NOTICE: this is a game, not a transcript. The facts the player uses
// come from the sources listed below (Famous Trials witness excerpts and Edwin
// Porter's 1893 narrative of the trial). The WORDING of the lines is invented for
// gameplay, and some lines put the PROSECUTION'S THEORY in a witness's mouth so the
// defense has something to test. Statements whose wording or content is invented are
// tagged `dramatization: true`; the whole case carries `dramatization: true` too.
// Each statement has a `source` (URL + section). The police officer is an invented
// COMPOSITE, not a real named person.
// ADULT PASS (version 2, draft): `adult` holds the scene, wound, autopsy and time-of-death record in plain
// clinical wording, and `diagrams` holds schematic body/scene specs. Every passage cites a source and page and
// carries a tag (docs/CONTENT_POLICY.md); counts the record disputes are tagged DISPUTED with each source's
// number. Only facts rated A or B in docs/CASES_RESEARCH_ADULT.md are used; nothing rated C, garbled or unverified.
// The courtroom play itself is unchanged and stays free of wound detail; the adult record sits behind the 18+
// gate and the Summary / Record / Full detail setting (src/diagramview.js). No invented dialogue in `adult`.
import { adult, diagrams, exhibits } from "./borden-adult.js";   // adult pass: scene, wounds, autopsy, time of death + schematic diagrams
const FT = "https://famous-trials.com/lizzieborden/";
const FT_DOLAN = FT + "1452-dolantestimony", FT_WOOD = FT + "1461-woodtestimony", FT_AUTOPSY = FT + "1439-autopsies";
const FT_BOWEN = FT + "1449-bowentestimony";
const PORTER = "https://www.gutenberg.org/ebooks/57939 (Edwin H. Porter, The Fall River Tragedy, 1893)";
export default {
  id: "borden-1893",
  guided: true,   // first real case: gets the 3-step guide banner and the "Play first" menu card (src/main.js isGuided)
  status: "signed-off", // signed off 2026-11-13 (all-ages text) and 2026-11-15 (adult pass: `adult`/`diagrams`, owner message "I sign off on all of them"). Open: Famous Trials figures (hole sizes, thicknesses, eleven ounces) still to be re-read on the page.
  dramatization: true,
  minAge: 18,
  contentTopics: ["Violent death", "Autopsy findings"],
  contentWarnings: [
    { summary: "Murder of two elderly people (Andrew and Abby Borden).",
      record: "Murder of two elderly people (Andrew and Abby Borden). The courtroom play discusses weapons and bloodstains as evidence.",
      full: "Murder of two elderly people (Andrew and Abby Borden). The Case file has an adult record: the scene, wound counts and autopsy findings in plain clinical words from the 1893 record, with schematic diagrams." },
    "Courtroom discussion of weapons, bloodstains and a burned dress as evidence.",
  ],
  title: "The Hatchet at Second Street",
  subtitle: "Commonwealth v. Lizzie Borden (1893)",
  role: "You are the defence, testing the prosecution's story.",
  maxPenalties: 5,
  intro: [
    "New Bedford, June 1893. The courtroom is packed.",
    "Two people are dead. A daughter stands accused. The public has already decided.",
    "The law says the Commonwealth must prove its case. Your job: test every statement. Press for detail. Present evidence when a story does not hold.",
  ],
  // Graphic-novel intro (documentary, 'what we know so far'). Facts: Porter 1893, Famous Trials (Sullivan), Wikipedia (household background). Bubbles for real people are recorded words only.
  // Comic intro shown before play (renderer: src/comic.js). Real people's bubbles are recorded words only;
  // Jeri and Cass are the game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Fall River, Massachusetts, 1892. Jeri and Cass open the trial record. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Real people, real record. We go by what was said under oath, not by the rhyme." } },
      { caption: "Andrew Borden was a wealthy Fall River businessman, known for his frugality. He lived at 92 Second Street with his second wife, Abby, and his two grown daughters from his first marriage, Emma and Lizzie.", art: "establish", fx: "archive" },
      { caption: "The record shows a tense household. The daughters resented Andrew's gifts of property to Abby's family, and at the inquest Lizzie said she did not choose to call her stepmother 'mother'. In the days before, Mr. and Mrs. Borden had been sick, and on the Thursday morning Bridget felt unwell too.", art: "bg", fx: "archive" },
      { caption: "Thursday 4 August 1892. Emma was away from home. Lizzie and the maid, Bridget Sullivan, were in the house. Before noon, Abby Borden and then Andrew Borden had been killed. Bridget was upstairs in her room when Lizzie called her down.", art: "witness:bridget", layout: "tall",
        bubble: { speaker: "Lizzie Borden (as Bridget recalled it)", text: "Maggie, come down! Come down quick; Father's dead; somebody came in and killed him." } },
      { caption: "Lizzie Borden, 32, was later arrested and charged with both killings. Much of the public had already made up its mind.", art: "jeri",
        bubble: { speaker: "Jeri", text: "Everyone has a theory. The Commonwealth needs proof." } },
      { caption: "The witnesses: Bridget, who was in and around the house all morning; Mrs. Adelaide Churchill, the neighbor who came over after the alarm; and the police who searched the house and cellar.", art: "witness:churchill", fx: "pan" },
      { caption: "The evidence: a hatchet head from the cellar, two accounts of Lizzie's dress, the maid's own clock, and an ice-cream peddler who passed the house that morning.", art: "evidence:hatchet-head", fx: "zoom",
        bubble: { speaker: "Cass", text: "That's a lot of paper. Cass will sniff every page." } },
      { caption: "New Bedford, June 1893. In the reconstruction, Jeri takes the defence chair, with Cass at her feet.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "We aren't here to say what happened. We're here to test whether the Commonwealth proved it." } },
    ],
    cards: [
      { kind: "accused", name: "Lizzie Borden", art: "bg", note: "Andrew's younger daughter, 32. Says she was out in the barn when her father was killed. Charged with both killings." },
      { kind: "witness", name: "Bridget Sullivan", art: "witness:bridget", note: "The family's maid. Working in and around the house that morning; resting in her room when Lizzie called her." },
      { kind: "witness", name: "Mrs. Adelaide Churchill", art: "witness:churchill", note: "The neighbor. Saw Mr. Borden early that morning and came to the house after the alarm." },
      { kind: "witness", name: "A police officer (fictional composite)", art: "witness:officer", dramatization: true, note: "Not a real person. A fictional character built from the testimony of several Fall River officers who searched the house and cellar; the wording is dramatized." },
      { kind: "evidence", name: "Hatchet head", art: "evidence:hatchet-head", note: "Found by police in the cellar with other tools, its handle missing." },
      { kind: "evidence", name: "Lizzie's morning dress", art: "evidence:churchill-dress", note: "What the neighbor saw Lizzie wearing after the alarm." },
      { kind: "evidence", name: "The dress at the stove", art: "evidence:russell-dress", note: "Three days later, a friend saw Lizzie with a skirt at the kitchen stove." },
      { kind: "evidence", name: "The maid's clock", art: "evidence:timeline", note: "Bridget's own account of her morning, timed by the City Hall bell." },
      { kind: "evidence", name: "The ice-cream peddler", art: "evidence:lubinsky", note: "Hyman Lubinsky, called by the defence, drove past the house late that morning." },
    ],
    // Background facts for the intro beyond the trial sources above:
    sources: [
      "Famous Trials, Bridget Sullivan's testimony (Lizzie's call: 'Maggie, come down! ... Come down quick; Father's dead; somebody came in and killed him'; Mr. and Mrs. Borden sick in the days before, and Bridget unwell that Thursday morning) - https://famous-trials.com/lizzieborden/1460-sullivantestimony",
      "Famous Trials, Lizzie's inquest testimony (not heard by the trial jury; her words about not choosing to call her stepmother 'mother') - https://famous-trials.com/lizzieborden/1444-inquest",
      "Lizzie Borden, Wikipedia (secondary; 92 Second Street, Andrew's frugality, the daughters' resentment over property gifts to Abby's family, Emma away; Bridget's testimony on the illness is cited above) - https://en.wikipedia.org/wiki/Lizzie_Borden",
    ],
    mission: "Jeri and Cass step into a reconstruction of the 1893 trial as the defence. Press each witness, and present the record wherever the Commonwealth's story does not hold.",
  },
  // Tutorial prompts the UI may show (optional field, ignored by the engine).
  tutorialHints: [
    "Press a statement to hear more. Present evidence when a statement clashes with it. Start with Bridget, the maid: one statement clashes with her own account.",
    "Cass's Alert Bark tells you whether the current statement hides a contradiction. You only get three.",
    "Wrong presentations cost a penalty. Five and the jury is lost.",
  ],
  sources: [
    "Bridget Sullivan's testimony, 7 June 1893 (Famous Trials, Douglas Linder) - " + FT + "1460-sullivantestimony",
    "Adelaide Churchill's testimony, 8 June 1893 (Famous Trials) - " + FT + "1450-churchilltestimony",
    "Alice Russell's testimony, 8 June 1893 (Famous Trials) - " + FT + "1459-russelltestimony",
    "Hyman Lubinsky's testimony, 15 June 1893 (Famous Trials) - " + FT + "1456-lubinskytestimony",
    "Excerpts index (Famous Trials) - " + FT + "1447-excerpts",
    "Edwin H. Porter, The Fall River Tragedy (1893), a contemporary day-by-day narrative of the trial (Prof. Wood, Fleet, Mullaly, Moody's opening, Robinson's and Knowlton's closings, jury out 'one hour and ten minutes') - https://www.gutenberg.org/ebooks/57939",
    "Lizzie Borden, Wikipedia (background and verdict only; secondary) - https://en.wikipedia.org/wiki/Lizzie_Borden",
    "Not proven (a Scottish verdict; other common-law courts have guilty/not guilty only), Wikipedia - https://en.wikipedia.org/wiki/Not_proven",
    // Adult pass (version 2). Famous Trials transcript pages carry no page numbers: the page field of an adult passage names the section. Porter page numbers are his printed [n] markers, +/- 1.
    "Medical examiner's testimony, 12-13 June 1893 (Famous Trials; scene, wounds, blood condition, time of death, weapon) - " + FT_DOLAN,
    "Autopsy report of 11 August 1892 (Famous Trials, posted from the Lizzie Andrew Borden Virtual Museum; the page has transcription errors) - " + FT_AUTOPSY,
    "Prof. Edward S. Wood's testimony, 13 June 1893 (Famous Trials; stomach contents, no poison, interval between deaths) - " + FT_WOOD,
    "Dr. Seabury Bowen's testimony, 8 June 1893 (Famous Trials; first doctor on the scene) - " + FT_BOWEN,
    "Edwin H. Porter, The Fall River Tragedy (1893), chapters XXII-XXXII (Moody's opening, the doctors' and officers' testimony, both closings; page numbers are Porter's printed markers, +/- 1) - https://www.gutenberg.org/ebooks/57939",
  ],
  notes: [
    "ADULT PASS (draft): used only rows rated A or B in docs/CASES_RESEARCH_ADULT.md. NOT used: Dolan's individual wound dimensions (row 2.3, garbled transcript), the blood-spot counts (row 1.14, to be re-read on the page), the Sullivan line about 'Mr. Borden's body under the bed' (row 1.11, extraction error; the Churchill and Bowen content of row 1.11 IS used), Porter's 'hardly recognizable' (row 1.3, use sparingly; Bowen's 'very badly cut' quote from row 1.3 IS used), the 'brain decomposed' line (row 2.5, adds only shock), and whether the removed skull top (row 2.5) was injury or autopsy (the record does not settle it, and the text says so), the hair on the hatchet and blood tests (rows 4.7-4.8), the tumor finding, the boots claim, the wound casts and the indictment snippet (rated C). Famous Trials 'A' rows were read through an extraction tool: each number must be re-read on the page before sign-off.",
    "ADULT PASS: Dolan's own interval figures on direct examination are printed inconsistently ('1 1/2 to 2 hours' and '1 hour to 1 1/2 hours'); the text quotes only his cross-examination figure. Whether Abby's three facial contusions are inside her eighteen head wounds is not clear in the record and is said so.",
    "ADULT PASS: diagram geometry (room sizes, furniture sizes, which side the parlor lies on) is NOT in the record and is drawn as a reconstruction (inferred). Only positions the record gives are drawn as record positions: Andrew on the sofa along the north wall, its end level with the dining-room door jamb, head toward the parlor; Abby on the guest-chamber floor between the bed and the dressing case, head close to the wall.",
    "The full official trial transcript PDF (lizzieandrewborden.com TrialBorden1.pdf) returned 403 and was NOT read. Facts here were checked against the Famous Trials witness excerpts and Porter's 1893 narrative instead.",
    "VERIFIED: hatchet head with no blood (Prof. Wood, Porter); Churchill's 9 a.m. sighting, dress description and 'no blood' (Famous Trials); Sullivan's clock (City Hall bell, eleven) and the laugh; Russell's burned dress, 'covered with paint', 'not a drop' of blood (the burning was Sunday 7 Aug).",
    "CORRECTED in cycle 3: the laugh happened when Mr. Borden came home and Bridget struggled with the locked door, not when she went to lie down; the burned dress was a cheap cotton Bedford cord; Lubinsky's '11:03' is NOT in the sources (he said he left the stable 'a few minutes after eleven').",
    "UNVERIFIED: which officer said what about the hatchet handle. Porter's narrative has Assistant Marshal Fleet describing a piece of handle still in the head with a fresh break, then Officer Mullaly on cross-examination mentioning a handle in the cellar box (the District Attorney said he had not heard of it), then Fleet recalled saying he found no piece with a new break. The evidence text stays general for that reason.",
    "UNVERIFIED: Charles Gardner's own testimony was not read; his time (left the stable at 11 or five past) comes only from defense counsel Robinson's closing as printed by Porter.",
    "Deliberately left out: the testimony of matron Hannah Reagan (the research file could not verify it); nothing in this case relies on her.",
    "Witness order (cycle 4): Bridget Sullivan comes first because she has the cleanest single contradiction; the composite officer (four contradictions) comes last. The two dress items are labelled with their witness and day to avoid mixing them up.",
    "Deliberately left out: Lizzie said her father removed his boots, but crime-scene photographs reportedly show him wearing them (Wikipedia). That is a point against the defense; a future hard-mode statement could use it.",
  ],
  verdictOptions: [
    { id: "guilty", label: "Guilty", result: "lose",
      text: "You argue that the Commonwealth proved its case beyond a reasonable doubt. That is the opposite of what the evidence you exposed supports: no blood on the hatchet head, no blood seen by the witnesses on the dress that was later burned, and no proof of who held the weapon." },
    { id: "doubt", label: "The Commonwealth never proved who held the hatchet, but I cannot call her innocent", result: "partial",
      text: "An honest argument for reasonable doubt: the Commonwealth's story has holes, and you do not claim to know what happened. Under Massachusetts law this doubt is still returned as 'not guilty'." },
    { id: "not-guilty", label: "Not guilty", result: "win",
      text: "You argue that the Commonwealth has not met its burden, so the jury must acquit. That is the verdict the jury returned on 20 June 1893." },
  ],
  epilogue: [
    "On 20 June 1893 the jury acquitted Lizzie Borden. A contemporary account (Porter, 1893) says the jury was out one hour and ten minutes; other accounts give shorter or longer figures, so treat the exact time as approximate.",
    "Not proven is a Scottish verdict; Massachusetts juries could return only guilty or not guilty (Not proven, Wikipedia; Porter 1893 records the verdict as 'Not guilty'). The closing-argument choices above are a game device, not the real proceedings.",
    "No one else was ever convicted. The killings of Andrew and Abby Borden remain officially unsolved.",
    "The old rhyme about forty whacks is folklore, not the record. Remember the victims as people: Andrew and Abby Borden.",
  ],
  // "What really happened" screen. Facts only; sourced below.
  history: {
    framing: "Archived case: Fall River and New Bedford, Massachusetts, 1892-1893. You and Cass review the real trial record; what follows is a reconstruction.",
    realVerdict: "not-guilty",
    headline: "Not guilty - 20 June 1893",
    outcome: "After a trial in New Bedford, the jury acquitted Lizzie Borden of the murders of her father, Andrew Borden, and her stepmother, Abby Borden.",
    whatHappened: [
      "Two rulings by the three trial judges shaped the case. Lizzie Borden's testimony at the August 1892 inquest, where her answers had been inconsistent, was kept from the jury because she had in effect been in custody when she gave it. Evidence from a drugstore clerk that she had tried to buy prussic acid, a poison, the day before the killings was also excluded; the deaths were not caused by poison.",
      "No one else was ever tried or convicted. The killings of Andrew and Abby Borden remain officially unsolved.",
      "After the acquittal Lizzie Borden stayed in Fall River (per Wikipedia).",
    ],
    sources: [
      "Edwin H. Porter, The Fall River Tragedy (1893), contemporary narrative of the trial and verdict - https://www.gutenberg.org/ebooks/57939",
      "Douglas Linder, Famous Trials: The Trial of Lizzie Borden (trial excerpts and commentary) - https://famous-trials.com/lizzieborden/",
      "The Hatchet: A Journal of Lizzie Borden & Victorian America, on the exclusion of the inquest testimony and Eli Bence's prussic-acid evidence - https://lizzieandrewborden.com/hatchetonline/?p=4254",
      "Lizzie Borden, Wikipedia (secondary; later life) - https://en.wikipedia.org/wiki/Lizzie_Borden",
    ],
    // Comic recap. Real people's bubbles are their recorded words or a close paraphrase (see sources).
    comic: [
      { caption: "Fall River, Massachusetts, 4 August 1892. Andrew and Abby Borden are found killed in their home on Second Street.", art: "bg",
        bubble: { speaker: "Jeri", text: "Two people lost their lives here. We owe them the record, not the rhyme." } },
      { caption: "Andrew's younger daughter, Lizzie, was later arrested. Much of the public had already made up its mind.", art: "cass",
        bubble: { speaker: "Cass", text: "Arf? Everyone decided before the trial even started?" } },
      { caption: "The maid, Bridget Sullivan, told the court she had gone up to lie down before Lizzie called out.", art: "witness:bridget",
        bubble: { speaker: "Bridget Sullivan", text: "I heard the City Hall bell strike eleven." } },
      { caption: "Police found a hatchet head in the cellar. Professor Wood tested the hatchets and found no blood on them.", art: "evidence:hatchet-head" },
      { caption: "Alice Russell saw Lizzie burn a dress three days later; Lizzie said it was covered with paint.", art: "evidence:russell-dress",
        bubble: { speaker: "Alice Russell", text: "Not a drop of blood on it." } },
      { caption: "The judges kept two things from the jury: Lizzie's inquest testimony and the evidence that she had tried to buy prussic acid.", art: "jeri",
        bubble: { speaker: "Jeri", text: "Fair rules apply to unpopular defendants too. That is the point of them." } },
      { caption: "20 June 1893. After a short deliberation, the jury returned its verdict: not guilty.", art: "bg" },
      { caption: "No one else was ever tried. Lizzie Borden stayed in Fall River, and the killings remain officially unsolved. Cass rests her chin on the file.", art: "cass",
        bubble: { speaker: "Cass", text: "Some cases never close." } },
    ],
  },
  adult, diagrams, exhibits,   // adult pass (cases/borden-adult.js)
  evidence: [
    { id: "hatchet-head", icon: "object", name: "Hatchet head: tested, no blood found",
      desc: "A hatchet head with its handle missing, found by police in the cellar with other tools. Prof. Wood tested the hatchets and found no blood. In his opening the prosecutor, Mr. Moody, said the Commonwealth did not insist it was the weapon: 'It may have been the weapon.'" },
    { id: "officers-handle", icon: "object", name: "Officers disagree about the handle",
      desc: "Police officers gave differing accounts of a piece of hatchet handle in the cellar. The District Attorney said he had not heard of one officer's find, and a recalled officer said he found no piece of wood with a new break. (Which officer said what is not fully settled here.)" },
    { id: "churchill-dress", icon: "person", name: "Mrs. Churchill: Lizzie's morning dress (calico or cambric, no blood)",
      desc: "(Witness: Mrs. Churchill. Day: Thursday 4 August, after the alarm.) Neighbor Adelaide Churchill testified Lizzie wore a light blue-and-white dress, calico or cambric, with a dark navy diamond pattern. Shown a dark blue dress in court, she said it was not the one she described. She saw no blood on Lizzie's dress, hands, face or hair. (Compare: Miss Russell said the dress burned on Sunday was 'neither calico nor cambric'.)" },
    { id: "russell-dress", icon: "person", name: "Miss Russell: no blood on the skirt at the stove",
      desc: "(Witness: Miss Russell. Day: Sunday 7 August, three days later.) Alice Russell testified that on the Sunday after (7 August) she saw Lizzie at the kitchen stove with a skirt, saying she would burn 'this old thing' because it was 'covered with paint'. Russell said it was a cheap cotton Bedford cord, 'neither calico nor cambric', and she saw 'not a drop' of blood on it. She did not actually see it go into the stove." },
    { id: "timeline", icon: "clock", name: "Bridget's own account of the clock",
      desc: "Bridget Sullivan testified she went to her room and lay down, heard the City Hall bell strike eleven, and was there three or four minutes. Lizzie then called out, which she judged to be ten or fifteen minutes after the clock struck eleven. She said Mr. Borden had come home earlier and she had let him in." },
    { id: "lubinsky", icon: "person", name: "Mr. Lubinsky: a woman seen coming from the barn's direction",
      desc: "Hyman Lubinsky, an ice-cream peddler called by the defence, testified that he left the stable a few minutes after eleven and saw a woman come from the direction of the barn toward the side steps of the Borden house; he was sure it was not the servant. (The defence's closing said the stable owner, Gardner, put his departure at 11 or five past; the prosecution challenged the timing.)" },
  ],
  witnesses: [
    {
      id: "bridget",
      name: "Bridget Sullivan",
      role: "The family's maid, in the house that morning",
      statements: [
        { id: "s1",
          source: FT + "1460-sullivantestimony (7 June 1893), morning of 4 August",
          text: "I was washing the sitting-room windows when Mr. Borden came home. I let him in at the front door, and Miss Lizzie was upstairs.",
          press: ["The door was locked three ways, and I said 'pshaw' when I had trouble with it."] },
        { id: "s2",
          source: FT + "1460-sullivantestimony (7 June 1893)",
          text: "When I unlocked the door for him, Miss Lizzie laughed from upstairs. Later I went up to my room and lay down.",
          press: ["She must have been in the entry or at the top of the stairs. I cannot tell which.", "I did not see her face, and I cannot say what she was laughing at."] },
        { id: "s3", dramatization: true,
          source: FT + "1460-sullivantestimony (7 June 1893) for what she actually said about the clock",
          text: "When I went up to lie down, Mr. Borden was already dead downstairs. Anyone could see it.",
          press: ["I only know what I heard.", "I did not go into the sitting room again until I was called."],
          contradictedBy: "timeline", wrong: "What did the maid herself say about when she last saw Mr. Borden?",
          explain: "By her own account Mr. Borden had come in and sat down in the dining room; she then went up, heard the clock strike eleven, and Lizzie called out ten or fifteen minutes later. Nothing she saw shows he was already gone when she went upstairs." },
        { id: "s4", dramatization: true,
          source: FT + "1460-sullivantestimony (7 June 1893), after returning from fetching Miss Russell",
          text: "When I came back, Miss Lizzie was lying on the lounge in the dining room. I saw no blood on her face or hands, and her hair was in order.",
          press: ["She was in the kitchen when I first came back.", "I did not look at her dress closely."] },
      ],
    },
    {
      id: "churchill",
      name: "Mrs. Adelaide Churchill",
      role: "Neighbor who came to the house after the alarm",
      statements: [
        { id: "c1",
          source: FT + "1450-churchilltestimony (8 June 1893)",
          text: "About nine that morning I saw Mr. Borden standing by his back steps.",
          press: ["I was in my kitchen, busy with housework."] },
        { id: "c2",
          source: FT + "1450-churchilltestimony (8 June 1893)",
          text: "Later I came back from the market and saw Bridget cross from the doctor's. She looked very white and walked fast.",
          press: ["I went into my house and looked out my kitchen window.", "Miss Lizzie said someone had killed her father, after I opened my window."] },
        { id: "c3", dramatization: true,
          source: FT + "1450-churchilltestimony (8 June 1893); " + PORTER + ", Robinson's closing (p. 240)",
          text: "Miss Lizzie says she was in the barn. But nobody else can put her there. It is only her word.",
          press: ["She told me she went to the barn to get a piece of iron.", "I did not see where she had been myself."],
          contradictedBy: "lubinsky", wrong: "Did any outside witness see someone at the barn?",
          explain: "Hyman Lubinsky testified he saw a woman come from the direction of the barn toward the house, and he was sure it was not the servant. So the barn is not only her word. (The prosecution challenged his timing, so how much weight it carries is a matter of argument.)" },
      ],
    },
    {
      // DRAMATIZATION: invented composite officer, not a real named person.
      id: "officer",
      name: "A Fall River police officer (composite)",
      role: "Searched the cellar. A dramatized composite of the police witnesses.",
      statements: [
        { id: "o1", dramatization: true,
          source: PORTER + ", Prof. Wood's testimony (pp. 115-116); " + FT + "1447-excerpts",
          text: "In the cellar we found a hatchet head thick with blood. There is your weapon, gentlemen.",
          press: ["Well... it was a hatchet, and it was in the house.", "Blood? I... would have to check my notes."],
          contradictedBy: "hatchet-head", wrong: "Think about what was, or was not, on the hatchet head.",
          explain: "Prof. Wood tested the hatchets and found no blood on them. The prosecution's own opening said it did not insist this was the weapon." },
        { id: "o2", dramatization: true,
          source: PORTER + ", Fifth Day of the Trial (Fleet, Mullaly) (pp. 188-192)",
          text: "The broken-off handle lay right beside the head, and every officer in the cellar will tell you so.",
          press: ["I saw it myself, I believe.", "My fellow officers can say for themselves."],
          contradictedBy: "officers-handle", wrong: "Is there a record of the officers disagreeing about the handle?",
          explain: "The officers did not tell one story about the handle: the District Attorney said he had not heard of one officer's find, and a recalled officer said he found no piece with a new break. 'Every officer will tell you so' is false." },
        { id: "o3", dramatization: true,
          source: PORTER + ", Assistant Marshal Fleet's testimony (p. 189)",
          text: "The break in the handle looked fresh to us, and the head was dusted with ash.",
          press: ["That was our impression at the time.", "The prosecution's theory is that the ash was put there to make it look old. That is an argument, not something we proved."] },
        { id: "o4", dramatization: true,
          source: FT + "1450-churchilltestimony; " + FT + "1459-russelltestimony",
          text: "The Commonwealth's theory is that the dress she later burned is the one she wore that morning. The neighbor who saw her that morning described that very dress.",
          press: ["It was among the things the family kept.", "The Commonwealth is asking you to connect a morning dress with the one burned on Sunday."],
          contradictedBy: "churchill-dress", wrong: "This statement is about the morning, not the burning. What did the neighbor who saw Lizzie that morning actually describe?",
          explain: "Mrs. Churchill, the neighbor who saw Lizzie after the alarm, described a light blue-and-white calico or cambric with a navy diamond pattern, and saw no blood on her dress or hands. Miss Russell said the dress burned on Sunday was a Bedford cord, 'neither calico nor cambric'. The neighbor did not describe the burned dress, so the link is not as tidy as the Commonwealth says." },
        { id: "o5", dramatization: true,
          source: PORTER + ", Knowlton's closing (pp. 299-301); " + FT + "1459-russelltestimony",
          text: "The prosecution's theory is that three days later she burned that dress in the stove to destroy the evidence on it.",
          press: ["She was seen at the kitchen stove with a skirt in her hand.", "She said it was ruined by paint. The District Attorney called that burning extraordinary for an innocent person."],
          contradictedBy: "russell-dress", wrong: "Who was with Lizzie at the kitchen stove that Sunday, and what did she see on the skirt?",
          explain: "Miss Russell, the witness at the stove that Sunday, saw 'not a drop' of blood on the skirt; Lizzie told her it was 'covered with paint'. Russell did not actually see it go into the stove. Nobody showed it was the dress worn on 4 August." },
      ],
    },
  ],
};
