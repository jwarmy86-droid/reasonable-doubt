// CASE (DRAFT): Commonwealth v. John W. Webster (the Parkman case), Supreme Judicial Court of Massachusetts, Boston,
// 19-30 March 1850.
// Role: Jeri is the CLERK TO THE CHIEF JUSTICE, preparing the points of his charge to the jury. She tests each link of
// the circumstantial chain against the Chief Justice's own rules: identity, corpus delicti, the "sightings" and the
// janitor's credit. The courtroom is a reconstruction; witnesses restate the record.
// Fact source: docs/CASES_RESEARCH.md section 18 ONLY (rows of 18.1 cited as "row N"). Primary source W1: George Bemis
// (reporter), Report of the Case of John W. Webster (Boston, 1850). Bemis was associate counsel for the Government, so
// the report's testimony is usable but its framing notes are not neutral.
// HISTORY: this case was NOT a miscarriage of justice. Webster was convicted on 30 March 1850, later gave a confessional
// statement (claiming no premeditation) and was hanged on 30 August 1850. The win verdict matches history: the chain
// holds, with its weak links honestly flagged. The lesson is the method (how circumstantial evidence and corpus
// delicti work, and where the chain was weak), not doubt about the result.
// OFFICIALS BY TITLE (standing names rule, docs/BOARD_LESSONS.md): the Attorney General and defence counsel are scripted
// with invented overstatements, so they are not named anywhere in the case (enforced by test/webster-names.test.js).
// Named people (the janitor, the dentists, the street witnesses, the Chief Justice) say only what the record has them
// say; their statements are condensed from W1 and cited.
// SENSITIVITY: the remains are described only abstractly ("human remains", "the identification of the remains"); no
// detail of what was done to the body appears anywhere in this file. The furnace appears only as the place the dental
// blocks were recovered. The confession is paraphrased in neutral lines; the killing itself is never described. The
// janitor is never implied to be the killer: the defence's insinuations are attributed to defence counsel. Dr Parkman
// is remembered as a person. Webster's daughters are not named. The execution gets one sober line.
// Real-person content: stays "draft" until the Historian check and owner sign-off.
// ADULT PASS (version 2): the Case file's adult record, plan and exhibit cards live in cases/webster-adult.js (own file, same
// pattern as cases/thompson-adult.js). Courtroom play is unchanged; the abstract-wording rule above governs the play text only.
import { adult, diagrams, exhibits } from "./webster-adult.js";

// Gameplay titles. Real names: only for people whose words come from the record.
export const NAMES = {
  government: "The Attorney General",   // real person not named in this case (scripted with an invented error; standing rule)
  defence: "Counsel for the defence",    // real people not named in this case (scripted with invented errors; standing rule)
};
const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";

const W1 = "George Bemis (reporter), Report of the Case of John W. Webster, indicted for the murder of George Parkman, before the Supreme Judicial Court of Massachusetts (Boston: Little and Brown, 1850), archive.org item reportcasejohnw00courgoog - https://archive.org/details/reportcasejohnw00courgoog (printed pages, plus or minus one). Note: the reporter was associate counsel for the Government; the testimony is usable, the framing notes are not neutral";
const S_CHARGE = "W1, the Chief Justice's charge to the jury, 30 March 1850, pp. 464-487 (moral certainty p. 464; identity p. 465; the chain p. 469; corpus delicti and reasonable doubt p. 470; the sightings pp. 476-478; the dentists p. 484; the janitor's credit p. 487)";
const S_LITTLEFIELD = "W1, testimony of the janitor of the Medical College, pp. 100-134 (direct, cross-examination and re-examination)";
const S_DENTISTS = "W1, testimony of Dr Nathan C. Keep (pp. 80-85), Dr Lester Noble (pp. 86-87) and Dr W. T. G. Morton for the defence (pp. 258-260)";
const S_STREETS = "W1, defence witnesses Mrs Hatch (p. 262), Miss Rhoades (pp. 272-273), Mrs Greenough (p. 274) and the salesman at Hovey's (p. 274)";
const S_AFTER = "W1, the verdict (p. 497), the sentence (pp. 498-502), the writ of error (pp. 546-558), the petition to the Governor and Council (pp. 558-559), the Rev. Dr George Putnam before the Council (pp. 561-562), the confessional statement (pp. 564-571), the refusal of commutation (pp. 581-584) and the warrant (pp. 590-593)";

