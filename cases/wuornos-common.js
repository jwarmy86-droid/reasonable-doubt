// SHARED DATA (DRAFT) for the three role files of State of Florida v. Wuornos, Volusia County, January 1992 (the
// trial for the death of Richard Mallory):
//   cases/wuornos-prosecutor.js   (id "wuornos-1992-prosecution", roleLabel "Prosecutor")
//   cases/wuornos-defence.js      (id "wuornos-1992-review",      roleLabel "Defence review")
//   cases/wuornos-investigator.js (id "wuornos-1990-file",        roleLabel "Investigator")
// All three share roleGroup "wuornos-1992", the facts, the evidence texts and the art keys.
// Not a case file itself: cases/index.js registers only the three role files.
// Research: docs/CASES_RESEARCH_MODERN.md section M6 (dossier) and M6.8 (this draft's claim | source | page table).
//
// OWNER DECISIONS (binding, docs/ROADMAP.md, 2026-11-13): modern track, 18+, sober tone, draft until owner sign-off.
// Mallory's reported decades-old prior record is LEFT OUT ENTIRELY (no court document confirms it yet): dossier
// contradiction W6 is not used anywhere, and nothing in this case hints at it.
// SENSITIVITY (binding, docs/CASES_RESEARCH_MODERN.md section 3 and M6.7):
// - No gore: no wounds, no scene, no images. The fatal shooting is stated once as "shot" in plain words, nothing more.
// - No killer point of view: the defendant never speaks, never narrates; her statements and testimony are summarized
//   by others ("she told investigators", "she testified"). She is "the defendant" in gameplay, shown only as a dark
//   silhouette (art "silhouette"). No nickname, no "first female serial killer", no film, TV, opera or book framing.
// - Her account that Mallory attacked and raped her is always HER ACCOUNT, never fact and never mocked; the record
//   points against it (the court: her statements were "inconsistent with each other on major points"; in 2001 she
//   testified that she had lied). Mental-health evidence is always attributed to the expert who gave it. The 1994
//   opinion records defence evidence of an abusive childhood ("largely uncontroverted", slip op. at 25). Owner
//   decision 2026-11-14: it appears ONCE, in What really happened, attributed to defence witnesses, with no detail of
//   the abuse and never as an excuse.
// - Her companion at the time (the State's key witness, a living private person, never charged) is NEVER named
//   anywhere, and is never scripted with an invented error. test/wuornos-names.test.js bans her name.
// - Officials appear by generic title in gameplay. Every generic role scripted with an invented error (the defence
//   counsel, the second prosecutor, the State's appellate lawyer, the junior reviewer, the case detective, the records
//   officer) has a real counterpart who is NOT named anywhere in the case; test/wuornos-names.test.js bans those
//   surnames. The trial judge and the lead prosecutor carry no invented errors.
// - Victims get remembrance cards (who they were, never how they died).
// No acquittal ending anywhere: the conviction was affirmed and stood until her execution on 9 October 2002.

export const ROLE_GROUP = "wuornos-1992";
export const ROLE_GROUP_SUBTITLE = "State of Florida v. Wuornos (Volusia County, 1992)";
export const TITLE = "The Volusia Question";

// Gameplay names: GENERIC TITLES ONLY.
export const NAMES = {
  defence: "The defence counsel",
  secondProsecutor: "The second prosecutor",
  appellate: "The State's appellate lawyer",
  junior: "The junior reviewer",
  detective: "The case detective",
  records: "The records officer",
};
export const INVENTED_NOTE = "The people in this reconstruction are generic roles, not portraits. Every mistaken claim they make is an invented teaching device for the player to correct; none is something a real lawyer, detective or officer in this case said.";
export const INVENTED_CARD = { kind: "witness", name: "About these witnesses", note: INVENTED_NOTE };
export const NAMES_NOTE = "In gameplay every official is a generic role, and their mistaken claims are invented teaching devices, not things the real people said. The defendant's companion at the time, who testified for the State, is a private person and is not named. Officials whose generic roles are scripted with invented errors are not named here.";

