// CASE 008 (DRAFT): Rex v. Frederick and Margaret Seddon, Central Criminal Court (Old Bailey), 4-14 March 1912.
// Mr Justice Bucknill presided. The Attorney-General, Sir Rufus Isaacs, led for the Crown. Edward Marshall Hall KC
// defended Frederick Seddon; Gervais Rentoul defended Margaret Seddon.
// Role: DEFENSE for Frederick Seddon (Jeri with Cass, in the position of Marshall Hall's team), with a thread
// for Margaret Seddon, his wife and co-defendant.
// Historical facts used: Eliza Barrow, a lodger at the Seddons' house, 63 Tollington Park, London, died about
// 6 a.m. on 14 September 1911. Arsenic was found in her body after exhumation. Frederick and Margaret Seddon were
// tried together for her murder. The jury found Frederick GUILTY and Margaret NOT GUILTY.
// HONESTY NOTE: the game does NOT say Frederick was innocent, and does NOT say the Crown proved who gave the arsenic
// beyond the jury's verdict. Margaret Seddon was ACQUITTED: she is never shown as guilty, as an accomplice or as
// the real poisoner. The "M. Scott" notes are presented as a suspicious fact the jury weighed and rejected.
// Maggie Seddon (the daughter, 16 at trial) is a sympathetic minor; the game questions the chemist's
// identification of her, never her honesty.
// All spoken dialogue is a DRAMATIZATION built from the published trial report. Statements tagged
// `dramatization: true` put condensed or invented wording in a witness's mouth; where real words are used they are
// short quotations. Page numbers are the printed pages of the 1914 book (OCR text, plus or minus one page),
// following the per-statement source map in docs/CASES_RESEARCH.md section 13.
// Real-person content: stays "draft" until the Historian check and owner sign-off.
import { adult, diagrams, exhibits } from "./seddon-adult.js";   // adult pass: record and redacted exhibit cards (no diagram: the record gives no layout)
const C1 = "Filson Young (ed.), Trial of the Seddons, Notable British Trials (Hodge, 1914), https://archive.org/details/cihm_76048 (plain-text copy https://archive.org/download/cihm_76048/cihm_76048_djvu.txt; page numbers are printed pages, plus or minus 1)";
export default {
  id: "seddon-1912",
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  minAge: 18,
  contentTopics: ["Poisoning", "Autopsy findings"],
  track: "historical",
  dramatization: true,
  contentWarnings: [
    "The death of Eliza Barrow by arsenic poisoning. The courtroom play keeps her illness off-screen. The Case file has an 18+ adult record: her illness, the exhumation and post-mortem findings and the analysts' results, in plain clinical words from the 1912 trial record.",
    "A real man was convicted of murder and sentenced to death; his later execution is mentioned factually, without detail. His wife, tried with him, was acquitted, and the game treats her as acquitted.",
    "A young witness, the Seddons' daughter, gives evidence about a chemist's shop. She is treated as a witness, not a suspect.",
  ],
  title: "The Cash Box at Tollington Park",
  subtitle: "Rex v. Frederick and Margaret Seddon (1912)",
  role: "You are the defence for Frederick Seddon, testing whether the Crown has proved that he gave Miss Barrow the arsenic.",
  maxPenalties: 5,
  intro: [
    "London, March 1912. Eliza Barrow, a lodger in the Seddons' house at 63 Tollington Park, died on 14 September 1911. Months later her body was exhumed and arsenic was found.",
    "Frederick Seddon, her landlord, is in the dock for her murder. Beside him stands his wife Margaret, with her own counsel. The Crown says that he wanted her gold, and that Mrs Seddon changed Miss Barrow's £5 notes under a false name, 'M. Scott'.",
    "The Crown itself says its case is circumstantial: no one saw the poison given. Press each witness, then present the record that does not fit. Your task is not to prove him innocent. It is to show the jury what the Crown has not proved.",
  ],
  // Graphic-novel intro (documentary). Facts: Filson Young's Trial of the Seddons (C1) and Wikipedia (background, Ernie Grant). No real-person bubbles.
  // Comic intro shown before play (renderer: src/comic.js). Real people's bubbles are recorded words only;
  // Jeri and Cass are the game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. London, 1911. Bank papers, a chemist's shop and an analyst's report. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "There's money all over this file. Let's not lose sight of the woman at the centre of it." } },
      { caption: "Eliza Mary Barrow, an unmarried woman with savings and property of her own, had lodged with her cousins. In July 1910 she left them and took rooms at 63 Tollington Park, Islington, bringing a boy in her care.", art: "bg", fx: "archive" },
      { caption: "Her landlord was Frederick Seddon, a superintendent for an insurance company, who lived there with his wife, Margaret, and their children. Miss Barrow handed him her India stock and other property in return for an annuity.", art: "establish", fx: "archive" },
      { caption: "In early September 1911 she fell ill, and the Seddons' family doctor, Dr Sworn, attended her. On 14 September 1911 Eliza Barrow died. The doctor certified epidemic diarrhoea.", art: "bg", layout: "tall",
        bubble: { speaker: "Jeri", text: "Miss Barrow trusted these people with everything she had. Remember her name." } },
      { caption: "She was buried within days. Her cousins say they were not told of her death until after the funeral. One cousin later told the court he contacted the Director of Public Prosecutions.", art: "witness:vonderahe" },
      { caption: "In mid-November 1911 she was exhumed, and the Home Office analyst, Dr William Willcox, reported arsenic. Frederick Seddon, and then Margaret Seddon, were arrested and charged with her murder.", art: "witness:willcox", fx: "zoom" },
      { caption: "The witnesses: Miss Barrow's cousin's wife; the Seddons' servant; a chemist; and Dr Willcox. The Crown itself says its case is circumstantial: no one saw the poison given.", art: "witness:thorley", fx: "pan",
        bubble: { speaker: "Cass", text: "Nobody saw it? Then every little detail matters. Cass is listening." } },
      { caption: "The Old Bailey, March 1912. In the reconstruction, Jeri takes Frederick Seddon's defence. Margaret Seddon has her own counsel.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "Not to prove him innocent. To show the jury what the Crown hasn't proved." } },
    ],
    cards: [
      { kind: "suspect", name: "Frederick Seddon", art: "bg", note: "Miss Barrow's landlord, an insurance superintendent. The Crown says he wanted her money." },
      { kind: "accused", name: "Margaret Seddon", art: "bg", note: "Tried beside her husband, with her own counsel. The Crown says she changed Miss Barrow's banknotes under a false name." },
      { kind: "witness", name: "Her cousin's wife", art: "witness:vonderahe", note: "Wife of Miss Barrow's cousin. On how the family learned of her death." },
      { kind: "witness", name: "The Seddons' servant", art: "witness:chater", note: "At 63 Tollington Park during the illness." },
      { kind: "witness", name: "The chemist", art: "witness:thorley", note: "A chemist who says he sold arsenical fly-papers that August." },
      { kind: "witness", name: "Dr William Willcox", art: "witness:willcox", note: "Home Office analyst. Found the arsenic and explains what it means." },
      { kind: "evidence", name: "The death certificate", art: "evidence:certificate-justified", note: "Dr Sworn's certificate: epidemic diarrhoea." },
      { kind: "evidence", name: "Fly-papers", art: "evidence:papers-in-room", note: "What the household said about fly-papers that summer." },
      { kind: "evidence", name: "The chemist's register", art: "evidence:unused-register", note: "The poison-sales book at the chemist's shop." },
      { kind: "evidence", name: "Hair samples", art: "evidence:undertaker-hair", note: "Hair that Dr Willcox tested for arsenic." },
    ],
    // Background facts for the intro beyond the trial sources above:
    sources: [
      "Filson Young (ed.), Trial of the Seddons, 1914, Table of Dates (pp. xxix-xxx): Miss Barrow comes as a tenant to 63 Tollington Park (25 July 1910); she transfers India stock to Seddon in purchase of an annuity (14 October 1910); the Attorney-General's opening (p. 3) for his work as a superintendent of canvassers for an insurance company - https://archive.org/details/cihm_76048",
      "Frederick Seddon, Wikipedia (secondary; gives 26 July 1910 for her move, one day from the Table of Dates; the case says only July 1910) - https://en.wikipedia.org/wiki/Frederick_Seddon",
    ],
    mission: "Jeri and Cass take Frederick Seddon's defence in a reconstruction of the 1912 trial. Press each Crown witness and present the record that does not fit: the task is not to prove him innocent, but to show what the Crown has not proved.",
  },
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with Miss Barrow's cousin's wife.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the jury is lost.",
    "Two records start out missing from your list. Cass's Fetch can find them, and she has two tries. Two people are on trial: what you show about the evidence matters for Mrs Seddon too.",
  ],
  sources: [
    "Filson Young (ed.), Trial of the Seddons, Notable British Trials, Hodge, 1914 (C1). Item: https://archive.org/details/cihm_76048 ; plain-text copy: https://archive.org/download/cihm_76048/cihm_76048_djvu.txt . Pages used (printed pages, plus or minus one): the Attorney-General's opening (pp. 2, 5, 10), a witness on Miss Barrow's gold (p. 19), her cousin's wife (pp. 39-41), the later occupants of her cousins' old house (p. 44), the servant (pp. 59, 63), a witness on the gold (p. 72), the undertaker (pp. 79-80), the chemist (pp. 81-86), Dr Henry Sworn (pp. 91-97), Dr Bernard Spilsbury (p. 102), Dr William Willcox (pp. 110-111, 127-130, 277-278), F. H. Seddon (pp. 158, 170, 192, 206-207), Mrs Margaret Seddon (pp. 234-235), the Seddons' daughter (pp. 270-272), the summing-up and verdict (pp. 406-407), and the editor's Introduction (pp. xxi-xxv).",
    "Cross-check scan of the same book: https://archive.org/details/trialofseddons00seddiala .",
  ],
  notes: [
    "VERIFIED against the C1 OCR (short quotations, per docs/CASES_RESEARCH.md section 13.1): 'upon circumstantial evidence, and not upon direct evidence, of the administering of the poison' (p. 2, checked on the page scan); 'M. Scott' and '18 Evershot Road' (p. 5); the letter addressed to 31 Evershot Road (p. 10); her cousin's wife, 'I never received any letter like that on 14th September.' (p. 39), 'eccentric moods' (p. 40), the two-day delay on exhibit 127 (p. 41); Stanley Dell, 'Not known' (p. 44); Eleanor Dell, no letter 'which I saw' (p. 44); Chater, 'I did not see her doing it. I knew she was, because I heard her' (p. 59) and no fly-papers (p. 63); Thorley, the sale of 26 Aug 1911 (p. 81), the unused register (p. 83), the portrait (p. 85), 'No, the arsenic ones.' (p. 86); Sworn, the certificate (p. 91), 'not in what I should call a dangerous condition' (p. 96), 'critical condition all along' (p. 97), the flies (pp. 94-95); Spilsbury (p. 102); Willcox, 2.01 grains and 'up to about five grains' (p. 110), 4.8 grains in one Thorley paper (p. 111), the hair tips 'Probably.' (p. 127), 'from arsenic throughout the illness' (p. 127), 'fully justified' (p. 129), 'Indistinguishable from epidemic diarrhoea.' (p. 130), the soaking experiment (p. 277) and the undertaker's hair (p. 278); Mrs Seddon on 'M. Scott' and the four fly-papers (pp. 234-235); Maggie Seddon (pp. 270-271); the summing-up 'you cannot convict on suspicion' and the verdict (pp. 406-407); Seddon's statement that no money was traced to his account (p. 407); Young, 'Hers was the only face in the whole company which he had ever seen before' (p. xxii).",
    "HEDGED OR LEFT OUT ON PURPOSE: Thorley's cross pp. 83-84 is OCR grade C, so his remark to the police that he did not know whether he could identify anyone is NOT used; only the unused register (p. 83, grade A) is. Who sent Maggie to Price's shop on 6 Dec (the sources disagree) is left out. Defence counsel's 'only one hour's sunshine' is counsel's assertion and is left out. The number of women at the identification parade is not stated. The number of Chater's earlier statements and of her trial denials is not stated. Whether the chemist Meacher was called is not known and he is not used. The appeal and the date of the execution were NOT read in the trial text: the epilogue mentions the execution without a date and does not describe the appeal. The Masonic appeal at sentence (p. xxv) is left out by the sensitivity rule. Not mapped or skimmed: the bank and money witnesses (Hartwell, Rowland, Cooper, Wright, Ward), the closing speeches, most of the summing-up.",
    "FRAMING: the gold (Hook p. 19, Smith p. 72, Nodes p. 79) is the Crown's strongest motive evidence; the verdict texts meet it honestly rather than hide it. Statements v3, c1, c2, t2, t3, w2, w4 and w5 are dramatized Crown-side wording, built to sit against the witness's own recorded answers; they are tagged as such. In c2/chater-heard the person Chater 'heard' is not named here, because the map's quotation does not name her.",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass trots back with a child's stamp album, every stamp torn off the envelopes. Not that! She tries again.",
      "Cass drags in a dusty trade catalogue from an undertaker's counter. Wrong thing to sniff! Back she goes.",
    ],
  },
  evidence: [
    { id: "not-known-envelope", icon: "document", name: "The 'Not known' envelope, two days late", desc: "Exhibit 127: a different letter addressed to her cousins at their old address, 31 Evershot Road. The occupant's son said 'I crossed it \"Not known,\" and put it back in the letter-box.' It still reached her cousin's wife, late: 'So there was a delay of two days according to you?—Yes.' The occupant's wife said no letter for her cousins came about 14 September 'which I saw' (C1, pp. 41-44).", locked: true },
    { id: "papers-in-room", icon: "object", name: "Fly-papers seen in Miss Barrow's room", desc: "Mrs Margaret Seddon said she bought four fly-papers at a chemist's at Miss Barrow's request and set them out in saucers: 'she wanted those that you wet' (p. 235). The Seddons' daughter saw fly-papers 'In Miss Barrow's room' (p. 271). Frederick Seddon said he saw two on the chest of drawers (p. 158). Dr Sworn said he had never 'seen so many as I saw in that room' of flies (pp. 94-95)." },
    { id: "chater-heard", icon: "person", name: "The servant at trial: heard it, did not see it", desc: "The Seddons' servant gave signed statements before the trial (at the magistrates' court, and again when recalled after Mrs Seddon's arrest) about light food for the sick-room being prepared downstairs. Cross-examined at trial, she said: 'I did not see her doing it. I knew she was, because I heard her' (C1, p. 59)." },
    { id: "unused-register", icon: "document", name: "The register the chemist never used", desc: "The chemist kept no record of the 26 August sale. Asked about the sales register for the arsenical fly-papers: 'Do you use it?—No.' (C1, p. 83)." },
    { id: "thorley-knew-face", icon: "person", name: "How the chemist already knew the daughter's face", desc: "The chemist knew the Seddons' daughter by sight from her visits to his own daughter, and had seen her portrait before the identification: 'I refused to identify the girl from the pictures I had seen.' (p. 85). The editor wrote of the identification parade: 'Hers was the only face in the whole company which he had ever seen before' (Introduction, p. xxii). The identification was on 2 February 1912, more than five months after the sale." },
    { id: "arsenic-throughout", icon: "bottle", name: "Willcox: arsenic throughout the illness?", desc: "Cross-examined, Dr Willcox said: 'I think it is possible that the symptoms might have been due from arsenic throughout the illness.' Defence counsel put to him that this differed from his evidence before the magistrate (C1, p. 127). Dr Sworn had first been called to Miss Barrow on 2 September, twelve days before her death." },
    { id: "undertaker-hair", icon: "object", name: "The undertaker's dry hair sample", desc: "Hair cut off at the undertaker's shop (exhibit 135), was never soaked in the coffin. Willcox agreed: 'That experiment would not apply to the hair which was cut off at the undertaker's shop.' It held a similar amount of arsenic (C1, p. 278; the undertaker, pp. 79-80). Earlier he had agreed that arsenic in the hair tips was 'indicative probably of the taking of arsenic more than twelve months ago?—Probably.' (p. 127).", locked: true },
    { id: "certificate-justified", icon: "document", name: "Willcox backs the death certificate", desc: "Dr Sworn certified the death as 'epidemic diarrhoea' without seeing the body (p. 91). He said she was 'not in what I should call a dangerous condition' (p. 96), then 'I thought she was in a critical condition all along.' (p. 97). The Crown's analyst, Dr Willcox, agreed 'his certificate was fully justified?—Yes' and called the illness 'Indistinguishable from epidemic diarrhoea.' (C1, pp. 129-130)." },
  ],
  witnesses: [
    {
      id: "vonderahe",
      name: "Her cousin's wife",
      role: "Wife of Miss Barrow's cousin (Crown)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "v1", dramatization: true,
          source: C1 + " - her cousin's wife, cross-examination, p. 40 ('she had had one of her eccentric moods—not speaking to anybody'); condensed",
          text: "Miss Barrow lived with us before she went to lodge with the Seddons. She left us after one of her moods. There was no real reason for it.",
          press: ["She had had one of her eccentric moods, not speaking to anybody.", "We were her family. We should have been told things."] },
        { id: "v2", dramatization: true,
          source: C1 + " - her cousin's wife, p. 39 ('I never received any letter like that on 14th September.'); the Attorney-General, p. 10 (addressed to '31 Evershot Road'); Seddon, cross, p. 192 (carbon copies)",
          text: "I never received any letter like that on 14th September. Mr Seddon only handed me a copy of it on the 21st, a week after she died.",
          press: ["The copy was addressed to 31 Evershot Road, where we no longer lived.", "He said he copies his letters. He had carbon paper."] },
        { id: "v3", dramatization: true,
          source: C1 + " - her cousin's wife, cross-examination, p. 41 (exhibit 127, the two-day delay); the later occupants, p. 44; the claim that no letter could go astray is dramatized",
          text: "If he had really posted a letter on the 14th, it would have reached us. Nothing sent to our old house ever went astray.",
          press: ["The people in our old house knew where we were.", "So the letter was never sent. That is what I believe."],
          contradictedBy: "not-known-envelope", wrong: "Did any other letter to the old address reach her, and how? Cass may be able to find it with Fetch.",
          explain: "Another letter to 31 Evershot Road, exhibit 127, was crossed 'Not known' by the new occupant's son and put back in the letter-box; it reached her two days late. So mail to the old address could be delayed or turned back. Be fair to the jury: this does not prove Seddon posted his letter. Either it was never posted, or it went astray at the old address. The evidence does not settle which, and the Crown has to prove the worse one." },
      ],
    },
    {
      id: "chater",
      name: "The Seddons' servant",
      role: "The Seddons' servant at 63 Tollington Park (Crown)",
      dramatization: true,
      likesDogs: true,
      statements: [
        { id: "c1", dramatization: true,
          source: C1 + " - the servant, cross-examination, p. 63 ('Have you ever seen any fly-papers in this house?—No.'); the second sentence is dramatized",
          text: "I never saw a fly-paper in that house, not once. There were none to see.",
          press: ["I was about the house all day.", "Have you ever seen any fly-papers in this house? No."],
          puppyPress: ["Oh, she is a lovely dog. I only said what I saw. I was not in that top room much, and I never went looking at saucers."],
          contradictedBy: "papers-in-room", wrong: "Others were in Miss Barrow's room. What did they see there?",
          explain: "The servant may simply not have seen them, but three people in the house did: Mrs Seddon said she bought four and set them in saucers at Miss Barrow's request, the daughter saw them in Miss Barrow's room, and Seddon saw two on the chest of drawers. The doctor had never seen so many flies. So there were fly-papers in the sick-room, in the open. The real question is whose they were and whether anyone boiled them, and no witness saw that." },
        { id: "c2", dramatization: true,
          source: C1 + " - the servant, cross-examination, p. 59 ('I did not see her doing it. I knew she was, because I heard her'); her earlier signed statements; wording dramatized",
          text: "I saw the light food for the sick-room made downstairs with my own eyes. I told the police so, and I signed it.",
          press: ["I was in and out of the kitchen.", "What I signed was true."],
          puppyPress: ["Please do not let them muddle me. I signed it. When I think about it properly, I did not stand and watch."],
          contradictedBy: "chater-heard", wrong: "What did she say about the food when she was cross-examined at this trial?",
          explain: "At trial the servant said 'I did not see her doing it. I knew she was, because I heard her'. Hearing is not seeing. The Crown needed a route by which poison could reach the sick-room in food, and its own servant could not say she watched it happen. That doubt helps both prisoners, and it matters most for Mrs Seddon, whom the jury acquitted." },
      ],
    },
    {
      id: "thorley",
      name: "The chemist",
      role: "Chemist, who said he sold arsenical fly-papers (Crown)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "t1", dramatization: true,
          source: C1 + " - the chemist, p. 81 ('On 26th August, 1911, Margaret Seddon purchased from me a threepenny packet of Mather's fly-papers.'); re-examination, p. 86 ('No, the arsenic ones.')",
          text: "On 26th August, 1911, Margaret Seddon purchased from me a threepenny packet of Mather's fly-papers. I mean the daughter.",
          press: ["She said, 'No, the arsenic ones.' That is why I remember.", "They were Mather's arsenical papers, threepence a packet."] },
        { id: "t2", dramatization: true,
          source: C1 + " - the chemist, cross-examination, p. 85 (knew her from visits to his daughter; 'I refused to identify the girl from the pictures I had seen.'); Young, Introduction, p. xxii; the claim is dramatized",
          text: "When I picked her out of the line, I went by the girl I served that day and nothing else. I had no other reason to know her face.",
          press: ["I am certain of her.", "I picked her out on the 2nd of February."],
          contradictedBy: "thorley-knew-face", wrong: "Had the chemist ever seen this girl anywhere but across his counter?",
          explain: "The chemist knew the Seddons' daughter by sight from her visits to his own daughter, and he had seen her portrait before the parade. The editor wrote that hers was 'the only face in the whole company which he had ever seen before'. That does not show he was lying. It shows the parade could not test his memory of one sale more than five months earlier. She said on oath that she had never been to his shop to buy fly-papers." },
        { id: "t3", dramatization: true,
          source: C1 + " - the chemist, cross-examination, p. 83 ('Do you use it?—No.'); the claim is dramatized",
          text: "A sale of arsenical papers is not something a chemist forgets. It is properly set down, so the day and the buyer are certain.",
          press: ["I know my trade.", "The makers send a book for such sales."],
          contradictedBy: "unused-register", wrong: "Ask what written record of this sale exists at all.",
          explain: "The chemist kept no record, and he did not use the makers' register for these papers. So the date and the buyer rest on his memory alone, months later. Mather's papers were sold openly over the counter; nothing on paper ties this packet to the Seddon house." },
      ],
    },
    {
      id: "willcox",
      name: "Dr William Willcox",
      role: "Home Office analyst (Crown)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "w1", dramatization: true,
          source: C1 + " - Willcox, p. 110 (2.01 grains; 'There might have been up to about five grains taken within three days of death.'); Spilsbury, p. 102 ('acute arsenical poisoning')",
          text: "I found 2.01 grains of arsenic in the body, not counting the hair, skin and bone. There might have been up to about five grains taken within three days of death.",
          press: ["Dr Spilsbury's opinion is that the death was the result of acute arsenical poisoning.", "The body was unusually well preserved."] },
        { id: "w2", dramatization: true,
          source: C1 + " - Willcox, p. 110 ('the fatal dose of arsenic was taken within two or three days of death'); p. 112 says 'one or more fatal doses'; second sentence dramatized",
          text: "The fatal dose was taken within two or three days of death. The illness before that was not arsenic at all.",
          press: ["The amount found points to a dose near the end.", "That is the evidence I gave."],
          contradictedBy: "arsenic-throughout", wrong: "Under cross-examination, did he keep arsenic to the last two or three days?",
          explain: "Cross-examined, Willcox said it was possible the symptoms 'might have been due from arsenic throughout the illness', and defence counsel put to him that this differed from what he told the magistrate. If arsenic may have been at work from the first days of September, the Crown's neat picture of a fatal dose at the end loosens, and so does the link to any one moment or any one hand. It does not show that no one gave it." },
        { id: "w3", dramatization: true,
          source: C1 + " - Willcox, p. 111 ('I also obtained some Mather's fly-papers from [the chemist], and I found 4.8 grains in one paper.'); boiling, same page",
          text: "I obtained some Mather's fly-papers from the chemist and found 4.8 grains in one paper. I have also made experiments to extract arsenic by boiling a fly-paper in a little water.",
          press: ["A few papers would hold far more than the body contained.", "I did the experiment myself."] },
        { id: "w4", dramatization: true,
          source: C1 + " - Willcox recalled, p. 277 ('I have no doubt that the presence of arsenic in the distal ends of the hair... was due to absorption'); p. 128 (soaked in the coffin); wording condensed",
          text: "The arsenic in the tips of her hair soaked in from the fluid in the coffin. My soaking experiment settles it.",
          press: ["The hair was more or less soaked in the juice of the body.", "I have no doubt about it."],
          contradictedBy: "undertaker-hair", wrong: "Was every sample of her hair in the coffin? Cass may be able to find one with Fetch.",
          explain: "The hair cut off at the undertaker's shop was never soaked, and Willcox agreed his experiment 'would not apply' to it, yet it held a similar amount. Earlier he had agreed that arsenic in the tips probably meant arsenic taken more than a year before. If the tips are genuine, she may have taken arsenic over a long time, or from another source. That is a real doubt about the Crown's timing, not proof of how she died." },
        { id: "w5", dramatization: true,
          source: C1 + " - Willcox, cross-examination, pp. 129-130 ('fully justified'; 'Indistinguishable from epidemic diarrhoea.'); Sworn, pp. 91, 96-97; the claim is dramatized",
          text: "Arsenic was plain from the illness itself. No doctor at that bedside should have missed it.",
          press: ["The symptoms were those of arsenic.", "Dr Sworn saw her every day."],
          contradictedBy: "certificate-justified", wrong: "What did the analyst himself say about Dr Sworn's certificate?",
          explain: "Willcox agreed that Dr Sworn's certificate of epidemic diarrhoea was 'fully justified' and that the illness was 'indistinguishable' from it. Dr Sworn himself first said she was not in a dangerous condition, then that she was critical all along. So nothing at the bedside pointed to poison. The case rests on the analysis after death, and the analysis cannot say who gave the arsenic, or when." },
      ],
    },
  ],
  verdictOptions: [
    { id: "unproved", label: "The Crown has not proved he gave the arsenic", result: "win", text: "You do not pretend the money is nothing: Miss Barrow kept gold in a cash box, only £4 10s was said to be found, and a colleague from his insurance company estimated about £100 in loose gold on Seddon's desk that evening, and said he saw Seddon fill two bags, though he agreed in cross-examination that he had not seen those two filled with gold. But motive is not administration. No one saw poison given; the chemist's identification rests on a face he already knew and no record; there were fly-papers openly in the sick-room; the Crown's analyst widened his own timing and could not explain the dry hair sample; and the bedside illness looked natural to the doctor and to the analyst. The Crown called its own case circumstantial. That is the argument that matches reasonable doubt. The real jury was not persuaded about Frederick Seddon: on 14 March 1912 it found him guilty. It found Margaret Seddon not guilty. This ending asks only whether the Crown met its burden." },
    { id: "motive", label: "Suspicion over money is not proof of murder", result: "partial", text: "You tell the jury that greed, a cheap funeral and a missing letter make Seddon look bad, and that the judge himself said 'you cannot convict on suspicion'. That is honest, and it is the same reasoning that helped Mrs Seddon: the judge said her 'M. Scott' notes were not altogether inconsistent with Miss Barrow having given them to her, and the jury acquitted her. But you leave the medical and fly-paper evidence unchallenged, so the jury can still fill the gap with the Crown's theory. The real jury convicted Frederick and acquitted Margaret." },
    { id: "guilty", label: "Concede: he is guilty", result: "lose", text: "You tell the jury the evidence points to him. That is the Crown's case, made for it. The real jury did find Frederick Seddon guilty, and he was sentenced to death. The doubts you set aside, about the identification, the fly-papers, the hair and the timing, were the heart of his defence." },
  ],
  epilogue: [
    "On 14 March 1912, after about an hour out (3.58 to 4.58 pm), the real jury found Frederick Seddon guilty of the murder of Eliza Barrow and found Margaret Seddon not guilty. Frederick Seddon was sentenced to death. In a statement after the verdict he said that the moneys 'have not been in any way traced to my account'.",
    "The judge had told the jury 'you cannot convict on suspicion'. The book's editor, Filson Young, judged that his direction on doubt, 'humanly speaking, it amounts to a direction to find the prisoner guilty'. Frederick Seddon was executed at Pentonville (Introduction, p. xxviii). His appeal was dismissed in April 1912.",
    "Margaret Seddon was acquitted. This game does not claim that Frederick Seddon was innocent or that he was guilty. It asks what the Crown had to prove, and what the jury heard.",
  ],
  // "What really happened" screen. Facts only; sourced below.
  history: {
    framing: "Archived case: London, 1911-1912. You and Cass review the real trial record; what follows is a reconstruction.",
    realVerdict: "guilty",
    headline: "Frederick Seddon guilty, Margaret Seddon not guilty - 14 March 1912",
    outcome: "After a trial at the Old Bailey in March 1912, the jury found Frederick Seddon guilty of the murder of Eliza Barrow and found his wife, Margaret Seddon, not guilty. The trial judge sentenced Frederick Seddon to death; Margaret Seddon was released.",
    whatHappened: [
      "Frederick Seddon appealed. The Court of Criminal Appeal heard defence counsel's argument at length and dismissed the appeal in early April 1912 (contemporary reports give 2 April).",
      "No reprieve was granted, and Frederick Seddon was hanged at Pentonville prison on 18 April 1912 (the day is in the Table of Dates of the 1914 book, p. xxx). In a statement after the verdict he had said that the moneys 'have not been in any way traced to my account'.",
      "Margaret Seddon was acquitted. Eliza Barrow, who had trusted the Seddons with her savings in return for an annuity, is the person at the centre of this case.",
    ],
    sources: [
      "Filson Young (ed.), Trial of the Seddons, Notable British Trials, 1914: the verdict and sentence (pp. 406-407), Introduction (p. xxviii) and Table of Dates (p. xxx: appeal dismissed 2 April 1912; executed at Pentonville 18 April 1912) - https://archive.org/details/cihm_76048",
      "Contemporary press (Papers Past, New Zealand): Evening Post, 3 April 1912, and Otago Witness, 10 April 1912, reporting the appeal dismissed in London on 2 April - https://paperspast.natlib.govt.nz/newspapers/EP19120403.2.85 ; https://paperspast.natlib.govt.nz/newspapers/OW19120410.2.80",
      "The Spectator, 16 March 1912 (report of the verdicts) - https://archive.spectator.co.uk/article/16th-march-1912/3/after-lasting-for-ten-days-the-trial-of-mr-and",
      "Frederick Seddon, Wikipedia (secondary; gives the same execution date, 18 April 1912, as the Table of Dates) - https://en.wikipedia.org/wiki/Frederick_Seddon",
    ],
    // Comic recap. Real people's bubbles are their recorded words (C1: her cousin's wife p. 39, summing-up pp. 406-407).
    comic: [
      { caption: "London, 14 September 1911. Eliza Barrow, a lodger at 63 Tollington Park, dies after a short illness. Her doctor certifies epidemic diarrhoea.", art: "evidence:certificate-justified",
        bubble: { speaker: "Jeri", text: "Miss Barrow first. She is the reason this file exists." } },
      { caption: "She had handed her savings and property to her landlord, the insurance superintendent Frederick Seddon, in return for an annuity.", art: "bg" },
      { caption: "Her relatives learned of her death only after the funeral. Seddon said he had written to them at once.", art: "witness:vonderahe",
        bubble: { speaker: "Her cousin's wife", text: "I never received any letter like that on 14th September." } },
      { caption: "Her body was exhumed, and the Home Office analyst, Dr Willcox, found arsenic.", art: "witness:willcox" },
      { caption: "A chemist said the Seddons' daughter had bought arsenical fly-papers. He kept no record of the sale. She denied it.", art: "evidence:unused-register",
        bubble: { speaker: "Cass", text: "No record in the book? Cass would have signed it. With a paw print." } },
      { caption: "Mrs Seddon said she had bought four fly-papers herself, at Miss Barrow's request, and set them out in her room. The doctor said the room was full of flies.", art: "evidence:papers-in-room" },
      { caption: "14 March 1912. The judge warned the jury about suspicion. It found Frederick Seddon guilty and Margaret Seddon not guilty.", art: "bg",
        bubble: { speaker: "The trial judge", text: "You cannot convict on suspicion." } },
      { caption: "His appeal was dismissed in April, and Frederick Seddon was hanged on 18 April 1912. Margaret Seddon was acquitted.", art: "jeri" },
    ],
  },
  adult, diagrams, exhibits,   // adult pass (cases/seddon-adult.js)
};
