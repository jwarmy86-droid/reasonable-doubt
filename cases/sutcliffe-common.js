// SHARED DATA (DRAFT) for the three role files of R v Sutcliffe, Old Bailey, May 1981 ("The Plea the Judge Refused"):
//   cases/sutcliffe-prosecutor.js   (id "sutcliffe-1981-prosecution", roleLabel "Prosecutor")
//   cases/sutcliffe-defence.js      (id "sutcliffe-1981-review",      roleLabel "Defence review")
//   cases/sutcliffe-investigator.js (id "sutcliffe-1981-file",        roleLabel "Investigator")
// All three share roleGroup "sutcliffe-1981", the facts, the evidence texts and the art keys.
// Not a case file itself: cases/index.js registers only the three role files.
// Research: docs/CASES_RESEARCH_MODERN.md section M1 and the "Sutcliffe" section (content builder, 2026-11-13; researched, NOT
// verified by the Historian). Primary: R v Coonan (formerly Sutcliffe) [2010] EWHC 1741 (QB) and [2011] EWCA Crim 5;
// Hansard, House of Lords, 19 January 1982 (the Home Secretary's statement on the Byford report); gov.uk FOI 1941.
// OWNER DECISIONS (2026-11-13, binding): gameplay uses generic TITLES for officials and experts ("the trial judge",
// "the Attorney General", "the defence psychiatrist", "the reviewer"...); real names appear only in "What really happened"
// and sources. Every caught contradiction carries TEACHING_NOTE (invented device, not the real person's words). The defendant
// appears only as a dark silhouette (art "silhouette") and as "the defendant": never a portrait, never quoted on his own
// acts, and his media nickname never in the game's own voice; it appears only inside quoted source titles and URLs. One collective remembrance card names the thirteen women
// by name (no ages) and acknowledges the survivors without naming them.
// SENSITIVITY: no gore, no injury or weapon description, no crime scenes (the Investigator works from documents only).
// The police habit of ranking victims (sex workers versus "innocent" women) is NEVER repeated approvingly; it appears
// only as a documented failure (Byford era reporting; the West Yorkshire Police apology of 13 November 2020). Mental
// illness is never treated as a lie or as a cause of violence: the legal question was diminished responsibility, and the
// game says so. Cass stays sober. 18+.
// UNVERIFIED (kept out of gameplay claims, or marked secondary in the text): the 10-2 majority (an LBC/IRN archive catalogue entry and secondary reporting; audio not heard);
// "four" psychiatrists (secondary; the 2010 judgment names three who gave evidence); the exact date the plea was tendered;
// the car sightings figure (the £5 note is now covered by the review report, paras 30-32 and 67-71); victim
// ages (no victim ages are printed anywhere in the game: PA 2020 ages are rated C and unverified).

export const ROLE_GROUP = "sutcliffe-1981";
export { adult, diagrams, exhibits } from "./sutcliffe-adult.js";   // adult pass (thin, child-victim case: Summary only, no diagrams), shared by all three roles

// Gameplay titles (owner policy, defamation risk: titles, not names). Real names: What really happened text and sources only.
export const NAMES = {
  judge: "The trial judge",                    // real: the trial judge
  crown: "The Attorney General",               // real: Sir Michael Havers, who led for the Crown
  psychiatrist: "The defence psychiatrist",    // composite of the three defence psychiatrists ([2010] EWHC 1741 (QB) para 6); no one is named
  reviewer: "The reviewer",                    // real: Sir Lawrence Byford, HM Inspector of Constabulary
  defence: "The defence counsel",              // the trial defence counsel's name is not verified and not used
  prisonOfficer: "The prison hospital officer", // not named in the judgments
  indexOfficer: "The incident-room officer",   // a generic officer; no real person is portrayed
  senior: "The senior inquiry officer",        // a generic officer; no real person is portrayed
};
export const NAMES_NOTE = "Gameplay uses titles, not names. Real names appear only here and in the sources.";
export const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
export const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";
// Appends TEACHING_NOTE to every contradiction's explain text (owner decision).
// Also marks the role as a sober case (src/engine.js isSober: no slapstick Cass or MD lines).
export function withTeachingNotes(c) {
  if (!c.tone) c.tone = "sober";
  for (const w of c.witnesses) for (const s of w.statements) if (s.contradictedBy && !s.explain.includes(TEACHING_NOTE)) s.explain += " " + TEACHING_NOTE;
  return c;
}