// ---------------------------------------------------------------------------------------------------------------
// Sources. The 1994 opinion was read as the Florida Supreme Court slip opinion (op-79484.pdf, 29 pages); pin cites below are SLIP OPINION page numbers (the reporter pages of 644 So. 2d are not confirmed). Verified against docs/ADULT_RESEARCH_wuornos.md.
export const S_OPINION = "Wuornos v. State, 644 So. 2d 1000 (Fla. 22 September 1994), No. 79,484 (slip opinion read from the Florida Supreme Court PDF; page numbers cited here are slip opinion pages, not reporter pages)";
export const S_OP_FACTS = S_OPINION + ", slip op. at 1-7";
export const S_OP_PENALTY = S_OPINION + ", slip op. at 7-9";
export const S_AP2001 = "Associated Press via CBS News, 'Female Serial Killer Wants Death', 20 July 2001 (verified; paragraph numbers counted from the top of the article) - https://www.cbsnews.com/news/female-serial-killer-wants-death";
export const S_ADVOCATE = "The Advocate (AP-based), 9 October 2002 (the execution; the State Attorney watched the psychiatrists interview her for 30 minutes) (the report itself was not re-checked for this case)";
export const S_STATUTE = "Florida Statutes section 90.404(2)(a), similar fact evidence of other crimes (the 'Williams rule', after Williams v. State, 110 So. 2d 654 (Fla. 1959)); text read in the current (2026) edition at leg.state.fl.us; the 1992 wording was not compared letter by letter";
export const S_CPIC = "capitalpunishmentincontext.org, 'Aileen Wuornos - The Trial' (node 77455) and 'The Post-Trial Period' (node 77456) (SECONDARY: a university-run teaching site; used only for the trial judge's and State Attorney's names, the trial dates and the 2002 stay)";
export const S_WIKI = "Aileen Wuornos, Wikipedia (SECONDARY; used only for the victims' ages and work on the remembrance cards, which still need checking against 1990-91 local reporting)";
export const S_RESEARCH = "Each claim above gives its source and page.";

export const SOURCES = [
  S_OP_FACTS + ". Used for: the car found by a Volusia County deputy on 1 December 1989; the body found on 13 December several miles away in a wooded area; her taped confessions and their versions; the court's finding that her statements were 'inconsistent with each other on major points'; items of his traced to her, some pawned or given away; the camera in a storage unit she rented under an alias; the grooves 'fairly common and could be found in other weapons'; the similar crimes evidence of 'several other murders'; the verdict of first-degree murder and armed robbery.",
  S_OP_PENALTY + ". Used for: the penalty phase beginning 28 January 1992; three defence psychologists (borderline personality disorder, extreme disturbance, substantially impaired capacity); the State's expert agreeing on borderline personality disorder but finding the impairment not substantial and the disturbance not extreme.",
  S_AP2001 + ". Used for: the February 2001 competency ruling (para 17); the 20 July 2001 hearing, where she testified she had lied at the 1992 trial and had robbed and killed the men (para 9); the circuit judge's recommendation that she was competent to end her appeals (para 5); her lawyers' challenge (paras 12-13).",
  S_STATUTE + ". Used for: what the rule allows (other-crimes evidence relevant to a material fact such as intent or absence of mistake) and forbids (evidence relevant solely to bad character or propensity).",
  S_ADVOCATE + ". Used for: the execution on 9 October 2002 at Florida State Prison; the 30-minute interview the State Attorney watched.",
  "Adult record research: every quotation re-checked against the raw FSU slip opinion text.",
  S_CPIC, S_WIKI, S_RESEARCH,
];

