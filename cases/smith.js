// CASE 002 (DRAFT): HM Advocate v. Madeleine Smith, High Court of Justiciary, Edinburgh, 30 June - 9 July 1857.
// Historical facts: Pierre Emile L'Angelier died of arsenic poisoning in Glasgow on 23 March 1857.
// Madeleine Smith was tried for his murder. The jury's verdict on the murder charge was NOT PROVEN.
// IMPORTANT: all spoken dialogue below is a DRAMATIZATION written for gameplay, built from facts
// recorded in the published trial report. Smith was never convicted; this game never says she was guilty.
// Statements tagged `dramatization: true` put a Crown ARGUMENT or invented wording into a witness's mouth
// (the real witness testified only to what the `source` field shows). Page numbers are the printed
// page numbers of the 1857 Report (cited as "Report p. N").
// Real-person content: stays "draft" until the Historian check and owner sign-off.
import { adult, diagrams, exhibits } from "./smith-adult.js";   // adult pass: post-mortems, analysis, purchases (no diagrams: the record gives no positions)
const REPORT = "Report of the Trial of Madeleine Smith (1857), https://archive.org/stream/reportoftrialofm00smit/reportoftrialofm00smit_djvu.txt";
export default {
  id: "smith-1857",
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  minAge: 18,
  contentTopics: ["Poisoning", "Autopsy findings"],
  dramatization: true, // witness wording is invented; the facts behind it are in `sources`
  contentWarnings: [
    { summary: "Poisoning and death by arsenic (L'Angelier), and a real woman tried for murder and acquitted.",
      record: "Poisoning and death by arsenic (L'Angelier). The courtroom play discusses his illness, the post-mortems and the chemical analysis in clinical words.",
      full: "Poisoning and death by arsenic (L'Angelier). The Case file has an adult record: his last night, two post-mortem examinations (stomach lining, intestinal ulcers), the chemical analysis and the purchases of arsenic, in plain clinical words from the 1857 Report. There are no diagrams or images." },
    "A real woman was tried for murder and acquitted; the game never says she was guilty.",
  ],
  title: "Cocoa at Blythswood Square",
  subtitle: "HM Advocate v. Madeleine Smith (1857)",
  role: "You are the defence, testing the Crown's story.",
  maxPenalties: 5,
  intro: [
    "Edinburgh, July 1857. A young Glasgow woman stands in the dock.",
    "Pierre Emile L'Angelier, a clerk, is dead of arsenic. Madeleine Smith had written him secret letters and had bought arsenic.",
    "The Crown says that is enough. You say it is not. Press each witness, then present the evidence that shows what the Crown has NOT proved.",
  ],
  // Graphic-novel intro (documentary). Facts: the 1857 trial Report and Wikipedia (background). No real-person bubbles.
  // Comic intro shown before play (renderer: src/comic.js). Real people's bubbles are recorded words only;
  // Jeri and Cass are the game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Glasgow and Edinburgh, 1857. A bundle of letters, a chemist's register and a trial report. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Two people, a secret, and a lot of letters. Let's read carefully." } },
      { caption: "Pierre Emile L'Angelier, a man from Jersey, worked as a clerk in a Glasgow warehouse. He lodged with his landlady in Franklin Place.", art: "bg", fx: "archive" },
      { caption: "Madeleine Smith was the daughter of a Glasgow architect. From 1855 she and L'Angelier carried on a secret relationship that her parents did not know about. After his death, a Glasgow procurator-fiscal told the court, about 300 envelopes and 500 letters were gathered from L'Angelier's repositories; the Report does not say all of them were hers (Report p. 97).", art: "establish", fx: "archive" },
      { caption: "In her declaration of 31 March 1857 she said that about a month earlier William Minnoch had proposed and she had accepted (Report p. 74). In February she asked L'Angelier to return her letters. He kept them.", art: "evidence:envelopes", fx: "archive" },
      { caption: "Early on 23 March 1857, after falling ill in the night, Pierre Emile L'Angelier died at his lodgings. The doctors found that he had died of arsenic.", art: "bg", layout: "tall",
        bubble: { speaker: "Jeri", text: "A man died far from home. He deserves a careful answer, not a quick one." } },
      { caption: "His letters led police to Madeleine Smith, and she was arrested. Chemists' registers recorded arsenic sold to her that winter.", art: "evidence:register", fx: "zoom" },
      { caption: "The witnesses: his landlady; a chemist's assistant; Dr Penny, the Crown's professor of chemistry; and the Post Office comptroller, who read the postmarks.", art: "witness:jenkins", fx: "pan",
        bubble: { speaker: "Cass", text: "A whole case built on paper and postmarks. Cass is all ears." } },
      { caption: "Edinburgh, July 1857. In the reconstruction, Jeri takes the defence.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "The Crown has to prove what happened. Suspicion is not proof." } },
    ],
    cards: [
      { kind: "suspect", name: "Madeleine Smith", art: "evidence:declaration", note: "Daughter of a Glasgow architect, about twenty-one. Charged with poisoning L'Angelier; she gave her own account in a declaration." },
      { kind: "witness", name: "His landlady", art: "witness:jenkins", note: "His landlady at Franklin Place. Saw him go out on his last evening and come home ill." },
      { kind: "witness", name: "The chemist's assistant", art: "witness:chemist", note: "Assistant at Currie's, the chemist's shop where arsenic was sold to her." },
      { kind: "witness", name: "Dr Frederick Penny", art: "witness:penny", note: "Professor of chemistry for the Crown. Analysed the shops' arsenic." },
      { kind: "witness", name: "The Post Office comptroller", art: "witness:post", note: "Comptroller at the Glasgow Post Office. Read the postmarks used to date the letters." },
      { kind: "evidence", name: "The letters", art: "evidence:envelopes", note: "Her letters to L'Angelier, read aloud in court." },
      { kind: "evidence", name: "Poison registers", art: "evidence:register", note: "The chemists' records of her arsenic purchases." },
      { kind: "evidence", name: "Her declaration", art: "evidence:declaration", note: "Her own statement, made on 31 March 1857 after her arrest." },
      { kind: "evidence", name: "The maid's account", art: "evidence:haggart", note: "Christina Haggart, the Smiths' servant, on the household's Sunday evening." },
    ],
    // Background facts for the intro beyond the trial sources above:
    sources: [
      "Report of the Trial of Madeleine Smith (1857), opened in full: her declaration (pp. 72-74: acquaintance for about two years; Mr Minnoch's proposal), Kennedy (pp. 84-86: the request in February for her letters back) and the Post Office comptroller (p. 97: postmarks of 1855) - https://archive.org/stream/reportoftrialofm00smit/reportoftrialofm00smit_djvu.txt",
      "Madeleine Smith, Wikipedia (secondary; her parents' ignorance of the relationship: not confirmed in the Report pages checked) - https://en.wikipedia.org/wiki/Madeleine_Smith",
    ],
    mission: "Jeri and Cass sit at the defence table in a reconstruction of the 1857 trial. Press each Crown witness, and show the jury what the Crown has not proved.",
  },
  // Tutorial prompts the UI may show (optional field, ignored by the engine).
  tutorialHints: [
    "Press each statement to hear more, then present the evidence that clashes with it. Start with the landlady.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three.",
    "A wrong present costs a penalty. Five and the jury is lost. Doubt is not innocence: show what the Crown has not proved.",
  ],
  sources: [
    "Report of the Trial of Madeleine Smith (1857), full text, Internet Archive. Read for this cycle: the landlady (Report pp. 29-34), Penny and Christison's certificate (pp. 53-63), the chemist's assistant (pp. 79-80), Murdoch (pp. 78-79), Kennedy (pp. 84-86), Haggart (pp. 101-104), the declaration (pp. 72-74), the Post Office comptroller (postmarks), the Lord Justice-Clerk's charge (p. 293) and the verdict (p. 304) - https://archive.org/stream/reportoftrialofm00smit/reportoftrialofm00smit_djvu.txt",
    "Madeleine Smith, Wikipedia (background, later life; secondary) - https://en.wikipedia.org/wiki/Madeleine_Smith",
    "Not proven, Wikipedia (the Scottish third verdict; origin 1728; Scott's 'bastard verdict'; secondary) - https://en.wikipedia.org/wiki/Not_proven",
    "Scottish Government, 'Abolition of not proven verdict': not proven abolished in all new criminal trials from 1 January 2026; conviction majority moves from a simple majority to at least two-thirds of 15 jurors (Victims, Witnesses, and Justice Reform (Scotland) Act 2025) - https://www.gov.scot/news/abolition-of-not-proven-verdict/",
    "Report of the Trial of Madeleine Smith (1857), pages cited in each passage: the landlady pp. 32-35; Dr Steven p. 52; Dr Thomson's post-mortem reports pp. 47-52; Dr Penny pp. 53-60; Prof. Christison pp. 60-64; Dr Corbett pp. 98-100; the chemists pp. 78-81; her declaration pp. 72-74; Dr Maclagan and Dr Paterson pp. 186-190; indictment pp. 2-4; verdict p. 304 - https://archive.org/download/reportoftrialofm00smit/reportoftrialofm00smit_djvu.txt",
  ],
  notes: [
    "ADULT PASS: used only rows rated A or B in docs/ADULT_RESEARCH_thompson_smith.md section 2. NOT used: the defence witnesses on L'Angelier's statements about suicide (row S28, rating C: garbled OCR page headers), the Crown letter evidence and the opportunity question (row S8, depends on pages the researcher did not read), the prussic acid purchase (S26), the Coatbridge sighting (S29), the later-life and controversy rows (S4, S30).",
    "ADULT PASS: NO diagrams. The Report gives his position in the bed in words but no wounds, room sizes or furniture positions, so nothing could be drawn without invention. `diagrams.items` is empty on purpose. Three exhibit cards (post-mortem report, Dr Penny's analysis, the poison registers) describe documents; they carry the letters A-C as ids because the research file does not give the Report's production numbers.",
    "ADULT PASS: the verdict is stated as the Report gives it (not guilty on charge 1 by a majority, not proven on charge 2, not proven on charge 3 by a majority; 'assoilzied simpliciter'; no vote counts). Nothing in the adult record says she poisoned him.",
    "VERIFIED against the Report this cycle: Haggart's words 'I did not see Miss Smith go out to him' are in the Report (p. 101) but refer to EARLIER occasions at the back gate, not 22 March; about 22 March she said she left Miss Smith in the dining-room after family prayers and did not see her again (pp. 102-103). Murray's account that she was ill and kept her bed until about six is also in the Report (p. 29 of the Murray, pp. 76-77).",
    "VERIFIED: the landlady's words 'I am a great deal better, I am almost well' (Sunday 22 March), 'I did not know who the lady was, or where she lived. That was the reason why I did not ask where he had been at nights' (pp. 33-34).",
    "VERIFIED: Kennedy: 'Tom, she will be the death of me' (February, after Smith's letter asking back her letters, about a fortnight before 23 February) and, on cross-examination, 'I wish I was six feet under the ground' (date not recalled, earlier than that conversation) (pp. 84-86).",
    "VERIFIED: the verdict was 'not guilty' of the first charge by a majority, 'not proven' of the second, and by a majority 'not proven' of the third charge (the murder) (p. 304). The Report gives no vote count.",
    "UNVERIFIED: the often-quoted '15 jurors, 8 for guilty' for 1857 is not in the Report; only 'by a majority' is. The epilogue does not state it. The age '22' was also removed from the intro because the Report has her 'about twenty-one' at trial.",
    "NOT STATED AS FACT: that the Crown could not place the two together on 22 March is not claimed in play; the text says only what the servant's evidence says (pp. 101-104).",
  ],
  adult, diagrams, exhibits,   // adult pass (cases/smith-adult.js)
  evidence: [
    { id: "register", icon: "document", name: "Poison registers: open, signed purchases", desc: "Chemists' registers record arsenic sold to 'M. H. Smith': 21 February 1857 (Murdoch's, 'for garden and country-house'), 6 March and 18 March (Currie's, 'kill rats'). The chemist's assistant agreed on cross-examination that 'both purchases were made quite openly'." },
    { id: "penny-analysis", icon: "bottle", name: "Dr Penny: shop colouring imperfect", desc: "Murdoch's arsenic was mixed with soot. Currie's was meant to carry indigo, but Dr Penny and Dr Christison found only a trace of true indigo: waste indigo, imperfectly mixed." },
    { id: "envelopes", icon: "document", name: "Letters: undated, envelopes mixed up", desc: "Her letters were mostly undated, so dates were inferred from postmarks. The Post Office comptroller said some postmarks were illegible. The Report summarises the Lord Justice-Clerk as saying that one important letter was dated only 'Wednesday' with an illegible postmark, but that most of the letters, though not in their own envelopes, were of such a nature that the precise date mattered comparatively little, apart from the letters at the close, whose dates he said were sufficiently ascertained from their contents (p. 293). The defence argued there was no certain way to link each letter to its envelope." },
    { id: "haggart", icon: "person", name: "Maid: no sign of a meeting on 22 March", desc: "Christina Haggart, the Smiths' servant, said that on Sunday 22 March she was ill and kept her bed until between five and six, that she left Miss Smith in the dining-room after family prayers, did not see her again that night, and that Miss Smith gave her no reason to think she had a meeting. Nothing in her evidence puts the two together that night, or Miss Smith handing him a drink. (Her words 'I did not see Miss Smith go out to him' were about earlier nights at the back gate.)" },
    { id: "jenkins-record", icon: "person", name: "The landlady: she never knew where he went", desc: "L'Angelier left his lodgings about nine on Sunday 22 March, 'a little before or after', and rang violently at about half-past two on Monday morning, gravely ill. The landlady said she did not ask where he went because she 'did not know who the lady was, or where she lived'." },
    { id: "suicide-remarks", icon: "person", name: "Kennedy: his friend heard dark remarks", desc: "Thomas Kennedy, his friend and a fellow clerk, said that in February (about a fortnight before 23 February), after Smith wrote asking back her letters, L'Angelier came to him crying and said 'Tom, she will be the death of me'. On cross-examination Kennedy added he had once heard him say, at a date he could not recall, 'I wish I was six feet under the ground'; he took no notice and never thought anything was wrong." },
    { id: "indictment-dates", icon: "clock", name: "Dates: first illness came before first recorded purchase", desc: "The Crown charged three occasions: 19 or 20 February, 22 or 23 February, and 22 or 23 March 1857 (each with loose 'or on one or other of the days' wording). The landlady placed his first illness about the middle of February, 'eight or ten days' before the one near the 22nd. The earliest arsenic purchase in the registers is 21 February (Murdoch's). Side by side: the first illness, and the Crown's own first charged date, both come BEFORE any recorded purchase." },
    { id: "declaration", icon: "document", name: "Smith's declaration: arsenic as a cosmetic", desc: "In her declaration of 31 March 1857 Madeleine Smith stated that she used the arsenic as a cosmetic, diluted in water, and that she had last seen L'Angelier about three weeks before his death, talking to him from her bedroom window." },
  ],
  witnesses: [
    {
      id: "jenkins",
      name: "His landlady", dramatization: true,
      role: "L'Angelier's landlady, 11 Franklin Place, Glasgow",
      statements: [
        { id: "j1", dramatization: true,
          source: REPORT + " - the landlady, Report pp. 29-34 (real testimony: she did not know the lady)",
          text: "On the Sunday night he went out at nine to meet Miss Smith. Everyone in that house knew where he was going.",
          press: ["He was sometimes out at night, not very often, and that Sunday he went out about nine.", "Well... he never named the lady to me."],
          contradictedBy: "jenkins-record", wrong: "Look at what the landlady herself says she knew about his evenings.",
          explain: "By her own account the landlady did not ask where he went and did not know who the lady was or where she lived. That he went to Blythswood Square is the Crown's inference, not her knowledge." },
        { id: "j2", dramatization: true,
          source: REPORT + " - the landlady (Report p. 32) for 'almost well'; Kennedy (pp. 84-86) for the remarks",
          text: "He was a cheerful gentleman. There was never a word from him about despair or harming himself.",
          press: ["He told me on the Sunday evening he was a great deal better, almost well.", "He looked well that night, much better than before."],
          contradictedBy: "suicide-remarks", wrong: "Is there something he said to someone other than his landlady?",
          explain: "To his friend Kennedy he spoke bitterly in February, after she asked for her letters back: 'she will be the death of me', and at an earlier undated moment 'I wish I was six feet under the ground'. Kennedy took no alarm from it. These are not proof of suicide, but the Crown cannot rule out that he was a troubled man." },
        { id: "j3",
          source: REPORT + " - the landlady, Report pp. 32-34",
          text: "He came in at half past two, rang the bell hard, and said he was very bad.",
          press: ["He was sick all through the early morning.", "I went for Dr Steven that morning."] },
      ],
    },
    {
      id: "chemist",
      name: "The chemist's assistant", dramatization: true,
      role: "Assistant to John Currie, chemist, Sauchiehall Street",
      statements: [
        { id: "h1", dramatization: true,
          source: REPORT + " - the chemist's assistant, Report pp. 79-80 (real testimony: 'both purchases were made quite openly')",
          text: "I put it to you that she bought the arsenic in secret and gave a false reason to cover it.",
          press: ["We were not fond of selling arsenic for rats.", "She said it was for rats at the house."],
          contradictedBy: "register", wrong: "What does the shop's own book show about how she bought it?",
          explain: "The sale was entered in the poison register and signed 'M. H. Smith', she gave a reason, and she was accompanied by a friend or sister. The chemist's assistant himself agreed the purchases were made quite openly. That is how an ordinary customer buys, not a hidden purchase." },
        { id: "h2",
          source: REPORT + " - the chemist's assistant (pp. 79-80); Penny and Christison (pp. 62-63)",
          text: "We always colour arsenic, as the law demands, so any poison from this shop is plainly marked.",
          press: ["Indigo, sir. We had to colour it according to the Act of Parliament.", "I put in the proper quantity myself."],
          contradictedBy: "penny-analysis", wrong: "Check how much colouring Dr Penny actually found in the shop's arsenic.",
          explain: "Dr Penny and Dr Christison found only a trace of true indigo in Currie's arsenic: waste indigo, imperfectly mixed. Colouring was unreliable, so the Crown cannot argue much from the colour of what was, or was not, found." },
        { id: "h3", dramatization: true,
          source: REPORT + " - the chemist's assistant (pp. 79-80) for 'kill rats'; the declaration (pp. 72-74) for the cosmetic account",
          text: "She told us it was for killing rats, and for nothing else.",
          press: ["That is what the book says: to kill rats.", "She said the rats were in the house in Blythswood Square."],
          contradictedBy: "declaration", wrong: "Did Miss Smith ever give a different account of her use for it?",
          whyNot: { register: "The register's 21 February entry ('for garden and country-house') was at Murdoch's. The chemist's assistant here speaks for Currie's, whose two register entries both read 'kill rats'." },
          explain: "In her declaration she said she used the arsenic as a cosmetic, and that she named a gardener or rats because she did not want others to know. Whether that is believed or not, the Crown's version of her purpose is not the only one on the record." },
      ],
    },
    {
      id: "penny",
      name: "Dr Frederick Penny", dramatization: true,
      role: "Professor of chemistry, called by the Crown",
      statements: [
        { id: "p1", dramatization: true,
          source: REPORT + " - Penny (pp. 53-63) for the analysis; Haggart (pp. 102-103) for 22 March",
          text: "The arsenic in his stomach was a large dose, taken at Blythswood Square from a drink she handed him.",
          press: ["The quantity was considerably more than sufficient to destroy life.", "Chemistry can tell you what and how much. Where and from whom, I cannot say."],
          contradictedBy: "haggart", wrong: "The chemistry shows what was in his stomach, not where he drank it or from whose hand. A drink handed over at Blythswood Square needs a meeting there: which evidence speaks to whether the two met that night?",
          explain: "The analysis proves arsenic, not a meeting or a drink. A drink handed over at Blythswood Square needs the two to have met, and the servant in the house left Miss Smith in the dining-room after prayers, did not see her again that night and had no reason to think she had a meeting. The drink is the Crown's inference, not something the servant's evidence shows." },
        { id: "p2", dramatization: true,
          source: REPORT + " - Penny testified to chemistry only (pp. 53-63); this line voices the Crown's argument; first illness: the landlady (pp. 29-30); registers: Murdoch (pp. 78-79)",
          text: "The Crown's argument runs: every time he fell ill, she had already bought arsenic. Set the dates side by side and the pattern is plain.",
          press: ["She made three purchases that we know of.", "I speak only to what I analysed. The dates are in the book, but I cannot say what they prove."],
          contradictedBy: "indictment-dates", wrong: "The registers only show when she bought arsenic, which no one disputes. To test the pattern you need the illness dates set against the purchases: look for the evidence that lines up the first illness with the first purchase.",
          explain: "The landlady placed the first illness about the middle of February, eight or ten days before the one near the 22nd, and the Crown's own first charge is 19 or 20 February. The earliest purchase in the registers is 21 February. The first illness came before any recorded purchase, so the pattern the Crown argues does not hold for the first occasion." },
        { id: "p3",
          source: REPORT + " - Penny (from p. 53): Murdoch's arsenic 95.1 per cent, Currie's 94.4 per cent arsenious acid",
          text: "Currie's arsenic and Murdoch's arsenic were both nearly pure arsenious acid.",
          press: ["Murdoch's was about 95 per cent. Currie's slightly under.", "Each carried a little colouring matter."] },
      ],
    },
    {
      id: "post",
      name: "The Post Office comptroller", dramatization: true,
      role: "Comptroller, Post Office, Glasgow",
      statements: [
        { id: "m1", dramatization: true,
          source: REPORT + " - the Post Office comptroller, postmarks; Lord Justice-Clerk's charge (p. 293)",
          text: "The postmarks fix the date of every letter, and so show exactly when the two met.",
          press: ["A postmark records where and when a letter was handled.", "Some of the stamps are quite illegible."],
          contradictedBy: "envelopes", wrong: "How reliable is the link between each letter and its envelope?",
          explain: "The letters were mostly undated, some postmarks were illegible, and the letters were not all in their own envelopes. The Lord Justice-Clerk, as the Report summarises his charge, said that most of the letters, though not in their own envelopes, were of such a nature that the precise date mattered comparatively little, apart from the letters at the close, whose dates he said were sufficiently ascertained from their contents (p. 293). The Crown's dating rested on the letters' contents as well as the postmarks." },
        { id: "m2", dramatization: true,
          source: REPORT + " - the Inventory of productions and the Post Office comptroller's evidence",
          text: "The letters were found among his things after his death, a great many of them.",
          press: ["They were gathered after he died.", "They run over about two years, from 1855."] },
      ],
    },
  ],
  verdictOptions: [
    { id: "guilty", label: "Guilty", result: "lose", text: "The Crown has proved beyond reasonable doubt that Smith poisoned L'Angelier." },
    { id: "not-proven", label: "Not proven", result: "partial", text: "The jury is not satisfied the Crown proved its case, though it will not say she is innocent. It is an acquittal and she goes free." },
    { id: "not-guilty", label: "Not guilty", result: "win", text: "The jury finds the Crown has failed and returns the plain acquittal. Like not proven, it frees her; the jury does not have to say what really happened." },
  ],
  epilogue: [
    "On the third and last charge in the indictment, the one that concerns L'Angelier's death in March 1857, the jury found NOT PROVEN, by a majority, and the court dismissed Madeleine Smith from the bar. The Report (p. 304) also records not guilty on the first charge, by a majority, and not proven on the second. It gives no vote counts, and this game says nothing more about the earlier charges.",
    "Scots law long had three verdicts: guilty, not guilty and not proven. Both of the last two are acquittals with the same legal effect. Not proven says the Crown did not prove its case; not guilty says more, that the accused did not do it. Sir Walter Scott is reported to have called it 'that bastard verdict'.",
    "Here the jury returned not proven by a majority. Not proven is a verdict a jury can reach when it doubts the Crown's case, without having to declare the accused innocent.",
    "Smith later married George Wardle and died in New York in 1928 (secondary sources). The Scottish Government states that the not proven verdict was abolished for all new criminal trials from 1 January 2026, when the majority needed to convict also moved from a simple majority to at least two-thirds of the 15 jurors.",
    "Whatever you chose, remember what the evidence supported. Doubt is not innocence, and it is not guilt.",
  ],
  // "What really happened" screen. Facts only; sourced below.
  history: {
    framing: "Archived case: Glasgow and Edinburgh, 1857. You and Cass review the real trial record; what follows is a reconstruction.",
    realVerdict: "not-proven",
    headline: "Not proven - 9 July 1857",
    outcome: "On the charge of murdering Pierre Emile L'Angelier, the jury returned not proven, by a majority. On the two earlier charges of administering poison with intent to murder it found not guilty (by a majority) and not proven. Under Scots law both not guilty and not proven are acquittals, and Madeleine Smith left the court a free woman.",
    whatHappened: [
      "The Crown's case was that Smith had bought arsenic and that L'Angelier died of arsenic poisoning. The jury found the charge of murder not proven. L'Angelier's pocket diary, which the Crown tendered for the first and second charges as L'Angelier's own statements of what he did on those days, was ruled inadmissible by a majority of the judges, while her letters to him were read in court.",
      "Under the law of the time, Smith could not be tried again for the same charges. She married George Wardle, later lived in the United States, and died in 1928.",
      "The Scottish Government states that the not proven verdict, long criticised, was abolished for all new criminal trials from 1 January 2026.",
    ],
    sources: [
      "Report of the Trial of Madeleine Smith (1857): the indictment, the judges' opinions excluding L'Angelier's diary (about pp. 166-171, one judge dissenting) and the verdict (p. 304) - https://archive.org/stream/reportoftrialofm00smit/reportoftrialofm00smit_djvu.txt",
      "Madeleine Smith, Wikipedia (secondary; later life only: the diary ruling is not on that page and rests on the Report above) - https://en.wikipedia.org/wiki/Madeleine_Smith",
      "Not proven, Wikipedia (secondary) - https://en.wikipedia.org/wiki/Not_proven",
      "Scottish Government, 'Abolition of not proven verdict' - https://www.gov.scot/news/abolition-of-not-proven-verdict/",
    ],
    // Comic recap. Real people's bubbles are their recorded words (Report pp. 33-34, 72-74).
    comic: [
      { caption: "Glasgow, 23 March 1857. Pierre Emile L'Angelier, a clerk from Jersey, dies of arsenic poisoning.", art: "bg",
        bubble: { speaker: "Jeri", text: "A man died far from home. Let's see what the record really proves." } },
      { caption: "His landlady knew he was courting a lady, but not who she was.", art: "witness:jenkins",
        bubble: { speaker: "His landlady", text: "I did not know who the lady was, or where she lived." } },
      { caption: "His letters revealed a secret romance with Madeleine Smith, an architect's daughter. She had ended it and asked for her letters back.", art: "evidence:envelopes",
        bubble: { speaker: "Cass", text: "So many letters, and hardly a date on any of them. Woof." } },
      { caption: "Chemists' registers showed she had bought arsenic openly, signing her name. In her declaration she explained why.", art: "evidence:declaration",
        bubble: { speaker: "Madeleine Smith", text: "I used it all as a cosmetic, and applied it to my face, neck, and arms." } },
      { caption: "The family's maid told the court she had no reason to think Miss Smith had a meeting that night.", art: "evidence:haggart" },
      { caption: "The judges ruled L'Angelier's pocket diary inadmissible, so the jury never weighed its entries.", art: "jeri",
        bubble: { speaker: "Jeri", text: "Writing in a dead man's diary isn't the same as testimony you can cross-examine." } },
      { caption: "9 July 1857. On the murder charge the jury found not proven, by a majority. Under Scots law it is an acquittal, and she walked free.", art: "bg" },
      { caption: "Smith later married, moved to America, and died in 1928. The Scottish Government says the not proven verdict was abolished in 2026.", art: "cass",
        bubble: { speaker: "Cass", text: "Three verdicts, now two. Cass counts them on her paws." } },
    ],
  },
};