// Short citations for statement `source` fields, which Case review shows in play: no media nickname, no article titles.
// The full source strings below stay in the sources lists.
export const CITE = {
  HC: "R v Coonan (formerly Sutcliffe) [2010] EWHC 1741 (QB)",
  CA: "R v Coonan (formerly Sutcliffe) [2011] EWCA Crim 5",
  PA: "PA News report, 13 November 2020",
  GZ: "Law Society Gazette, 12 September 2016 (secondary)",
  HN: "Hansard, House of Lords, 19 January 1982 (the Home Secretary's statement on the review, and the debate)",
  BY: "The review report, December 1981 (Home Office FOI 1941)",
  SKY: "Sky News, 12 November 2020 (secondary)",
  ITV: "ITV News, 13 November 2020",
  WK: "Wikipedia biography (secondary)",
};

export const S_HC2010 = "R v Coonan (formerly Sutcliffe) [2010] EWHC 1741 (QB), the sentencing judge, 16 July 2010 (whole life order): para 1 (life sentences imposed by the trial judge on 22 May 1981), para 3 (thirteen murders; seven offences of attempted murder pleaded and one more 'unequivocally admitted'; para 3 also says 'attempted to kill eight more': the count is unresolved), para 6 (sole issue at trial diminished responsibility; three defence psychiatrists, not named here, diagnosed encapsulated paranoid schizophrenia), para 7 ('an all or nothing case'), para 8 (thirty-year recommendation) - https://caselaw.nationalarchives.gov.uk/ewhc/qb/2010/1741";
export const S_CA2011 = "R v Coonan (formerly Sutcliffe) [2011] EWCA Crim 5 (Court of Appeal, January 2011, appeal against the whole life order dismissed): para 1 (seven attempted murders pleaded; the partial defence 'was not established'), para 12 ('it was accepted by all the psychiatrists that the diagnosis depended on the truthfulness of the appellant's account'), para 14 (summing-up: 'if that is not true the diagnosis collapses'), para 25(d) (the switch to Manchester: to the psychiatrists a divine message, to the police things were 'hotting up' in Leeds and Bradford), para 25(f) (a prison hospital officer supervising a visit by his wife before trial reported that he expected 30 years, 'but if he could make people believe that he was mad' he would be detained in a hospital; 'It was open to the jury to accept the evidence of the prison officer'), para 25(g) (another officer's ward report: 'arrogantly confident' that a diminished-responsibility plea would be accepted and that he would be detained for 'no more than 10 years, and maybe less'; he denied both at trial) - https://caselaw.nationalarchives.gov.uk/ewca/crim/2011/5";
export const S_PA2020 = "PA News, 13 November 2020, 'the trial came after the judge insisted the jury should decide' (as carried by the Strathspey Herald): the Crown would accept the manslaughter plea; the trial judge refused it, finding the doctors' views were based on what he told them, which 'differed from what he had told police after he was arrested and interviewed'; a 15-day trial; the jury took almost six hours; life with a minimum of 30 years (Strathspey Herald)";
export const S_GAZETTE = "Law Society Gazette, James Morton, 'Remembering the trial', 12 September 2016 (secondary): pleaded not guilty to 13 murders but guilty to manslaughter on the grounds of diminished responsibility; 'Four psychiatrists diagnosed him with paranoid schizophrenia'; the Attorney General 'intended to accept the pleas'; the judge thought he 'might have deceived the doctors and that the medical evidence should be tested by a jury'; the Attorney General then had to cross-examine the same psychiatrists; sent to Broadmoor Hospital in 1984 (Law Society Gazette, Obiter)";
export const S_PA_VICTIMS = "PA News, 13 November 2020, list of the thirteen women (as carried by the Inverness Courier); used for names only, no ages are printed in the game (inverness-courier.co.uk)";
export const S_HANSARD = "Hansard, House of Lords, 19 January 1982, the Home Secretary's statement on the reviewer's report, repeated by a government spokesman: 'major errors of judgment by the police and some inefficiencies'; 'little doubt that he should have been arrested earlier, on the facts associated with his various police interviews'; 'excessive credence was given to the letters and tape'; 'the ineffectiveness of the major incident room which became overloaded with unprocessed information'; 'if these errors and inefficiencies had not occurred, Sutcliffe would have been [identified] as a prime suspect sooner'; areas include the training of senior detectives and incident-room staff, cross-force command and computer technology. A peer in the debate: 'There were nine interviews.'";
export const S_GOVUK = "Home Office, FOI release 1941, 'Report into the police handling of the West Yorkshire inquiry' (by HM Inspector of Constabulary; the reviewer's name is withheld), dated December 1981 ('Presented to the Secretary of State for the Home Department, December 1981'), redacted, published 1 June 2006 in 16 scanned PDF parts; paragraphs 30-32, 43, 45, 54, 62 and 67-71 read from a scanned text copy of the same release (Internet Archive, 1981 reviewer's report, part 3, redacted) (gov.uk publications page for the reviewer's report)";
export const S_SKY2020 = "Sky News (via Yahoo News UK), 12 November 2020, 'The police mistakes that allowed Peter Sutcliffe to kill three more women' (secondary): interviewed nine times; his car logged about 60 times in areas under observation; [the reviewer]: 'This serious fault in the central index system allowed Peter Sutcliffe to continually slip through the net'; the hoax letters and tape led police to look for a man with a Sunderland accent, and his West Yorkshire accent counted against him; victims who were not sex workers were 'initially disregarded'; the Attorney General at trial: 'The last six attacks were on totally respectable women' (Yahoo News UK)";
export const S_APOLOGY = "ITV News, 13 November 2020, 'Police chief apologises for language used towards the victims' (West Yorkshire Police Chief Constable apologised for the 'language, tone and terminology' used by senior officers; Richard McCann, son of Wilma McCann, had asked for it); also Police Professional, same day (itv.com)";
export const S_WIKI = "Peter Sutcliffe, Wikipedia (secondary): arrest in Sheffield on 2 January 1981; the £5 note found with the belongings of the woman killed in Manchester in October 1977, traced to Midland Bank branches in Shipley and Bingley, thousands of men interviewed including him, line of inquiry discontinued in January 1978; the hoax letters (from March 1978) and tape; John Humble convicted and sentenced to eight years on 21 March 2006; paper index cards; death on 13 November 2020 - https://en.wikipedia.org/wiki/Peter_Sutcliffe (the January 1978 date is not in the reviewer's report, which records the inquiry re-activated in 1979-80)";
export const S_MAJORITY = "LBC/IRN radio news archive (Learning on Screen), 'Verdict in trial of Peter Sutcliffe' and a June 1981 report recording the verdict 'by a majority of ten to two' (catalogue summary only) - https://learningonscreen.ac.uk/lbc/search/index.php/segment/0014600417009; Crime+Investigation, 'This day in crime: 22 May' (secondary; 10-2 majority after about six hours) - https://www.crimeandinvestigation.co.uk/this-day-in-crime/22-may/peter-sutcliffe-found-guilty-of-13-murders-and-7-attempts";
export const S_RESEARCH = "Each claim in the game gives the court, report or outlet it comes from; claims that rest on a secondary account say so.";