// Short, plain topics shown under the title on the menu (derived from the warnings below; never more detail than they give).
export const CONTENT_TOPICS = ["Murder", "Alleged sexual assault", "The death penalty"];
export const CONTENT_WARNINGS = [
  "The killing of a man, Richard Mallory, in Volusia County, Florida, in 1989, and court evidence about the killings of other men in 1990. The game itself is told in words only, with no images. The Case file's Adult record (shown only if you choose it) gives the court's one-sentence cause of death, the discovery of the car and body, and the court's account of the other killings. It gives no wound counts and no scene description. At Full level the Adult record includes one sentence reporting her later account, which the court found largely controverted.",
  "Her account at trial said he attacked and raped her. It is given only as her account, which the court found inconsistent and which she later said under oath was a lie. It is mentioned, never shown or described in detail.",
  "Sex work is mentioned as part of the court record.",
  "Mental-health evidence at sentencing (a personality disorder) and the question of her competency before execution.",
  "The death penalty: she was sentenced to death and executed in 2002.",
  "Recommended for players 18 and over.",
];

// Shared evidence (each role uses a subset; `locked` / `distractor` are set per role file).
export const EV = {
  "car-report": { id: "car-report", icon: "document", name: "Deputy's report: the car, 1 December 1989",
    desc: "On 1 December 1989 a Volusia County deputy found Richard Mallory's car abandoned (slip op. at 1)." },
  "found-report": { id: "found-report", icon: "clock", name: "Report: 13 December 1989",
    desc: "Richard Mallory was found on 13 December 1989 in a wooded area several miles from where his car had been left, twelve days after the car was found. He had been shot. A written report only; nothing is shown (slip op. at 1)." },
  "statements": { id: "statements", icon: "document", name: "Her taped statements (summary)",
    desc: "She gave taped confessions to investigators. In the first, she said she feared he was going to 'roll her' (take her money) and rape her. In a later version she said he had raped her, tied her hands to the steering wheel and threatened to kill her. The Florida Supreme Court: 'The different statements Wuornos made, however, are inconsistent with each other on major points' (slip op. at 3 for 'roll her' and 'inconsistent'; at 4 for the steering wheel)." },
  "property": { id: "property", icon: "object", name: "Property record: items from his car",
    desc: "'A variety of items that once belonged to Mallory were traced to Wuornos.' Other items from his car had been pawned or given away to others. The jury convicted her of armed robbery as well as murder (slip op. at 7)." },
  "storage-unit": { id: "storage-unit", icon: "key", name: "Storage unit record",
    desc: "A camera from Mallory's car was found inside a rented storage unit, 'which was opened with a key taken from Wuornos' possession'. She had rented the unit under an alias (slip op. at 7)." },
  // W33-B depth pass: five more exhibits, each a verbatim passage of the 1994 opinion (role swaps in [brackets]).
  "early-account": { id: "early-account", icon: "document", name: "The court's account: what she said on 1 December 1989",
    desc: "The court records that on 1 December 1989 she 'told [her companion] that she had shot and killed a man early that morning', and that she 'said she abandoned the man's car near Ormond Beach, and left his body in a wooded area' (slip op. at 2). This is the court's account of what she said; her companion, a private person, is not named here." },
  "advice-of-counsel": { id: "advice-of-counsel", icon: "document", name: "Court: the advice she was given before confessing",
    desc: "A lawyer from the public defender's office 'strongly advised Wuornos against confessing both before and during her comments to law officers' (slip op. at 3). The court: 'She freely waived her rights and confessed, contrary to advice of counsel both before and during the first confession and later' (slip op. at 14)." },
  "gun-recovery": { id: "gun-recovery", icon: "object", name: "Court: where the gun ended up",
    desc: "The court records that she 'took the murder weapon and threw it into Rose Bay south of the motel where she was staying at the time. [Her companion] later showed law officers where to find the gun' (slip op. at 5). The grooves in that gun are the subject of the firearms testimony." },
  "trial-testimony": { id: "trial-testimony", icon: "person", name: "Court: her testimony at trial",
    desc: "She testified at trial. The Florida Supreme Court: 'This was the only eye-witness testimony of the actual murder and, within itself at least, was consistent'; but her 'testimony obviously was inconsistent with her own prior confessions made to law officers and others' (slip op. at 12). It adds that the 'judge and jury were entitled to reject that testimony as self-serving, unbelievable in light of Wuornos' constantly changing confessions' (slip op. at 16)." },
  "williams-holding": { id: "williams-holding", icon: "document", name: "Court: why the other-crimes evidence was allowed",
    desc: "The Florida Supreme Court, 1994: 'In other words, the State relied on the similar crimes evidence to rebut Wuornos' claims regarding her level of intent and whether she had acted in self-defense. This was a proper purpose under the Williams rule.' It added: 'Relevance clearly outweighs prejudice here' (slip op. at 12-13)." },
  "grooves": { id: "grooves", icon: "document", name: "Firearms testimony (summary)",
    desc: "Grooves in her gun were similar to markings on the fatal bullets, 'though an expert testified that the particular grooves were fairly common and could be found in other weapons' (slip op. at 5)." },
  "similar-crimes": { id: "similar-crimes", icon: "document", name: "Ruling: similar crimes evidence",
    desc: "'At trial, the State was allowed to introduce similar crimes evidence about Wuornos' alleged involvement in several other murders' (slip op. at 5). The jury trying the Mallory case heard about other killings." },
  "williams-rule": { id: "williams-rule", icon: "document", name: "Florida Statutes 90.404(2)(a): the Williams rule",
    desc: "Similar fact evidence of other crimes 'is admissible when relevant to prove a material fact in issue', such as intent or absence of mistake or accident, 'but it is inadmissible when the evidence is relevant solely to prove bad character or propensity' (Fla. Stat. 90.404(2)(a), current text; named for Williams v. State, 110 So. 2d 654 (Fla. 1959))." },
  "companion": { id: "companion", icon: "person", name: "The State's witness: her companion (summary)",
    desc: "Her companion at the time, a private person who is not named here, testified for the State. As secondary sources summarize it, she said the defendant did not tell her that Mallory had beaten or abused her (capitalpunishmentincontext.org; Wikipedia; SECONDARY, not checked against the trial transcript)." },
  "penalty-experts": { id: "penalty-experts", icon: "person", name: "Penalty phase: the psychologists",
    desc: "The penalty phase began on 28 January 1992. Three defence psychologists testified that she had borderline personality disorder, resulting in extreme mental or emotional disturbance, and that her capacity to conform her conduct to the law was substantially impaired. The State's psychologist agreed on borderline personality disorder but found the impairment not substantial and the disturbance not extreme (slip op. at 7-8)." },
  "testimony-2001": { id: "testimony-2001", icon: "person", name: "Hearing, 20 July 2001 (AP report)",
    desc: "At a hearing on whether she could end her appeals, she testified for about an hour and a half. AP: at her 1992 trial she had said she killed men who assaulted her, but now she said she had lied, and had robbed and killed them (AP via CBS News, 20 July 2001, paras 2 and 9)." },
  "competency": { id: "competency", icon: "document", name: "The competency record, 2001-2002",
    desc: "February 2001: a judge found her competent to make decisions about her case (AP 2001, para 17). 20 July 2001: the circuit judge said he would recommend to the Florida Supreme Court that she was competent to end her appeals (para 5); her lawyers said they would contest it (paras 12-13). In 2002 the Florida Supreme Court let her end her appeals; before the execution three psychiatrists examined her, and the State Attorney watched them interview her for 30 minutes (The Advocate, 9 October 2002). That the three were ordered by the Governor, and how long the whole examination lasted, are SECONDARY or unknown." },
  "verdict-1992": { id: "verdict-1992", icon: "document", name: "The verdict, January 1992",
    desc: "The jury found her guilty of first-degree murder and armed robbery with a firearm (slip op. at 7). The penalty phase began on 28 January 1992 (slip op. at 7). The jury recommended death by a vote of 12 to 0 (an advisory recommendation), and the trial judge then sentenced her to death for the murder and to ten years for the armed robbery (slip op. at 9); the sentencing date, 30 or 31 January, is disputed in secondary sources." },
};
export const ev = (id, extra = {}) => ({ ...EV[id], ...extra });

