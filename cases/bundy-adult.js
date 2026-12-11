// BUNDY (THE CHI OMEGA TRIAL), ADULT PASS (version 2, thin, draft). ONE shared file, imported by all three role files
// (cases/bundy-prosecutor.js, -defence.js, -investigator.js) as `adult` and `exhibits`, the same way cases/bundy-common.js
// flows. State of Florida v. Bundy, tried in Dade County (Miami), June-July 1979; the Chi Omega counts ONLY.
// Source of every fact: docs/ADULT_RESEARCH_bundy.md, rows rated A (the Florida Supreme Court opinion, 455 So. 2d 330), plus
// B rows marked B (a party's brief, or a secondary text). Every quotation was re-checked as a substring of the raw text, re-fetched
// in W15-A from the FSU docket (verify script and table in the commit body): "OP" = the slip opinion (slip page = PDF page);
// INI / ANS = the defendant's initial brief and the State's answer brief, No. 57,772 (PDF page given).
// NOT in this file, by owner instruction and the research's DO NOT QUOTE flags: anything about Kimberly Leach or her trial (the owner
// has not decided whether it is a case); where on a body any mark was; the cause-of-death sentence and every pathologist
// summary; the pantyhose (the briefs disagree and it is injury-adjacent); the weapon's description of injuries; the court's
// heinous-atrocious-cruel recount; the 1975 Utah items (ruled inadmissible); the hypnotist's questions and the man the hypnotist
// was asking about; the survivors' names and any marriage name; the eyewitness's name; the dentists' and the officers' names; the
// defendant's own statements; any media nickname. The two women who died are named once, as the opinion names them (the research
// marks naming them safe, and their remembrance cards already exist); the three women who were attacked and lived are NOT named
// (owner question 3 in the research is still open); ages are not given (no primary row gives them).
// No body diagram and no scene diagram: neither opinion gives a position of any person, object or mark.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = sources differ (the text says who). `rating` = the research file's grade.
const OP = "Bundy v. State, 455 So. 2d 330 (Fla. 1984), No. 57,772, slip opinion of 21 June 1984";
const INI = "Appellant's Initial Brief, No. 57,772 (a party's brief, not a finding)";
const ANS = "State's Answer Brief, No. 57,772 (a party's brief, not a finding)";
const WIKI = "Wikipedia, the article on the defendant (secondary source; en.wikipedia.org, plain text via the MediaWiki API)";

