// MAYBRICK, ADULT PASS (version 2, draft). Imported by cases/maybrick.js as `adult`, `diagrams` and `exhibits`.
// Source of every fact: docs/ADULT_RESEARCH_maybrick_full.md section 2, rows rated A or B only, all from the printed
// trial report: H. B. Irving (ed.), Trial of Mrs. Maybrick, Notable British Trials (Hodge, 1912), "T" below. Every quotation in this
// file was re-confirmed as a substring of the archive.org OCR text (whitespace, quote marks and line-break hyphens normalised)
// by the W8-D verify script; page numbers are the research file's "about" pages (OCR page lines, plus or minus 1).
// NOT used: any row rated C; the "1/50 grain at the inquest" figure and "Tidy recalculated" (both corrected away in section 3 of the
// research file); the Maybrick "diary" and any Jack the Ripper material (not part of the trial record); the OCR-damaged Statement by the
// Accused beyond two short verified fragments; any figure whose OCR digits are uncertain (the judge's "'076", Carter's "2-5ths",
// the 72-or-76 liver figure). Decimal points are often lost in the OCR, so quantities are given in the witnesses' own words
// ("about the one-hundredth of a grain") wherever possible.
// NAMES RULE (docs/AGENT_BRIEF.md): the household staff, the chemists who sold fly-papers and the lay witnesses are private people who
// were never charged; they appear by role only. Doctors, analysts, counsel and the judge, who gave evidence in a professional capacity
// or presided, are named. The other man in the correspondence is not named.
// The unreconciled quantities: three witnesses' sums (87 to 91, 82 or 83, 88 or 92 thousandths) are quoted separately and are NOT combined.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = witnesses or sides differ (the text says who). `rating` is the research file's grade.
const T = "Trial of Mrs. Maybrick (Irving, Notable British Trials, 1912)";
const HS = "the Home Secretary's announcement as printed in the 1912 trial volume";
export const adult = {
  heading: "the trial record of the illness, the post-mortem and the analysts' evidence",
  remembrance: "James Maybrick was, in the words of the editor of the 1912 trial volume, \"a Liverpool cotton broker\" who died at his home, Battlecrease House, Aigburth, on Saturday 11 May 1889. Counsel told the jury he was about forty-nine or fifty years old and lived there with his wife, two children and four servants. The judge summarised that his last attendance at the office was on Friday morning, 3 May, and the firm's bookkeeper said that on the day of the Wirral races he came in about half past ten and was not looking well. Everything below is what the 1889 trial record says, in the words of the witnesses, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. Florence Maybrick was convicted of the murder of her husband and sentenced to death on 7 August 1889; on 22 August 1889 the sentence was commuted to penal servitude for life, and she was released on 25 January 1904 after fifteen years. She was never acquitted. Whether arsenic caused the death was DISPUTED at the trial by qualified witnesses on both sides, and the quantities they quote are not reconciled in the record. Points on which witnesses, counsel or the judge disagree are marked DISPUTED, with who says what.",
  sections: [
    { id: "outcome", title: "The verdict and what followed", passages: [
      { id: "verdict", tag: "RECORD", graphic: false, rating: "A",
        source: T + ", Verdict (the Clerk of Arraigns; the prisoner)", page: "347",
        summary: "The jury found her guilty of the murder of her husband.",
        record: "The jury retired \"to consider the verdict at eighteen minutes past three\". The Clerk of Arraigns put the question: \"And do you find the prisoner guilty of the murder of James Maybrick or not guilty?\" The jury found her guilty, and the Clerk told her \"you have been found guilty of wilful murder\". Asked why sentence should not be passed, she said: \"Although I have been found guilty, with the exception of my intimacy with\" another man, \"I am not guilty of this crime.\"",
        full: "The jury retired \"to consider the verdict at eighteen minutes past three\" by the transcript's clock. The editor of the 1912 volume gave a different length for their absence (\"nearly three-quarters of an hour\"); the record does not reconcile the two. The Clerk of Arraigns put the question: \"And do you find the prisoner guilty of the murder of James Maybrick or not guilty?\" The jury found her guilty, and the Clerk told her \"you have been found guilty of wilful murder\". Asked why sentence should not be passed, she said: \"Although I have been found guilty, with the exception of my intimacy with\" another man, \"I am not guilty of this crime.\"" },
      { id: "sentence", tag: "RECORD", graphic: false, rating: "A",
        source: T + ", The Sentence (the trial judge)", page: "348",
        summary: "The trial judge sentenced her to death, on 7 August 1889.",
        record: "The trial judge told her \"the law leaves to me no discretion, and I must pass on you the sentence of the law\", and passed sentence of death: \"that you be there hanged by the neck until you are dead\". To her he said \"I am no further able to treat you as being innocent\". The editor of the 1912 volume wrote that the judge sentenced her \"without expressing any concurrence in the verdict\".",
        full: "The trial judge told her \"the law leaves to me no discretion, and I must pass on you the sentence of the law\", and passed sentence of death on 7 August 1889: \"that you be there hanged by the neck until you are dead\". To her he said \"I am no further able to treat you as being innocent\". The editor of the 1912 volume wrote that the judge sentenced her \"without expressing any concurrence in the verdict\"." },
      { id: "commutation", tag: "DISPUTED", graphic: false, rating: "B",
        source: T + ", Introduction by the editor H. B. Irving (the editor's words and " + HS + ")", page: "5; 22",
        summary: "On 22 August 1889 the sentence was commuted to penal servitude for life. She was released in 1904.",
        record: "The editor wrote: \"On the 22nd of August this sentence was commuted by the Home Secretary to one of penal servitude for life.\" She \"was released on the 25th of January, 1904\", after fifteen years. She was never acquitted. In " + HS + ", the sentence was respited and commuted, and gave as the reason that \"although the evidence leads clearly to the conclusion that the prisoner administered and attempted to administer arsenic to her husband with intent to murder, yet it does not wholly exclude a reasonable doubt whether his death was in fact caused by the administration of arsenic\".",
        full: "The editor wrote: \"On the 22nd of August this sentence was commuted by the Home Secretary to one of penal servitude for life.\" She \"was released on the 25th of January, 1904\", after fifteen years. She was never acquitted. The editor adds that \"The gallows had already been erected in Walton jail\" when the decision came. In " + HS + ", the sentence was respited and commuted, and gave as the reason that \"although the evidence leads clearly to the conclusion that the prisoner administered and attempted to administer arsenic to her husband with intent to murder, yet it does not wholly exclude a reasonable doubt whether his death was in fact caused by the administration of arsenic\". That is the editor's reproduction of a Home Office document, not a finding of a court: there was no court of appeal." },
    ] },
    { id: "illness", title: "The illness, as the doctors testified", passages: [
      { id: "carter-first-visit", tag: "RECORD", graphic: false, rating: "A",
        source: T + ", Dr William Carter (2 August)", page: "133-135",
        summary: "Dr Carter first saw him on Tuesday 7 May and thought it acute dyspepsia.",
        record: "Dr Carter, who saw him first on Tuesday 7 May, said: \"I concluded that deceased was suffering from acute dyspepsia, resulting from indiscretion of food, or drink, or both.\" The throat was \"acutely inflamed, very dry, and red\". On 9 May \"tenesmus of a very distressing character had set in\". On Saturday 11 May \"the patient was weaker, he having been delirious the previous night\". Dr Carter added: \"It was too late then to do anything for the protection of the patient.\"",
        full: "Dr Carter, who saw him first on Tuesday 7 May, said: \"I concluded that deceased was suffering from acute dyspepsia, resulting from indiscretion of food, or drink, or both.\" The throat was \"acutely inflamed, very dry, and red\". On 9 May \"tenesmus of a very distressing character had set in\". On Saturday 11 May \"the patient was weaker, he having been delirious the previous night\". On the days between, his mind was clear: \"He was never in the slightest degree delirious.\" Dr Carter added: \"It was too late then to do anything for the protection of the patient.\"" },
      { id: "stevenson-early", tag: "RECORD", graphic: false, rating: "A",
        source: T + ", Dr Thomas Stevenson (3 August)", page: "176-177",
        summary: "The Crown's analyst said the early symptoms alone would not have pointed to arsenic.",
        record: "Dr Thomas Stevenson, the Home Office analyst, said that had the patient recovered he \"should not have been able to say that it was caused by arsenical poisoning\", that numbness \"would not have excited suspicion in my mind of arsenical poisoning\", and of sciatica: \"I could not say that it was distinctive of arsenic.\"" },
      { id: "defence-theory", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", defence counsel, opening for the defence (counsel's argument, not evidence)", page: "193",
        summary: "The defence argued for gastro-enteritis from the day of the Wirral races.",
        record: "Defence counsel argued that the illness began \"probably beginning from the day of the Wirral races, the 27th April\" and pointed to \"the complete absence of any mention of\" diarrhoea by the doctor \"earlier than Thursday, the 9th May\". That is counsel's argument, not evidence." },
    ] },
    { id: "postmortem", title: "The post-mortem of 13 May 1889", passages: [
      { id: "humphreys-findings", tag: "RECORD", graphic: true, rating: "A",
        source: T + ", Dr Richard Humphreys (1 August)", page: "117-118",
        summary: "Dr Humphreys described the findings of the post-mortem: the tongue, the throat, the stomach and the intestines.",
        record: "Dr Humphreys said \"There were present Dr. Carter, Dr. Barron, and myself, and [the superintendent].\" \"We found that the tongue was black.\" In the larynx was \"a little ulcer, about the size of a pin head\". The stomach held \"some five or six ounces of a brownish fluid\", and under its lining were \"small ecchymoses or blood spots\". There were \"about three inches of red inflammation, and this appearance continued down for about three feet in the intestines\". \"The liver seemed natural, and the kidneys were natural.\" The spleen was \"of a kind of mahogany colour\", and \"the heart itself was found to be covered with fat\".",
        full: "Dr Humphreys said \"There were present Dr. Carter, Dr. Barron, and myself, and [the superintendent].\" \"We found that the tongue was black.\" In the larynx was \"a little ulcer, about the size of a pin head\". The stomach held \"some five or six ounces of a brownish fluid\", and under its lining were \"small ecchymoses or blood spots effused under the lining of the stomach\". There were \"about three inches of red inflammation, and this appearance continued down for about three feet in the intestines\". \"The liver seemed natural, and the kidneys were natural.\" The spleen was \"of a kind of mahogany colour\", and \"the heart itself was found to be covered with fat\"." },
      { id: "humphreys-cause", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Richard Humphreys, examination in chief", page: "118",
        summary: "Dr Humphreys first gave the cause of death as arsenic, then qualified it.",
        record: "Asked the cause of death, Dr Humphreys first answered: \"Arsenic. Arsenical poisoning.\" He then qualified it: before the analysis, \"I could only say that it was due to some irritant poison, most probably arsenic, but I should not like to swear that it was.\"" },
      { id: "barron-cause", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Alexander Barron (2 August; cross-examined)", page: "143-145",
        summary: "Dr Barron found acute inflammation of the stomach and could not tell it from gastro-enteritis.",
        record: "Dr Barron said \"I came to the conclusion that death was due to acute inflammation of the stomach, probably caused by some irritant poison.\" Cross-examined, asked whether he could tell impure-food gastro-enteritis from arsenical poisoning, he answered \"I should not be able to do so myself.\" He agreed with Dr Carter \"that it never arises idiopathically\", and, asked about blood spots in his notes: \"No, I have no mention of such on my notes.\"" },
      { id: "carter-cause", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr William Carter", page: "136-137",
        summary: "Dr Carter said the cause of death was mainly the stomach inflammation, and after the analysis had no doubt of arsenic.",
        record: "Dr Carter gave the cause of death as \"Mainly the stomach inflammation, as indicating that which caused death.\" After Davies's evidence, he said \"I have heard the evidence given by Mr. Davies, I have no doubt whatever that arsenical poisoning was the cause of death\", and that \"gastritis does not exist as a natural disease\". He judged \"that the fatal dose had been given on Friday, the 3rd\", the day of the last attendance at the office." },
    ] },
    { id: "analysis", title: "The analysis: what each witness said was found", passages: [
      { id: "davies-organs", tag: "RECORD", graphic: true, rating: "A",
        source: T + ", Mr Edward Davies, the Liverpool analyst (2 August)", page: "148-152",
        summary: "The first analyst found arsenic in the liver and intestines but not the stomach.",
        record: "Mr Davies said: \"The stomach, no arsenic; the liver, arsenic distinctly.\" \"I did not detect arsenic in the spleen, but I did detect it in the intestines.\" \"I analysed the pelvic bone, but could not detect any arsenic\". For the kidney, \"I estimated the amount at about 1-100th part of a grain.\" For six ounces of the liver he gave a figure which, for the whole liver, \"would be equal to about one-eighth of a grain. This was a minimum quantity.\" He explained that the liver was difficult to purify \"owing to the presence of a large quantity of bismuth\", and that the bismuth the dead man had been taking contained arsenic: \"I found no arsenic in these.\"",
        full: "Mr Davies said: \"The stomach, no arsenic; the liver, arsenic distinctly.\" \"I did not detect arsenic in the spleen, but I did detect it in the intestines.\" \"I analysed the pelvic bone, but could not detect any arsenic\". For the kidney, \"I estimated the amount at about 1-100th part of a grain.\" For six ounces of the liver he gave a figure which, for the whole liver, \"would be equal to about one-eighth of a grain. This was a minimum quantity.\" He explained that the liver was difficult to purify \"owing to the presence of a large quantity of bismuth\", and said of the bismuth the dead man had been taking: \"I found no arsenic in these.\"" },
      { id: "stevenson-organs", tag: "DISPUTED", graphic: true, rating: "A",
        source: T + ", Dr Thomas Stevenson (3 August)", page: "173-174",
        summary: "The second analyst found no arsenic in the stomach contents or tissue, some in the intestines and liver, and extrapolated.",
        record: "Dr Stevenson said \"I received eleven vessels, of which I examined and analysed five only.\" He \"found no arsenic in two ounces of the fluid\" from the stomach and \"could not detect any arsenic or other poison\" in one ounce of its tissue. \"The spleen had liquidated by decomposition, and I could not find it.\" From eight ounces of the intestines he obtained metallic arsenic of \"about the one-hundredth of a grain\", and from that \"there would probably be one-eleventh part of a grain of white arsenic\" in the whole intestines. For the liver he gave \"about one-third of a grain\" for the whole. His conclusion was that \"the body at the time of death probably contained a fatal dose of arsenic\". The figures for the whole organs are his extrapolations from small samples, which the defence attacked.",
        full: "Dr Stevenson said \"I received eleven vessels, of which I examined and analysed five only.\" He \"found no arsenic in two ounces of the fluid\" from the stomach and \"could not detect any arsenic or other poison\" in one ounce of its tissue. \"The spleen had liquidated by decomposition, and I could not find it.\" From eight ounces of the intestines he obtained metallic arsenic of \"about the one-hundredth of a grain\", and from that \"there would probably be one-eleventh part of a grain of white arsenic\" in the whole intestines. Of the kidney, \"sufficient was not obtained from one ounce to admit of accurate weighing\". For the liver he gave \"about one-third of a grain\" for the whole. His conclusion was that \"the body at the time of death probably contained a fatal dose of arsenic\". He added that \"The liver is the chief organ one finds it in in cases of arsenic poisoning\". The figures for the whole organs are his extrapolations from small samples, which the defence attacked." },
      { id: "cross-sums", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Stevenson cross-examined; Dr Tidy; counsel's question to Dr Paul (figures as the plain-text copy of the 1912 volume reads; printed pages not checked)", page: "187; 210; 224",
        summary: "In cross-examination the small amounts actually weighed were added up in front of three different witnesses. The record does not give one agreed figure.",
        record: "Each witness's own words, not combined. Put to Dr Stevenson, the sum was \"87- to 91-1000th parts of a grain\", and he answered \"Yes, from the small fraction of viscera operated upon.\" Dr Tidy, for the defence, said \"together it comes to 82 or 83 thousandths\". Counsel put to Dr Paul \"88-1000ths or 92-1000ths\" and asked him to explain to the jury what that quantity would represent. These figures are not reconciled with each other in the record, and the game states no single total of arsenic found.",
        full: "Each witness's own words, not combined. Put to Dr Stevenson, the sum was \"87- to 91-1000th parts of a grain\", and he answered \"Yes, from the small fraction of viscera operated upon.\" Dr Tidy, for the defence, said \"together it comes to 82 or 83 thousandths\". Counsel put to Dr Paul \"88-1000ths or 92-1000ths\" and asked him to explain to the jury what that quantity would represent; Dr Paul said \"A thousandth of a grain would be, I suppose, barely visible.\" These figures are not reconciled with each other in the record, and the game states no single total of arsenic found. In cross-examination Dr Stevenson also agreed he had not tried the heart or lungs: \"Did you try in the heart or lungs\" and he answered no." },
      { id: "time-and-persistence", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Stevenson; Dr Barron; Dr Frank Thomas Paul (cross-examined)", page: "179; 144; 225",
        summary: "How long arsenic could remain in a body was itself argued.",
        record: "Dr Stevenson said \"as a rule the whole of the poison is removed\" and of an earlier supply: \"I do not think it could have remained a year in any sensible quantity.\" Dr Barron said arsenic \"has been found seven months after administration\", and Dr Paul called seven months \"the longest case in my reading\". Dr Tidy said \"it has a power of accumulating in the liver\". The witnesses disagreed." },
    ] },
    { id: "cause", title: "The disputed question: did arsenic cause the death?", passages: [
      { id: "crown-doctors", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Thomas Stevenson (examination and cross-examination)", page: "174; 183; 181",
        summary: "Dr Stevenson was certain, but said the diagnosis rested on finding the arsenic.",
        record: "Dr Stevenson said \"I have no doubt that this man died from the effects of arsenic.\" In cross-examination he agreed that no symptom was distinctive: \"the diagnostic thing is finding the arsenic\". Asked about his own experience, he said \"I do not know of any case where I assisted at the post-mortem, knew the circumstances, and made the analysis.\"" },
      { id: "defence-doctors", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Charles Meymott Tidy (3 to 5 August); Dr Rawdon Macnamara (cross-examined); Dr Frank Thomas Paul", page: "211-212; 218; 222",
        summary: "Three defence doctors said gastro-enteritis, not arsenic.",
        record: "Dr Tidy said the cause was \"gastro-enteritis of some kind or another, but that the symptoms of the post-mortem distinctly point away from arsenic\", and that, advising in life, \"I should have said it was undoubtedly not arsenical poisoning.\" Asked in cross-examination to suggest what the irritant was, he could not. Dr Macnamara said \"enteritis, not connected with arsenical poisoning\". Dr Paul said the symptoms \"agree with cases of gastro-enteritis pure and simple.\"" },
      { id: "fatal-dose", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr Thomas Stevenson; Dr Frank Thomas Paul; Dr Charles Meymott Tidy", page: "176; 222; 209-210",
        summary: "What is a fatal dose was disputed: two grains or thereabouts, against not less than three.",
        record: "Asked what a fatal dose was, Dr Stevenson said \"Two grains or thereabouts.\" Dr Paul said \"Certainly not less than three grains.\" Dr Paul also said of Dr Stevenson's reading that the body probably held a fatal dose: \"I do not think it was a justifiable assumption.\" Dr Tidy said the multiplying of a sample by the weight of an organ \"is certainly not an assumption to my mind which is accurate in any way\", and that the quantity found did not prove criminal administration: \"No, and I may give you two cases to prove it.\"" },
      { id: "judge-on-medicine", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", the trial judge, summing up", page: "299; 304",
        summary: "The judge told the jury the doctors disagreed, and called medicine a science of some conjecture.",
        record: "In his summing up the trial judge said: \"Some said death was caused by arsenic, and others said it was not by arsenic\". He named \"Dr. Tidy on the one hand and Dr. Stevenson on the other\" as the two skilled opposing witnesses, and said of the science \"it is a science based upon more or less conjecture\"." },
    ] },
    { id: "habit", title: "The husband's own arsenic, as testified", passages: [
      { id: "habit-physician", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Dr A. R. Hopper (31 July; cross-examined)", page: "59-60",
        summary: "His own physician said he was given to dosing himself, and said he had never prescribed arsenic for him.",
        record: "Dr Hopper said of James Maybrick: \"Was he a man given to dosing himself?\" \"Yes, he was.\" He added \"I never prescribed arsenic for him in any shape or form\", and that Maybrick \"told me that he knew it as an anti-periodic\"." },
      { id: "habit-memphis", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", a Memphis witness for the defence (3 August)", page: "196-197",
        summary: "A witness from Memphis said that years earlier, in Virginia, he took arsenic for malarial fever.",
        record: "A Memphis witness for the defence said that in Norfolk, Virginia, Maybrick \"took arsenic and strychnine for that\" fever, \"for about three months with these prescriptions of arsenic\", and that he \"complained of numbness in his hands and limbs\". This is the defence's evidence of a long habit; the record does not settle how long it lasted." },
      { id: "habit-poole-pillbox", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", a Liverpool acquaintance (5 August); the dead man's brother, recalled (5 August)", page: "229",
        summary: "A Liverpool witness said Maybrick told him in 1889 that he took poisonous medicines, and his brother found a pill box.",
        record: "A Liverpool acquaintance said that in April 1889 Maybrick \"blurted out\" that he took \"poisonous medicines\". The dead man's brother, recalled, said \"I found the pill box a week or two after my brother died\", a box brought from Norfolk, Virginia. Both are defence-side evidence of the dead man's own habit." },
      { id: "habit-judge", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", the trial judge, summing up", page: "302-304",
        summary: "The judge said the habit might explain the arsenic found, but called some of the argument remote.",
        record: "The trial judge said of the 1877 arsenic that \"that ground would be so very remote that I do not think any reasonable man could purposely put it before a jury\". Of a chemist's evidence he said the visits ceased \"eighteen months before his death\". And of the habit he said \"it tends to explain what is certainly the strongest part of the case for the Crown, namely, that arsenic was found in\" the body. The jury were left to weigh it." },
    ] },
    { id: "papers-and-juice", title: "The fly-papers and the meat juice", passages: [
      { id: "flypapers-bought", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", a chemist at Cressington (31 July); a chemist at Aigburth (31 July)", page: "78-80",
        summary: "Two chemists testified that fly-papers were bought in April; they differed on when.",
        record: "A chemist at Cressington testified: \"On the 29th April last she came to my shop for a lotion and purchased two dozen fly-papers, which cost one shilling.\" He \"found each paper to contain from one to two and a half grains of arsenic\", and said he never sold fly-papers \"for the purpose of making cosmetics\". A chemist at Aigburth fixed a dozen as \"not earlier than the 15th nor later than the 25th of April\". The two dates are DISPUTED between the witnesses." },
      { id: "flypapers-found", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", the children's nurse (1 August); Dr Thomas Stevenson", page: "89; 176",
        summary: "The nurse said she found fly-papers in a basin in the bedroom; Mr Davies said arsenic soaks out in cold water.",
        record: "The children's nurse said: \"I lifted the plate and saw a basin containing some fly-papers\", and that \"there were not any flies giving trouble\". Dr Stevenson said of the arsenic in fly-papers that \"it is readily extracted from them by simply soaking them in cold water\", and Mr Davies said \"three-quarters of a grain of arsenic had dissolved in that time from one paper\" after an hour's soaking. Another chemist said \"There is an impression among ladies that it is good for the complexion.\" The judge told the jury the evidence of cosmetic use \"is very insufficient\"." },
      { id: "meat-juice", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", Mr Edward Davies; Dr William Carter; Dr Thomas Stevenson", page: "148; 135-136; 174",
        summary: "A bottle of meat juice, given to Mr Davies on 11 May, held arsenic.",
        record: "Mr Davies said \"Dr. Carter came to me, and gave me a bottle of Valentine's meat juice\", and \"I found in the quantity of meat juice which had been brought to me originally half a grain of arsenic.\" Another bottle \"was free from arsenic\". Dr Carter said a test on the Friday evening found \"a marked deposit on the copper foil\", that \"Nothing was done in regard to the discovery made by the test\" on the Saturday, and \"I thought probably that it had been introduced in solution\". Who introduced it is DISPUTED in the record." },
      { id: "statement-fragments", tag: "DISPUTED", graphic: false, rating: "A",
        source: T + ", the prisoner's Statement by the Accused (5 August), unsworn; two fragments only, the printed text being damaged in the scan; the judge's remark that she could not be sworn", page: "196; 230",
        summary: "Her own account was unsworn, so it was not tested by cross-examination.",
        record: "The prisoner made a Statement by the Accused, which was not sworn. In the passages that read clearly she said \"I added a considerable quantity of water\" to the meat juice after the bottle was upset, and that her husband \"implored me then to give him this powder\". The trial judge said \"She can't unfortunately, be sworn, nor can she be questioned about it\". The rest of the statement is not given here because the scan of its text is too damaged to quote safely." },
    ] },
  ],
};

