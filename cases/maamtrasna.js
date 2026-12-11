// CASE (DRAFT): R v Myles Joyce (Maolra Seoighe), Green Street courthouse, Dublin, November 1882, reviewed as the
// record stood in late 1884, when an inquiry was asked for in Parliament and refused.
// Role: Jeri and Cass PREPARE THE CASE FOR AN INQUIRY (the dossier's "Review role in 1884", closer to what the record
// documents than a defence role). The courtroom is a reconstruction; witnesses restate the record.
// Fact source: docs/CASES_RESEARCH.md section 15 ONLY (rows of table 15.1 are cited as "row N"). Secondary rows are
// labelled [secondary]. Speeches in Parliament are PARTISAN ALLEGATIONS, never findings of fact, and are labelled so.
// Historical facts used: on the night of 17-18 August 1882 five members of one Joyce family of Maamtrasna, on the
// Galway-Mayo border, were killed in their home; a boy of about ten survived. Ten men were arrested on 20 August on the
// word of three relatives. Two accused turned approver (Anthony Philbin, Thomas Casey). Patrick Joyce, Patrick Casey and
// Myles Joyce were tried one after another from 13 November 1882 and convicted; FIVE others then pleaded guilty and were
// sentenced to death, commuted to penal servitude for life. The three were hanged at Galway on 15 December 1882. In
// August 1884 Casey retracted his evidence; an inquiry was refused and the Commons rejected it, 48 to 219. On 4 April
// 2018 the President of Ireland granted Maolra Seoighe a posthumous pardon.
// HONESTY NOTE: the 2018 pardon covers MYLES JOYCE ONLY. The game never says or implies that the five who pleaded
// guilty, the two approvers or the two other hanged men were innocent or cleared. The 1884 campaign's claim that four of
// the five were innocent is reported only as that campaign's claim. The game does not say who killed the Joyce family.
// NAMES (standing rule, docs/BOARD_LESSONS.md): officials scripted with invented errors (the Crown counsel, the trial
// judge, the court interpreter) appear by TITLE ONLY and are not named anywhere in this case, including What really
// happened and the sources. The Government side in 1884 is a composite: no one person is portrayed. No other official
// of the prosecution is named either. Men named by Casey or in any declaration who were never charged are NEVER named.
// LANGUAGE: Myles Joyce spoke Irish. The language barrier is shown as the injustice it was, never as comedy; no
// stage-Irish dialogue, no phonetic spelling. Irish words used: only names (Maolra Seoighe, Bunreacht na hÉireann).
// SENSITIVITY: five people, children among them, were killed. "The attack" only: no violence, no injuries described.
// One remembrance card (no image). The executions: one sober line, no scaffold description. Cass stays quiet.
// All dialogue is a DRAMATIZATION. Statements tagged `dramatization: true` condense or invent wording; short real
// quotations are marked with quotation marks and cited.
// Real-person content: stays "draft" until the Historian check and owner sign-off (descendants took part in 2018).

// Gameplay titles. These people are not named anywhere in this case (standing rule).
export const NAMES = {
  crown: "Counsel for the Crown",        // not named in this case (scripted with invented errors)
  interpreter: "The court interpreter",  // not named in this case (scripted with an invented error)
  judge: "The trial judge",              // not named in this case (scripted with an invented error)
  commons: "The Government benches, 1884", // a composite of the Government's replies in the Commons; no one person is portrayed
};
import { adult, diagrams, exhibits } from "./maamtrasna-adult.js";   // adult pass: trial record, interpreter, approvers, outcomes + exhibit cards (child-victim case: Summary only, no diagrams)
const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";
const PARTISAN = "a speech in Parliament is an allegation by one side, not a finding of fact";