export const adult = {
  heading: "the trial record: identification, the bite-mark evidence and the sentence",
  remembrance: "Margaret Bowman and Lisa Levy died at the Chi Omega house on 15 January 1978. Three other women were attacked that night and survived. All five were university students, as the court records. This section is about how the case against the man charged was tried, not about them, and it does not describe how they were hurt. Their cards stay at the start of the case file.",
  notice: "This section is the record of how the Chi Omega counts were tried, in the court's own wording, or a party's brief where it says so. It covers where the trial was held, the eyewitness identification, the bite-mark comparison evidence and the argument over it, the gap between the two attacks, and the sentence. It does not describe the scene or any injury, says nothing about where on a body any mark was, and shows no images and no diagram. Where sources disagree the passage is tagged DISPUTED and says who says what. The defendant is called the defendant; no official, witness or expert is named.",
  sections: [
    { id: "venue", title: "Where the trial was held", passages: [
      { id: "venue", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 1; 11; 35; " + ANS + ", PDF p. 15", page: "1; 11; 35; 15",
        summary: "The attacks were in Tallahassee. The trial was held in Dade County (Miami) after the defence asked for the trial to be moved.",
        record: "The court places the first attack at a sorority house \"in Tallahassee\". It then records where the trial happened: \"The venue was changed in direct response to appellant's own request.\" The opinion's caption names the trial court's circuit: \"Venue in the Eleventh Judicial Circuit, in and for Dade County\". The trial was not held in Tallahassee.",
        full: "The court places the first attack at a sorority house \"in Tallahassee\". It then records where the trial happened: \"The venue was changed in direct response to appellant's own request.\" The opinion's caption names the trial court's circuit: \"Venue in the Eleventh Judicial Circuit, in and for Dade County\". The court also says that \"certain crucial pretrial hearings on suppression of evidence were held in Dade County after the jury had been selected and sequestered\", and that by asking for the change the defendant \"waived his right to be tried in Leon County.\" The State's brief puts the jury selection in the city: \"The jury selection commenced in Miami, Florida\". The trial was not held in Tallahassee." },
    ] },
    { id: "counts", title: "The counts and the two attacks", passages: [
      { id: "counts", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 1", page: "1",
        summary: "The court states who died, that three more women were attacked, the counts, and that the sentences for the two murders were death.",
        record: "The court says an intruder entered the sorority house \"in Tallahassee\" in the early morning of Sunday, 15 January 1978. Of the women there: \"Margaret Bowman and Lisa Levy were killed\". Another attack followed on another woman nearby, and \"All five women were university students.\" The appeal was from convictions on \"two counts of first-degree murder, three counts of attempted first-degree murder, and two counts of burglary.\" The court adds: \"For the two crimes of first-degree murder the trial judge imposed sentences of death.\"" },
      { id: "interval", tag: "DISPUTED", graphic: false, rating: "A/B",
        source: OP + ", slip op. at 1; 22; " + ANS + ", PDF p. 52; " + INI + ", PDF p. 96", page: "1; 22; 52; 96",
        summary: "The sources do not agree on how long after the first attack the second one came. Figures given: about an hour, a couple of hours, 45 minutes, at least an hour.",
        record: "The record gives the gap between the two attacks in different ways, and this record does not choose one. The court's opening facts say \"Within approximately an hour of the attacks in the Chi Omega house, an intruder entered another home nearby\". Its ruling on trying the counts together says the crimes happened \"within the space of a couple of hours\". The State's brief says \"Forty-five minutes later\". The defendant's brief says the second attack was \"at least an hour later in time\". All of these are as printed." },
      { id: "distance", tag: "DISPUTED", graphic: false, rating: "A/B",
        source: OP + ", slip op. at 4; 22; " + ANS + ", PDF p. 53; " + INI + ", PDF p. 46", page: "4; 22; 53; 46",
        summary: "The sources describe the distance between the two houses three different ways: a few blocks, eight blocks, two miles.",
        record: "The distance is also given in different ways, and this record does not choose one. The court says \"another attack was taking place only a few blocks away\" and \"within a few blocks of each other\". The State's brief says the second house \"was approximately eight blocks from the Chi Omega House (about two miles)\". The defendant's brief says the second house was \"two miles\" from the sorority house." },
    ] },
    { id: "identification", title: "The eyewitness identification", passages: [
      { id: "principal", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 2; 5", page: "2; 5",
        summary: "The court names two principal items of evidence: an eyewitness identification, and a bite-mark comparison.",
        record: "The court describes the State's two principal items of evidence as \"the identification testimony of a resident of the Chi Omega sorority house who briefly saw\" a man in the house, and \"expert analysis of teeth marks left by the perpetrator\" and \"comparison of the marks with the teeth of appellant.\" At trial the eyewitness pointed to the defendant \"as the man she saw in the sorority house.\"" },
      { id: "first-description", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 3; 4", page: "3; 4",
        summary: "A woman who lived at the house saw a man leaving at about 3 a.m. and described him that night, first to her roommate and then to an officer.",
        record: "The court records that she saw a man at the front door who \"was in the process of leaving the house\" and that she \"was able to look at him for several seconds before he left.\" She told her roommate that the man \"wore light-colored pants, a dark jacket, and a skiing cap, had a protruding nose, and carried a large stick with cloth tied around it.\" An officer testified that she described \"young white male, cleanshaven, with a dark complexion, about five feet, eight inches tall\". She was able to describe him; the three women who were attacked \"could not describe their attacker.\"" },
      { id: "hypnosis", tag: "DISPUTED", graphic: false, rating: "A",
        source: OP + ", slip op. at 5; 12; 18; 19", page: "5; 12; 18; 19",
        summary: "A week later police hypnotised the eyewitness. The defence said the session was suggestive. The court held it went to weight, not admissibility.",
        record: "The court says the sketches made from her first description \"were admitted into evidence\". About a week later she was hypnotised: she \"was placed under hypnosis on January 23, 1978, about one week after the incident.\" The court reports that \"the defense expert pointed out numerous instances of suggestiveness on the part of the hypnotist.\" At trial, \"the defense declined to use its expert, choosing instead to simply play the tape of the hypnosis session for the jury.\" The court's holding: \"the fact that the hypnosis took place was a matter relating only to the weight of the testimony and not to its admissibility.\"" },
      { id: "photo-array", tag: "DISPUTED", graphic: false, rating: "A/B",
        source: OP + ", slip op. at 5; 19; 20; " + INI + ", PDF p. 43", page: "5; 19; 20; 43",
        summary: "In April 1978 she picked the defendant's photograph from an array. The defence said the array and her earlier newspaper pictures made it suggestive. The court said it was not impermissibly suggestive.",
        record: "The court says that in April 1978 an investigator went \"to conduct a photographic identification array procedure\" and that \"At this time, appellant was in custody.\" She selected the defendant's photograph. The defence argued the procedure was suggestive, in part because the officer was \"asking her to select the photograph of the person that resembled the suspect\" and because she may have seen the defendant's pictures in a newspaper first. The court recorded her answer on the newspapers: they \"had no effect on her because they were not profiles.\" The defendant's brief adds a recorded call of 14 March 1978 in which an officer is quoted saying \"that is what is called a tainted line-up\" (the court's opinion does not mention the call). The court held the array was not impermissibly suggestive." },
      { id: "reliability", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 21", page: "21",
        summary: "The trial court found that the eyewitness was not a casual observer.",
        record: "On whether her identification was reliable, the court quotes the trial court's finding: \"The witness in the Court's opinion was not a casual observer.\"" },
    ] },
    { id: "bitemark", title: "The bite-mark evidence", passages: [
      { id: "bitemark-evidence", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 2; 7; 29", page: "2; 7; 29",
        summary: "Two forensic dentists for the State compared the marks with the defendant's teeth. Dental experts for both sides testified at a hearing.",
        record: "The court states: \"Another forensic dentist came to the same conclusion using computer-enhanced photographs of the bite marks.\" It records both State experts' reasoning: \"Both experts explained that because of the wide variation in the characteristics of human teeth, individuals are highly unique so that the technique of bite mark comparison can provide identification of a high degree of reliability.\" And of the pretrial hearing: \"Dental experts for the state and the defense testified at the motion hearing.\" The exhibit itself is never shown or described here." },
      { id: "bitemark-dispute", tag: "DISPUTED", graphic: false, rating: "B",
        source: INI + ", PDF p. 34; 118; 120; " + ANS + ", PDF p. 87", page: "34; 118; 120; 87",
        summary: "The defendant's brief says no standards for this kind of comparison existed. The State's brief says even a defence expert could not exclude the defendant. These are the parties' arguments.",
        record: "These are the parties' arguments, not findings. The defendant's brief says: \"Every expert who testified regarding bitemark analysis testified that no standards have been articulated for bitemark identification\". It also says one defence expert thought \"the situation presented was so incongruous that something was wrong\". The State's brief answers that the defence expert, \"while indicating that his own tests were inconclusive\", admitted \"that the bite mark evidence in this case was consistent with Appellant's bite\". The defendant's brief lists the State experts' wording at trial as \"Within a reasonable degree of dental certainty\"." },
      { id: "bitemark-ruling", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 29; 31", page: "29; 31",
        summary: "The defence said the technique's reliability and standards were not shown. The trial court and the Florida Supreme Court rejected that.",
        record: "The court states the defence argument: \"Appellant contends that the bite mark comparison evidence and expert testimony should not have been admitted into evidence because it was not shown that the comparison techniques were reliable and that accepted standards of comparison were used.\" The trial court's finding, as quoted: \"The trial court found that the science of odontology, which is based on the discovery that the characteristics of individual human dentition are highly unique, is generally recognized by scientists in the relevant fields\". The Supreme Court held: \"All facets of appellant's argument on the bite mark evidence are without merit.\" Later scientific reviews of this method are summarised in the case file's evidence list and are not repeated here." },
    ] },
    { id: "outcome", title: "The sentence, the appeal and the outcome", passages: [
      { id: "sentence", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 31; 33", page: "31; 33",
        summary: "No mitigating circumstances were found and two death sentences were imposed. The Florida Supreme Court affirmed in June 1984.",
        record: "The court records: \"Concluding that there were no mitigating circumstances, the trial court imposed two separate death sentences in accordance with the jury's recommendations.\" The defence had called witnesses who said he \"could be rehabilitated and live a useful life.\" The opinion, dated 21 June 1984, concludes: \"The judgments of conviction and sentences of death are affirmed.\"" },
      { id: "verdict-date", tag: "DISPUTED", graphic: false, rating: "B",
        source: WIKI, page: "n/a",
        summary: "The jury's verdict came in late July 1979. Two sources print different days, so this record gives no day.",
        record: "The verdict came in late July 1979. Sources print different days, so this record gives no day." },
      { id: "execution", tag: "RECORD", graphic: false, rating: "B",
        source: WIKI, page: "n/a",
        summary: "He was executed in January 1989.",
        record: "A secondary source states that he was executed at Florida State Prison on January 24, 1989." },
    ] },
  ],
};