export const S_ADULT_RESEARCH = "Adult record research: each quotation re-checked against the raw text of [2010] EWHC 1741 (QB), [2011] EWCA Crim 5 and Hansard, 19 January 1982";
export const SOURCES = [S_HC2010, S_CA2011, S_PA2020, S_GAZETTE, S_MAJORITY,S_PA_VICTIMS, S_HANSARD, S_GOVUK, S_SKY2020, S_APOLOGY, S_WIKI, S_RESEARCH, S_ADULT_RESEARCH];

// Short, plain topics shown under the title on the menu (derived from the warnings below; never more detail than they give).
export const CONTENT_TOPICS = ["Child victims", "Serial murder", "Mental illness"];
export const CONTENT_WARNINGS = [
  "The murders of thirteen women and attacks on other women who survived, named in plain words only. Nothing is shown or described: no scenes, no injuries, no weapons, no images.",
  "Violence against women, including women who were sex workers, and the way the police inquiry spoke about and ranked the women. That language appears only as a documented failure.",
  "Mental illness: the trial turned on a psychiatric diagnosis. The case does not treat mental illness as a lie or as a cause of violence.",
  "Police failures in a real investigation, and a hoax that misled it.",
  "This is a recent case: the women's families and the survivors are living.",
  "This case involves child victims, so it is shown at Summary level only. The Case file's adult record is the court record: the thirteen women by name, date and place, the diminished-responsibility issue and the sentences. It describes no injuries and shows no images.",
  "Recommended for players 18 and over.",
];