const S_HARR = "Timothy Harrington MP, Impeachment of the Trials (Dublin, 1884): main text, including the inquest deposition (about p. 40) and an Appendix reprinting the Freeman's Journal trial reports, extracts of the Crown brief and the official memorandum of the Lord Lieutenant's office. PRIMARY BUT PARTISAN: Harrington led the 1884 campaign, so his own commentary is advocacy; the reprinted reports and the memorandum are more reliable than his commentary - https://archive.org/details/maamtrasnamassac00harr";
const S_MEMO = "Official memorandum of the Lord Lieutenant's office (1884), as reprinted in Harrington, Appendix pp. 38-42: the memorandum's account of the household (p. 38); ten arrested on the word of three relatives, 'two of whom identified the entire ten arrested... The third identified nine'; the five 'severally pleaded guilty'; Casey's earlier oaths, including 20 May 1884; his note of 11 November 1882 - https://archive.org/details/maamtrasnamassac00harr";
const S_FREEMAN = "Freeman's Journal trial reports, November 1882, as reprinted in Harrington, Appendix pp. 28-35: the jury times; 'he did not appear to have the slightest knowledge of the language in which his trial is being conducted'; the interpreter a police constable; 'the vaguest notion of what was going on' - https://archive.org/details/maamtrasnamassac00harr";
const S_H_AUG11 = "Hansard, HC Deb 11 August 1884 vol 292 cc535-81 (PARTISAN SPEECHES: Casey's retraction read in by Irish members, cc538-9; the Solicitor General for Ireland for the Government, c563) - https://api.parliament.uk/historic-hansard/commons/1884/aug/11/resolution";
const S_H_OCT23 = "Hansard, HC Deb 23 October 1884 vol 293 cc127-149 (PARTISAN: Harrington's amendment and speech, cc127-137) - https://api.parliament.uk/historic-hansard/commons/1884/oct/23/amendment-mr-harrington-the-maamtrasna";
const S_H_OCT24 = "Hansard, HC Deb 24 October 1884 vol 293 cc168-235 (PARTISAN: an Irish member's report of the Government's view of the condemned men's statements, c191) - https://api.parliament.uk/historic-hansard/commons/1884/oct/24/amendment-mr-harrington-the-maamtrasna";
const S_H_OCT28 = "Hansard, HC Deb 28 October 1884 vol 293 cc355-435 (PARTISAN: question on the condemned men's statements and the Solicitor General's answer, '[No reply.]', cc355-6; the Government's law officer, c410; a Liberal lawyer supporting an inquiry, c403; the Prime Minister, c373; division 'Ayes 48; Noes 219', c435) - https://api.parliament.uk/historic-hansard/commons/1884/oct/28/amendment-mr-harrington-the-maamtrasna";
const S_PRES = "President of Ireland, speech at the event granting a posthumous pardon to Maolra Seoighe, Áras an Uachtaráin, 4 April 2018 (official; given in Irish and English): 'no meaningful translation'; 'wrongly convicted of murder and was hanged for a crime that he did not commit'; Article 13.6 of Bunreacht na hÉireann - https://president.ie/en/diary/details/president-higgins-hosts-an-event-to-grant-a-posthumous-pardon-to-mr.-maolra/speeches";
const S_UCD = "UCD News, 'Presidential pardon in 1882 murder case after UCD expert review', 6 April 2018 [secondary: summarises the review report, which was NOT read]: 'unable to adequately understand and participate in his own trial'; 'unfair by the standards of late nineteenth-century criminal justice'; the testimony of the younger son - https://www.ucd.ie/newsandopinion/news/2018/april/06/presidentialpardonin1882murdercaseafterucdexpertreview/";
const S_RTE = "RTE News, 4 April 2018 [secondary]: the first posthumous pardon for a conviction before the foundation of the State - https://www.rte.ie/news/ireland/2018/0404/952165-mam-trasna/";
const S_RESEARCH = "The review report itself and the texts of the condemned men's statements were not read; the case rests on Harrington's reprints, the Government memorandum, Hansard and the UCD summary.";

