// SEDDON, ADULT PASS (version 2, draft). Imported by cases/seddon.js as `adult`, `diagrams` and `exhibits`.
// Source of every fact: docs/ADULT_RESEARCH_maybrick_seddon.md section 2, only rows rated A (official Old Bailey transcript,
// Proceedings t19120227-48, read as Project Gutenberg Australia ebook 1400151h) or B. The transcript text carries no printed
// page numbers, so `page` names the trial day and the witness section.
// NOT used (GARBLED or C or unread): Dr Willcox's liver and muscle figures, his normal-hair figure, the stomach and
// intestine fractions (printed forms vary), the multiplying factors, and the flypaper arsenic quantities (partly garbled);
// the Masonic appeal row (B, left out by the case's sensitivity rule); the defence experts' own evidence and the summing
// up (not read). Police officers appear by generic title only (names rule); the two medical experts and the chemist are
// named as in the case.
// No floor plan or body diagram: the record lists a floor plan as exhibit 27 but gives no layout, and nothing in this case
// has a wound or a body position in the record. `diagrams.items` is therefore empty on purpose.
// tag RECORD = stated in the cited source; DISPUTED = sources or sides differ (the text says who gave which account).
export const adult = {
  remembrance: "Eliza Mary Barrow died at 63 Tollington Park, London, on 14 September 1911, aged 49. Remember her as a person. A doctor who had treated her called her \"a business-like woman\" who \"seemed to have her wits about her\". The ten-year-old boy who lived with her, Ernest Grant, called her \"Chicky\" and told the court: \"She was always an affectionate and loving woman to me.\" Everything below is what the 1912 trial record says, in the words of the witnesses, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. Frederick Seddon was convicted of murder at the Old Bailey on 14 March 1912 and hanged on 18 April 1912 (that date is in the Table of Dates of Filson Young's 1914 book, p. xxx; the transcript ends at the sentence). Margaret Seddon, tried with him, was found not guilty and was acquitted: nothing here says she did anything. Accounts the record disputes are marked DISPUTED, with each side named.",
  sections: [
    { id: "household", title: "The household and the care she had", passages: [
      { id: "prior-doctors", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of Miss Barrow's two earlier doctors", page: "Old Bailey transcript, 12-13 March 1912 (the doctors who treated her before September 1911)",
        summary: "Two doctors had treated Miss Barrow before her last illness.",
        record: "A doctor first saw her in November 1910 for congestion of the liver and did not see her again after 30 August 1911. An earlier doctor, who attended her from October 1904 to February 1910, treated gastro-enteritis that he said was brought about by alcohol, and bronchitis." },
      { id: "who-cared", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of the servant, of Frederick Seddon's father and of the boy Ernest Grant, and Frederick Seddon's statement", page: "Old Bailey transcript, the servant's, Frederick Seddon's father's and Ernest Grant's evidence; Seddon's final statement",
        summary: "The record gives different people's accounts of who looked after her in her room.",
        record: "The servant said she never cooked for Miss Barrow or went into her room, that the food was prepared upstairs by Mrs Seddon, and that she never saw Mather's flypapers in the house. Frederick Seddon's father said he thought he had seen some in the house, about August, but was not certain. The boy Ernest Grant said Mrs Seddon attended throughout and gave the medicine. Frederick Seddon's statement said he was never alone in her room from 1 September to the death. Margaret Seddon was acquitted.",
        full: "The servant said she never cooked for Miss Barrow or went into her room, that the food was prepared upstairs by Mrs Seddon, and that she never saw Mather's flypapers in the house. Frederick Seddon's father said he thought he had seen some in the house, about August, but was not certain. The boy Ernest Grant said Mrs Seddon attended throughout and gave the medicine, and that the only flypaper he saw was a sticky one at Southend. Frederick Seddon's statement said he was never alone in her room from 1 September to the death, and disputed the judge's remark that his wife left him alone with her during the making of the will. Margaret Seddon was acquitted." },
      { id: "money-will", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of Frederick Seddon and his statement", page: "Old Bailey transcript, Seddon's evidence and final statement",
        summary: "The Crown pointed to Miss Barrow's money as a motive. Seddon said it was never traced to him.",
        record: "A bank clerk said Miss Barrow's deposit account, opened in 1887, was closed on 19 June 1911. Seddon said he never had possession of her cashbox and did not see it again until after her death. The will is dated 11 September 1911. The motive is the Crown's inference. Seddon's statement said the prosecution never traced the money to him." },
    ] },
    { id: "illness", title: "The illness and the death", passages: [
      { id: "illness-course", tag: "RECORD", graphic: true, rating: "A",
        source: "Old Bailey transcript, evidence of the doctor who attended her on 2 and 13 September, and Frederick Seddon's account", page: "Old Bailey transcript, the attending doctor's evidence and Seddon's evidence",
        summary: "Miss Barrow fell ill at the start of September 1911 and died on 14 September.",
        record: "The attending doctor was called on 2 September 1911 and found diarrhoea and sickness; he prescribed bismuth and morphia. On 13 September she was weaker, with sickness and diarrhoea again, and he thought her in some danger but not critical. Seddon said his wife told him on 1 September that Miss Barrow had a bilious attack.",
        full: "The attending doctor was called on 2 September 1911 and found diarrhoea and sickness; he prescribed bismuth and morphia. On 13 September she was weaker, with sickness and diarrhoea again, and he thought her in some danger but not critical. Seddon said his wife told him on 1 September that Miss Barrow had a bilious attack. On the last night Ernest Grant said she was sick, sat on the floor and said \"I am going\"." },
      { id: "death-time", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript (the attending doctor, Ernest Grant, Seddon); Filson Young (ed.), Trial of the Seddons (1914), pp. 91-92 (for the certificate)", page: "Old Bailey transcript, the attending doctor's, Ernest Grant's and Seddon's evidence; the 1914 book, pp. 91-92",
        summary: "She died early on the morning of 14 September 1911.",
        record: "She died at about 6 a.m. on 14 September 1911 (Seddon said about 6.15 to 6.20). The attending doctor certified \"epidemic diarrhoea and exhaustion\", with a duration of ten days; he later admitted a miscalculation. He agreed he had not seen the body after death. Seddon said the boy called for \"Chickie\" several times and that he stood at the door smoking.",
        full: "She died at about 6 a.m. on 14 September 1911 (Seddon said about 6.15 to 6.20). The attending doctor certified \"epidemic diarrhoea and exhaustion\", with a duration of ten days; he later admitted a miscalculation. Asked whether he had seen the body after death, he agreed that he had not (\"As I understand, you had not seen the body after death?—No.\"). Seddon said the boy Ernie called for \"Chickie\" several times and that he stood at the door smoking. The record we read does not say more about her last minutes." },
      { id: "no-arsenic-medicine", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of the attending doctor and Dr Willcox", page: "Old Bailey transcript, the attending doctor's evidence; Dr Willcox's evidence",
        summary: "The doctor said the medicines he gave were not the source of the arsenic.",
        record: "The attending doctor said there was no arsenic in anything he prescribed. He said carbonate of bismuth can carry a trace of arsenic as an adulterant. Dr Willcox said bismuth carbonate contains about one part in a million and that \"at least 2 cwt.\" of it would be needed to supply two grains of arsenic." },
      { id: "diagnosis-conflict", tag: "DISPUTED", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of Dr Spilsbury", page: "Old Bailey transcript, Dr Spilsbury's evidence",
        summary: "Whether the illness looked like arsenic poisoning or like ordinary diarrhoea is a matter of opinion.",
        record: "Dr Spilsbury said a doctor who did not suspect arsenic would probably diagnose epidemic diarrhoea, and that the symptoms the attending doctor described were also consistent with acute arsenical poisoning. The two readings were set against each other at trial." },
    ] },
    { id: "postmortem", title: "Burial, exhumation and the post-mortem", passages: [
      { id: "burial", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of the cemetery registrar and the undertaker", page: "Old Bailey transcript, the registrar's and the undertaker's evidence",
        summary: "She was buried on 16 September 1911 in a common grave.",
        record: "She was buried on 16 September 1911 in grave No. 19,453, Section Q, a common grave. The undertaker said Seddon called on him on 14 September and wanted the funeral to be an inexpensive one." },
      { id: "exhumation", tag: "DISPUTED", graphic: false, rating: "A/B",
        source: "Old Bailey transcript, cemetery registrar's evidence; Filson Young (ed.), Trial of the Seddons (1914), Table of Dates p. xxx", page: "Old Bailey transcript, the registrar's evidence; the 1914 book, Table of Dates p. xxx",
        summary: "The body was exhumed in November 1911. The date differs between sources.",
        record: "The coroner's order is dated 11 November 1911. The trial transcript gives the exhumation as 14 November (the registrar), while the Attorney-General's opening and the closing speech give 15 November, as does the editor's Table of Dates. This is not reconciled here. The body was reburied on 22 December 1911." },
      { id: "pm-findings", tag: "RECORD", graphic: true, rating: "A",
        source: "Old Bailey transcript, evidence of Dr Spilsbury (post-mortem, November 1911)", page: "Old Bailey transcript, Dr Spilsbury's evidence",
        summary: "The post-mortem found no disease that explained the death. The stomach and intestines showed changes.",
        record: "Dr Spilsbury found no organ disease enough to explain death, apart from the stomach and intestines. The stomach was a little dilated, with a black substance on its inner surface, and the upper small intestine was reddened. The body was unusually well preserved, which he linked to arsenic.",
        full: "Dr Spilsbury found no organ disease enough to explain death, apart from the stomach and intestines. The stomach was a little dilated, with a black substance on its inner surface, and the upper small intestine was reddened. The body was unusually well preserved, which he linked to arsenic. His opinion was death from acute arsenical poisoning from one or more large doses. He said \"Two grains in one dose might be sufficient to kill an adult person\", and that about three-quarters of a grain found in the stomach and intestines suggested more had been taken, since vomiting would have expelled some." },
      { id: "analysis-total", tag: "RECORD", graphic: true, rating: "A",
        source: "Old Bailey transcript, evidence of Dr Willcox (examination 15 November 1911; further samples 29 November)", page: "Old Bailey transcript, Dr Willcox's evidence",
        summary: "Dr Willcox found arsenic in the organs.",
        record: "Dr Willcox found arsenic in the stomach, intestines, liver and muscle, traces in hair and nails, and the \"minutest trace\" in bone. He put the total in the body, leaving out hair, bone and skin, at \"2.01 grains\", and said up to five grains might have been taken within three days of death. He used the Marsh test, with control tests on sheep's liver.",
        full: "Dr Willcox was present at the post-mortem on 15 November 1911, and made a further examination on 29 November, removing hair, muscle and nails. He found arsenic in the stomach, intestines, liver and muscle, traces in hair and nails, and the \"minutest trace\" in bone. He put the total in the body, leaving out hair, bone and skin, at \"2.01 grains\", and said up to five grains might have been taken within three days of death. He used the Marsh test, with control tests on sheep's liver. His answers on when the fatal dose was taken varied between \"within three days\", \"probably two\" and \"within two days\". Figures for individual organs are not given here because the transcript text we have is garbled for some of them." },
      { id: "alcohol", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, Dr Willcox recalled, 12 March 1912", page: "Old Bailey transcript, Dr Willcox recalled (12 March)",
        summary: "He found no sign that she was a heavy drinker.",
        record: "Dr Willcox said: \"I found no indication of chronic alcoholic indulgence.\"" },
    ] },
    { id: "disputes", title: "What the two sides argued", passages: [
      { id: "acute-chronic", tag: "DISPUTED", graphic: false, rating: "A",
        source: "Old Bailey transcript, Dr Spilsbury and Dr Willcox for the Crown; defence counsel's cross-examination for the defence", page: "Old Bailey transcript, Dr Spilsbury's and Dr Willcox's evidence and cross-examination",
        summary: "The Crown said one large dose; the defence argued repeated small doses over time.",
        record: "The Crown's medical witness said she died of acute poisoning from one or more large doses. The defence argued chronic dosing, with symptoms nobody suspected, and called the Marsh test \"qualitative, not a quantitative, test\". The defence's own experts were not read for this record." },
      { id: "hair-arsenic", tag: "DISPUTED", graphic: false, rating: "A",
        source: "Old Bailey transcript, Dr Willcox recalled, 12 March 1912", page: "Old Bailey transcript, Dr Willcox recalled (12 March)",
        summary: "What the arsenic in her hair showed was disputed.",
        record: "Dr Willcox gave the hair figures as 1/80 milligramme at the end nearer the scalp and 1/300 milligramme at the far end. Recalled, he said hair soaked in blood-stained fluid absorbs arsenic, so the arsenic at the tip could have come after death; otherwise such levels \"might be indicative of arsenic taking over a period of time\". The defence used the hair to argue chronic dosing." },
      { id: "flypaper-purchase", tag: "DISPUTED", graphic: false, rating: "A",
        source: "Old Bailey transcript, evidence of the chemist Walter Thorley and a police inspector", page: "Old Bailey transcript, the chemist's evidence; the inspector's evidence",
        summary: "A chemist said a girl bought arsenical flypapers on 26 August 1911. Who she was is disputed.",
        record: "The chemist said he sold a 3d. packet of six Mather's Arsenical Flypapers to a girl on 26 August 1911. He identified Margaret Seddon at an identification on 2 February 1912; he had seen her picture in the illustrated papers but said he refused to identify her from it. He sold 16 packets in August and kept no record of the packets sold or the people he sold them to. A police inspector gave \"August 20\" in one passage. The defence objected to the particulars of the purchase being given, because nothing connected the girl with the prisoners. The judge said that once it was proved she lived in the house it was clearly evidence, but that being the prisoners' daughter was not enough; the servant then said Margaret slept in the house every night, and the chemist was recalled. Margaret Seddon was acquitted.",
        full: "The chemist said he sold a 3d. packet of six Mather's Arsenical Flypapers to a girl on 26 August 1911. He identified Margaret Seddon at an identification on 2 February 1912; he had seen her picture in the illustrated papers but said he refused to identify her from it. He sold 16 packets in August and kept no record of the packets sold or the people he sold them to. A police inspector gave \"August 20\" in one passage, so the date is also in question. The defence objected to the particulars of the purchase being given, because nothing connected the girl with the prisoners. The judge said that once it was proved she lived in the house it was clearly evidence, but that being the prisoners' daughter was not enough; the servant then said Margaret slept in the house every night, and the chemist was recalled. Margaret Seddon was acquitted. The identification is the chemist's account, and the defence did not accept it." },
      { id: "seddon-denial", tag: "RECORD", graphic: false, rating: "A",
        source: "Old Bailey transcript, Frederick Seddon's statement before sentence, 14 March 1912; Filson Young (ed.), Trial of the Seddons (1914), Table of Dates p. xxx (for the hanging date only)", page: "Old Bailey transcript, the end of the trial (14 March); the 1914 book, Table of Dates p. xxx",
        summary: "Frederick Seddon denied the charge. He was convicted and sentenced to death.",
        record: "Asked before sentence if he had anything to say, Seddon said that Miss Barrow called out \"I am dying\" at about twelve o'clock, and that there was \"a possibility that the woman had taken a dose of arsenic\". He ended: \"I am not guilty of the crime for which I stand committed.\" The verdict on 14 March 1912 was guilty for him and not guilty for Margaret Seddon, and the sentence was death. The Table of Dates in the 1914 book (p. xxx) gives the hanging as 18 April 1912; the transcript ends at the sentence." },
    ] },
  ],
};

