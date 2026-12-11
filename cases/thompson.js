// CASE (DRAFT): Rex v. Frederick Bywaters and Edith Thompson, Central Criminal Court (Old Bailey), 6-11 December 1922.
// Mr Justice Shearman presided. The Solicitor-General, Sir Thomas Inskip, led for the Crown. Cecil Whiteley KC defended
// Frederick Bywaters; Sir Henry Curtis Bennett KC defended Edith Thompson.
// Role: DEFENSE for Edith Thompson (Jeri with Cass, in the position of Curtis Bennett's team). Jeri and Cass review the
// ARCHIVED case: the courtroom is a reconstruction (Case review / Your way apply as for every historical case).
// Historical facts used: Percy Thompson was stabbed in Belgrave Road, Ilford, about midnight on 3/4 October 1922, walking
// home from the theatre with his wife Edith. Frederick Bywaters admitted the stabbing. Both were convicted of murder on
// 11 December 1922; the Court of Criminal Appeal dismissed both appeals on 21 December 1922; both were hanged on
// 9 January 1923. The Crown's case against Edith Thompson rested on her letters to Bywaters.
// HONESTY NOTE: the game does NOT say Edith Thompson was innocent and does NOT say the letters were "only fantasy" as a
// fact. It shows what the record says, including what cuts against her (she admitted her first statements were untrue,
// to shield Bywaters; the appeal court rejected the "nonsense" reading of the letters). Bywaters admitted the stabbing
// and is never exonerated. Percy Thompson is the victim and is never made a villain.
// SENSITIVITY (docs/CASES_RESEARCH.md 12.4): no execution imagery, no countdown; one sober line for the executions. The
// letters are NOT quoted (no intimate or medical passages); only court testimony is quoted, in short excerpts. No gore:
// the attack stays off-screen and the wounds are never described.
// All spoken dialogue is a DRAMATIZATION built from the published trial report. Statements tagged `dramatization: true`
// put condensed or invented wording in a witness's mouth; where real words are used they are short quotations. Page
// numbers are printed pages of the 1923 book (OCR text, plus or minus one), per docs/CASES_RESEARCH.md section 12.
// Real-person content: stays "draft" until the Historian check and owner sign-off.
import { adult, diagrams, exhibits } from "./thompson-adult.js";   // adult pass: scene, wounds, post-mortem + schematic diagrams + exhibit cards