export const exhibits = [
  { id: "A", kind: "document", title: "The identification evidence, as the court describes it", location: "Florida Supreme Court opinion, 1984", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP + ", slip op. at 3; 5; 12; 19", page: "3; 5; 12; 19",
      summary: "Sketches from the eyewitness's description, a recording of the hypnosis session, a photograph array, and her identification in court.",
      record: "In the court's account the identification rested on four things: sketches made by an artist from her description, which \"were admitted into evidence\"; the tape of the hypnosis session of 23 January 1978, which the defence chose to \"simply play\" for the jury; the photograph array of April 1978; and her identification in court. Nothing in the opinion shows the sketches, the tape or the array." } },
  { id: "B", kind: "document", title: "The court's statement on the bite-mark evidence", location: "Florida Supreme Court opinion, 1984", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP + ", slip op. at 6; 29; 31", page: "6; 29; 31",
      summary: "The court's account of the comparison, the defence challenge, and its ruling. The exhibit itself is not shown.",
      record: "The court describes expert comparison of teeth marks with the defendant's teeth, photographs enlarged \"to actual size\", and models. The trial court found the science \"generally recognized by scientists in the relevant fields\"; the Supreme Court held that \"All facets of appellant's argument on the bite mark evidence are without merit.\" The photographs and models themselves are not shown or described here." } },
  { id: "C", kind: "document", title: "The briefs on whether standards existed", location: "Appellant's Initial Brief and State's Answer Brief, No. 57,772", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: INI + ", PDF p. 118; " + ANS + ", PDF p. 87", page: "118; 87",
      summary: "The two sides' briefs disagree: no standards for bite-mark comparison, against a defence expert who could not exclude the defendant.",
      record: "The defendant's brief says \"no standards have been articulated for bitemark identification\". The State's brief says a defence expert \"admitted\" that the evidence \"was consistent with Appellant's bite\". These are the parties' arguments, not findings; the court's own ruling is on the previous card." } },
];