// No schematic diagrams: the record gives no positions or plans, only the findings in words.
export const diagrams = {
  note: "No diagram is drawn for this case: the trial record gives the medical findings in words and does not give a plan of the bedroom or the position of the body, so nothing is invented.",
  items: [],
};

// Redacted exhibit cards. Letters are the game's own labels: the exhibit numbers of the trial were not read from the text.
export const exhibits = [
  { id: "A", kind: "object", title: "The bottle of meat juice", location: "Given to Mr Davies on 11 May", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: T + ", Mr Edward Davies; Dr William Carter", page: "148; 135-136",
      summary: "A bottle of meat juice that Mr Davies found held arsenic.",
      record: "Mr Davies said Dr Carter \"gave me a bottle of Valentine's meat juice\" and that \"I found in the quantity of meat juice which had been brought to me originally half a grain of arsenic.\" Another sample \"was free from arsenic\".",
      full: "Mr Davies said Dr Carter \"gave me a bottle of Valentine's meat juice\" and that \"I found in the quantity of meat juice which had been brought to me originally half a grain of arsenic.\" Another sample \"was free from arsenic\". Dr Carter said \"I thought probably that it had been introduced in solution\" and that \"Nothing was done in regard to the discovery made by the test\" on the Saturday. Who introduced it, and when, is DISPUTED in the record." } },
  { id: "B", kind: "object", title: "The fly-papers", location: "Described by a chemist and Mr Davies", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: T + ", a chemist at Cressington; Dr Thomas Stevenson; Mr Edward Davies", page: "78; 176; 152",
      summary: "Fly-papers, bought in April, that Mr Davies said give up their arsenic in water.",
      record: "A chemist said he \"found each paper to contain from one to two and a half grains of arsenic\". Dr Stevenson said it \"is readily extracted from them by simply soaking them in cold water\".",
      full: "A chemist said he \"found each paper to contain from one to two and a half grains of arsenic\". Dr Stevenson said it \"is readily extracted from them by simply soaking them in cold water\", and Mr Davies said \"three-quarters of a grain of arsenic had dissolved in that time from one paper\". What the papers were bought and used for is DISPUTED in the record." } },
  { id: "C", kind: "document", title: "The analysts' evidence of the organs", location: "Two analysts, 2 and 3 August", notReproduced: true,
    description: { tag: "DISPUTED", graphic: true, source: T + ", Mr Edward Davies; Dr Thomas Stevenson", page: "148-152; 173-174",
      summary: "Two analysts' findings on the liver, intestines and stomach. They disagree on the stomach contents and on what the figures meant.",
      record: "Mr Davies: \"The stomach, no arsenic; the liver, arsenic distinctly.\" Dr Stevenson found \"no arsenic in two ounces of the fluid\" from the stomach and, for the whole intestines, \"there would probably be one-eleventh part of a grain of white arsenic\".",
      full: "Mr Davies: \"The stomach, no arsenic; the liver, arsenic distinctly.\" For the whole liver he gave \"about one-eighth of a grain. This was a minimum quantity.\" Dr Stevenson found \"no arsenic in two ounces of the fluid\" from the stomach and, for the whole intestines, \"there would probably be one-eleventh part of a grain of white arsenic\". Dr Tidy for the defence said such multiplying \"is certainly not an assumption to my mind which is accurate in any way\". The record gives no single total." } },
];
