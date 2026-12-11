// DAHMER (MILWAUKEE 1991-92), ADULT PASS (version 2, draft). ONE shared file, imported by cases/dahmer-prosecutor.js,
// cases/dahmer-defence.js and cases/dahmer-investigator.js as `adult` and `exhibits`. There are NO diagrams.
// CHILD-VICTIM CASE (childVictims: true on all three roles): the 27 May 1991 encounter involved a minor, so the record is shown
// at Summary level only (src/detail.js effectiveLevel, tools/check.mjs [child-cap], docs/CONTENT_POLICY.md "Special cases").
// Every passage and every exhibit description has a `summary`. The Record and Full variants exist for the check but are never shown.
// ACCOUNTABILITY ONLY: the police response as the courts recite it, the officers' stated assessment, the court's own neutral words,
// the discipline timeline and the two institutions' different findings on the degree of fault, and a two-sentence outcome.
// NEVER here (docs/ADULT_RESEARCH_dahmer.md "Do not use at all"): the photographs the officers were shown, the home, any remains, the
// offender's statements, the opinions' rhetoric about him, inmate names, and the names of the boy, his family, bystanders or survivors.
// Officers, Board members and the reserve judge appear by TITLE ONLY (the case's standing names policy), so every quotation below is a
// fragment chosen to contain none of those names. The boy is not named in this file.
// Source of every fact: docs/ADULT_RESEARCH_dahmer.md, rows rated A (court opinions) or B (marked B). Quotations were re-fetched from
// the raw text on 2026-11-15 (Harvard CAP static JSON; USCCR 1994 PDF via pdftotext; Deseret News/AP HTML; Wikipedia API) and checked
// as substrings after normalising whitespace, curly quotes and hyphens (verify script and table: see the commit body).
// `page`: CAP files carry no reporter page numbers, so a federal row gives the Nth non-empty line of the raw opinion text (casebody.opinions[0].text, "para. N")
// and says a printed-page pin is still needed; the Wisconsin appellate opinion uses its own paragraph numbers.
// tag RECORD = stated in the cited source; DISPUTED = sources or institutions differ (the text says who). `rating` is the research grade.
const S785 = "785 F. Supp. 1343 (E.D. Wis. 5 Mar 1992), the federal civil-rights suits by relatives of those who died, ruling on a motion to dismiss";
const S838 = "838 F. Supp. 1320 (E.D. Wis. 23 Nov 1993), the federal civil-rights suit by the boy's family, ruling on summary judgment";
const S993 = "993 F. Supp. 1213 (E.D. Wis. 13 Feb 1998), the officers' later federal suit against the Chief";
const S980 = "980 F. Supp. 983 (E.D. Wis. 10 Oct 1997), the officers' federal suit against the City and the Board";
const S7C = "163 F.3d 993 (7th Cir. 15 Dec 1998), the officers' appeal of the 1998 ruling";
const SW = "233 Wis. 2d 644, 2000 WI App 50 (Wis. Ct. App. 15 Feb 2000), the officers' appeal about the length of the suspension";
const USC = "U.S. Commission on Civil Rights, Wisconsin Advisory Committee, report on police protection of the African American community in Milwaukee (1994), quoting the 1991 Mayor's Commission report";
const AP = "Deseret News (AP), '2 officers in Dahmer case lose bid to regain police jobs', 28 Nov 1992 (wire report)";
const WIKI = "Wikipedia, 'Jeffrey Dahmer' (secondary; checked against the MediaWiki API text on 2026-11-15)";
export const adult = {
  heading: "the record of the police response and the discipline proceedings",
  remembrance: "In May 1991 a boy was in the care of the police for a short time on a Milwaukee street. He is remembered as a child with a family who loved him. This record is about how the police answered a call for help, what the courts later said about it, and how the officers were disciplined.",
  notice: "This section is the record, not a dramatisation, and this case involves a child victim, so it is shown at Summary level only. It is about institutions: how police handled a call for help about a boy, how the department and the Board of Fire and Police Commissioners disciplined the officers, and how a jury decided a question about mental state. No one is named except where a court or the Board is quoted, and nothing about the crimes is described. Where the sources or the institutions disagree, the passage is marked DISPUTED and says who disagrees. The court recitals set out what the officers said and believed; they are not findings that those accounts were right.",
  sections: [
    { id: "call", title: "The call and the response (27 May 1991)", passages: [
      { id: "call", tag: "RECORD", graphic: true, rating: "A",
        source: S785 + ", recital of the call", page: "CAP text, line 3-4, 8 (page not confirmed)",
        summary: "On 27 May 1991 a caller told the 911 operator that a young man was on a Milwaukee street and needed help. The call was made from a phone booth about half a block away.",
        record: "The court quotes the call: the young man \"needs some help\". It dates the call: \"When the call was made, on May 27, 1991\". It adds that \"The telephone call for help on May 27 was made from a phone booth just a half a block away\"." },
      { id: "dispatch", tag: "RECORD", graphic: true, rating: "A",
        source: S838 + ", recital of the dispatch (the court says most of the facts it recites are undisputed)", page: "CAP text, line 20 (page not confirmed)",
        summary: "The officers were sent a dispatch text: a man in the street; an anonymous female caller; an ambulance sent.",
        record: "The court recites the dispatch the officers received, which gave a man in the street, \"2-5 and State\", an anonymous female caller and \"Ambulance sent.\" The opinion does not say whether the caller's statement that he was a boy reached the officers." },
      { id: "officers-check", tag: "RECORD", graphic: true, rating: "A",
        source: S838 + ", recital of what the officers did (the officers' account, as the court recites it)", page: "CAP text, line 22 (page not confirmed)",
        summary: "The court recites that the officers questioned the two people they found. The boy did not answer questions. An officer repeated his questions to test the account he was given, and the answers stayed consistent.",
        record: "The court recites that the boy \"did not answer questions\", and that an officer repeated questions \"in an attempt to determine Dahmer's truthfulness; his answers remained consistent\". The court does not say whether the officers ran a records check on the man; that point is not in the opinion." },
      { id: "officers-assessment", tag: "RECORD", graphic: true, rating: "A",
        source: S838 + ", recital of the officers' stated assessment", page: "CAP text, line 24-25 (page not confirmed)",
        summary: "The officers told the court they saw no sign of any conflict between the two. Believing they had confirmed that the boy belonged with the man, they left the boy in his care.",
        record: "The court recites that the officers saw no sign of any conflict between the two. Then: \"The officers, thinking they had verified that\" the boy \"belonged with Dahmer\", left him there. These are the court's words for what the officers believed, not a finding that they were right." },
      { id: "bystander-account", tag: "DISPUTED", graphic: true, rating: "A",
        source: S838 + ", recital of a bystander's account", page: "CAP text, line 26 (page not confirmed)",
        summary: "A bystander told the court she tried to give the officers information and that an officer threatened her with arrest. This is her account as the court reports it, not a finding.",
        record: "The court reports that, on her account, \"Rather than listening to her, an officer threatened her with arrest, and she left the scene.\" The 1992 opinion treats the same events as allegations accepted as true for a motion to dismiss. The officers' account is in the passages above. The court names the bystander; this record does not." },
      { id: "ambulance", tag: "RECORD", graphic: true, rating: "A",
        source: S838 + ", recital of further facts the court says are not in the parties' formal findings", page: "CAP text, line 26 (page not confirmed)",
        summary: "The court recites that the ambulance crew was sent away by the police.",
        record: "The court introduces this among \"facts which are not included in the parties\" proposed findings, and recites that \"the ambulance crew was sent away by the police\". The opinion does not say who gave the direction; no officer is named for it here." },
      { id: "callback", tag: "RECORD", graphic: true, rating: "A",
        source: S838 + ", recital of a later call to the police", page: "CAP text, line 26 (page not confirmed)",
        summary: "Later a woman who had seen the scene phoned the police and stressed that the person who had been taken away was a boy, not an adult.",
        record: "The court recites that she called the police department later to inquire about the incident and emphasized that the person taken from the scene was a boy, not an adult. What the call-taker said back is not in the opinion. The court names her; this record does not." },
      { id: "later", tag: "DISPUTED", graphic: true, rating: "A",
        source: S838 + ", recital of the later events", page: "CAP text, line 25 (page not confirmed)",
        summary: "The boy was killed later. This record gives nothing further about it.",
        record: "The court records that the boy was killed later. This record gives nothing further about it." },
    ] },
    { id: "court", title: "What the court said about the police work", passages: [
      { id: "court-hypothetical", tag: "RECORD", graphic: false, rating: "A",
        source: S838 + ", the judge's analysis of qualified immunity (a hypothetical, not a finding of fact)", page: "CAP text, line 45 (page not confirmed)",
        summary: "In deciding whether the officers had immunity, the judge set out what a reader might conclude about their work: that they did not investigate as thoroughly as they should have, that they foolishly believed what they were told, and that they were callous. He then wrote that the issue was not whether they were good or bad officers but whether the law clearly required them to know the danger.",
        record: "The judge wrote that one could conclude \"that they did not investigate as thoroughly as they should have; that they foolishly believed that Jeffrey Dahmer was telling them the truth; that they were callous\". It is the judge's hypothetical, not a finding of fact. He goes on: \"not whether they were good or bad cops in general\", but whether \"under clearly established constitution doctrine, the officers were required to know\" the danger." },
      { id: "court-hindsight", tag: "RECORD", graphic: true, rating: "A",
        source: S838 + ", the judge's analysis of qualified immunity", page: "CAP text, line 46, 49 (page not confirmed)",
        summary: "The judge wrote that in hindsight the boy should not have been left with the man, but that one must look at what the officers knew at the time. He granted the officers qualified immunity on the due-process claim; equal-protection claims remained.",
        record: "The judge wrote: \"In hindsight, of course,\" the boy \"should not have been left with Dahmer.\" Then: \"one must look at what the police officers knew at the time\". He ruled: \"The officers are entitled to a qualified immunity. Summary judgment dismissing the due process claim against them is GRANTED. Only the claims alleging a denial of equal protection remain.\" Immunity is a legal rule, not a finding that the officers acted well." },
    ] },
    { id: "discipline", title: "The discipline proceedings", passages: [
      { id: "suspended", tag: "RECORD", graphic: false, rating: "B",
        source: USC, page: "PDF p. 38 (printed p. 32)",
        summary: "On 26 July 1991 the police chief suspended the three officers with pay while the department investigated. The police union called the suspensions a form of prejudgment.",
        record: "A 1994 federal advisory report, quoting the 1991 Mayor's Commission report, says the chief \"suspended with pay the three officers involved in the incident, pending investigation by the MPD\". It adds that \"the Milwaukee Police Association, the police union, stated that the suspensions were a form of prejudgment\". This is a second-hand quotation." },
      { id: "charges", tag: "RECORD", graphic: false, rating: "A",
        source: S993 + ", procedural history", page: "CAP text, line 6 (page not confirmed)",
        summary: "The chief filed administrative charges against the two officers on 1 August 1991 and discharged them on 6 September 1991. They pleaded guilty to a single rule violation and the chief dropped the other charges.",
        record: "The court recites: \"On August 1, 1991, the Chief filed a series of administrative charges against the plaintiffs. On September 6, 1991, the Chief discharged the plaintiffs.\" It adds that \"the plaintiffs pled guilty to a single rule violation and the Chief dropped the remaining charges.\"" },
      { id: "board-law", tag: "RECORD", graphic: false, rating: "A",
        source: SW + ", para. 6", page: "para. 6",
        summary: "Under Wisconsin law a police chief can discharge an officer, or suspend one for more than thirty days, only for cause and only after a trial before the Board of Fire and Police Commissioners.",
        record: "The Wisconsin Court of Appeals describes the procedure: \"a police chief may discharge or suspend an officer for more than thirty days only for cause and only after a trial is conducted before the FPC.\"" },
      { id: "board-upheld", tag: "RECORD", graphic: false, rating: "A",
        source: S993 + ", procedural history", page: "CAP text, line 6 (page not confirmed)",
        summary: "The Board of Fire and Police Commissioners upheld the discharges despite the guilty pleas.",
        record: "The court recites: \"Nonetheless, the Board upheld the plaintiffs' termination.\" The Board's written decision was not obtained for this record." },
      { id: "gross-negligence", tag: "DISPUTED", graphic: false, rating: "B",
        source: AP, page: "web story; no page",
        summary: "The Board's chairman, as the Associated Press reported in November 1992, said the officers' disregard for basic police procedure amounted to gross negligence. A court later judged the fault differently: see the next passage.",
        record: "The AP quoted the Board's chairman: \"The extent of their disregard for basic police procedure constitutes gross negligence\". The Board and a reserve judge later disagreed about the degree of fault; both are given, each attributed. This is a wire report of a statement, not the Board's decision." },
      { id: "merely-negligent", tag: "DISPUTED", graphic: false, rating: "A",
        source: S7C + ", procedural history", page: "CAP text, line 7 (page not confirmed)",
        summary: "On the officers' statutory appeal, decided in May 1994, as the Seventh Circuit reports, a reserve judge found that discharge was unreasonable because the evidence before the Board showed only a negligent failure to investigate properly. The Board's chairman had called it gross negligence: the two institutions disagreed.",
        record: "The Seventh Circuit recites that on the statutory appeal, \"decided in May 1994\", the judge \"found the penalty of discharge was unreasonable because the evidence before the Board showed merely negligent failure to properly investigate\". That is a different degree of fault from the Board's, and both are reported without choosing between them." },
      { id: "suspension", tag: "RECORD", graphic: false, rating: "A",
        source: S7C + ", procedural history", page: "CAP text, line 7 (page not confirmed)",
        summary: "The Board then replaced the discharge with a sixty-day suspension for each officer, and they were reinstated as police officers.",
        record: "The Seventh Circuit recites that the Board \"rescinded its previous discharge order and imposed a sixty-day suspension instead\" and that the officers were \"subsequently reinstated as police officers\"." },
      { id: "reinstatement-date", tag: "DISPUTED", graphic: false, rating: "A",
        source: S980 + " and " + S7C + " and " + SW, page: "CAP text: S980 line 8; S7C line 7 (page not confirmed); SW para. 3",
        summary: "The court opinions do not agree on the date the officers were reinstated, so no date is given here. The exact date is on the list of records still to be requested.",
        record: "The 1997 district-court opinion says the officers \"were reinstated with sixty-day suspensions\" on one date; the Seventh Circuit places the reserve judge's ruling in May 1994 and the suspension after it; the Wisconsin Court of Appeals recites a suspension with a third date. The three cannot all be right, and no date is chosen." },
    ] },
    { id: "outcome", title: "The sanity trial and what followed", passages: [
      { id: "sanity-trial", tag: "RECORD", graphic: false, rating: "A/B",
        source: S785 + " (the court's own summary of the outcome) and " + WIKI + " (verdict wording; a secondary source)", page: "CAP text, line 6-7 (page not confirmed); Wikipedia: web article",
        summary: "The 1992 trial in Milwaukee decided only one question, the defendant's mental state at the time. A jury found him sane, and he was sentenced to life imprisonment without the possibility of parole.",
        record: "The federal court wrote that the state trial \"dealt with a narrow issue; his mental state at the time of the murders\", and that \"a jury rejected Dahmer's insanity plea\" and he was \"sentenced to life imprisonment without the possibility of parole\". Wikipedia (B) gives the verdict wording: \"Dahmer was ruled to be sane\". The number of terms and whether they ran consecutively are not in any court text read, so neither is stated." },
    ] },
  ],
};