const C1 = "Filson Young (ed.), Trial of Frederick Bywaters and Edith Thompson, Notable British Trials (Hodge, 1923), https://archive.org/details/in.ernet.dli.2015.126770 (plain-text copy https://archive.org/download/in.ernet.dli.2015.126770/2015.126770.Trial-Of-Frederick-Bywaters-And-Edith-Thompson_djvu.txt; printed pages, plus or minus 1)";
export default {
  id: "thompson-1922",
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "historical",
  dramatization: true,
  minAge: 18,
  contentTopics: ["Violent death", "Autopsy findings", "Execution"],
  contentWarnings: [
    { summary: "Murder: Percy Thompson was stabbed to death in a street in Ilford in 1922, walking home with his wife.",
      record: "Murder: Percy Thompson was stabbed to death in a street in Ilford in 1922, walking home with his wife. The courtroom play keeps the attack off-screen.",
      full: "Murder: Percy Thompson was stabbed to death in a street in Ilford in 1922. The courtroom play keeps the attack off-screen, but the Case file has an adult record: where he lay, the wounds, the post-mortem findings and the knife, in plain clinical words from the 1923 trial report, with schematic diagrams and redacted exhibit cards." },
    "Execution: both people convicted, Edith Thompson and Frederick Bywaters, were hanged on 9 January 1923. This is stated once, factually, with no detail or imagery.",
    "A love affair and a marriage are discussed in court terms. The private letters are summarised, not quoted.",
  ],
  title: "The Letters from Ilford",
  subtitle: "Rex v. Bywaters and Thompson (1922)",
  role: "You are the defence for Edith Thompson, testing whether the Crown has proved that she agreed with Frederick Bywaters that her husband should be killed.",
  maxPenalties: 5,
  intro: [
    "London, December 1922. On the night of 3 October, Percy Thompson was stabbed in Belgrave Road, Ilford, a short walk from his home, as he and his wife Edith came back from the theatre.",
    "Frederick Bywaters, a merchant seaman who had lodged with the Thompsons, admits he struck the blows. Beside him in the dock stands Edith Thompson. No one says she struck Percy. The Crown says her letters to Bywaters incited him, and that the meeting in the road was arranged between them.",
    "Her counsel told the court the letters were the only evidence of murder against her. Press each Crown witness, then present the record that does not fit. Your task is not to prove her innocent. It is to show the jury what the Crown has not proved.",
  ],
  // Comic intro shown before play (renderer: src/comic.js). Real people speak no invented words in bubbles;
  // Jeri and Cass are the game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Ilford, Essex, 1922. A police plan, a bundle of letters and a long argument about what they mean. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "This file is mostly paper. Let's keep sight of the people in it." } },
      { caption: "Percy and Edith Thompson lived at 41 Kensington Gardens, Ilford. Edith worked all day in the City. Frederick Bywaters, a merchant seaman, had known her family for years and had lodged with the couple in 1921.", art: "bg", fx: "archive" },
      { caption: "Edith and Bywaters fell in love. While he was at sea she wrote to him, often and at length. Some letters talk of harming her husband. She later said she wrote them to keep his affection.", art: "evidence:cuttings-list", fx: "archive" },
      { caption: "3 October 1922. Edith met Bywaters for tea at Fuller's. In the evening she and Percy went to the Criterion Theatre, and took the 11.30 train home.", art: "bg", layout: "tall",
        bubble: { speaker: "Cass", text: "An ordinary night out. Cass doesn't like how this one ends." } },
      { caption: "In Belgrave Road, about midnight, Percy Thompson was attacked and killed. Edith ran for help. A neighbour heard a woman cry out.", art: "witness:webber", fx: "zoom" },
      { caption: "Bywaters was arrested and admitted the stabbing. Edith was charged with him. In his chest aboard ship the police found her letters.", art: "witness:hancock", fx: "pan" },
      { caption: "The witnesses: a neighbour; the detective inspector who took the statements; Dr Bernard Spilsbury, the pathologist; and a detective constable, who handled the letters.", art: "witness:spilsbury",
        bubble: { speaker: "Jeri", text: "Nobody says she struck him. So everything turns on what those letters prove." } },
      { caption: "The Old Bailey, December 1922. In the reconstruction, Jeri takes Edith Thompson's defence. Bywaters has his own counsel.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "Not to prove her innocent. To show the jury what the Crown hasn't proved." } },
    ],
    cards: [
      { kind: "accused", name: "Edith Thompson", art: "bg", note: "She worked in the City for a firm of wholesale milliners. Percy Thompson's wife. The Crown says her letters incited the killing." }, // sources disagree on her job: book-keeper (Young, Introduction) vs chief buyer (secondary)
      { kind: "accused", name: "Frederick Bywaters", art: "bg", note: "A merchant seaman. He admits the stabbing and says she knew nothing of it." },
      { kind: "witness", name: "The neighbour", art: "witness:webber", note: "A neighbour in De Vere Gardens. On what he heard just after midnight." },
      { kind: "witness", name: "The detective inspector", art: "witness:inspector", note: "K Division officer who took Edith Thompson's statements at Ilford." },
      { kind: "witness", name: "Dr Bernard Spilsbury", art: "witness:spilsbury", note: "Home Office pathologist. Examined the body after it was exhumed." },
      { kind: "witness", name: "The detective constable", art: "witness:hancock", note: "Detective constable who handled the letters and the newspaper cuttings." },
      { kind: "evidence", name: "The letters", art: "evidence:cuttings-list", note: "Edith's letters to Bywaters, found in his chest aboard ship. Some were read in court; others were not put in." },
      { kind: "evidence", name: "The analyst's findings", art: "evidence:no-trace-found", note: "What the post-mortem and the analysis found, and did not find." },
      { kind: "evidence", name: "The police statements", art: "evidence:statements-circumstances", note: "What Edith Thompson told the police on 4 and 5 October, and how." },
    ],
    // Background facts for the intro beyond the trial book (ages, her job).
    sources: [
      C1 + " - Leading Dates (pp. xxxi-xxxii: Fuller's, the theatre, the arrest, letters found in Bywaters's chest aboard ship); the neighbour p. 19 (De Vere Gardens); Edith Thompson p. 86 (the 11.30 train; 'I was working all day'); the neighbour p. 19 (the Criterion Theatre)",
      C1 + " - the Solicitor-General's opening, p. 9 (Mrs Thompson 'employment with a firm of wholesale milliners in Aldersgate Street, being book-keeper and manageress'; Bywaters a laundry steward who stayed with the Thompsons from June to August 1921); Leading Dates p. xxxii ('Bywaters joins Merchant Service'; 'He returns to live with them as a lodger')",
    ],
    mission: "Jeri and Cass take Edith Thompson's defence in a reconstruction of the 1922 trial. Press each Crown witness and present the record that does not fit: the task is not to prove her innocent, but to show what the Crown has not proved.",
  },
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with the neighbour.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the jury is lost.",
    "Two records start out missing from your list. Cass's Fetch can find them, and she has two tries. Remember: nobody says Edith struck the blow. The question is what the Crown can prove about an agreement.",
  ],
  sources: [
    "Filson Young (ed.), Trial of Frederick Bywaters and Edith Thompson, Notable British Trials, Hodge, 1923 (C1). Item: https://archive.org/details/in.ernet.dli.2015.126770 ; plain-text copy: https://archive.org/download/in.ernet.dli.2015.126770/2015.126770.Trial-Of-Frederick-Bywaters-And-Edith-Thompson_djvu.txt . Used (printed pages, plus or minus one): defence counsel's legal argument (p. 6), the Solicitor-General's opening (pp. 16-17), J. A. H. Laxton (pp. 17-18), Dora Pittard (p. 18), Percy Clevely (pp. 18-19), the neighbour (p. 19), Dr Noel Maudsley and the 3 a.m. sergeant (p. 20), the sergeant who arrived about 1 a.m. (p. 21), the detective constable (p. 34), the divisional detective inspector (pp. 35-41), John Webster (p. 42), Dr Bernard Spilsbury (pp. 43-44), defence counsel at the close of the Crown case (p. 44), Edith Thompson (pp. 86-87), her sister (p. 105), the charge (pp. 152, 155), the verdict (p. 156), the Court of Criminal Appeal (p. 259), the editor's Introduction (pp. xxiii-xxiv) and Leading Dates (pp. xxxi-xxxii).",
    "Cross-check scans of the same book: https://archive.org/details/in.ernet.dli.2015.173661 ; https://archive.org/details/trialoffrederick015894mbp .",
    "René Weis, Criminal Justice: The True Story of Edith Thompson (Hamish Hamilton, 1988; revised Penguin edition 2001): the modern case that her conviction was a miscarriage of justice. Cited for the later debate only; not used for trial facts.",
  ],
  notes: [
    "VERIFIED against the C1 OCR on 2026-11-13 (short quotations): the neighbour, 'Oh, don't; oh, don't,' 'in a most piteous manner', 'I have no doubt whatever that the voice I heard...', 'Don't touch him...', 'almost hysterical' (p. 19); Pittard, 'Somebody flew past' and 'It was quite obvious to you that what she wanted was to get help for her husband?—Yes, I suppose so.' (p. 18); Clevely, she 'ran on in front of us to get back to her husband' (p. 19); Maudsley, 'Why did you not come sooner and save him?' and no indications of a struggle (p. 20); the 3 a.m. sergeant, 'No, I did not notice any one.' (p. 20); the sergeant who arrived about 1 a.m., her clothes consistent with having propped him up (p. 21); the detective constable, 62 letters, 32 exhibits, some 60 cuttings, about ten on cases in the public eye, the cuttings list, the knife in Seymour Gardens, the bottle of aromatic tincture of opium (p. 34); the inspector, 'I did not see anybody about at the time' (p. 35), 'The letters were on the table where we took the statement' and kept from twelve on the 4th to the afternoon of the 5th (pp. 40-41), 'Why did he do it? I did not want him to do it' and 'I knew it was him, although I did not see his face' (p. 41), Bywaters 'Why her? Mrs. Thompson was not aware of my movements' (p. 40); Webster, 'a thing that anybody might properly have in use' (p. 42); Spilsbury, no glass, 'Some time previously, yes', 'no trace, either post-mortem or by analysis, of any poison ever having been given?—No.' (pp. 43-44); defence counsel, '33 other ones on which the prosecution do not rely' (p. 44); the opening, 'practically no traces of any poison' and 'a preconcerted meeting' (p. 17); Edith, the maid from St Ives at Paddington, nothing said about seeing him that night (p. 86), 'I wanted to shield him', 'It is no use your saying he did not do it; he has already told us he has' and the editor's footnote 'considerable contradiction and obscurity' (p. 87); Avis Graydon, 'I will be down to take you to the pictures to-morrow evening' and the maid Ethel Vernon arrived (p. 105); the charge, 'a double-edged weapon' (p. 152) and 'You will not convict her unless you are satisfied that she and he agreed...' (p. 155); verdict, jury out 3.32 to 5.13, both guilty, Bywaters 'Edith Thompson is not guilty' (p. 156); the appeal, 'comparatively little importance whether the appellant was truly reporting... or falsely reporting' (p. 259); Young, the neighbour's evidence shows 'that she tried to prevent it' (p. xxiv); Leading Dates: appeals dismissed 21 December 1922, both hanged 9 January 1923 (p. xxxii).",
    "OFFICER NAMES (UNCERTAIN): the OCR names the inspector who took the statements; Edith in evidence names a detective inspector and says an inspector spoke the words 'he has already told us he has'; the inspector says a superintendent was not present when she saw Bywaters. The game therefore calls the officer 'the divisional detective inspector' and does not name the officers.",
    "LEFT OUT ON PURPOSE: the letters themselves (Appendices I-II) are not quoted, by the sensitivity rule; the judge's remarks on the 'great love' letters and the appeal court's harsh language about her are left to history, not game voice; the evidence of a quarrel in August 1921 (from the defendants' own accounts) is not used; Bywaters's knife and self-defence statements (pp. 38, 53-55) are not used against him; the wounds (Dr Drought, p. 22) are not described. Post-1923 matters: only the 2018 reburial is mentioned (secondary sources, below). The 2022-2023 pardon application and referral to the Criminal Cases Review Commission were found only in a secondary summary and are NOT used.",
    "FRAMING: statements wb3, i3, s3, h3 and h4 are dramatized Crown-side wording, built to sit against the record; they are tagged as such. The help-sought and next-day-plans records include defence evidence (Edith, Avis Graydon) as well as Crown witnesses; the explanations say so.",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass trots back with a theatre programme, half chewed. Lovely evening, wrong evidence! She tries again.",
      "Cass drags in a ship's rope, very proud of herself. Not that! Back she goes.",
    ],
  },
  adult, diagrams, exhibits,   // adult pass (cases/thompson-adult.js)
  evidence: [
    { id: "help-sought", icon: "clock", name: "What she did in the minutes after", desc: "Dora Pittard met Edith 'running hard' towards her; cross-examined: 'It was quite obvious to you that what she wanted was to get help for her husband?—Yes, I suppose so.' (p. 18). Percy Clevely: she 'ran on in front of us to get back to her husband' (p. 19). Dr Maudsley: she asked, 'Why did you not come sooner and save him?' (p. 20). The sergeant who arrived about 1 a.m.: the marks on her clothes were 'quite consistent' with her having held him up against the wall (p. 21). The neighbour: she was 'sobbing and running hard' (p. 19)." },
    { id: "statements-circumstances", icon: "document", name: "How her statements were taken", desc: "The inspector, cross-examined: she was kept at the station from twelve on 4 October until the afternoon of the 5th, and 'The letters were on the table where we took the statement' (pp. 40-41). Edith on oath: Bywaters 'was brought into the C.I.D. room where I was', and before her second statement an inspector said, 'It is no use your saying he did not do it; he has already told us he has.' The editor's footnote: 'considerable contradiction and obscurity as to the exact methods of the police' (C1, p. 87)." },
    { id: "no-trace-found", icon: "document", name: "The post-mortem and the analysis", desc: "Dr Spilsbury, cross-examined, agreed there was 'no trace whatever' of glass, large or powdered, found no scar, and: 'there was no trace, either post-mortem or by analysis, of any poison ever having been given?—No.' (pp. 43-44). The analyst John Webster found only a small trace of morphine; the household's aromatic tincture of opium was 'a thing that anybody might properly have in use' (p. 42). The Crown's own opening said so too (p. 17)." },
    { id: "cuttings-list", icon: "document", name: "The detective constable's list of the cuttings", desc: "The detective constable, cross-examined: 'Altogether I found 62 letters, including telegrams, and of these 32 have been put in as exhibits'; the letters held 'some 60 enclosures', and 'about ten referred to cases which were more or less in the public eye'. His list runs from 'The Poisoned Curate' and 'Poisoned Chocolates' to 'Do Men like Red Haired Women?', 'Does Courtship Cost too Much?' and 'An Ideal Love Letter' (C1, p. 34). Defence counsel told the jury of '33 other ones on which the prosecution do not rely' (p. 44).", locked: true },
    { id: "next-day-plans", icon: "clock", name: "Plans for 4 October", desc: "Edith: 'we had arranged to meet a maid who was coming up from St. Ives, at Paddington station', and nothing was said at Fuller's about seeing Bywaters that night (p. 86). Her sister: leaving that evening Bywaters said, 'I will be down to take you to the pictures to-morrow evening'; the maid did arrive the next day (p. 105). Bywaters, told she would be charged: 'Why her? Mrs. Thompson was not aware of my movements.' (p. 40).", locked: true },
  ],
  witnesses: [
    {
      id: "webber",
      name: "The neighbour",
      role: "Neighbour, 59 De Vere Gardens (Crown)",
      dramatization: true,
      likesDogs: true,
      statements: [
        { id: "wb1", dramatization: true,
          source: C1 + " - the neighbour, p. 19 ('I heard a woman's voice saying, \"Oh, don't; oh, don't,\" in a most piteous manner'); condensed",
          text: "About 12.30 in the morning of 4th October, as I was about to retire to bed, I heard a woman's voice saying, 'Oh, don't; oh, don't,' in a most piteous manner.",
          press: ["On hearing that I went out into the street.", "I have no doubt whatever that the voice I heard was the voice of Mrs. Thompson."] },
        { id: "wb2", dramatization: true,
          source: C1 + " - the neighbour, p. 19 ('Don't touch him, don't touch him, a lady and a gentleman have gone off for a doctor'; 'almost hysterical'); condensed",
          text: "I found a man sitting against the wall, and Mrs Thompson there alone with him. She said, 'Don't touch him, a lady and a gentleman have gone off for a doctor.'",
          press: ["She told the doctor they had come from the Criterion Theatre.", "I should say she was almost hysterical."] },
        { id: "wb3", dramatization: true,
          source: C1 + " - the Crown-side reading of the neighbour's evidence is dramatized; compare the charge, p. 152 ('a double-edged weapon'); Pittard p. 18, Clevely pp. 18-19, Maudsley p. 20, the sergeant who arrived about 1 a.m. p. 21",
          text: "That cry only means she stood there and watched it done. Nothing she did that night was the act of a wife trying to save her husband.",
          press: ["If she said 'Don't', she was looking on.", "I can only tell you what I heard and saw."],
          puppyPress: ["What a good dog. I will be honest with you: I heard a woman cry 'Oh, don't' as if she meant it. What was in her mind, I cannot say."],
          contradictedBy: "help-sought", wrong: "What did the people who met her in the road see her do?",
          explain: "Everyone who met her in the next minutes saw a woman trying to get help: running hard, asking for a doctor, running back to him, asking the doctor why he had not come sooner to save him, her clothes marked from holding him up. The judge called the neighbour's evidence 'a double-edged weapon': if she cried 'don't' as she saw the attack, she was looking on. The book's editor read it the other way, as evidence 'that she tried to prevent it'. Neither reading shows that she had agreed to it beforehand." },
      ],
    },
    {
      id: "inspector",
      name: "The divisional detective inspector",
      role: "K Division police, who took her statements (Crown)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "i1", dramatization: true,
          source: C1 + " - the inspector, p. 35 ('We had no quarrel on the way; we were quite happy together'; 'I did not see anybody about at the time'); the 3 a.m. sergeant, p. 20 ('No, I did not notice any one.'); condensed",
          text: "At 11 a.m. on 4th October I saw Mrs Thompson at her house. She said they had no quarrel on the way and were quite happy together, and that she did not see anybody about at the time.",
          press: ["At three that morning she told the 3 a.m. sergeant, 'No, I did not notice any one.'", "That was not true, and she later said so herself."] },
        { id: "i2", dramatization: true,
          source: C1 + " - the inspector, cross-examination, pp. 40-41 ('Why did he do it? I did not want him to do it'; 'I knew it was him, although I did not see his face'); Bywaters, p. 40",
          text: "On the 5th, after her long statement, she saw Bywaters at the station. She said, 'Why did he do it? I did not want him to do it,' and then that she must tell the truth.",
          press: ["She then said she knew it was him, although she did not see his face.", "When I told Bywaters both would be charged, he said, 'Why her? Mrs. Thompson was not aware of my movements.'"] },
        { id: "i3", dramatization: true,
          source: C1 + " - the claim is dramatized Crown-side wording; compare the inspector's own cross-examination, pp. 40-41, and Edith Thompson, p. 87",
          text: "Her statements were given freely. Nothing was put in front of her, and nothing was said to her about Bywaters before she spoke.",
          press: ["She was cautioned properly.", "I took the second statement myself."],
          contradictedBy: "statements-circumstances", wrong: "Where was she, for how long, and what lay on the table while she spoke?",
          explain: "By his own account she was kept at the station from noon on the 4th to the afternoon of the 5th, and her letters were on the table while she made her statement. She said on oath that Bywaters was brought into the room where she was, and that she was told 'he has already told us he has'. The editor wrote of 'considerable contradiction and obscurity' about the police methods. Be fair: she admitted her first accounts were untrue, to shield Bywaters. That lie matters, but lying to protect him is not proof that she planned his crime." },
      ],
    },
    {
      id: "spilsbury",
      name: "Dr Bernard Spilsbury",
      role: "Home Office pathologist (Crown)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "s1", dramatization: true,
          source: C1 + " - Spilsbury, p. 43 ('I found no indication of the presence of glass either in large pieces or in powdered particles'); Webster, p. 42",
          text: "After the body was exhumed I examined it. I found no indication of the presence of glass either in large pieces or in powdered particles.",
          press: ["I made a very careful examination of the appendix.", "The analyst found a small trace of morphine."] },
        { id: "s2", dramatization: true,
          source: C1 + " - Spilsbury, p. 43 ('Is the negative result of your examination consistent with glass having been administered?—Some time previously, yes.')",
          text: "Is the negative result of my examination consistent with glass having been given? Some time previously, yes.",
          press: ["Glass in large pieces could pass through without leaving any signs behind.", "Some poisons would leave no traces at any time."] },
        { id: "s3", dramatization: true,
          source: C1 + " - the claim is dramatized Crown-side wording; compare Spilsbury, cross-examination, p. 44, Webster, p. 42, and the Solicitor-General's opening, p. 17",
          text: "The letters speak of glass and poison, and the body bears them out. What she wrote, she did.",
          press: ["The letters name several poisons.", "My findings speak for themselves."],
          contradictedBy: "no-trace-found", wrong: "Under cross-examination, what did he say the body showed?",
          explain: "Cross-examined, Spilsbury agreed there was no trace of glass, no scar, and no trace 'of any poison ever having been given', apart from a little morphine, which the analyst linked to an ordinary household remedy. The Crown's own opening said the same. So the body does not bear the letters out. Be honest about the limit: Spilsbury also said a negative result was consistent with glass given 'some time previously', so this cannot prove the letters false. And the appeal court later held it was of little importance whether she was truly or falsely reporting." },
      ],
    },
    {
      id: "hancock",
      name: "The detective constable",
      role: "Detective constable who handled the letters (Crown)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "h1", dramatization: true,
          source: C1 + " - the detective constable, p. 34 (letters received from an inspector and copied; 62 letters, 32 exhibits; the knife in Seymour Gardens); condensed",
          text: "I received a number of letters from [an inspector], which I examined and had copied. Altogether there were 62 letters, including telegrams, and 32 have been put in as exhibits.",
          press: ["There were newspaper cuttings in some of the letters.", "On 9th October I found a knife in a drain in Seymour Gardens, about 250 yards from Kensington Gardens."] },
        { id: "h2", dramatization: true,
          source: C1 + " - the detective constable, p. 34 (exhibit 61, 'Aromatic tincture of opium'); condensed",
          text: "I searched the house at 41 Kensington Gardens and found a bottle labelled 'Aromatic tincture of opium' in a small drawer in the bedroom. I gave it to the analyst.",
          press: ["It is exhibit 61.", "The analyst can tell you what was in it."] },
        { id: "h3", dramatization: true,
          source: C1 + " - the claim is dramatized Crown-side wording; compare the detective constable's own cross-examination and list of cuttings, p. 34",
          text: "The cuttings she sent him were about poisonings and deaths. That is what they were for.",
          press: ["She cut them out and put them in her letters.", "Read the headlines yourself."],
          contradictedBy: "cuttings-list", wrong: "What did his own list of the cuttings show? Cass may be able to find it with Fetch.",
          explain: "The detective constable's own list shows some 60 cuttings, of which about ten concerned cases in the public eye. Some were about poison, and the jury heard that. But the same list includes 'Do Men like Red Haired Women?', 'Does Courtship Cost too Much?' and 'An Ideal Love Letter'. The cuttings show what she read and sent on. They do not show an agreement to kill, and 33 letters were not relied on by the Crown at all." },
        { id: "h4", dramatization: true,
          source: C1 + " - dramatized from the Solicitor-General's opening, p. 17 ('a preconcerted meeting between Mrs. Thompson and Bywaters at the place'); Leading Dates (Fuller's, 3 October)",
          text: "The letters and that last tea at Fuller's show it plainly: the meeting in Belgrave Road that night was arranged between them.",
          press: ["They left Fuller's together at a quarter past five.", "He knew which way they would walk home."],
          contradictedBy: "next-day-plans", wrong: "What had the people involved arranged for the next day? Cass may be able to find it with Fetch.",
          explain: "The Thompsons had arranged to meet a new maid at Paddington the next day, and she did arrive. That same evening Bywaters told Edith's sister he would take her to the pictures the next night. Edith said nothing was said at Fuller's about meeting that night, and Bywaters said at once that 'Mrs. Thompson was not aware of my movements.' These are her own, her sister's and his accounts, not proof that she knew nothing. But they sit badly with a meeting planned between them for that night." },
      ],
    },
  ],
  verdictOptions: [
    { id: "not-proved", label: "The Crown has not proved an agreement to murder", result: "win", text: "You do not pretend the letters are nothing: some talk of harming her husband, and she lied to the police at first to shield Bywaters. But the judge told the jury they must be satisfied 'that she and he agreed that this man should be murdered'. The body showed no glass and no poison; the cuttings were mixed reading; the next day's plans pointed elsewhere; the statements were taken in obscure circumstances; and in the road she ran for help. Bywaters, who struck the blows, said from the first that she knew nothing of it. That is the argument that matches reasonable doubt. The real jury was not persuaded: on 11 December 1922 it found both prisoners guilty." },
    { id: "fantasy", label: "The letters were only fantasy", result: "partial", text: "You tell the jury the letters were melodrama, written to keep his love, and the medical evidence backs you: nothing in the body bears them out. But on its own this argument is weak in law: the Court of Criminal Appeal held that it was 'of comparatively little importance' whether she was truly or falsely reporting, because the question was incitement. You also leave her first statements and the meeting unexplained. The real jury convicted her." },
    { id: "guilty", label: "Concede: the letters prove she incited it", result: "lose", text: "You tell the jury the letters show incitement. That is the Crown's case, made for it. The real jury did find Edith Thompson guilty, and she was sentenced to death. The doubts you set aside, about the body, the cuttings, the statements and the plans for the next day, were the heart of her defence." },
  ],
  epilogue: [
    "On 11 December 1922, after about an hour and three-quarters out (3.32 to 5.13 pm), the real jury found Frederick Bywaters and Edith Thompson both guilty of the murder of Percy Thompson. Bywaters told the court, 'Edith Thompson is not guilty.' She said, 'I am not guilty.'",
    "The Court of Criminal Appeal dismissed both appeals on 21 December 1922, holding that the letters were evidence of incitement whether or not what she wrote was true. Both were hanged on 9 January 1923.",
    "The case has been argued over ever since. The book's editor, Filson Young, thought too little had been made of the neighbour's evidence at the trial; the scholar René Weis later argued that her conviction was a miscarriage of justice. This game does not claim that she was innocent or that she was guilty. It asks what the Crown had to prove, and what the jury heard.",
  ],
  // "What really happened" screen. Facts only; sourced below.
  history: {
    framing: "Archived case: Ilford and London, 1922. You and Cass review the real trial record; what follows is a reconstruction.",
    realVerdict: "guilty",
    headline: "Frederick Bywaters and Edith Thompson guilty - 11 December 1922",
    outcome: "After a trial at the Old Bailey in December 1922, the jury found Frederick Bywaters and Edith Thompson both guilty of the murder of Percy Thompson. The trial judge sentenced them to death.",
    whatHappened: [
      "The Court of Criminal Appeal dismissed both appeals on 21 December 1922. It held that the letters were evidence of a long incitement, and that it mattered little whether she was truly or falsely reporting what she had done.",
      "No reprieve was granted. Frederick Bywaters and Edith Thompson were hanged on 9 January 1923, he at Pentonville and she at Holloway.",
      "Some later writers have argued that Edith Thompson was convicted for her letters and her affair rather than for any part in the killing; René Weis made that case at length in 'Criminal Justice' (1988). In November 2018 her remains were reburied in her parents' grave at the City of London Cemetery, as her mother had wished.",
      "Percy Thompson, who was killed walking home from the theatre with his wife, is the person at the centre of this case.",
    ],
    sources: [
      "Filson Young (ed.), Trial of Frederick Bywaters and Edith Thompson, Notable British Trials, 1923: the verdict (p. 156), the appeal judgment (p. 259), and Leading Dates (appeals dismissed 21 December 1922; hanged at Pentonville and Holloway, 9 January 1923; pp. xxxi-xxxii) - https://archive.org/details/in.ernet.dli.2015.126770",
      "René Weis, Criminal Justice: The True Story of Edith Thompson (Hamish Hamilton, 1988); reviewed in The Spectator, 13 August 1988 - https://archive.spectator.co.uk/article/13th-august-1988/31/conspiracy-to-murder",
      "Reburial, November 2018 (secondary): Edith Thompson and Frederick Bywaters, Wikipedia - https://en.wikipedia.org/wiki/Edith_Thompson_and_Frederick_Bywaters ; Newham Recorder, 'Remains of Edith Thompson, hanged for murder of her husband, to be reburied in family grave' - https://www.newhamrecorder.co.uk/lifestyle/remains-of-edith-thompson-to-be-reburied-at-city-of-3197874 ; Caitlin Davies, 'Edith Thompson Reburial' - https://www.caitlindavies.co.uk/edith-thompson-reburial/",
    ],
    // Comic recap. Real people's bubbles are their recorded words (C1: the neighbour p. 19, the charge p. 155, Bywaters p. 156).
    comic: [
      { caption: "Ilford, 3 October 1922. Percy and Edith Thompson walk home from the station after an evening at the theatre.", art: "bg",
        bubble: { speaker: "Jeri", text: "Percy Thompson first. He never reached his front door." } },
      { caption: "In Belgrave Road, about midnight, Percy Thompson is attacked and killed. A neighbour hears a woman cry out.", art: "witness:webber",
        bubble: { speaker: "The neighbour", text: "I heard a woman's voice saying, \"Oh, don't; oh, don't.\"" } },
      { caption: "Edith runs for help. Frederick Bywaters, the man she loves, is arrested and admits the stabbing.", art: "evidence:help-sought" },
      { caption: "At first Edith tells the police she saw no one. At the station, after seeing Bywaters, she names him.", art: "evidence:statements-circumstances" },
      { caption: "Her letters to Bywaters are found in his chest aboard ship. Some talk of glass and poison. The post-mortem finds no trace of either.", art: "evidence:no-trace-found",
        bubble: { speaker: "Cass", text: "No trace at all? Cass's nose would have found something." } },
      { caption: "The judge tells the jury what they must be sure of before they convict her.", art: "bg",
        bubble: { speaker: "The trial judge", text: "You will not convict her unless you are satisfied that she and he agreed that this man should be murdered." } },
      { caption: "11 December 1922. Both are found guilty. Bywaters speaks up for her at once.", art: "establish",
        bubble: { speaker: "Frederick Bywaters", text: "Edith Thompson is not guilty." } },
      { caption: "The appeals fail. Both are hanged on 9 January 1923. The argument over her letters has never ended.", art: "jeri" },
    ],
  },
};