// No diagram: the record lists a floor plan (exhibit 27) but states no layout or dimensions, and records no wound or body
// position. A drawing would be invention, so none is made (docs/CONTENT_POLICY.md: any detail not in the record is OUT).
export const diagrams = { note: "No schematic diagram for this case: the record gives no layout or position facts.", items: [] };

// Redacted exhibit cards (src/exhibit.js). Numbers come from the exhibit list in the Old Bailey transcript (rating A).
export const exhibits = [
  { id: "136", kind: "packet", title: "Packet of arsenical flypapers", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: "Old Bailey transcript, exhibit list; the chemist's evidence", page: "Old Bailey transcript, exhibit list and the chemist's evidence",
      summary: "The exhibit list names a flypaper packet.",
      record: "The exhibit list names a flypaper packet as exhibit 136. The chemist described a 3d. packet of six Mather's Arsenical Flypapers sold on 26 August 1911; the record we read does not say which packet exhibit 136 was.",
      full: "The exhibit list names a flypaper packet as exhibit 136. The chemist described a 3d. packet of six Mather's Arsenical Flypapers sold on 26 August 1911, \"similar to this\". The servant said she never saw Mather's flypapers in the house. The record we read does not say which packet exhibit 136 was." } },
  { id: "135", kind: "envelope", title: "Envelope of hair", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: "Old Bailey transcript, exhibit list; Dr Willcox recalled, 12 March 1912", page: "Old Bailey transcript, exhibit list and Dr Willcox recalled (12 March)",
      summary: "An envelope of hair. The record does not say whose hair or which sample.",
      record: "A detective-sergeant said he took an envelope containing some hair, exhibit 135, which he had received from a chief inspector, to Dr Willcox on 11 December. The record we read does not say whose hair it was or whether Dr Willcox's hair figures (1/80 and 1/300 milligramme) came from this sample. The defence used hair figures to argue chronic dosing; Dr Willcox said arsenic at the tip could have come after death." } },
  { id: "31", kind: "document", title: "Miss Barrow's will", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: "Old Bailey transcript, exhibit list; Frederick Seddon's evidence and statement", page: "Old Bailey transcript, exhibit list and Seddon's evidence",
      summary: "The exhibit list names Miss Barrow's will.",
      record: "The exhibit list names the will as exhibit 31. A witness said he signed it on 11 September 1911 and saw Miss Barrow sign it. The Crown treated the money as a motive; Seddon's statement said the prosecution never traced the money to him." } },
];
