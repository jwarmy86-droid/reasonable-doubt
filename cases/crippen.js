// CASE 004 (DRAFT): Rex v. Crippen, Central Criminal Court (Old Bailey), 18-22 October 1910.
// Role: INVESTIGATOR (Chief Inspector Dew's side of the file, with Jeri and Cass). The "contradictions" are
// inconsistencies in the suspect's and the witnesses' accounts that you expose by presenting records.
// Historical facts: Cora Crippen (stage name Belle Elmore) was last seen alive on 1 February 1910 by friends.
// Dr Hawley Harvey Crippen told people she had left, then that she had died. Human remains were found under
// the cellar floor of 39 Hilldrop Crescent on 13 July 1910. Crippen was convicted of wilful murder after a
// jury absence of 27 minutes (2.15 to 2.42). Ethel Le Neve, tried separately, was acquitted.
// HONESTY NOTE: the identification of the remains as Cora Crippen's rested on a disputed skin mark, a poison
// found in the organs, a pyjama jacket and circumstances, and was disputed at trial and later. The game
// shows the dispute and does not settle it. The courtroom play depicts no violence; the remains are only called "remains".
// ADULT PASS (version 2): the Case file's "Adult record" (cases/crippen-adult.js: `adult`, `diagrams`, `exhibits`) gives the
// cellar, the post-mortem and identification testimony, the hyoscin evidence and the outcome as the 1910 record states them,
// clinically and without staging, behind the 18+ gate. The case is back to "draft" until the Historian checks that pass.
// Spoken dialogue is a DRAMATIZATION built from the published trial report; statements tagged
// `dramatization: true` put invented or condensed wording in a person's mouth. Where the real words are used
// they are short quotations and are cited. In the trial book the page numbers are OCR page markers
// ("OCR, page may be off by one"); the markers for Dew's evidence (pp. 33-40) are missing, so pages there are approximate.
// Real-person content: stays "draft" until the Historian check and owner sign-off.
const C1 = "Filson Young (ed.), Trial of Hawley Harvey Crippen, Notable British Trials, 1920, https://archive.org/details/in.ernet.dli.2015.175475";
import { adult, diagrams, exhibits } from "./crippen-adult.js";   // adult pass: cellar, post-mortem, identification, poison + schematic plan + exhibit cards
export default {
  id: "crippen-1910",
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "historical",
  dramatization: true,
  minAge: 18,
  contentTopics: ["Violent death", "Dismemberment", "Autopsy findings"],
  contentWarnings: [
    { summary: "Murder: Cora Crippen was poisoned, and her body was found dismembered, buried in a cellar in London in 1910.",
      record: "Murder: Cora Crippen was poisoned, and her body was found dismembered, buried under a cellar floor in London in 1910. The courtroom play keeps this off-screen and calls them only remains.",
      full: "Murder and dismemberment: Cora Crippen was said to have been poisoned with hyoscin, and the remains found under the cellar floor of 39 Hilldrop Crescent were incomplete: the head, the limbs and the bones were absent. The courtroom play keeps this off-screen, but the Case file has an adult record: the cellar, the post-mortem and identification testimony, the poison evidence and the exhibits, in the plain words of the 1910 trial report, with a schematic plan and redacted exhibit cards. No picture of the remains is drawn." },
    "Execution: Dr Crippen was hanged at Pentonville Prison on 23 November 1910. This is stated once, factually, with no detail or imagery.",
    "Real people are named: Cora Crippen (Belle Elmore), Dr Crippen, and Ethel Le Neve, who was tried separately and acquitted. The game treats her with respect and never calls her guilty.",
    "Dr Crippen was convicted and hanged, but whether the remains were Cora's was disputed then and later, including a 2007 DNA claim that is itself disputed. The game shows the dispute and does not settle it.",
  ],
  title: "What Was Under the Cellar Floor",
  subtitle: "Rex v. Crippen (1910)",
  role: "You are the investigator, on the chief inspector's side of the file, testing every account before the Crown goes to trial.",
  maxPenalties: 5,
  intro: [
    "London, July 1910. Cora Crippen, a music hall performer known as Belle Elmore, has not been seen by her friends since late January. Her husband, Dr Hawley Harvey Crippen, has told them first that she left for America, then that she died there.",
    "On 13 July the chief inspector's search of the house at 39 Hilldrop Crescent finds human remains beneath the cellar floor. Whose remains they are is the question that the Crown must prove, and the defence will fight.",
    "You are on the investigating side. Press each person to hear their account, then present the record that does not fit it. An inconsistency is not proof of murder, and you should keep clear which is which.",
  ],
  // Graphic-novel intro (documentary). Facts: the Notable British Trials text (C1) and Wikipedia (background, the Montrose). No real-person bubbles.
  // Comic intro shown before play (renderer: src/comic.js). Real people's bubbles are recorded words only;
  // Jeri and Cass are the game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. London, 1910. Police notes, pawn tickets and a notice in a theatrical paper. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "This time we work with the investigators. Facts first, conclusions later." } },
      { caption: "Cora Crippen, American by birth, sang in the music halls under the stage name Belle Elmore. She had many friends among the women of the Music Hall Ladies' Guild.", art: "bg", fx: "archive" },
      { caption: "She and her husband, Dr Hawley Harvey Crippen, who worked in patent medicines, lived at 39 Hilldrop Crescent in north London. By 1910 Crippen was in a relationship with Ethel Le Neve, who worked with him.", art: "establish", fx: "archive" },
      { caption: "On the night of 31 January 1910 friends spent the evening at the house playing whist, and left about half past one. Cora's friends never saw her again.", art: "witness:martinetti", layout: "tall",
        bubble: { speaker: "Jeri", text: "A woman with a lot of friends, and then silence. Let's find out what was said about her." } },
      { caption: "Crippen told her friends that she had gone to America, and later that she had died there. Her friends grew worried and went to the police.", art: "bg" },
      { caption: "On 8 July the chief inspector questioned Crippen at his office. Soon afterwards Crippen and Le Neve left London. On 13 July police searching the house found human remains beneath the cellar floor.", art: "evidence:dew-statement", fx: "zoom" },
      { caption: "The pair were recognised aboard the SS Montrose, bound for Canada, and the captain sent word by wireless. They were arrested on 31 July as the ship entered the St Lawrence.", art: "bg", fx: "pan" },
      { caption: "The witnesses: Dr Crippen himself, as he answered the chief inspector; Dr Augustus Pepper, the Crown surgeon; and Cora's friend.", art: "witness:pepper", fx: "pan",
        bubble: { speaker: "Cass", text: "Cass will stay close, Jeri. This one is heavy." } },
      { caption: "In the reconstruction, Jeri and Cass work the investigation.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "An inconsistency isn't proof of murder. We find what doesn't fit, and we keep track of which is which." } },
    ],
    cards: [
      { kind: "suspect", name: "Dr Hawley Harvey Crippen", art: "witness:crippen", note: "Cora's husband, in the patent-medicine trade. Gave the chief inspector his own account of where she had gone." },
      { kind: "witness", name: "Dr Augustus Pepper", art: "witness:pepper", note: "Crown surgeon from St Mary's Hospital. Examined the remains from 14 July." },
      { kind: "witness", name: "Cora's friend", art: "witness:martinetti", note: "Cora's friend from the Music Hall Ladies' Guild. At the house on her last evening." },
      { kind: "evidence", name: "The pawn contracts", art: "evidence:pawn-record", note: "A pawnbroker's records of jewellery brought in during February 1910." },
      { kind: "evidence", name: "The Era notice", art: "evidence:era-notice", note: "A death notice for Belle Elmore in a theatrical newspaper." },
      { kind: "evidence", name: "Crippen's signed statement", art: "evidence:dew-statement", note: "What Crippen told the chief inspector on 8 July 1910." },
      { kind: "evidence", name: "The shirtmaker's record", art: "evidence:jones-sale", note: "A Holloway shop's sale record for a set of pyjamas." },
    ],
    // Background facts for the intro beyond the trial sources above:
    sources: [
      "Hawley Harvey Crippen, Wikipedia (secondary; Cora's stage career, the move to London in 1897, Crippen's patent-medicine work, Ethel Le Neve, the SS Montrose wireless and the arrest on 31 July 1910) - https://en.wikipedia.org/wiki/Hawley_Harvey_Crippen",
    ],
    mission: "Jeri and Cass work the investigating side of a reconstruction of the 1910 case. Press each account, present the record that does not fit it, and keep clear that an inconsistency is not proof of murder.",
  },
  // Tutorial prompts the UI may show (optional field, ignored by the engine).
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with Dr Crippen.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three.",
    "Some records start out missing from your list (the sale record from the shirtmaker). Cass's Fetch can find one lost record, once.",
    "A wrong present costs a penalty. Five and your case falls apart. Finding a lie is not the same as proving what it hides.",
  ],
  sources: [
    "Filson Young (ed.), Trial of Hawley Harvey Crippen, Notable British Trials, Hodge, 1920 (C1; the trial report, Crown opening, evidence, summing-up). Text read: https://archive.org/download/in.ernet.dli.2015.175475/2015.175475.Trial-Of-Hawley-Hervey-Crippen_djvu.txt ; item page https://archive.org/details/in.ernet.dli.2015.175475 . Used: Crown counsel's opening (pp. 6-8), Burroughs (pp. 10-11), Cora's friend (pp. 12-16), Mrs Hunn (pp. 18-19), Bruce Miller (p. 20), Stuart of Attenboroughs (pp. 26-27), the chief inspector with Crippen's statement (about pp. 33-42), Pepper (pp. 47-60), Spilsbury (pp. 62-64, including the 'included epidermis' answer at pp. 63-64), Crippen (pp. 87-108), Chilvers of Jones Brothers (p. 144, per the index and page markers), Turnbull (pp. 130-134), the Lord Chief Justice's summing-up, the jury's 27 minutes. Page numbers are approximate.",
    "Hawley Harvey Crippen, Wikipedia (secondary; used only to confirm the trial dates, the execution and the existence of the later DNA study, all hedged) - https://en.wikipedia.org/wiki/Hawley_Harvey_Crippen",
    "The answer 'a substantial mark ... like a long cut' is Cora's friend's, in the printed text, and is attributed to her.",
  ],
  notes: [
    "VERIFIED against the C1 OCR text (short quotations): Crippen's statement to the chief inspector 'My belief is that my wife has gone to Chicago to join Bruce Miller' and 'I invite you to look round the house' (the chief inspector, about pp. 34-36, markers missing); 'I have never pawned or sold anything belonging to her before or after she left'; 'I did not receive any cables'; 'Whatever I have said to other people in regard to her death is absolutely wrong'; Stuart: £80 on 2 Feb and then £116 on 9 Feb (the OCR prints '£116' in Stuart's evidence; the Introduction totals £196, which is £80 plus £116); Cora's friend: cable 'late on the Tuesday night', 'I saw her navel' (cross-examination), 'Belle died yesterday at six o'clock'; Bruce Miller: 'Never, I never heard of such a thing', last saw her April 1904; Long: the letter of Saturday 9 July; Jones Brothers (Chilvers, p. 144): the firm 'a limited company since 1906'; a sale duplicate in early January 1909 (the text itself gives both '5th January 1909' and '6th January 1909', in Crown counsel's questions and Chilvers' garbled OCR, so the game says only 'early January 1909'); the start of the sale window in December 1908 is garbled in the OCR and is NOT stated; Crippen on the trousers: bought 'shortly after' moving to Hilldrop Crescent; asked 'You mean in 1905?' he said 'Yes', then 'I will not say I am sure it was 1905' (the game's '1905 or so' is a dramatized hedge); Pepper: scar a little over 4 inches, 'I did not see the mark' on 15 July, conclusion on 8 August, had heard of the operation first; burial 'from four to eight months' (Pepper, p. 49; Crown counsel's opening gives 'eight months at the longest and four months at the shortest' and 'five and a half months' since 1 February); on the navel 'originally on this piece of skin, but it is possible, of course, that it was not' (p. 52); Turnbull: 'two groups of hair follicles' and sebaceous gland, 'cannot possibly be a scar'; Spilsbury (pp. 63-64): a small mass of 'included epidermis' in the scar, which 'might contain both follicles and sebaceous glands'; jury out 2.15, back 2.42. Cora's friend (pp. 12-15): whist and leaving 'about half-past one' / 'at 1.30', the brooch at the ball ('I am not sure'), the son's address given to Mrs Smythson for the wreath (not to Cora's friend herself). Hyoscin: the Crown opening (Crown counsel, about pp. 7-8) said Crippen bought it in January and made false statements in the poisons book.",
    "FRAMING: the Crown's reply to Turnbull (Spilsbury: tissue folded into the healed edge could look like a gland) is in the text and is stated in the explain; the game does not say who was right. The jury believed the Crown's account.",
    "UNVERIFIED (not in C1, secondary or from memory): that the sentence was carried out on 23 November 1910 and the appeal was dismissed; the 2007 DNA study and any later legal review (names, claims, outcome); the wireless message from the SS Montrose and the chief inspector's chase (Appendix A not read in detail); the Old Bailey Proceedings reference number; the date Crippen's sentence was carried out beyond secondary sources; who Cora Crippen's relatives were beyond what the trial text says; whether Le Neve's acquittal verdict wording is in the book (the OCR gives only the jury's return time).",
    "NOT USED on purpose in the courtroom play (the adult record in cases/crippen-adult.js, behind the 18+ gate, does use them as the trial report states them): any detail of how the remains were found beyond 'under the cellar floor'; the medical description of the remains. Never used anywhere: Le Neve's private life; Dornford Yates's warrant-affidavit claim (unverified); any picture of the remains.",
    "ADULT PASS: the execution date and the appeal are now stated in the adult record as B (the editor's Leading Dates, whose month headings are garbled in the scan, plus Wikipedia for the month and year); the DNA claim is stated only as a flagged controversy at Summary level.",
  ],
  adult, diagrams, exhibits,   // adult pass (cases/crippen-adult.js)
  cass: {
    barks: 3,
    fetches: 1,
    fetchJokes: [
      "Cass trots back with a gentleman's bowler hat from the cloakroom. Not that one! She tries again.",
      "Cass drags in a Hinde's hair curler from a tray. Wrong thing to sniff! Back she goes.",
    ],
  },
  evidence: [
    { id: "pawn-record", icon: "document", name: "The pawn contracts", desc: "Ernest Stuart, manager at Attenboroughs, Oxford Street: on 2 February a pair of diamond earrings and a marquise ring were brought in and £80 lent, signed 'H. H. Crippen, 39 Hilldrop Crescent'; on 9 February the same man brought a diamond brooch and six rings, signed in his name again (C1, about pp. 26-27). Crippen at trial agreed he had pawned the jewellery on both days (about pp. 100-101)." },
    { id: "miller-evidence", icon: "person", name: "Bruce Miller's evidence", desc: "Bruce Miller, formerly of the music halls, now a real-estate agent in East Chicago, asked if Belle Elmore was ever to come out to him: 'Never, I never heard of such a thing.' He last saw her in April 1904, though she wrote to him a few times a year (C1, p. 20)." },
    { id: "dew-statement", icon: "document", name: "Crippen's signed statement", desc: "The statement signed on 8 July: 'It is not true that she went away on legal business for me, or to see any relations in America'; 'I did not receive any cables to say that she was ill'; 'Whatever I have said to other people in regard to her death is absolutely wrong' (C1, the chief inspector, about pp. 34-36)." },
    { id: "long-letter", icon: "document", name: "The letter to Mr Long", desc: "A letter from Crippen to William Long, received on the evening of Saturday 9 July, asking him to 'wind up as best you can my household affairs', to send the keys to the landlord and to see to the maid's return to France. Long said he last saw Crippen about one o'clock that day and 'did not know that he was going to leave' (C1, Long, pp. 30-31)." },
    { id: "jones-sale", icon: "document", name: "The shirtmaker's sale record", desc: "William Chilvers, buyer for Jones Brothers, Holloway, said the pyjamas in the case were sold in early January 1909 (the sale was delivered to 39 Hilldrop Crescent); the label on the fragment found with the remains reads 'Jones Brothers, Holloway, Limited', and the firm had been limited since 1906 (C1, Chilvers p. 144).", locked: true },
    { id: "turnbull", icon: "object", name: "Dr Turnbull's microscope slides", desc: "Dr Turnbull, director of the Pathological Institute at the London Hospital, for the defence: sections cut through the marked area showed 'two groups of hair follicles' and part of a sebaceous gland; he said it 'cannot possibly be a scar'. The Crown pathologist had agreed on cross-examination that a perfect scar will not contain them. Dr Spilsbury answered that a small piece of 'included epidermis' embedded in a healed cut 'might contain both follicles and sebaceous glands' (C1, Turnbull about p. 131; Pepper about pp. 59-60; Spilsbury pp. 63-64)." },
    { id: "pepper-cross", icon: "person", name: "Dr Pepper under cross-examination", desc: "On the first visit to the cellar and on 15 July, Dr Pepper did not see the mark: 'I did not see the mark.' He agreed he had heard of Mrs Crippen's operation before 8 August, when he and Dr Marshall examined the skin and he formed the opinion that it was a scar (C1, about pp. 52-54)." },
    { id: "era-notice", icon: "document", name: "The Era death notice", desc: "Frederick Pedgrift, manager of The Era Newspaper Company: a letter received on 24 March led to a notice under 'Deaths': 'Elmore, March 23rd. In California, U.S.A., Miss Belle Elmore (Mrs. H. H. Crippen).' In his statement Crippen said: 'I then put an advertisement in the Era that she was dead, as I thought this would prevent people asking a lot of questions', and 'So far as I know, she did not die, but is still alive' (C1, Pedgrift about p. 26; Crippen's statement, about pp. 34-36 and the Appendix)." },
    { id: "martinetti-navel", icon: "person", name: "Cora's friend on the navel", desc: "Cross-examined, Cora's friend, who had seen a mark on Mrs Crippen's lower stomach, said: 'I saw her navel.' Counsel for the defence argued that Dr Pepper's account needed the navel to have been removed by the operation (C1, Cora's friend about p. 15; Tobin's opening about p. 87; Pepper about p. 52)." },
  ],
  witnesses: [
    {
      id: "crippen",
      name: "Dr Hawley Harvey Crippen",
      role: "Husband of the missing woman; interviewed at Albion House, 8 July 1910",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "c1", dramatization: true,
          source: C1 + " - The chief inspector, Crippen's statement (about pp. 34-36): 'I have never pawned or sold anything belonging to her before or after she left'",
          text: "I have never pawned or sold anything of hers, before or after she left. She took what she wanted, and the jewellery she left is here.",
          press: ["I showed you what she left behind.", "I have bought all her jewellery myself."],
          contradictedBy: "pawn-record", wrong: "Where might a man take a diamond ring and earrings in exchange for money? Look for a record with his name on it.",
          explain: "The pawnbroker's contracts show Crippen pledged Cora's jewellery on 2 and 9 February, in his own name and address. At trial he admitted both days and said he did not consider the jewellery hers. That is a false statement to the police, not proof of a killing." },
        { id: "c2", dramatization: true,
          source: C1 + " - The chief inspector, Crippen's statement (about pp. 34-36): 'My belief is that my wife has gone to Chicago to join Bruce Miller'",
          text: "I believe my wife has gone to Chicago to join Bruce Miller, the music hall man. I will do what I can to trace her.",
          press: ["He has made money in another business now.", "She has a sister in Brooklyn, Mrs Mills."],
          contradictedBy: "miller-evidence", wrong: "What does Bruce Miller himself say? His evidence would settle it.",
          explain: "Miller said nobody ever proposed that Belle Elmore come out to him ('Never, I never heard of such a thing') and he had not seen her since April 1904. Crippen's suggestion to the chief inspector has no support from the man he named." },
        { id: "c3", dramatization: true,
          source: C1 + " - Cora's friend, pp. 13-14 (a cable 'late on the Tuesday night' and 'as she wanted to go I let her go'); Crippen's signed statement to the chief inspector",
          text: "A cable came late on the Tuesday night saying one of us must go to America. She wanted to go, so I let her.",
          press: ["She took one basket.", "She goes straight on to California."],
          contradictedBy: "dew-statement", wrong: "He told the police something different later, in writing. What did he sign?",
          explain: "In his signed statement Crippen said he 'did not receive any cables', that it was 'not true' she had gone to relations in America, and that what he had told others about her death was 'absolutely wrong'. He gave Cora's friend the cable story, the death story and the chief inspector's account, and they do not fit together." },
        { id: "c4", dramatization: true,
          source: C1 + " - The chief inspector, Crippen's statement (about pp. 34-36): 'I invite you to look round the house'; Long, pp. 30-31",
          text: "I will do everything I can to help you find her. Look round the house and do whatever you like.",
          press: ["Would an advertisement be any good? I can draft it now.", "I will willingly go to the house with you."],
          contradictedBy: "long-letter", wrong: "What did he do the day after that conversation? Someone received a letter that evening.",
          explain: "The next day, 9 July, Crippen wrote to Mr Long asking him to wind up his household affairs, with the keys, and then left Albion House. Long did not know he was going. The cooperative words and the sudden departure do not sit together." },
        { id: "c5", dramatization: true,
          source: C1 + " - Crippen, about pp. 107-108 (the odd trousers bought 'shortly after' moving to Hilldrop Crescent; 'Yes' to 1905, then 'I will not say I am sure it was 1905'); the chief inspector, p. 41; the '1905 or so' and 'I will not swear' wording is dramatized",
          text: "Those odd trousers are from an old lot of pyjamas I bought soon after we came to the house, in 1905 or so, though I will not swear to the year. Whatever is in the cellar has nothing to do with me.",
          press: ["I bought the other two suits last September.", "I usually had three pairs at a time."],
          contradictedBy: "jones-sale", wrong: "Which shop sold them, and when? If you cannot find that record in your list, Cass may be able to find it with Fetch.",
          explain: "Jones Brothers' records date the sale to early January 1909, long after the family moved in, and the firm had been limited since 1906, so a label reading 'Limited' cannot be from before. Dr Pepper put the burial at 'from four to eight months' (C1, p. 49). The odd trousers in Crippen's box and the jacket fragment came from the same sale; the defence offered no account of how the jacket reached the cellar." },
      ],
    },
    {
      id: "pepper",
      name: "Dr Augustus Pepper",
      role: "Crown surgeon, St Mary's Hospital; examined the remains from 14 July",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "p1", dramatization: true,
          source: C1 + " - Pepper, p. 48 ('It was the mark of a scar, a little over 4 inches'); cross-examination about pp. 59-60 (follicles and glands do not occur in a perfect scar)",
          text: "The mark on that piece of skin is a scar. I have not the slightest doubt, and a true scar contains no hair follicle or gland.",
          press: ["It lay just above the pubes, a little over four inches.", "It is in the position of an operation on the ovaries."],
          contradictedBy: "turnbull", wrong: "What did the defence pathologist find under the microscope in the marked area?",
          explain: "Dr Turnbull found follicles and part of a gland in the marked area and said it cannot possibly be a scar; Pepper had agreed that those structures do not occur in a perfect scar. Dr Spilsbury replied that tissue enfolded in a healed edge could carry them. The record contains an unresolved conflict between the experts, and the identity of the remains depends on it." },
        { id: "p2", dramatization: true,
          source: C1 + " - Pepper, cross-examination (about pp. 52-54): 'I did not see the mark' on 15 July; conclusion on 8 August",
          text: "The mark was there for any examiner to see from the first examination of the remains in July, and I recognised it for what it was.",
          press: ["I spent several hours on that piece of skin.", "I have no doubt in my own mind."],
          contradictedBy: "pepper-cross", wrong: "When did he first see the mark, and what had he been told by then?",
          explain: "Pepper agreed he did not see the mark on 15 July and formed his opinion on 8 August, after he had heard that Mrs Crippen had had an operation. That does not make him dishonest, but the identification began with a known story and not a blank slate." },
        { id: "p3", dramatization: true,
          source: C1 + " - Pepper, cross-examination about p. 52 (navel, 'it is possible, of course, that it was not'); Cora's friend, p. 15 ('I saw her navel')",
          text: "In my opinion the navel was originally on that piece of skin, though it is possible that it was not. The scar agrees with the operation Mrs Crippen had.",
          press: ["It is a common operation.", "The scar is not so long as the wound would have been."],
          contradictedBy: "martinetti-navel", wrong: "Which friend saw Mrs Crippen unclothed, and what did she say about her navel?",
          explain: "Cora's friend, who saw the mark on Cora's stomach, said she saw her navel; the defence argued that the Crown's reading needed it to be gone. Pepper said the navel was originally on the skin 'but it is possible, of course, that it was not'. The jury weighed the point; the record does not decide it." },
      ],
    },
    {
      id: "martinetti",
      name: "Cora's friend",
      role: "Friend of Cora Crippen; a Music Hall Ladies' Guild colleague",
      dramatization: true,
      likesDogs: true,
      statements: [
        { id: "m1", dramatization: true,
          source: C1 + " - Cora's friend, pp. 12-14 (the dinner of 31 January; Cora 'quite herself', 'very jolly'; goodnight at 1.30)",
          text: "She was her usual self at dinner. We played whist and when we left at half past one she stood at the top of the steps and I kissed her goodnight.",
          press: ["She seemed in good health and spirits.", "My husband was unwell and caught a chill."],
          puppyPress: ["Oh, what a dear dog! Belle loved little dogs. She was jolly, and I never saw a quarrel that night."] },
        { id: "m2", dramatization: true,
          source: C1 + " - Cora's friend, p. 14 (Crippen at the Guild meeting on 23 March; her telegram next morning 'Belle died yesterday at six o'clock'); Smythson about p. 26 (Crippen told her at his office, about 30 March, with Cora's friend present, that she might be cremated and 'the ashes would be brought here'); the wording is dramatized",
          text: "He sent me a telegram that she had died in America, and he told us at his office that she might be cremated and the ashes brought over. We believed him and wanted only to send a wreath.",
          press: ["The telegram came the morning after the Guild meeting.", "He said it was unnecessary to give us the address."],
          puppyPress: ["It was a sad time. She was a kind woman, and I would not want anyone blamed beyond what is known."],
          contradictedBy: "era-notice", wrong: "Where else did the death of Belle Elmore appear in print, and what did he later say about why he placed it?",
          explain: "Crippen told Cora's friend and the Guild that Cora had died in California, and a death notice appeared in The Era. In his own statement he said he placed that advertisement so that people would stop asking questions, and that as far as he knew she had not died but was alive. The death story the friends relayed, which he later told the chief inspector was untrue as far as he knew, is a lie to friends and not proof of a killing." },
        { id: "m3", dramatization: true,
          source: C1 + " - Cora's friend, p. 14 (the brooch at the ball: 'I only thought that Mrs. Crippen wore it, but I am not sure'; the son's address was given to Mrs Smythson for the wreath, about p. 26)",
          text: "At the ball Miss Le Neve wore a brooch like one I thought was Belle's, though I was not sure.",
          press: ["He gave his son's address to Mrs Smythson for the Guild's wreath.", "I only thought Mrs Crippen wore it, but I am not sure."],
          puppyPress: ["She was jolly, and I never saw a quarrel that night. I would not want the girl blamed beyond what is known."] },
      ],
    },
  ],
  verdictOptions: [
    { id: "charge", label: "Charge Crippen with murder", result: "win", text: "You send the file to the Crown: a man who lied to friends and police, pawned his wife's jewellery, wrote a letter winding up his affairs and left, with remains under his cellar and the Crown's evidence of hyoscin bought in January and found in the remains. This is the choice the real authorities made and the real jury upheld, in 27 minutes. It is a choice about the whole case, not a finding that every point of the identification was settled." },
    { id: "hold", label: "Hold the charge: the remains are not yet identified", result: "partial", text: "You report that Crippen's lies are proved but the identification of the remains rests on a disputed mark and circumstance, and ask for more before charging. This is the doubt the defence put to the jury. The real Crown did not wait, and the jury was not persuaded by it." },
    { id: "missing", label: "Treat it as a missing person, not a crime", result: "lose", text: "You close the file as a woman who left her husband. That cannot account for the cellar remains, the pawned jewellery, the false stories and the departure, and the real inquiry did not stop here." },
  ],
  epilogue: [
    "The real jury convicted Dr Crippen of wilful murder on 22 October 1910 after leaving the court at 2.15 and returning at 2.42, about 27 minutes. The remains found beneath the cellar floor were identified at trial as Cora's by a mark on skin taken to be an operation scar, by a poison found in the organs, and by a pyjama jacket and the surrounding story. The scar was disputed by defence experts at trial, and the Crown's experts answered; the jury believed the Crown.",
    "Dr Crippen's sentence was carried out in November 1910 (secondary sources give 23 November). Ethel Le Neve, who had travelled with him, was tried separately and acquitted. She was not found guilty of anything, and this game never says she was.",
    "Much later, in 2007, a scientific study reported on DNA from the preserved tissue and disputed whether the remains were Cora's. The methods and conclusions of that study were themselves disputed, and this file cannot verify them, so it neither relies on them nor dismisses them. What the 1910 record does show is that Crippen made several false statements to friends and police, and that the identification of the remains was contested from the start.",
  ],
  // "What really happened" screen. Facts only; sourced below.
  history: {
    framing: "Archived case: London, 1910. You and Cass review the real investigation and trial record; what follows is a reconstruction.",
    realVerdict: "charge",
    headline: "Charged, tried and found guilty - 22 October 1910",
    outcome: "Dr Hawley Harvey Crippen was tried at the Old Bailey for the wilful murder of his wife, Cora. The jury convicted him after about 27 minutes, and he was sentenced to death. His appeal was dismissed by the Court of Criminal Appeal (secondary sources), and he was hanged at Pentonville prison on 23 November 1910.",
    whatHappened: [
      "Ethel Le Neve, who had travelled with him, was tried separately as an accessory after the fact and was acquitted on 25 October 1910. She was not found guilty of anything.",
      "From 2007 a team at Michigan State University reported that mitochondrial DNA from a preserved tissue slide from the case did not match living maternal relatives of Cora Crippen, and their 2011 paper reported that the tissue appeared to be male. Others have questioned the work, including the history of the slide and the family tree used for comparison; the claims have not been tested in court.",
      "In December 2009 the Criminal Cases Review Commission declined to refer the case to the Court of Appeal. It did not rule on the DNA; it found that the applicant, a distant relative, was not a 'properly interested person' who could bring the case. The conviction stands.",
    ],
    sources: [
      "Filson Young (ed.), Trial of Hawley Harvey Crippen, Notable British Trials, 1920 (verdict, jury's 27 minutes, sentence) - https://archive.org/details/in.ernet.dli.2015.175475",
      "Contemporary press (Papers Past, New Zealand): Le Neve acquitted, London, 25 October 1910; appeal dismissed, reported 7 November 1910 - https://paperspast.natlib.govt.nz/newspapers/TH19101026.2.26 ; https://paperspast.natlib.govt.nz/newspapers/LT19101107.2.51",
      "The Spectator, 29 October 1910 (report of the Old Bailey trial) - https://archive.spectator.co.uk/article/29th-october-1910/3/after-a-trial-at-the-old-bailey-which-lasted-for",
      "Michigan State University press releases (2007 and 2011) and D. Foran et al., 'The Conviction of Dr. Crippen: New Forensic Findings in a Century-Old Murder', Journal of Forensic Sciences 56(1) (2011) - https://msutoday.msu.edu/news/2007/csi-east-lansing--1/ ; https://msutoday.msu.edu/news/2011/msu-scientists-turn-tables-on-century-old-murder ; https://doi.org/10.1111/j.1556-4029.2010.01532.x",
      "BBC News, 'Dr Crippen's relative fails in bid to secure pardon' (December 2009), as summarised by the Inner Temple Library - https://www.innertemplelibrary.com/2009/12/dr-crippens-relative-fails-in-bid-to-secure-pardon-bbc-news",
      "Hawley Harvey Crippen, Wikipedia (secondary; execution date) - https://en.wikipedia.org/wiki/Hawley_Harvey_Crippen",
    ],
    // Comic recap. Real people's bubbles are their recorded words (C1: Dew's evidence, Cora's friend, Turnbull).
    comic: [
      { caption: "London, 1 February 1910. Cora Crippen, a music-hall singer known on stage as Belle Elmore, is last seen alive by friends after an evening at 39 Hilldrop Crescent.", art: "bg",
        bubble: { speaker: "Jeri", text: "A woman with a lot of friends, and then no word at all. Let's follow the paper trail." } },
      { caption: "Her husband, Dr Crippen, told her friends she had gone to America, then that she had died there. Cora's friend received the news by cable.", art: "witness:martinetti",
        bubble: { speaker: "Crippen's telegram", text: "Belle died yesterday at six o'clock." } },
      { caption: "Within days of her disappearance he pawned some of her jewellery: £80 on 2 February, £116 on 9 February. Cass goes quiet.", art: "evidence:pawn-record",
        bubble: { speaker: "Cass", text: "Her jewellery, pawned within days." } },
      { caption: "On 8 July the chief inspector questioned him. Crippen now said the death story was untrue.", art: "evidence:dew-statement",
        bubble: { speaker: "Hawley Crippen", text: "My belief is that my wife has gone to Chicago to join Bruce Miller." } },
      { caption: "Crippen and Ethel Le Neve then left London. On 13 July police found human remains beneath the cellar floor, and the pair were arrested in Canada.", art: "bg" },
      { caption: "At the Old Bailey the experts clashed over a mark on a piece of skin: the Crown called it an operation scar, the defence said it could not be one.", art: "evidence:turnbull",
        bubble: { speaker: "Dr Turnbull", text: "It cannot possibly be a scar." } },
      { caption: "22 October 1910. The jury convicted Crippen after 27 minutes. His appeal failed, and he was hanged on 23 November. Ethel Le Neve was acquitted.", art: "bg" },
      { caption: "A century later, DNA studies questioned whose remains they were. The claims are disputed and untested in court, and the conviction stands.", art: "jeri",
        bubble: { speaker: "Jeri", text: "New science, old questions. The file stays open in the history books." } },
    ],
  },
};