// Shared evidence texts (each role uses a subset; `locked` is set per role file).
export const EV = {
  "plea-hearing": { id: "plea-hearing", icon: "document", name: "The plea the judge refused",
    desc: "Before the trial, the defendant pleaded not guilty to thirteen murders but guilty to manslaughter on the grounds of diminished responsibility, and guilty to seven attempted murders. The Attorney General, for the Crown, was prepared to accept the manslaughter pleas on the psychiatric evidence. The judge refused: the doctors' views rested on what the defendant had told them, which differed from what he had told the police, and he held the question was for a jury (PA 2020; Law Gazette 2016)." },
  "doctors-agree": { id: "doctors-agree", icon: "person", name: "What the psychiatrists found",
    desc: "Psychiatrists who examined the defendant before trial diagnosed paranoid schizophrenia (four, per secondary reporting). Three gave evidence for the defence at trial; each diagnosed encapsulated paranoid schizophrenia ([2010] EWHC 1741 (QB) para 6). In 1984 he was transferred from prison to Broadmoor Hospital (Law Gazette 2016). The legal question at trial was narrower: whether his responsibility was substantially impaired when he killed." },
  "diagnosis-basis": { id: "diagnosis-basis", icon: "document", name: "What the diagnosis rested on",
    desc: "The diagnosis depended on the defendant's own account of a religious experience years earlier. The Court of Appeal later recorded: 'it was accepted by all the psychiatrists that the diagnosis depended on the truthfulness of the appellant's account'. The judge told the jury: 'if that is not true the diagnosis collapses' ([2011] EWCA Crim 5, paras 12 and 14). The High Court called it 'an all or nothing case' ([2010] EWHC 1741 (QB) para 7)." },
  "police-account": { id: "police-account", icon: "document", name: "His interviews with the police",
    desc: "After his arrest in January 1981 the defendant was interviewed by the police at length. The judge's concern, reported at the time, was that the doctors' views were based on what he told them, which 'differed from what he had told police after he was arrested and interviewed' (PA 2020)." },
  "manchester-move": { id: "manchester-move", icon: "person", name: "The two explanations of Manchester",
    desc: "Some of the crimes were in Manchester. To the psychiatrists, the defendant described going there as a divine message. To the police, he had said things were 'hotting up' in Leeds and Bradford. The Court of Appeal treated this as a conscious decision ([2011] EWCA Crim 5, para 25(d))." },
  "visit-report": { id: "visit-report", icon: "document", name: "Prison officer's report: 'make people believe that he was mad'",
    desc: "A prison hospital officer supervising a visit by the defendant's wife before the trial reported that the defendant said he expected about 30 years in prison, 'but if he could make people believe that he was mad' he would be detained in a hospital (the officer's report used a cruder word). The defendant gave a different account of the visit in evidence. The Court of Appeal: 'It was open to the jury to accept the evidence of the prison officer' ([2011] EWCA Crim 5, para 25(f))." },
  "ward-report": { id: "ward-report", icon: "document", name: "Second officer's report: 'no more than 10 years'",
    desc: "Another prison officer's ward report recorded the defendant as 'arrogantly confident' that a plea of diminished responsibility would be accepted, and that he would be detained for 'no more than 10 years, and maybe less'. He denied this at trial ([2011] EWCA Crim 5, para 25(g))." },
  "burden-proof": { id: "burden-proof", icon: "document", name: "Who had to prove it",
    desc: "Courts that later looked back at the trial put the burden on the defendant. The High Court in 2010: 'The burden of proof is on the Defendant. Unless he discharges that burden by satisfying the jury on balance of probabilities that his responsibility was substantially diminished, he is guilty of murder.' The Court of Appeal in 2011 said the jury may have thought his account 'improbable, but nevertheless possible', and that for diminished responsibility 'that would not be enough' ([2010] EWHC 1741 (QB) para 18; [2011] EWCA Crim 5 para 25)." },
  "briefing-gap": { id: "briefing-gap", icon: "document", name: "Briefing before the interviews",
    desc: "In the Lords debate of 19 January 1982 an opposition peer, describing the review's summary, spoke of criticism of the officers at the nine interviews, who were 'often inadequately briefed before the interviews' (Hansard, House of Lords)." },
  "families-heard": { id: "families-heard", icon: "document", name: "Who the review listened to",
    desc: "On 19 January 1982 the Home Secretary told the Commons that the reviewer 'was also able to take account of views put to him about this tragic case by relatives of the victims, who greatly appreciated the opportunity to voice their misgivings' (Hansard, House of Commons)." },
  "nine-interviews": { id: "nine-interviews", icon: "document", name: "The interview record",
    desc: "Over the years of the inquiry the defendant was interviewed by the police nine times without being identified (the review's own chronology records interviews on nine dates between November 1977 and February 1980, review report paras 31-71; in the Lords debate of 19 January 1982 an opposition peer said 'There were nine interviews'; Sky News 2020). The review concluded there was 'little doubt that he should have been arrested earlier, on the facts associated with his various police interviews' (Hansard). Sky News reported his car had been logged about 60 times in areas under observation (secondary)." },
  "card-index": { id: "card-index", icon: "document", name: "The incident room's card index",
    desc: "The inquiry ran on paper: statements, actions and a handwritten card index, before police computers. The review found 'the ineffectiveness of the major incident room which became overloaded with unprocessed information' (Hansard, 1982). The reviewer wrote: 'This serious fault in the central index system allowed [the defendant] to continually slip through the net' (quoted by Sky News 2020)." },
  "five-pound-note": { id: "five-pound-note", icon: "object", name: "The £5 note inquiry",
    desc: "In October 1977 a new £5 note was found in the handbag of a woman killed in Manchester; the inquiry thought it had been paid to her by her killer. It was traced to new notes delivered on 29 September 1977 to the Manningham, Shipley and Bingley branches of the Midland Bank, which firms collected for wages. Nearly 8,000 people were listed for interview. The defendant was interviewed on 2 November 1977 and again on 8 November 1977, and satisfied the officers. When the inquiry was re-activated in autumn 1979 the list was narrowed to 241 employees, his name among them; he was seen again in early 1980 and eliminated on an alibi on 7 February 1980 (review report, December 1981, paras 30-32 and 67-71)." },
  "hoax-tape": { id: "hoax-tape", icon: "object", name: "The hoax letters and tape",
    desc: "From March 1978 letters, and later an audio tape, came to the inquiry from a man claiming to be responsible. The inquiry came to look for a man with a Sunderland accent, and the defendant's West Yorkshire accent counted in his favour (Sky News 2020). The review found that 'excessive credence was given to the letters and tape' (Hansard, 1982). The hoaxer was identified and convicted in 2006, and jailed for eight years (Wikipedia)." },
  "victim-language": { id: "victim-language", icon: "document", name: "How the inquiry spoke about the women",
    desc: "A documented failure, not a view this file shares. The inquiry long assumed the attacker targeted only sex workers, and attacks on women who were not were at first disregarded (Sky News 2020). Senior officers publicly set some victims apart from others as 'innocent'. On 13 November 2020 the Chief Constable of West Yorkshire Police apologised to the families for the 'language, tone and terminology' used at the time (ITV News / Police Professional 2020). Every one of the thirteen women mattered equally." },
  "byford-conclusion": { id: "byford-conclusion", icon: "document", name: "The review's conclusion",
    desc: "The review (summarised to Parliament on 19 January 1982; released under FOI on 1 June 2006) found 'major errors of judgment by the police and some inefficiencies', and that 'if these errors and inefficiencies had not occurred, [the defendant] would have been [identified] as a prime suspect sooner than he was' (Hansard). It made recommendations on training senior detectives and incident-room staff, cross-force command and computer technology." },
};
export const ev = (id, extra = {}) => ({ ...EV[id], ...extra });