// No diagrams: a child-victim case renders none.
// Three document exhibit cards. Documents are never reproduced (notReproduced: true); only the summary shows.
export const exhibits = [
  { id: "D", kind: "document", title: "The dispatch text", location: "As recited in a 1993 federal opinion", notReproduced: true,
    description: { tag: "RECORD", graphic: true, source: S838 + ", recital of the dispatch", page: "CAP text, line 20 (page not confirmed)",
      summary: "The text the officers were sent: a man in the street; an ambulance sent.",
      record: "The court recites the dispatch, which gave a man in the street, \"2-5 and State\", an anonymous female caller and \"Ambulance sent.\"" } },
  { id: "B", kind: "document", title: "The Board's decision, as reported", location: "Associated Press report, 28 November 1992", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: AP, page: "web story; no page",
      summary: "The Board of Fire and Police Commissioners upheld the firings. Its chairman was reported as calling the officers' disregard of basic procedure gross negligence. A reserve judge later found only merely negligent failure to investigate.",
      record: "The AP quoted the chairman: \"The extent of their disregard for basic police procedure constitutes gross negligence\". The Seventh Circuit recites the reserve judge's later finding of \"merely negligent failure to properly investigate\". The Board's written decision was not obtained." } },
  { id: "C", kind: "document", title: "The court's recital of the officers' response", location: "Federal summary-judgment opinion, 23 November 1993", notReproduced: true,
    description: { tag: "RECORD", graphic: true, source: S838 + ", recital of the officers' stated assessment", page: "CAP text, line 24-25, 46 (page not confirmed)",
      summary: "The court recites that the officers saw no sign of any conflict between the two, and, believing they had confirmed that the boy belonged with the man, left him. The judge wrote that in hindsight he should not have been left.",
      record: "The court recites that the officers saw no sign of any conflict between the two and that \"The officers, thinking they had verified that\" the boy \"belonged with Dahmer\", left him; the judge adds: \"In hindsight, of course,\" the boy \"should not have been left with Dahmer.\"" } },
];

// Source lines the three role files add to their `sources` arrays (the research rows used are named in each).
export const adultSources = [
  "Adult record research (Summary level only).",
  S785 + " - https://static.case.law/f-supp/785/cases/1343-01.json",
  S838 + " - https://static.case.law/f-supp/838/cases/1320-01.json",
  S993 + " - https://static.case.law/f-supp/993/cases/1213-01.json",
  S980 + " - https://static.case.law/f-supp/980/cases/0983-01.json (row I5b; A, date disputed)",
  S7C + " - https://static.case.law/f3d/163/cases/0993-01.json",
  SW + " - https://static.case.law/wis-2d/233/cases/0644-01.json",
  USC + " - https://www.usccr.gov/files/historical/1994/94-004.pdf",
];