export default {
  id: "maamtrasna-1882",
  tone: "sober", // src/engine.js isSober: no slapstick Cass or MD lines
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  childVictims: true, // child victims: capped at Summary everywhere (src/detail.js effectiveLevel, tools/content.mjs childProblems)
  track: "historical",
  dramatization: true,
  minAge: 18,
  contentTopics: ["Child victims", "Wrongful-conviction dispute", "Execution"],
  contentWarnings: [
    "The killing of five members of one family, children among them, in their home in 1882. It is named in plain words only. Nothing is shown, and no injuries are described.",
    "Executions: three men were hanged in December 1882, one of them a man the State pardoned in 2018. This is stated once, factually.",
    "A trial held in a language the accused did not speak. The game treats the Irish language with respect and shows the language barrier as the injustice it was.",
    "This case involves child victims, so it is shown at Summary level only. The Case file's adult record is the trial record: identification, the interpreter and the approvers. It describes no injuries and shows no images.",
    "Recommended for players 18 and over.",
  ],
  title: "The Trial in a Foreign Tongue",
  subtitle: "R v Myles Joyce (Maolra Seoighe), 1882: the case for an inquiry",
  role: "In 1884 you prepare the case for an inquiry into the conviction of Myles Joyce, testing whether his trial could safely carry a sentence of death.",
  maxPenalties: 5,
  intro: [
    "Dublin, late 1884, reopened from the archive. Two years ago Myles Joyce, of Maamtrasna on the Galway-Mayo border, was convicted of murder at Green Street in Dublin and hanged at Galway. He spoke Irish. His trial was held in English.",
    "Now one of the Crown's own witnesses, an approver, says he swore falsely. Members of Parliament are asking for an inquiry, and the Government is refusing one.",
    "Your task is not to name who killed the Joyce family. It is to test the record of Myles Joyce's trial, and to say honestly whether it was safe.",
  ],
  // Comic intro (renderer: src/comic.js). No real person speaks invented words in a bubble; Jeri and Cass are the
  // game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Maamtrasna, on the Galway-Mayo border, 1882. A trial record, a brief and a stack of Commons reports. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Before anything else in this file: five people of one family, the Joyces of Maamtrasna." } },
      { caption: "On the night of 17-18 August 1882 five members of a Joyce family were killed in their home.", art: "bg", fx: "archive" },
      { caption: "Three relatives said they had followed a party of men that night. On their word, ten men were arrested on 20 August. Two of the accused turned approver: Crown witnesses against the rest.", art: "witness:crown", layout: "tall" },
      { caption: "The trials were moved to Dublin. Myles Joyce spoke Irish, the language of his home and his neighbours. His trial, in November 1882, was held in English.", art: "witness:interpreter", fx: "zoom",
        bubble: { speaker: "Cass", text: "Cass sits very still and listens to every word." } },
      { caption: "Three men were tried one after another and convicted. Five more then pleaded guilty. On 15 December 1882 the three were hanged at Galway. Myles Joyce said he was innocent to the end.", art: "witness:judge", fx: "pan" },
      { caption: "August 1884: one of the approvers, Thomas Casey, says he swore falsely. In the Commons, members ask for an inquiry. The Government refuses.", art: "witness:commons" },
      { caption: "In the reconstruction, Jeri prepares the case for an inquiry, with Cass at her feet.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "Not to say who did it. To ask whether this man had a fair trial at all." } },
    ],
    cards: [
      { kind: "remembrance", name: "The Joyce family of Maamtrasna", art: "bg",
        note: "Five members of one Joyce family were killed in their own home on the night of 17-18 August 1882: John Joyce; his wife, Bridget Joyce; his mother, Margaret Joyce; his daughter; and his son. They lived at Maamtrasna, on the Galway-Mayo border. This file begins with them." },
      { kind: "accused", name: "Myles Joyce (Maolra Seoighe)", art: "bg", note: "Of Maamtrasna, and an Irish speaker. Convicted in November 1882 at a trial held in English; he said he was innocent to the end. Pardoned in 2018." },
      { kind: "witness", name: "Thomas Casey", art: "witness:casey", note: "One of the ten accused. He turned approver and gave evidence for the Crown; in 1884 he said he had sworn falsely." },
      { kind: "witness", name: NAMES.crown, art: "witness:crown", note: "Prosecuted the Maamtrasna trials." + CARD_TEACHING },
      { kind: "witness", name: NAMES.interpreter, art: "witness:interpreter", note: "Put questions to the Irish-speaking prisoners and witnesses in court." + CARD_TEACHING },
      { kind: "witness", name: NAMES.judge, art: "witness:judge", note: "Presided at the trials and passed sentence." + CARD_TEACHING },
      { kind: "witness", name: NAMES.commons, art: "witness:commons", note: "The Government's case against an inquiry, as put in the Commons in 1884. A composite: no one person is portrayed. Speeches in Parliament are partisan." + CARD_TEACHING },
      { kind: "evidence", name: "Ten men or twelve?", art: "evidence:ten-or-twelve", note: "How many men did the Crown's witnesses say they saw?" },
      { kind: "evidence", name: "The reporters' notes", art: "evidence:reporter-notes", note: "What the newspaper reporters saw of the prisoner in the dock." },
      { kind: "evidence", name: "The jury times", art: "evidence:jury-minutes", note: "How long did each jury take?" },
      { kind: "evidence", name: "Casey's oaths", art: "evidence:casey-oaths", note: "What the approver swore, and when." },
    ],
    sources: [S_MEMO, S_FREEMAN, S_HARR, S_UCD, S_RTE],
    mission: "Jeri and Cass prepare the case for an inquiry into the conviction of Myles Joyce. Press each witness and present the record that does not fit: the task is not to name the killers, but to judge whether his trial could safely carry a sentence of death.",
  },
  adult, diagrams, exhibits,   // adult pass (cases/maamtrasna-adult.js)
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with the Crown's identification evidence.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the review fails. Some statements are fair points: not every one hides a contradiction.",
    "Two records start out missing; Cass's Fetch can find them, and she has two tries.",
  ],
  sources: ["Adult record: the trial record in the Case file draws only on the sources below, mainly Harrington (1884) and the Freeman's Journal reports it reprints.", S_MEMO, S_FREEMAN, S_HARR, S_H_AUG11, S_H_OCT23, S_H_OCT24, S_H_OCT28, S_PRES, S_UCD, S_RTE, S_RESEARCH],
  notes: [
    "Contradictions: cr2 'every face plain to see' vs faces-black; cr3 'the boy had nothing to give' vs younger-son-declaration (locked); i2 'he followed his trial' vs reporter-notes; i3 'independent of the police' vs interpreter-roll (the roll page is an invented prop, labelled; locked); j2 'no jury was hurried' vs jury-minutes; cm1 'both approvers confirmed ten' vs ten-or-twelve (the claim is the Government law officer's real claim, c410); cm3 'the statements were weighed before the sentence was carried out' vs last-statements; ca2 'Philbin was no more there than the child unborn' vs casey-oaths.",
    "UNVERIFIED (kept vague in the text): the household members are named only by relationship; the texts of the two condemned men's statements were never published in the sources read; the authorship of the brief's 'worthless' note rests on Harrington and is not attributed to anyone here; Harrington's figure of seven men is not used. The review report was not read: its findings are cited through UCD and the President's speech only.",
    "FAIRNESS: the pardon covers Myles Joyce only. The five who pleaded guilty are never called innocent; the 1884 campaign's claim about four of them is reported as that campaign's claim. Casey's retraction is never treated as proof: his earlier oaths are shown as a fair point against it.",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass brings back the wrong page of the brief, the indictment, and sets it down gently. Not that one. She goes back to the shelf.",
      "Cass returns with a court usher's list of names, looks at Jeri, and quietly tries again.",
    ],
  },
  evidence: [
    { id: "ten-or-twelve", icon: "document", name: "Ten men or twelve?",
      desc: "The three relatives said they followed a party of men that night; the official memorandum: 'two of whom identified the entire ten arrested... The third identified nine'. One of them told the court: 'The number of men at this time was ten.' The approver Anthony Philbin also swore to ten. But the other approver, Thomas Casey, said in his deposition that 'we were joined by two men': twelve in all. (The two men he named were never charged; they are not named here.) The trial judge left the conflict to the jury. (Harrington, pp. 8, 20-21 and Appendix p. 5; memorandum, Appendix p. 38.)" },
    { id: "faces-black", icon: "person", name: "'They had black on their faces'",
      desc: "The Crown's case rested on relatives who said they recognised the men. Inside the house, the people who saw the attackers described them differently. One of the sons, in a declaration taken by a magistrate on 18 August 1882: 'Two or three men came in. They had black on their faces.' A constable's evidence at the inquest, as quoted from the Crown brief: the son said 'their faces were black, and that there were three or four men'. (Harrington, pp. 40-41.)" },
    { id: "younger-son-declaration", icon: "document", name: "The younger son's declaration", locked: true,
      desc: "The younger son's declaration of 18 August 1882 said three men with sooted faces came in and: 'I did not know any one who came in. I would tell if I knew.' Under it in the printed Crown brief, as Harrington quotes it, a note reads: 'his evidence is worthless.' At the trial he was put up but, the Freeman's Journal reported, 'Under these circumstances the Crown did not examine him.' (Harrington, pp. 41-42; the brief itself was not seen.) In 1884 a Liberal lawyer told the Commons 'the objection in this case came from the interpreter' (a partisan speech). The 2018 review, as UCD summarises it: 'Had the testimony of [the younger son] been admitted, it would have significantly weakened the prosecution's case.'" },
    { id: "reporter-notes", icon: "document", name: "What the reporters saw",
      desc: "The Freeman's Journal, opening of Myles Joyce's trial: 'he did not appear to have the slightest knowledge of the language in which his trial is being conducted.' Asked whether the prisoner understood English, defence counsel 'replied that he thought he did not'. After the verdict, until it was told to him in Irish, he 'seemed like a man who had only the vaguest notion of what was going on.' At the sentencing of Patrick Casey, the prisoner 'requested him to speak in Irish', and the interpreter had begun in English. (Freeman's Journal, reprinted in Harrington, Appendix pp. 28-29, 34-35.)" },
    { id: "interpreter-roll", icon: "person", name: "The interpreter's roll entry", locked: true,
      desc: "A constabulary roll page listing the court interpreter as a serving police constable. (The roll page is a prop made for this game. The fact is from the record: the Freeman's Journal report of the trial names the interpreter as a constable, Appendix p. 35.) The man who carried every word between the prisoner and the court was a serving policeman, not an independent officer." },
    { id: "jury-minutes", icon: "clock", name: "The jury times",
      desc: "Patrick Joyce, Patrick Casey and Myles Joyce were tried one after another. The juries were out for about 8, 12 and 6 minutes. The jury for Myles Joyce's trial sat in court while the judge told the previous prisoner that the evidence left no doubt 'upon the mind of any sane person'. (Harrington, Introduction pp. iv-v; Freeman's Journal, Appendix pp. 28-29, 35.)" },
    { id: "last-statements", icon: "document", name: "The condemned men's last statements",
      desc: "Before the execution, the two other condemned men made statements to a magistrate. Harrington: 'each admitted his own guilt, and both protested that the third man, Myles Joyce, was innocent' (his claim; the texts were never published in the sources read). UCD's summary of the 2018 review agrees they 'emphasised Myles Joyce's innocence' [secondary]. In the Commons on 28 October 1884 an Irish member asked whether the statements, taken 'the day but one before the execution', had been put to the trial judge. The Solicitor General for Ireland said he could not answer precisely, but that the judge 'certainly had the papers before him on the 13th of December'. Harrington asked whether depositions 'made on the 14th' were before the judge on the 13th. Hansard records: '[No reply.]' The record does not settle whether the statements were made on the 13th or the 14th. (Hansard 28 Oct 1884 cc355-6, a partisan exchange.) The execution was on 15 December." },
    { id: "casey-oaths", icon: "document", name: "Casey's oaths, in order",
      desc: "November 1882: Harrington says Thomas Casey offered himself as an approver on the first day of the trials (13 November); the official memorandum produces his note of 11 November 1882 asking to see the Crown Solicitor: 'I want to see you in Kilmainham Prison amediately'. At the trials he swore Philbin was there. On 20 May 1884 at Ballinrobe, the official memorandum says, he 'distinctly swore that Philbin (who he now says was innocent) was at the murder'. In August 1884 he retracted. (Memorandum, Harrington Appendix pp. 41-42.)" },
  ],
  witnesses: [
    {
      id: "crown",
      name: NAMES.crown,
      role: "Prosecuted for the Crown (title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "cr1", dramatization: true,
          source: "Official memorandum (Harrington Appendix p. 38): ten arrested on the word of three relatives, two of whom identified all ten and the third nine; wording condensed",
          text: "Three relatives of the dead followed a party of men that night. Two of them named all ten of the accused; the third named nine.",
          press: ["They stood in the same relationship to Myles Joyce as to the dead man: cousins, living close by.", "On their word, ten men were arrested on 20 August."] },
        { id: "cr2", dramatization: true,
          source: "The Crown's case rested on recognition by relatives (Government memorandum, Harrington Appendix p. 38); the claim is dramatized",
          text: "These were neighbours and kin, known by sight all their lives. That night, every face in that party was plain to see.",
          press: ["Nobody could mistake a man he has known since childhood.", "There is no question of identity in this case."],
          contradictedBy: "faces-black", wrong: "How did the people inside the house describe the men who came in?",
          explain: "The people who actually saw the attackers, inside the house, described men with blackened faces: 'They had black on their faces', in one son's declaration, and 'their faces were black' in a constable's inquest evidence. The relatives said they recognised the party outside, at night. That does not prove they were wrong. It shows that recognition was the heart of the Crown's case and was far from plain. " + TEACHING_NOTE },
        { id: "cr3", dramatization: true,
          source: "Freeman's Journal (Harrington p. 41): the boy was put up but not examined; the brief's note as quoted by Harrington; the claim is dramatized",
          text: "The younger son had nothing to give this court. He saw nothing that could help either side.",
          press: ["The Crown did not examine him.", "He had made a declaration earlier."],
          contradictedBy: "younger-son-declaration", wrong: "What did the boy say in his declaration on 18 August? Cass may be able to find the brief with Fetch.",
          explain: "The younger son had made a declaration: three men with sooted faces, and 'I did not know any one who came in. I would tell if I knew.' The younger son, who saw the attackers, knew none of them, while the Crown's case was that relatives knew every man. A note under his declaration in the brief, as Harrington quotes it, called his evidence 'worthless', and at trial he was not examined. The 2018 review, as UCD summarises it, found that his testimony 'would have significantly weakened the prosecution's case'. " + TEACHING_NOTE },
      ],
    },
    {
      id: "interpreter",
      name: NAMES.interpreter,
      role: "Interpreted between Irish and English in court (title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "i1", dramatization: true,
          source: "Freeman's Journal (Harrington Appendix p. 34): the interpreter 'informed the Court that the prisoner replied in the affirmative'; wording condensed",
          text: "The court asked whether the prisoner understood English. I put the question to him in Irish, and I told the court his answer was yes.",
          press: ["I asked him, and I gave the court his answer.", "That is what I reported."] },
        { id: "i2", dramatization: true,
          source: "Contrast (Freeman's Journal, Harrington Appendix pp. 29, 34-35); the claim is dramatized",
          text: "He followed his trial well enough. Nobody in that court thought otherwise.",
          press: ["He stood in the dock and listened like any other prisoner.", "If he had not understood, he would have said so."],
          contradictedBy: "reporter-notes", wrong: "What did the newspaper reporter, and his own counsel, say about him in the dock?",
          explain: "His own counsel told the court he thought Myles Joyce did not understand English. The Freeman's Journal reporter wrote that he 'did not appear to have the slightest knowledge of the language in which his trial is being conducted', and that after the verdict he 'seemed like a man who had only the vaguest notion of what was going on' until it was put to him in Irish. A man on trial for his life could not follow the evidence against him. The President of Ireland said in 2018 that he was tried where 'no meaningful translation' was provided. " + TEACHING_NOTE },
        { id: "i3", dramatization: true,
          source: "(Freeman's Journal, Harrington Appendix p. 35: the interpreter was a constable); the claim is dramatized",
          text: "I serve the court alone. I have no part in the police side of this case.",
          press: ["An interpreter carries words, nothing more.", "Both sides could rely on me."],
          contradictedBy: "interpreter-roll", wrong: "Who was the interpreter, and whom did he serve? Cass may be able to find it with Fetch.",
          explain: "The interpreter was a serving police constable: the Freeman's Journal report names him as one. (The roll page is a prop made for this game; the fact is from the record.) The only bridge between an Irish-speaking prisoner and an English-speaking court was a serving policeman, not an independent officer. That does not show he translated dishonestly. It shows the prisoner had no independent way to be heard. " + TEACHING_NOTE },
      ],
    },
    {
      id: "judge",
      name: NAMES.judge,
      role: "Presided at the trials (title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "j1", dramatization: true,
          source: "The judge's charge as reprinted (Harrington p. 21): he left the conflict between ten and twelve men to the jury, and said 'It was curious that Philbin said he never saw them at all.'; wording condensed",
          text: "The question of whether there were ten men or twelve was put to the jury fairly. It was for them to weigh.",
          press: ["I told them it was curious that one approver never saw the two extra men at all.", "Juries decide the facts. Judges do not."] },
        { id: "j2", dramatization: true,
          source: "Harrington, Introduction pp. iv-v and Freeman's Journal, Appendix pp. 28-29, 35 (the jury times; 'upon the mind of any sane person'); the claim is dramatized",
          text: "No jury in my court was hurried. Each one took its time over a man's life, and came to it fresh.",
          press: ["The juries were properly sworn.", "Each case was heard separately."],
          contradictedBy: "jury-minutes", wrong: "How long were the juries out, and what did Myles Joyce's jury hear before his trial began?",
          explain: "The three juries were out for about 8, 12 and 6 minutes: six minutes for Myles Joyce's life. And his jury sat in court while the judge told the previous prisoner that the evidence left no doubt 'upon the mind of any sane person'. The same witnesses, the same story, and a jury that had just heard the judge call it beyond doubt. Speed alone does not prove a verdict wrong, but a capital trial run this way could not test a doubtful identification. " + TEACHING_NOTE },
      ],
    },
    {
      id: "commons",
      name: NAMES.commons,
      role: "The Government's replies in the Commons, 1884 (a composite; " + PARTISAN + ")",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "cm1", dramatization: true,
          source: "Hansard 28 Oct 1884 c410 (the Government's law officer: both approvers confirmed ten; PARTISAN, Government side); condensed",
          text: "Both approvers, Philbin and Casey, confirmed the Crown's witnesses: there were ten men, and only ten.",
          press: ["The approvers were accused men themselves. They knew who was there.", "Their evidence and the relatives' evidence agreed."],
          contradictedBy: "ten-or-twelve", wrong: "What did Casey's deposition say about the number of men?",
          explain: "The record does not say that. Philbin and the relatives swore to ten; Casey's deposition said 'we were joined by two men', twelve, and the trial judge himself left the conflict to the jury. This claim was really made for the Government in the Commons in October 1884 (Hansard, c410), and the record contradicts it. The two men Casey added were never charged, and they are not named here." },
        { id: "cm2", dramatization: true,
          source: "Hansard 28 Oct 1884 c410 (the Government's law officer; PARTISAN, Government side)",
          text: "Nine out of the ten accused men affirmed their guilt with their own lips. Why reopen any of it?",
          press: ["Jeri counts: the two approvers, the five who pleaded, and two of the three who were hanged make nine.", "The tenth was Myles Joyce. He never did. Jeri notes it: the nine say nothing about him."] },
        { id: "cm3", dramatization: true,
          source: "Hansard 28 Oct 1884 cc355-6 (question and the Solicitor General's answer; '[No reply.]'); 24 Oct c191 (an Irish member reports the Government's view that the declarations were 'consistent with his presence'); PARTISAN; the claim is dramatized",
          text: "The condemned men's last statements were weighed in full before the sentence was carried out. They changed nothing.",
          press: ["The Government's view: they were 'still consistent with his presence at the murder, although striking no blow' (as reported in the Commons by an Irish member; partisan).", "The judge had the papers."],
          contradictedBy: "last-statements", wrong: "When were the statements made, and when did the judge have the papers?",
          explain: "In the Commons the Government could not say precisely what the judge had seen: only that he had 'the papers' on 13 December. The statements were made a day or two before the execution (the record conflicts on the date), and when Harrington pressed the point, Hansard records no reply. The two men admitted their own guilt and, by the accounts available, said Myles Joyce was innocent; their texts were never published in the sources read, so their exact words cannot be weighed. A statement made a day or two before an execution, with no record that anyone tested it, is not a statement 'weighed in full'. It does not prove innocence; it shows the doubt was never examined before an irreversible sentence. " + TEACHING_NOTE },
      ],
    },
    {
      id: "casey",
      name: "Thomas Casey",
      role: "One of the ten accused; approver (Crown witness) in 1882; retracted in 1884",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "ca1", dramatization: true,
          source: "Casey to a Freeman's Journal correspondent, read into Hansard 11 Aug 1884 c539 (HEARSAY in a PARTISAN speech)",
          text: "I gave the same evidence as Philbin, to save myself.",
          press: ["Casey's retraction before the Archbishop, as a priest's telegram put it in the Commons: he was 'compelled' to swear against Myles Joyce 'and others, who were innocent' (hearsay in a partisan speech; an allegation, not a finding).", "Jeri, quietly: and yet in 1882 he said twelve, not ten. He told the reporter it was he who first spoke of the two extra men."] },
        { id: "ca2", dramatization: true,
          source: "Hansard 11 Aug 1884 c539 (HEARSAY in a PARTISAN speech: Philbin 'was no more there than the child unborn'); contrast the memorandum, Appendix pp. 41-42",
          text: "Philbin was no more there than the child unborn.",
          press: ["I said what they wanted, to save my own neck.", "Now I am telling the truth."],
          contradictedBy: "casey-oaths", wrong: "What had Casey sworn about Philbin, and when?",
          explain: "Casey swore at the trials that Philbin was there, and swore it again on 20 May 1884, only months before this retraction. So his word now stands against his own oaths, and the Government's side said in 1884 that it 'preferred to believe these men when on their oath' (Hansard 11 Aug 1884 c563, a partisan speech). That is a fair point, and it cuts both ways. The retraction does not prove Myles Joyce innocent. It shows that a man who would swear opposite things was not safe evidence on which to hang anyone." },
      ],
    },
  ],
  verdictOptions: [
    { id: "unsafe", label: "The conviction of Myles Joyce was unsafe: there must be a full inquiry", result: "win",
      text: "You set the record out. The Crown's identification rested on recognition, yet the sons who were in the house that night described men with blackened faces, and the younger son, who knew none of the men, was never examined. The approvers disagreed on ten men or twelve, and one now contradicts his own oaths. Myles Joyce could not follow a trial held in English, with a police constable as his only interpreter, and his jury was out for six minutes. You do not claim to know who killed the Joyce family, and you do not speak for the men who pleaded guilty. You say this man's trial could not safely carry a sentence of death. In 2018 the State reached the same conclusion about Myles Joyce: he was pardoned." },
    { id: "all-innocent", label: "Prove all the accused innocent and name the real killers", result: "partial",
      text: "You found real doubts about Myles Joyce's trial, and you are right that it was unsafe. But the record cannot carry what you claim. Five men pleaded guilty and two approvers admitted being there; the 1884 campaign said four of the five were innocent, but that was its claim, and no court or pardon has said so. The names Casey later gave were never tested. The 2018 pardon covers Myles Joyce only." },
    { id: "no-inquiry", label: "The verdicts stand: refuse an inquiry", result: "lose",
      text: "You defer to the verdicts and set the doubts aside: the blackened faces, the younger son who was never examined, ten men or twelve, a trial in a language the accused did not speak, a six-minute jury. In 1884 the Lord Lieutenant and the Commons did the same, 219 votes to 48. In 2018 the President of Ireland pardoned Myles Joyce, who 'was wrongly convicted of murder and was hanged for a crime that he did not commit'." },
  ],
  epilogue: [
    "In 1884 the Lord Lieutenant refused an inquiry, and on 28 October the Commons rejected Harrington's amendment, 48 votes to 219.",
    "On 4 April 2018, on the Government's advice under Article 13.6 of Bunreacht na hÉireann, the President of Ireland granted Maolra Seoighe a posthumous pardon, after an expert review found his trial unfair by the standards of its own time. The pardon is for him alone.",
    "The five members of the Joyce family of Maamtrasna who died in August 1882 are remembered first.",
  ],
  // "What really happened" screen. Real names appear here (never the officials scripted with invented errors).
  history: {
    framing: "Archived case: Maamtrasna and Dublin, 1882-1884, with the pardon of 2018. You and Cass prepare the case for an inquiry as the record stood in 1884; what follows is a reconstruction.",
    realVerdict: "no-inquiry",
    headline: "Hanged 15 December 1882 - inquiry refused 1884 - pardoned 4 April 2018",
    outcome: "Myles Joyce was convicted of murder in Dublin in November 1882 and hanged at Galway on 15 December 1882. An inquiry was refused in 1884. On 4 April 2018 the President of Ireland granted him a posthumous pardon. The pardon covers Myles Joyce only.",
    whatHappened: [
      "On the night of 17-18 August 1882 five members of one Joyce family of Maamtrasna, on the Galway-Mayo border, were killed in their home: John Joyce, his wife Bridget, his mother Margaret, his daughter, and his son.",
      "Three relatives, cousins of the dead man and of Myles Joyce, said they had followed a party of men that night. On their word ten men were arrested on 20 August. The trials were moved to Dublin under the Prevention of Crimes Act. Two of the accused turned approver: Anthony Philbin before the trials and Thomas Casey on the first day.",
      "The trials began on 13 November 1882 at Green Street. Patrick Joyce, Patrick Casey and Myles Joyce were tried one after another and convicted; the juries were out for about 8, 12 and 6 minutes. Myles Joyce spoke Irish and the trial was in English; the interpreter was a police constable. A younger son, who had said he knew none of the men, was put up but not examined. The five other accused then pleaded guilty and were sentenced to death, commuted to penal servitude for life.",
      "Patrick Joyce, Patrick Casey and Myles Joyce were hanged at Galway on 15 December 1882. Myles Joyce protested his innocence to the end. Before the execution the other two condemned men made statements which, by the accounts available, admitted their own guilt and said Myles Joyce was innocent; their texts were never published in the sources used here.",
      "In August 1884 Thomas Casey publicly retracted his evidence before the Archbishop of Tuam. Timothy Harrington MP, who led the campaign, published Impeachment of the Trials and moved for an inquiry. In the Commons debates the two sides traded allegations; speeches in Parliament are partisan and are not findings of fact. The Government held that Casey's sworn evidence was to be preferred to his retraction, and the Lord Lieutenant refused an inquiry. On 28 October 1884 the Commons rejected the amendment, 48 votes to 219.",
      "The 1884 campaign claimed that four of the five men who pleaded guilty were also innocent; Harrington said the fifth never concealed his guilt. That was the campaign's claim. None of the five was pardoned, and nothing in this case says they were cleared.",
      "In 2018, after a review by an academic of University College Dublin found that 'a combination of factors meant his trial was unfair by the standards of late nineteenth-century criminal justice' (as UCD summarises it), the Government advised a pardon. On 4 April 2018 the President of Ireland, speaking in Irish and in English, granted Maolra Seoighe a posthumous pardon under Article 13.6 of Bunreacht na hÉireann, saying he 'was wrongly convicted of murder and was hanged for a crime that he did not commit'. Descendants took part. RTE reported it as the first posthumous pardon for a conviction from before the foundation of the State.",
      "Gameplay uses titles, not names, for the officials. Counsel for the Crown, the trial judge and the court interpreter are not named in this case, because the game puts invented mistakes in their mouths; the Government benches are a composite of the 1884 replies. Men named later by Casey or in any declaration who were never charged are not named at all.",
      "The five members of the Joyce family who died are the reason this file exists. Remember them first.",
    ],
    sources: [S_MEMO, S_FREEMAN, S_HARR, S_H_AUG11, S_H_OCT23, S_H_OCT24, S_H_OCT28, S_PRES, S_UCD, S_RTE],
    // Comic recap. One real-person bubble: the President's recorded words (S_PRES). No execution imagery.
    comic: [
      { caption: "Maamtrasna, August 1882. Five members of one Joyce family are killed in their home.", art: "bg",
        bubble: { speaker: "Jeri", text: "Them first. They are the reason this file exists." } },
      { caption: "Ten men are arrested on the word of three relatives. Two turn approver: ten men, says one; twelve, says the other.", art: "evidence:ten-or-twelve" },
      { caption: "Dublin, November 1882. Myles Joyce speaks Irish. His trial is in English, through a police constable. His jury is out for about six minutes.", art: "witness:interpreter" },
      { caption: "The younger son who knew none of the men is never examined. Three men are hanged at Galway on 15 December 1882. Five more had pleaded guilty.", art: "evidence:jury-minutes" },
      { caption: "1884. The approver Casey retracts. Members ask for an inquiry; the Government refuses, and the Commons votes it down, 219 to 48.", art: "witness:commons" },
      { caption: "4 April 2018. On the Government's advice, the President of Ireland pardons Maolra Seoighe, and him alone.", art: "bg",
        bubble: { speaker: "The President of Ireland", text: "... was wrongly convicted of murder and was hanged for a crime that he did not commit." } },
      { caption: "A man tried in a language he could not follow, by a court that could not hear him.", art: "jeri",
        bubble: { speaker: "Jeri", text: "One hundred and thirty-six years for the State to listen. Remember the family first, and then him." } },
    ],
  },
};