// One collective remembrance card (owner decision): names only, the same for every woman; no images, no crime
// detail, no ranking of any kind. Survivors are acknowledged and not named.
export const VICTIMS = [
  "Wilma McCann", "Emily Jackson", "Irene Richardson", "Patricia Atkinson", "Jayne McDonald",
  "Jean Jordan", "Yvonne Pearson", "Helen Rytka", "Vera Millward", "Josephine Whitaker",
  "Barbara Leach", "Marguerite Walls", "Jacqueline Hill",
];
export const VICTIM_LIST = VICTIMS.join(". ") + ".";
export const REMEMBRANCE_CARDS = [
  { kind: "remembrance", name: "The thirteen women", art: "bg",
    note: `${VICTIM_LIST} Each of them had a family and people who still remember her. Other women were attacked and survived; they are not named here. This file begins with all of them.` },
];
export const DEFENDANT_CARD = { kind: "suspect", name: "The defendant", art: "silhouette",
  note: "Charged with thirteen murders. He pleaded guilty to seven attempted murders; a later High Court judgment says he admitted one more and counts eight attempts, so the number is unresolved. No portrait is shown." };

// Shared "What really happened" text. Real names appear here, with the note.
export const WHAT_HAPPENED = [
  `Between 1975 and 1980 thirteen women were killed in West Yorkshire and Manchester, and other women were attacked and survived. They were ${VICTIMS.join(", ")}. On 2 January 1981 Peter Sutcliffe was arrested in Sheffield and later confessed (Wikipedia, secondary).`,
  "At the Old Bailey he pleaded not guilty to murder but guilty to manslaughter on the grounds of diminished responsibility, and guilty to seven attempted murders (the High Court judgment of 2010 says he also 'unequivocally admitted' one more, and speaks of eight women he attempted to kill; the sources do not say which attack is the eighth, so the number is unresolved). Psychiatrists had diagnosed paranoid schizophrenia, and the Attorney General was prepared to accept the pleas. The trial judge refused: the doctors' views rested on what he had told them, which differed from what he had told the police, and the medical evidence should be tested by a jury (PA 2020; Law Gazette 2016).",
  "The Crown then had to test the evidence it had been ready to accept. All the psychiatrists accepted that the diagnosis depended on the truthfulness of his account; prison officers reported remarks about being found mad and serving 'no more than 10 years', which he disputed. On 22 May 1981 the jury convicted him of murder on all thirteen counts, by a reported majority of ten to two (LBC/IRN radio archive, 1981; Crime+Investigation). He received life sentences, with a recommended minimum of thirty years ([2010] EWHC 1741 (QB); [2011] EWCA Crim 5).",
  "In 1984 he was transferred to Broadmoor Hospital (Law Gazette 2016; the Court of Appeal records him in Broadmoor by early 1985). On 16 July 2010 the High Court made a whole life order, upheld by the Court of Appeal in 2011. He died on 13 November 2020.",
  "The police inquiry: the review by HM Inspector of Constabulary (dated December 1981, summarised to Parliament on 19 January 1982, released under FOI on 1 June 2006), found major errors of judgment. Its chronology records nine police interviews with him; the incident room was overloaded with unprocessed information; excessive credence was given to hoax letters and a tape, whose author, John Humble, was convicted in 2006.",
  "The inquiry also ranked the women: it assumed the attacker targeted sex workers, and senior officers called some victims 'innocent' as if others were not. Even at trial the Attorney General described some of the women as 'totally respectable', as if the others were less so. In 2020 West Yorkshire Police apologised to the families for that 'language, tone and terminology'. This file names all thirteen women the same way.",
  NAMES_NOTE,
  "Thirteen women are the reason this file exists, and others carried what happened to them for the rest of their lives. Remember them before anything else in it.",
];
export const HISTORY_SOURCES = [S_HC2010, S_CA2011, S_PA2020, S_GAZETTE, S_MAJORITY,S_PA_VICTIMS, S_HANSARD, S_GOVUK, S_SKY2020, S_APOLOGY, S_WIKI];
export const HISTORY_HEADLINE = "Guilty of murder on all thirteen counts - 22 May 1981";
export const HISTORY_OUTCOME = "The judge refused the manslaughter plea that the Crown and defence had agreed. An Old Bailey jury convicted the defendant of thirteen murders. He was sentenced to life; a whole life order followed in 2010.";