// REMEMBRANCE CARDS: owner-approved 2026-11-14 (families are living; docs/CASES_RESEARCH_MODERN.md M6.6).
// Who they were, never how they died. Ages and work are SECONDARY (Wikipedia; deathpenaltyusa.org) and must be checked
// against 1990-91 local reporting. Ages that the sources dispute (David Spears) are left out; Antonio's middle name is spelled differently in the court opinion and in other sources, so it is left out too.
// Peter Siems: no one was ever charged and he was never found; his card must not say who caused his death.
export const REMEMBRANCE_CARDS = [
  { kind: "remembrance", name: "Richard Mallory", art: "bg",
    note: "Described to the jury as fifty-one years old (the prosecutor's closing argument, as quoted in the State's brief). This trial was about him; remember him first." },
  { kind: "remembrance", name: "David Spears", art: "bg",
    note: "A construction worker from Winter Garden, Florida." },
  { kind: "remembrance", name: "Charles Carskaddon", art: "bg",
    note: "40. A part-time rodeo worker." },
  { kind: "remembrance", name: "Troy Burress", art: "bg",
    note: "50. A salesman from Ocala, Florida." },
  { kind: "remembrance", name: "Charles \"Dick\" Humphreys", art: "bg",
    note: "56. A retired Air Force major and former police chief, who went on to work as a state child-abuse investigator." },
  { kind: "remembrance", name: "Walter Antonio", art: "bg",
    note: "A truck driver and a reserve police officer." },
  { kind: "remembrance", name: "Peter Siems", art: "bg",
    note: "65. A retired merchant seaman who did missionary work. He disappeared in June 1990. No one was ever charged." },
];
export const DEFENDANT_CARD = { kind: "suspect", name: "The defendant", art: "silhouette",
  note: "Charged with the first-degree murder and armed robbery of Richard Mallory. She said it was self-defence. No portrait is shown, and she is never quoted in this game." };