export default {
  id: "webster-1850",
  tone: "sober", // src/engine.js isSober: no slapstick Cass or MD lines
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "historical",
  dramatization: true,
  minAge: 18,
  contentTopics: ["Violent death", "Dismemberment (named plainly)", "Execution"],
  contentWarnings: [
    { summary: "The killing of Dr George Parkman in 1849, and the finding of his remains in the Medical College. The courtroom play never shows it.",
      record: "The killing of Dr George Parkman in 1849, and the finding of his remains in separate places under and in the Medical College laboratory. The courtroom play keeps this off-screen; the Case file has an adult record in the witnesses' words, with a plan and redacted exhibit cards.",
      full: "The killing of Dr George Parkman in 1849, and the finding of his remains in separate places: the body had been dismembered. The courtroom play keeps this off-screen, but the Case file's adult record gives the doctors' committee findings in the trial report's own clinical words (the head separated, parts not found, a hole in the chest wall that was argued over), with a plan of the vault and redacted exhibit cards. No images of the body." },
    "A real man was convicted, later gave a statement admitting the killing (paraphrased and marked as his own claim), and was hanged on 30 August 1850. The execution is stated once, with no detail.",
    "The Case file's adult record is for players 18 and over. It quotes the 1850 trial report, whose editor was Government counsel, so its framing is not neutral.",
  ],
  title: "The Chain of Circumstances",
  subtitle: "Commonwealth v. Webster (1850): the clerk's charge",
  role: "You are the Chief Justice's clerk, testing each link of the circumstantial evidence against the court's own rules before the jury is charged.",
  maxPenalties: 5,
  intro: [
    "Boston, March 1850, reopened from the archive. Professor John W. Webster of the Medical College is on trial for the murder of Dr George Parkman, who went to the College to see him on Friday 23 November 1849. No one saw what happened inside.",
    "The case is circumstantial: human remains found under the professor's rooms, artificial teeth, a janitor who broke through a wall, and defence witnesses who say they saw Dr Parkman in the streets that afternoon.",
    "The Chief Justice will charge the jury. Your task, as his clerk, is to test every link of the chain against his own rules, and to say honestly which links hold and which are weak.",
  ],
  // Comic intro (renderer: src/comic.js). No real person speaks invented words in a bubble; Jeri and Cass are the
  // game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Boston, 1850. A trial record, a dentist's mould and a chain of circumstances. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Before the evidence: a man of this city. His name was Dr George Parkman." } },
      { caption: "On Friday 23 November 1849 Dr Parkman, a Boston physician and lender, went to the Medical College by appointment, at about half past one, to see Professor Webster, who owed him money.", art: "bg", fx: "archive" },
      { caption: "He did not come home. A week later the College janitor broke through a vault wall beneath the professor's rooms and found human remains. He fetched the professors. Webster was arrested.", art: "witness:littlefield", layout: "tall" },
      { caption: "No one saw a killing. The Government's case is a chain of circumstances: the meeting, the money, the remains, and artificial teeth a dentist says he made.", art: "witness:attorney-general", fx: "pan" },
      { caption: "The defence calls witnesses who say they saw Dr Parkman in the streets that afternoon, and a dentist who says the teeth carry no marks.", art: "witness:defence" },
      { caption: "The accused: Professor John W. Webster, chemist. The trial opened on 19 March 1850 before the Chief Justice and three other judges.", art: "silhouette",
        bubble: { speaker: "Cass", text: "Cass sits very still by the clerk's desk." } },
      { caption: "In the reconstruction, Jeri is the Chief Justice's clerk, with Cass at her feet.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "A chain is only as strong as its weakest link. My job is to test every one." } },
    ],
    cards: [
      { kind: "remembrance", name: "Dr George Parkman", art: "bg",
        note: "A Boston physician, a lender and a benefactor of the Medical College. On the afternoon of Friday 23 November 1849 he kept an appointment at the College and never came home. This file begins with him." },
      { kind: "accused", name: "John W. Webster", art: "silhouette", note: "Professor of chemistry at the Medical College. He owed Dr Parkman money on notes and a mortgage." },
      { kind: "witness", name: "The College janitor", art: "witness:littlefield", note: "Janitor of the Medical College. He broke through the wall, and the defence attacked his credit." },
      { kind: "witness", name: "Dr W. T. G. Morton", art: "witness:morton", note: "A dentist called by the defence to answer the Government's dental evidence." },
      { kind: "witness", name: NAMES.government, art: "witness:attorney-general", note: "Prosecuted for the Commonwealth." + CARD_TEACHING },
      { kind: "witness", name: NAMES.defence, art: "witness:defence", note: "Defended the professor." + CARD_TEACHING },
      { kind: "evidence", name: "The Chief Justice's rules", art: "evidence:shaw-identity", note: "What the law requires before a chain of circumstances can convict." },
      { kind: "evidence", name: "The dentist's mould", art: "evidence:keep-mould", note: "A plaster model with a handwritten label. Whose teeth were these?" },
      { kind: "evidence", name: "The street witnesses", art: "evidence:sightings-cross", note: "Who saw Dr Parkman that afternoon, and how sure were they?" },
    ],
    sources: [W1, S_LITTLEFIELD, S_CHARGE],
    mission: "Jeri and Cass prepare the Chief Justice's charge. Press each speaker and present the record or the rule that does not fit: the task is not to doubt the verdict for its own sake, but to test whether each link of the chain can bear the weight put on it.",
  },
  tutorialHints: [
    "Press each statement to hear more, then present the rule or record that clashes with it. Start with the Attorney General's account of identity.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the charge is sent back.",
    "Two records start out missing; Cass's Fetch can find them, and she has two tries: the dentist's mould and the shop's sales memorandum.",
  ],
  sources: [W1, S_CHARGE, S_LITTLEFIELD, S_DENTISTS, S_STREETS, S_AFTER],
  adult, diagrams, exhibits,   // adult pass (cases/webster-adult.js)
  notes: [
    "Contradictions (row numbers: docs/CASES_RESEARCH.md 18.1): g2 'size and build prove identity' vs shaw-identity (row 30); g3 'the remains prove murder' vs shaw-corpus (rows 29, 32, 33); l2 'Tuesday' vs inquest-turkey (row 10, his own admission on cross); m1 'no particular marks' vs keep-mould (rows 15-19; LOCKED); m2 'my block fits' vs morton-cross (rows 21-22); d1 'certain sightings' vs sightings-cross (rows 23-27, 34-35); d2 'the shop fixes the hour' vs hovey-memo (row 28; LOCKED; the memorandum is an INVENTED PROP based on the salesman's evidence); d3 'he has claimed the reward' vs reward-handbills (rows 11, 13; the Chief Justice on credit, row 37).",
    "UNVERIFIED (kept vague in the text): whether Littlefield ever later received any reward (NOT established in the sources read; the game never says either way); the exact hour of Webster's arrest; the precise use the defence made of the Hovey's sale (the dossier records only the salesman's answer); the later influence of the charge is now cited to Victor v. Nebraska, 511 U.S. 1 (1994), supplied by the Historian (not in the section 18 dossier; the builder did not re-read it). VERIFIED by the builder against the W1 OCR on 2026-11-13: 'notes' cancelled in the confessional statement (p. 568); the wife's correction of the turkey day (p. 133); 'I did not know that one was offered' (p. 126); the corpus delicti wording (p. 470). SOURCE CONFLICT: the turkey day: at trial the witness said he changed the time from his inquest testimony (pp. 125-126), but a parenthesis at pp. 113-114 says the reverse; the game builds only on his own admission and records both.",
    "FAIRNESS: the janitor is never implied to be the killer (Webster's own confession rules it out); the defence's insinuations are attributed to defence counsel. The overreach 'the janitor did it' is deliberately not a verdict option.",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass brings back a professor's lecture card and sets it down gently. Not that one. She goes back to the shelves.",
      "Cass returns with a shop ledger page from the wrong day, looks at Jeri, and quietly tries again.",
    ],
  },
  evidence: [
    { id: "shaw-identity", name: "The rule on identity", icon: "document",
      desc: "From the Chief Justice's charge: size and shape alone 'would be equivocal and fail in the character of conclusiveness upon the point of identity'. What could make identity conclusive was the artificial teeth, together with proof that the remains were 'one and the same dead body'. (W1 p. 465.)" },
    { id: "shaw-corpus", name: "The rule on corpus delicti", icon: "document",
      desc: "From the Chief Justice's charge: 'The evidence must establish the corpus delicti': a death by violence, and must, 'to a reasonable extent, exclude the hypothesis of suicide, and a death by the act of any other person'. The inference 'must be reasonably and morally certain'; 'It is not sufficient that it is probable only'. Reasonable doubt: whether the jury can 'feel an abiding conviction, to a moral certainty, of the truth of the charge'. (W1 pp. 464, 470.)" },
    { id: "inquest-turkey", name: "The turkey order: inquest and trial", icon: "document",
      desc: "The janitor said Webster gave him an order for a Thanksgiving turkey that week, 'the first time that Dr. Webster ever gave me anything'. At the coroner's inquest he put the order on the Wednesday; at the trial, on the Tuesday. Cross-examined, he said: 'I have changed my testimony before the coroner's jury, as to the time', having corrected it after his wife questioned it. (One parenthesis in the printed report says the reverse; likely a misprint.) (W1 pp. 111, 113-114, 125-126; the correction after his wife questioned the day, p. 133.)" },
    { id: "keep-mould", name: "Dr Keep's mould no. 2", icon: "object", locked: true,
      desc: "Dr Nathan C. Keep, dentist, made Dr Parkman's artificial teeth in 1846. He recognised the blocks recovered from the furnace 'at once, without the moulds': 'I ground the inside of the lower blocks, next to the tongue'. On his plaster model the left lower block matched so closely that he 'could no longer have any doubt'. His former assistant, Dr Lester Noble, swore the label on mould no. 2 was in his own hand: 'Dr. Parkman, Oct., 1846', and that he saw the grinding done. (W1 pp. 80-87.)" },
    { id: "morton-cross", name: "Dr Morton on cross-examination", icon: "document",
      desc: "The defence dentist, Dr W. T. G. Morton, said a spare block of his own fitted the right side of the cast. Cross-examined about a complete fitted set suiting another person, he said: 'the case might happen; once, in a thousand times'. The Chief Justice told the jury the dentists disagreed ('Drs. Harwood, Codman, and Tucker, all dentists, are of a contrary opinion'), and the weight was for the jury. (W1 pp. 259-260, 484.)" },
    { id: "sightings-cross", name: "The street witnesses on cross-examination", icon: "person",
      desc: "Mrs Hatch put Dr Parkman in Cambridge Street at about 1:48 ('it wanted either ten, or twelve minutes, of two') but did not see where he went: 'I was not his keeper'. Mrs Greenough, about 2:50, told the Chief Justice: 'I do not mean to be positive of having seen him. I only believe so.' Miss Rhoades, between 4:30 and 5 in Green Street, first spoke of it the Tuesday after, having heard the advertisement read, and 'mentioned to nobody in the mean time'. The Chief Justice: 'not one of them testifies to having spoken to Dr. Parkman'. (W1 pp. 262, 272-274, 476-478.)" },
    { id: "hovey-memo", name: "Hovey's sales memorandum (reconstruction)", icon: "document", locked: true,
      desc: "A reconstructed memorandum (an invented prop, based on the salesman's sworn answer) for Friday 23 November at Hovey's shop: one sale of muslin de laine that day. The salesman testified: 'I cannot tell to whom it was sold, nor the time of day.' (W1 p. 274.)" },
    { id: "reward-handbills", name: "The reward handbills", icon: "document",
      desc: "Two reward handbills, for $3,000 and $1,000, were issued in the search for Dr Parkman. Cross-examined, the janitor said: 'I never thought of the reward, then.' 'I did not know that one was offered.' Re-examined, he swore: 'I disavow all claim, henceforth.' Whether any reward was ever paid to him later is not established in the record read for this case. The Chief Justice told the jury his credit was for them, and: 'I am not aware that the conclusion depends much upon his testimony alone.' (W1 pp. 126, 133-134, 487.)" },
  ],
  witnesses: [
    {
      id: "attorney-general",
      name: NAMES.government,
      role: "Prosecuted for the Commonwealth (title only; see What really happened)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "g1", dramatization: true,
          source: "W1: the janitor's evidence and the closing for the defence ('It was the hour of half-after one o'clock', pp. 288-289); the debt and the mortgage (p. 100; the confessional statement, p. 568); wording condensed",
          text: "Dr Parkman went into the Medical College by appointment at about half past one that Friday, to see the professor, who owed him money. Even the defence concedes the meeting.",
          press: ["On the Monday before, the janitor heard him say: 'Doctor, something must be accomplished to-morrow.'", "The debt was on notes and a mortgage."] },
        { id: "g2", dramatization: true,
          source: S_CHARGE + " (identity, p. 465); the overstatement is invented",
          text: "The remains under his rooms are of Dr Parkman's height and build. Gentlemen, that alone tells you whose they are.",
          press: ["The measurements were taken with care.", "Who else in Boston was missing that week?"],
          contradictedBy: "shaw-identity", wrong: "What does the Chief Justice's rule say about size and shape alone?",
          explain: "The Chief Justice warned that size and shape alone are 'equivocal' and not conclusive of identity. Many men share a height and build. What could make identity conclusive was the artificial teeth, together with proof that the remains were one and the same body. A clerk preparing the charge must not let the jury rest identity on measurements. " + TEACHING_NOTE },
        { id: "g3", dramatization: true,
          source: S_CHARGE + " (corpus delicti and moral certainty, pp. 464, 470); the overstatement is invented",
          text: "Human remains were found in the professor's own rooms. That alone proves a murder, and it proves who did it.",
          press: ["Where else could they have come from?", "The janitor found them himself, and fetched the professors."],
          contradictedBy: "shaw-corpus", wrong: "What must the evidence establish before anyone can be convicted of murder?",
          explain: "Finding remains is not yet proof of a murder. The Chief Justice told the jury the evidence must establish the corpus delicti: that the person is dead, by violence, and, to a reasonable extent, not by his own hand or by the act of any other person. Each step must be morally certain, not merely probable. The Government had to prove the death, the identity and the agency as separate links, and the jury had to be told so. " + TEACHING_NOTE },
      ],
    },
    {
      id: "littlefield",
      name: "The College janitor",
      role: "Janitor of the Medical College; witness for the Government",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "l1", dramatization: true,
          source: S_LITTLEFIELD + " (pp. 100, 102); condensed",
          text: "On the Monday before, I heard Dr Parkman ask him: 'Dr. Webster, are you ready for me, to-night?' And on the Friday morning I saw a sledge-hammer behind the back-room door.",
          press: ["Dr Parkman said: 'Doctor, something must be accomplished to-morrow.'", "Dr Parkman took some papers out of his pocket."] },
        { id: "l2", dramatization: true,
          source: S_LITTLEFIELD + " (p. 111, the turkey order; pp. 125-126, the day changed from the inquest; p. 133, why he changed it); condensed",
          text: "That week, on the Tuesday, the professor gave me an order for a Thanksgiving turkey. It was the first time that Dr. Webster ever gave me anything.",
          press: ["He said: 'Take that, and get a nice turkey.'", "It was given, on Tuesday."],
          contradictedBy: "inquest-turkey", wrong: "What day did he give at the coroner's inquest?",
          explain: "At the inquest the janitor put the turkey order on the Wednesday; at trial, the Tuesday, and on cross-examination he admitted he had changed his testimony as to the time. That is a real flaw, and the defence used it. But it is a minor detail he corrected himself, and the Chief Justice told the jury that the conclusion did not depend much on this witness alone: the facts he led them to were the evidence. A corrected detail weakens a witness's precision; it does not, by itself, break the chain." },
        { id: "l3", dramatization: true,
          source: S_LITTLEFIELD + " (pp. 112-113, 115); condensed",
          text: "The wall by the assay-furnace was hot, where I never made a fire, and never knew a fire to be. I lay down on the floor and looked under the laboratory door.",
          press: ["I was told: 'do you go through that wall, before you sleep, to-night'.", "To the man who lent me a crowbar I said: 'I wanted to dig a hole in a brick wall, to carry a lead pipe in'."] },
        { id: "l4", dramatization: true,
          source: S_LITTLEFIELD + " (cross-examination, p. 124: asked about gambling in the professor's rooms); condensed",
          text: "Some questions put to me by the defence, I declined to answer.",
          press: ["'I decline answering that question.'", "I told my wife, that night, that I was going to watch every step that he took."] },
      ],
    },
    {
      id: "morton",
      name: "Dr W. T. G. Morton",
      role: "Dentist; witness for the defence",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "m1", dramatization: true,
          source: S_DENTISTS + " (Morton, p. 258); condensed",
          text: "I see no particular marks about these teeth, by which to identify them. Grinding the inside of a block is common work.",
          press: ["I see no particular marks about these teeth, by which to identify them.", "I have had an opportunity of seeing and becoming acquainted with Dr. Keep's mode of making his mineral teeth."],
          contradictedBy: "keep-mould", wrong: "Did the dentist who made Dr Parkman's teeth keep a model? Cass may be able to find it with Fetch.",
          explain: "Dr Keep made Dr Parkman's teeth in 1846, ground the inside of the lower blocks for the tongue, and kept the plaster mould, labelled 'Dr. Parkman, Oct., 1846' in his assistant's hand. He recognised the blocks at once, and the left lower block matched the model. The experts disagreed, and the Chief Justice noted that other dentists were 'of a contrary opinion' and left the weight to the jury. But a specific mould, a specific grinding and a specific fit are marks, whatever any one dentist says. This is the link that made identity more than 'equivocal'." },
        { id: "m2", dramatization: true,
          source: S_DENTISTS + " (Morton, p. 259: 'it fits as perfectly as I could make it'); condensed",
          text: "A spare block of my own fits the right side of that cast. It fits as perfectly as I could make it.",
          press: ["It is a refuse block of my own.", "As far as it extends, it fits as perfectly as I could make it."],
          contradictedBy: "morton-cross", wrong: "What did he concede on cross-examination about a complete fitted set?",
          explain: "One block fitting part of a cast is not a whole fitted set matching a whole mould. On cross-examination Dr Morton himself said a complete fitted set would suit another person only 'once, in a thousand times'. The defence expert's own answer narrows his point: the teeth were not proof alone, but they were strong evidence for the jury to weigh." },
      ],
    },
    {
      id: "defence",
      name: NAMES.defence,
      role: "Defended the professor (title only; see What really happened)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "d1", dramatization: true,
          source: S_STREETS + " ; " + S_CHARGE + " (the sightings, pp. 476-478); the overstatement is invented",
          text: "Witnesses saw Dr Parkman alive in the streets that afternoon, until nearly five o'clock. They knew him, they spoke with him, and they are certain.",
          press: ["Cambridge Street, before two. Green Street, after half past four.", "If he walked out of the College alive, the Government's chain is broken."],
          contradictedBy: "sightings-cross", wrong: "What did the street witnesses actually say on cross-examination?",
          explain: "This was the defence's strongest point and the chain's real weak spot: by the Chief Justice's own rule, one fact truly inconsistent with guilt breaks the chain, and a reliable sighting after the meeting would have been such a fact. So the sightings had to be weighed, not waved away. But none of the witnesses spoke to him; one did not see where he went; one 'only believe[d]' she saw him; one first mentioned it after hearing the advertisement read. Casual recognition, honestly given, can still be mistaken. That was for the jury, and the charge had to say so fairly. " + TEACHING_NOTE },
        { id: "d2", dramatization: true,
          source: S_STREETS + " (the salesman at Hovey's, p. 274); the claim is invented",
          text: "And the shop's own book fixes the hour: the muslin de laine sold at Hovey's that day was sold in the afternoon.",
          press: ["A shop keeps its sales.", "One sale, that day."],
          contradictedBy: "hovey-memo", wrong: "What did the salesman say about the time of that sale? Cass may be able to find the memorandum with Fetch.",
          explain: "The salesman swore there was one sale of muslin de laine that day, and that he could not tell to whom it was sold, nor the time of day. A sale with no buyer and no hour cannot fix anyone's movements. (The memorandum in this game is a reconstruction of his answer, not a real document.) " + TEACHING_NOTE },
        { id: "d3", dramatization: true,
          source: S_LITTLEFIELD + " (pp. 126, 133-134) ; " + S_CHARGE + " (the janitor's credit, p. 487); the claim is invented",
          text: "The janitor has claimed the reward. He went through that wall for three thousand dollars, and his evidence is bought.",
          press: ["There were handbills all over Boston.", "He declined to answer our questions about the professor's rooms."],
          contradictedBy: "reward-handbills", wrong: "What did the janitor swear about the reward on re-examination?",
          explain: "On oath the janitor said he never thought of the reward when his suspicion began, and on re-examination: 'I disavow all claim, henceforth.' Whether any reward was paid to him later is not established in this record, so this game does not say. His credit was a fair question for the jury, and the defence pressed it. But the Chief Justice told them the conclusion did not depend much on his testimony alone: the remains he found were examined by others, and the teeth were identified by a dentist from his own mould. Test the facts he led to, not only the man. " + TEACHING_NOTE },
      ],
    },
  ],
  verdictOptions: [
    { id: "chain-holds", label: "The chain can hold: charge the jury on each link, the weak ones flagged", result: "win",
      text: "You lay the points before the Chief Justice. Identity cannot rest on size and shape; it rests on the teeth, the mould and proof of one body. The corpus delicti must be proved, not assumed. The street witnesses are the weak link and must be weighed fairly; so must the janitor's credit, though the facts he led to stand on their own. Each link must be proved to a moral certainty. On 30 March 1850 the real jury, charged on those lines, returned 'Guilty'. Webster later admitted the killing." },
    { id: "size-proves", label: "Identity is proved by size and build: the teeth are a detail", result: "lose",
      text: "You let identity rest on measurements. The Chief Justice's own rule called size and shape alone 'equivocal'. The verdict in history was guilty, but a charge built on this link would have asked the jury to convict on something the law itself said could not carry the weight." },
    { id: "chain-breaks", label: "The sightings break the chain: direct an acquittal", result: "lose",
      text: "You treat the street witnesses as settled fact. On cross-examination none had spoken to him, one only believed she saw him, and one first spoke of it after hearing the advertisement. The jury weighed them and convicted. Webster later admitted, in a confessional statement, that he had killed Dr Parkman at the College that afternoon." },
  ],
  epilogue: [
    "On 30 March 1850 the jury returned 'Guilty'. Professor Webster was sentenced to death. The petition for a writ of error was dismissed.",
    "He petitioned the Governor and Council declaring himself 'entirely innocent', suggesting he had been framed by someone after a reward. He then withdrew the petition and, through the Rev. Dr George Putnam, gave a confessional statement: he said he had killed Dr Parkman in a moment of fury, under provocation and without premeditation, and had then concealed the body. He also said the story of having paid Dr Parkman was devised afterwards.",
    "Commutation was refused, and he was hanged on 30 August 1850. Dr George Parkman is remembered by name.",
  ],
  // "What really happened" screen. Real names appear here except for the counsel scripted with invented errors.
  history: {
    framing: "Archived case: Boston, 1849-1850. You and Cass prepare the Chief Justice's charge from the trial record; what follows is a reconstruction.",
    realVerdict: "chain-holds",
    headline: "Guilty - 30 March 1850; later confessed",
    outcome: "Professor John W. Webster was convicted of the murder of Dr George Parkman on 30 March 1850 and sentenced to death. After his appeal and a petition of innocence failed, he gave a confessional statement claiming no premeditation. He was hanged on 30 August 1850. This was not a miscarriage of justice; the lesson is the method.",
    whatHappened: [
      "Dr George Parkman was a Boston physician and lender and a benefactor of the Medical College. Professor John W. Webster, the College's professor of chemistry, owed him money on notes and a mortgage. On Monday 19 November 1849 the janitor overheard Parkman ask, 'Dr. Webster, are you ready for me, to-night?', and leave with: 'Doctor, something must be accomplished to-morrow.'",
      "On Friday 23 November Parkman went to the College by appointment at about half past one; even the defence conceded the meeting. He did not come home. Reward handbills for $3,000 and $1,000 were issued in the search for him.",
      "On Sunday 25 November, by the janitor's account, Webster told him he had paid Parkman '$483, and some odd cents' at that meeting. The janitor grew suspicious. His wife cautioned him to keep quiet, or it 'would make trouble for him' with the professors. He watched the laboratory door from the floor, and found a wall hot where he 'never knew a fire to be'. Encouraged by two professors, he began digging through a vault wall beneath Webster's rooms on Thanksgiving afternoon, 29 November, and broke through on Friday 30 November. He found human remains and fetched the professors. Webster was arrested.",
      "The trial ran from 19 to 30 March 1850 before the Chief Justice with three other justices. The Attorney General prosecuted, with George Bemis as associate counsel for the Government; Bemis, who also compiled and published the report of the case, was counsel for one side, so weigh its framing with that in mind. Webster's daughters testified for the defence.",
      "Identity turned on the teeth. Dr Nathan C. Keep recognised artificial blocks recovered from the furnace as the set he made for Parkman in 1846, by the grinding inside the lower blocks and a plaster mould labelled 'Dr. Parkman, Oct., 1846'. Dr W. T. G. Morton for the defence saw 'no particular marks', but conceded a complete fitted set would suit another person only 'once, in a thousand times'. The dentists disagreed among themselves, and the Chief Justice left the weight to the jury.",
      "The defence called witnesses who said they had seen Parkman in the streets that afternoon, up to about five o'clock. None had spoken to him; one only 'believe[d]' it; one had first mentioned it after hearing the advertisement read. The defence also pressed the janitor's credit: he declined to answer one question about the professor's rooms, and had changed the day of a turkey order between the inquest and the trial. On the reward he swore, 'I disavow all claim, henceforth.' Whether he ever later received any reward is not established in the record read for this case.",
      "The Chief Justice's charge set out the rules this case tests: the inference must be 'reasonably and morally certain', not merely probable; size and shape alone are 'equivocal' on identity; one fact inconsistent with guilt 'breaks the chain'; the evidence 'must establish the corpus delicti'; and reasonable doubt is the state in which jurors 'cannot say they feel an abiding conviction, to a moral certainty, of the truth of the charge'.",
      "The jury returned 'Guilty' on 30 March. Webster was then sentenced to death. The petition for a writ of error was dismissed. He petitioned the Governor and Council as 'entirely innocent', suggesting someone 'influenced perhaps by the prospect of obtaining a large reward' had framed him. He then withdrew the petition and gave a confessional statement through the Rev. Dr George Putnam: he said he killed Parkman in a moment of fury, under provocation, with no premeditation, and then concealed the body. He said the payment story was devised afterwards, that the janitor 'was mistaken in thinking there had never been a fire there', that he never saw the sledge-hammer the janitor described, and that he wrote one of the anonymous letters produced at trial.",
      "So the janitor was wrong on some details, and right on the facts that mattered. Commutation was refused. John W. Webster was hanged on 30 August 1850.",
      "Gameplay uses titles, not names, for counsel. The Attorney General and the defence counsel are not named in this case, because the game puts invented overstatements in their mouths. The janitor, the dentists and the street witnesses say only what the record has them say.",
      "Dr George Parkman went to keep an appointment and never came home. He is the reason this file exists. Remember him first.",
    ],
    sources: [W1, S_CHARGE, S_LITTLEFIELD, S_DENTISTS, S_STREETS, S_AFTER],
    // Comic recap. One real-person bubble: the Chief Justice's recorded words (W1 p. 464). No remains, no furnace interior.
    comic: [
      { caption: "Boston, Friday 23 November 1849. Dr George Parkman walks to the Medical College for an appointment.", art: "bg",
        bubble: { speaker: "Jeri", text: "Dr Parkman first. He is the reason this file exists." } },
      { caption: "A week later the janitor breaks through a wall beneath Professor Webster's rooms, finds human remains, and fetches the professors.", art: "witness:littlefield" },
      { caption: "March 1850. A dentist's mould, labelled in 1846, against a defence dentist who sees 'no particular marks'.", art: "evidence:keep-mould" },
      { caption: "Street witnesses say they saw Parkman that afternoon. None spoke to him.", art: "evidence:sightings-cross" },
      { caption: "The Chief Justice charges the jury on circumstantial evidence and reasonable doubt.", art: "evidence:shaw-corpus",
        bubble: { speaker: "The Chief Justice", text: "It is not sufficient that it is probable only; it must be reasonably and morally certain." } },
      { caption: "30 March 1850: Guilty. Webster later gives a statement admitting the killing, claiming no premeditation. He is hanged on 30 August 1850.", art: "silhouette" },
      { caption: "The verdict was right. The lesson is how the chain was tested, and where it was weak.", art: "jeri",
        bubble: { speaker: "Jeri", text: "Every link proved, or honestly flagged. And a man who should have come home." } },
    ],
  },
};