// Comic recap (no real-person bubbles; Jeri only; no gore; no victim images; the defendant only as a silhouette).
export const HISTORY_COMIC = [
  { caption: "West Yorkshire and Manchester, 1975 to 1980. Thirteen women were killed. Other women survived.", art: "bg",
    bubble: { speaker: "Jeri", text: "Their names first. All thirteen, the same way." } },
  { caption: "Before the trial, the Crown and the defence agreed: manslaughter on the grounds of diminished responsibility. The psychiatrists had diagnosed paranoid schizophrenia.", art: "evidence:plea-hearing" },
  { caption: "The judge refused. The doctors' views rested on what the defendant had told them. A jury would decide.", art: "silhouette" },
  { caption: "At trial the diagnosis stood or fell on whether his account was true. Prison officers' reports were put to the jury.", art: "evidence:diagnosis-basis" },
  { caption: "22 May 1981: murder, on all thirteen counts. In 2010, a whole life order.", art: "evidence:plea-hearing" },
  { caption: "The review of the police inquiry recorded nine police interviews with him, a card index overloaded, and a hoax given too much weight.", art: "bg",
    bubble: { speaker: "Jeri", text: "And the women were ranked by the people meant to protect them. That goes in the file too." } },
];

export const HISTORY = (framing, realVerdict) => ({
  framing, realVerdict, headline: HISTORY_HEADLINE, outcome: HISTORY_OUTCOME,
  whatHappened: WHAT_HAPPENED.slice(), sources: HISTORY_SOURCES.slice(), comic: HISTORY_COMIC.map(p => ({ ...p })),
  // Shared evidence pool for the comic's "evidence:<id>" art (src/comic.js comicEvidence): each role holds only a
  // subset of EV, so without this some panels fell back to the background. Art only; not added to the court record.
  comicEvidence: Object.values(EV).map(e => ({ ...e })),
});

export const EPILOGUE = [
  "On 22 May 1981 the real jury rejected diminished responsibility and convicted the defendant of thirteen murders. The manslaughter plea that both sides had first agreed was never accepted. A whole life order followed in 2010.",
  "The official review of the inquiry found major errors in the police inquiry, and made recommendations on major incident rooms, senior detective training and cross-force command.",
  "In 2020 West Yorkshire Police apologised to the families for the language used about the women at the time. Thirteen women are remembered by name. The women who survived are not named here.",
];

export const CASS = (jokes) => ({ barks: 3, fetches: 2, fetchJokes: jokes || [
  "Cass brings back a box of the wrong year's duty rosters and sets it down gently. Not that one. She goes back.",
  "Cass returns with a folder from another shelf, looks at Jeri, and quietly tries again.",
] });