// Shared "What really happened" text. Real names of officials here only; none of them is scripted with an error.
export const WHAT_HAPPENED = [
  "On 1 December 1989 a Volusia County deputy found Richard Mallory's car abandoned. On 13 December he was found in a wooded area several miles away; he had been shot. In closing argument the prosecutor described him as fifty-one years old (as quoted in the State's brief on appeal; counsel's words, not testimony). The discovery facts are at slip op. at 1.",
  "On 9 January 1991 she was arrested on an unrelated firearm warrant, not for this killing (the defence appeal brief). Later that month she gave taped statements, including a videotaped statement on 16 January 1991 (the defence appeal brief, one party's account). She said she had acted in self-defence: in the first version, that she feared he would rob and rape her; in a later version, that he had raped her, tied her and threatened to kill her. The Florida Supreme Court later wrote that her statements were 'inconsistent with each other on major points'. Items of his had been traced to her, and his camera was found in a storage unit she had rented under an alias (slip op. at 2-7; the arrest and statement dates are from a party's brief, not the court's opinion).",
  "The trial was held in Volusia County in January 1992, before the trial judge, with the State Attorney prosecuting and the Public Defender's office defending (names: capitalpunishmentincontext.org, secondary). Under Florida's Williams rule the State was allowed to introduce similar crimes evidence of her alleged involvement in several other killings. Firearms evidence showed the grooves in her gun were similar to the bullets' markings, but fairly common. She testified in her own defence and repeated the self-defence account (secondary).",
  "The jury found her guilty of first-degree murder and armed robbery with a firearm. At the penalty phase, which began on 28 January 1992, defence psychologists testified to borderline personality disorder and substantially impaired capacity; the State's psychologist agreed on the disorder but not on the degree. Defence witnesses also described an abusive childhood; the Florida Supreme Court later called that evidence 'largely uncontroverted' but held the trial court's failure to weigh it 'harmless beyond a reasonable doubt' (slip op. at 25). The jury recommended death by a vote of 12 to 0, an advisory recommendation (slip op. at 9); the trial judge then imposed the sentence. The Florida Supreme Court affirmed on 22 September 1994 (Wuornos v. State, 644 So. 2d 1000, slip op. at 1 and 26).",
  "She later pleaded to other killings and received further death sentences (secondary). No charge was ever brought for the disappearance of Peter Siems.",
  "In February 2001 a judge found her competent to make decisions about her case. On 20 July 2001, before a circuit judge, she testified that she had lied at the 1992 trial and had robbed and killed the men; the judge said he would recommend that she was competent to end her appeals (AP, 20 July 2001). In 2002 the Florida Supreme Court let her end them. The Governor of Florida stayed the execution and ordered an examination by three psychiatrists, then lifted the stay (secondary); the State Attorney watched them interview her for 30 minutes (The Advocate, 9 October 2002). She was executed at Florida State Prison on 9 October 2002.",
  "What she said about that night is given here as what she said: an account at trial that the court found inconsistent, and a later account under oath that contradicted it. Neither is told as fact beyond what the courts found.",
  NAMES_NOTE,
  "Richard Mallory, David Spears, Charles Carskaddon, Troy Burress, Charles Humphreys, Walter Antonio and Peter Siems. Remember them before anything else in this file.",
];
export const HISTORY_SOURCES = [S_OPINION, S_AP2001, S_STATUTE, S_ADVOCATE, S_CPIC, S_WIKI];
export const HISTORY_HEADLINE = "Guilty of first-degree murder and armed robbery - January 1992; affirmed 1994";
export const HISTORY_OUTCOME = "A Volusia County jury rejected her self-defence account and convicted her of the first-degree murder and armed robbery of Richard Mallory; she was sentenced to death. The Florida Supreme Court affirmed in 1994. In 2001 she testified that her 1992 account was a lie; she ended her appeals and was executed on 9 October 2002.";

// Comic recap (no real-person bubbles; Jeri only; no scene, no victim images; the defendant only as a silhouette).
export const HISTORY_COMIC = [
  { caption: "Volusia County, Florida, December 1989. Richard Mallory. His car was found on 1 December; he was found on the 13th.", art: "bg",
    bubble: { speaker: "Jeri", text: "Richard Mallory. His name first." } },
  { caption: "January 1991: taped statements. She said self-defence. Her versions changed on major points.", art: "silhouette" },
  { caption: "His property was traced to her; his camera sat in a storage unit rented under an alias.", art: "evidence:storage-unit" },
  { caption: "January 1992: the jury also heard similar crimes evidence of other killings, admitted under the Williams rule.", art: "evidence:similar-crimes" },
  { caption: "Guilty of first-degree murder and armed robbery. Sentenced to death. Affirmed in 1994.", art: "establish" },
  { caption: "July 2001: under oath, she said her 1992 account had been a lie.", art: "evidence:testimony-2001",
    bubble: { speaker: "Jeri", text: "The record answered her account twice: once in 1992, and once in her own words." } },
  { caption: "She ended her appeals. After three psychiatrists examined her, she was executed on 9 October 2002.", art: "silhouette" },
  { caption: "Seven men are remembered in this file. Their families are living.", art: "jeri" },
];

export const HISTORY = (framing, realVerdict) => ({
  framing, realVerdict, headline: HISTORY_HEADLINE, outcome: HISTORY_OUTCOME,
  whatHappened: WHAT_HAPPENED.slice(), sources: HISTORY_SOURCES.slice(), comic: HISTORY_COMIC.map(p => ({ ...p })),
  // Shared evidence pool for the comic's "evidence:<id>" art (src/comic.js comicEvidence). Art only.
  comicEvidence: Object.values(EV).map(e => ({ ...e })),
});

export const EPILOGUE = [
  "In January 1992 the real jury found the defendant guilty of the first-degree murder and armed robbery of Richard Mallory. She was sentenced to death, and the Florida Supreme Court affirmed in 1994.",
  "In July 2001 she testified that her 1992 self-defence account had been a lie. She ended her appeals and was executed on 9 October 2002.",
  "Richard Mallory. Six other men are remembered with him in this file.",
];

export const CASS = (jokes) => ({ barks: 3, fetches: 2, fetchJokes: jokes || [
  "Cass comes back with a box from the wrong county. Not that one. She goes back quietly.",
  "Cass brings a folder from another shelf and sets it down gently. Wrong file. She tries again.",
] });
