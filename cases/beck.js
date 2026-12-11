// CASE (DRAFT, NOT A MURDER): Regina v. Adolf Beck, Central Criminal Court (Old Bailey), 3-5 March 1896.
// The Common Serjeant, Sir Forrest Fulton, presided. Horace Avory prosecuted for the Crown; C. F. Gill defended.
// OWNER DECISION: built although it is a fraud case, not a murder (bonus / variety case). No violence, no gore.
// Historical facts used: in 1894-1895 a well-dressed man calling himself "Lord Wilton" took rings and jewellery from
// women in London "for the size" and paid with worthless cheques. Adolf Beck, a Norwegian, was arrested on
// 16 December 1895, identified by several of the women, convicted on 5 March 1896 and sentenced to seven years'
// penal servitude. Convicted again on 27 June 1904, he was released when the real swindler (convicted as "John Smith"
// in 1877, arrested as "William Thomas" in July 1904) was caught. Beck received free pardons for both convictions
// and £5,000 compensation. The game says the real culprit pleaded guilty in 1904 and nothing more about him.
// Role: DEFENSE for Beck at the 1896 trial (Jeri with Cass), in a reconstruction from the printed record.
// The women who were defrauded were real people: they are shown by initial and role, never mocked, and their
// honesty is not questioned; only the reliability of identification is. The 1879 prison medical certificate on
// "John Smith" is mentioned as a record point only, in the fewest words that carry the fact.
// All spoken dialogue is a DRAMATIZATION built from the published trial report. Statements tagged
// `dramatization: true` put condensed or invented wording in a witness's mouth; real words are short quotations.
// Page numbers are the printed pages of W1 (OCR page markers, plus or minus one page).
// Real-person content: stays "draft" until the Historian check and owner sign-off.
import { adult, diagrams, exhibits } from "./beck-adult.js";   // adult pass: identification, handwriting, 1904 plea, Committee findings, pardons + exhibit cards (no diagrams)

const W1 = "E. R. Watson (ed.), Adolf Beck (1877-1904), Notable British Trials (Hodge, 1924), https://archive.org/details/adolfbeck187719000beck (text https://archive.org/download/adolfbeck187719000beck/adolfbeck187719000beck_djvu.txt; printed pages, plus or minus 1)";
const CI = "Report of the Committee of Inquiry into the case of Mr. Adolf Beck (Cd. 2315, 14 November 1904), extracts printed in W1 Appendix XI, pp. 247-266";
export default {
  id: "beck-1896",
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "historical",
  prosecution: "the Crown",
  dramatization: true,
  minAge: 18,
  contentTopics: ["Wrongful conviction", "Fraud against women", "Imprisonment"],
  contentWarnings: [
    "Wrongful imprisonment: a real man was convicted twice of crimes he did not commit and spent years in prison before he was pardoned.",
    "Fraud against women: real women were deceived and robbed of rings and jewellery by a swindler. They are treated with respect; the game questions only how they were asked to identify a man.",
    "This case is not a murder. No one is hurt, and nothing violent is shown. The Case file's adult record is a record of identification and handwriting evidence, with no images.",
    "One medical fact from a prison record (a physical difference between Beck and the convict Smith, which the Committee of 1904 called the primary cause of the miscarriage) is stated once in plain clinical words, as the record gives it.",
  ],
  title: "The Man Who Was Not Smith",
  subtitle: "Regina v. Adolf Beck (1896)",
  role: "You are the defence for Adolf Beck, testing the Crown's identification and handwriting evidence.",
  maxPenalties: 5,
  intro: [
    "London, March 1896. Adolf Beck, a Norwegian living in Victoria Street, stands in the dock at the Old Bailey.",
    "Ten women say he is the gentleman who called himself 'Lord Wilton', promised them a house in St John's Wood, took their rings 'for the size' and left them worthless cheques. A handwriting expert says the cheques are in Beck's disguised hand.",
    "Beck says it is all a mistake. Press each witness, then present the record where the identification or the handwriting does not hold. The judge has ruled that one question may not be raised before the jury: whether Beck is the 'John Smith' convicted of the same kind of fraud in 1877.",
  ],
  // Graphic-novel intro (documentary). Facts: W1 (Leading Dates, trial). Real people's bubbles are recorded words only
  // (Beck's "I am absolutely innocent", W1 pp. 155-156). Jeri and Cass are the game's own characters.
  // The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. London, 1895. No one was killed in this case. An innocent man was convicted twice. What follows is a reconstruction of the trial record.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Different kind of file, Cass. Nobody died. But somebody was wronged, more than once." } },
      { caption: "In 1894 and 1895 a well-dressed man stopped women in the West End, called himself 'Lord Wilton', and offered them the keeping of a fine house in St John's Wood.", art: "establish", fx: "archive" },
      { caption: "He wrote out lists of dresses to buy, handed over cheques on banks that knew nothing of him, and took rings away 'for the size'. A commissionaire with one arm would bring them back, he said. No one ever came.", art: "evidence:writing-speed", layout: "tall", fx: "archive",
        bubble: { speaker: "Cass", text: "Taking the shiny things and never bringing them back? That is Cass's job. And Cass brings them back." } },
      { caption: "On 16 December 1895 one of the women saw Adolf Beck, a Norwegian living in Victoria Street, and accused him in the street. He denied ever having seen her, and they went together to a constable.", art: "witness:watts", fx: "pan" },
      { caption: "At the police station, and then at the police court, woman after woman was brought in to look at him.", art: "evidence:identifications" },
      { caption: "A handwriting expert, Thomas Gurrin, studied the cheques and lists. A retired police constable said Beck was a man he had arrested in 1877 under the name 'John Smith'.", art: "witness:gurrin",
        bubble: { speaker: "Adolf Beck", text: "I am absolutely innocent." } },
      { caption: "The Old Bailey, 3 March 1896. The judge, the Common Serjeant, has ruled that whether Beck is 'John Smith' is another issue, not for this jury.", art: "bg", fx: "zoom" },
      { caption: "In the reconstruction, Jeri takes Beck's defence.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "These women were really robbed. The question is whether they were robbed by him." } },
    ],
    cards: [
      { kind: "accused", name: "Adolf Beck", art: "bg", note: "Norwegian, living in Victoria Street, Westminster. Charged with obtaining jewellery from ten women by false pretences." },
      { kind: "witness", name: "Mrs N.", art: "witness:mrs-n", note: "The first woman named in the indictment." },
      { kind: "witness", name: "Mrs B.", art: "witness:mrs-b", note: "A music-hall artist who played the mandolin. Deceived in June 1895." },
      { kind: "witness", name: "Miss T.", art: "witness:miss-t", note: "Deceived in January 1895. Picked Beck out at Rochester Row police station." },
      { kind: "witness", name: "The constable", art: "witness:watts", note: "Arranged the first identification and searched Beck's rooms." },
      { kind: "witness", name: "Mr Thomas Gurrin", art: "witness:gurrin", note: "Handwriting expert for the Crown." },
      { kind: "witness", name: "The retired constable", art: "witness:spurrell", note: "Retired police constable. Swore at the police court that Beck was 'John Smith' of 1877." },
      { kind: "evidence", name: "The search of 139 Victoria Street", art: "evidence:search", note: "What the police found, and did not find, in Beck's rooms." },
      { kind: "evidence", name: "The cheques and lists", art: "evidence:writing-speed", note: "The lists of dresses and worthless cheques the swindler wrote, and what witnesses said of Beck's own writing." },
      { kind: "evidence", name: "Prison record D 523", art: "evidence:smith-record", note: "The description kept on the convict 'John Smith' after 1877." },
    ],
    sources: [
      W1 + " - Leading Dates in the Beck Case, pp. 108-114 (arrest 16 December 1895; the retired constable's identification; the trial); opening speech, p. 117; Gurrin ruling, pp. 148-149; Beck's words, pp. 155-156.",
    ],
    mission: "Jeri and Cass take the defence in a reconstruction of the 1896 trial. Press each witness on what they actually saw, and present the record where the identification or the handwriting does not hold.",
  },
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with Mrs N.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three.",
    "One record starts out missing from your list (the 1877 exhibits). Cass's Fetch can find it, once; so can the scene.",
  ],
  sources: [
    W1 + ". Used: Introduction (Beck in Lima, Peru, from 1874; the Committee's members p. 32; its findings p. 69; £5,000 compensation and Beck's death, pp. 7-8; the 1898 Home Office review, pp. 15-17); Leading Dates, pp. 108-114; 1896 trial: opening, p. 117; Mrs N., pp. 118-121; Miss T., pp. 121-123; Mrs B., pp. 133-135; a further complainant, pp. 135-136; the constable, pp. 142-144; Thomas Gurrin, pp. 147-149; a warder, p. 149; Beck's tailor, pp. 150-151; a chambermaid, pp. 151-152; a clerk, pp. 152-153; Colonel Harris and Major Lindholm, p. 153; Frederico Pezet and John Brailsford, p. 154; verdict, sentence and defence counsel's statement, pp. 155-156; Appendix IV depositions: Gurrin, pp. 193-194, the retired constable, pp. 194-195, Gurrin's report of 29 January 1896, p. 196; Appendix V Home Office minutes, pp. 201-203; Appendix VI Distinctive Marks of John Smith and Adolf Beck, p. 204.",
    CI + " ('no shadow of foundation'; identification 'the least to be relied upon'; 'the indisputable fact of Smith's circumcision'; 'not a judicial tribunal, much less a Court of Criminal Appeal').",
    "Hansard, HC Deb 8 March 1905, 'Court of Criminal Appeal - the Beck case' (the Committee chaired by the Master of the Rolls; a bill and administrative changes followed) - https://api.parliament.uk/historic-hansard/commons/1905/mar/08/court-of-criminal-appeal-the-beck-case",
    "Adolf Beck case, Wikipedia (secondary; the £2,000 then £5,000 compensation; the case as a major factor in creating the Court of Criminal Appeal under the Criminal Appeal Act 1907) - https://en.wikipedia.org/wiki/Adolf_Beck_case",
  ],
  notes: [
    "VERIFIED against the W1 OCR text: Mrs N. 'I saw his back', 'I identified him by his back at once', 'I read two or three accounts before I went to the Police Court', 'he wrote quite freely', 'I thought he was English; he might have had a slight foreign accent'; Miss T. 'No, I am a German', 'I went to the Police Court for revenge', 'There was no one there a bit like him'; Mrs B. 'a little scar something like a mole', 'I did not mention that to the police, nor in my evidence before the magistrate', the Evening News, 'I do not see it now', 'a very good picture of him in the paper, but not before I picked him out'; the warder 'I could not describe it as a scar'; the constable 'fifteen or sixteen women', 'three failed to identify him', 'no single article of property'; Gurrin 'Two forms of disguise', 'written with freedom', 'Scandinavian type'; Ellis 'I have never seen the prisoner wear a white waistcoat'; the chambermaid 'He wrote very badly and slowly', 'I never saw him wear white spats'; the clerk 'His writing was laboured'; the retired constable 'There is no doubt whatever he is the man'; the Common Serjeant 'The evidence of identity has been absolutely overwhelming'; Beck 'I am absolutely innocent'; Appendix VI eyes Brown/Blue, complexion Dark/Fresh; Portland medical officer 18/5/98 'He has certainly not been circumcised'.",
    "COMMITTEE REPORT: read through the extracts printed in W1 Appendix XI (pp. 247-266), not the full Command Paper Cd. 2315 (not found online). Watson (Introduction, p. 69) says the Committee 'saw no reason to recommend a Court of Criminal Appeal'. The game therefore does NOT say the Committee recommended the Court; it says the case is widely credited (secondary sources, Hansard 1905 debate) with helping to bring about the Criminal Appeal Act 1907.",
    "NAMES OF THE REAL CULPRIT: W1 calls him William Augustus Wyatt, alias John Smith (1877), Augustus Wilhelm Meyer (Adelaide, 1884; a London arrest, 1894) and William Thomas (1904). Wikipedia gives 'Wilhelm Meyer' as his true name. The game uses only 'John Smith' and 'William Thomas' and says no more about him than his 1904 guilty plea and sentence.",
    "PERU: W1 Introduction says Beck went to Lima in 1874 and stayed ten years; Colonel Harris knew him in Peru 1875-1882 (p. 153). Wikipedia says Beck claimed he could prove he was in Buenos Aires in 1877. The game says 'South America (Peru, by the witnesses at trial)'.",
    "UNVERIFIED / UNCERTAIN: exact July 1904 days (OCR garbled in Leading Dates; the game says 'July 1904'); the first £2,000 offer (Wikipedia only; W1 gives the £5,000 grant); release on licence date given as 8 July 1901 (W1 Introduction and Leading Dates agree, OCR); Beck's birth year (not used).",
  ],
  adult, diagrams, exhibits,   // adult pass (cases/beck-adult.js)
  cass: {
    barks: 3,
    fetches: 1,
    fetchJokes: [
      "Cass trots back with a tall silk hat in her mouth, very pleased. Not that one! She tries again.",
      "Cass brings back a mandolin case, tail wagging. Lovely, but it isn't the file. Back she goes.",
    ],
  },
  evidence: [
    { id: "nutt-cross", icon: "person", name: "Mrs N. cross-examined", desc: "Before going to the police court on 19 January 1896 she had read 'two or three accounts' in the papers and knew a man was in custody. She went straight into the court and found the prisoner standing in the dock: 'I saw his back'. Cross-examined: 'I identified him by his back at once at the Police Court.' (W1 pp. 120-121)." },
    { id: "scar-record", icon: "person", name: "The mark under the ear", desc: "Mrs B. said the man had 'a little scar something like a mole' by his neck, under the ear. Cross-examined, she said 'I did not mention that to the police, nor in my evidence before the magistrate', and that she went to the station after reading in the Evening News about a man with such a scar. In re-examination she said she had told one constable. Pointing at Beck in the dock: 'I do not see it now.' The Holloway warder who examined Beck found a mark on his throat: 'I could not describe it as a scar.' (W1 pp. 134-135, 149)." },
    { id: "wardrobe", icon: "object", name: "The tailor and the chambermaid", desc: "Beck's tailor: 'I have never seen the prisoner wear a white waistcoat, only those I made in September' (dress waistcoats ordered 14 or 15 September 1895), and 'I never made him a white lining to wear inside a black waistcoat.' The chambermaid where Beck lodged until September 1895: he was 'rather shabby' until May or June 1895; 'I never saw him wear white spats'; his spats were 'dark blue or black always'. (W1 pp. 150-152)." },
    { id: "identifications", icon: "person", name: "The women who did not pick him", desc: "The constable, re-examined: about fifteen or sixteen women saw Beck at the police station; ten swore to him. Of the others, 'three failed to identify him; they said they could not see the man there', another 'said she did not think he was the man', and one would not swear to him. One woman asked that he take his hat off before she would say 'That is the man.' (W1 pp. 142-144 and 135-136)." },
    { id: "search", icon: "key", name: "The search of 139 Victoria Street", desc: "The constable searched Beck and his rooms: 'I found no promissory note or bill form'; 'no entry in the pocket-book of the name and address of any of these women'; and 'no single article of property belonging to any of the ten different women has been traced to the prisoner's possession.' He did find some memoranda of ladies' addresses and an unsent letter to a lady, and old pawn tickets from 1890-1891. (W1 pp. 142-144)." },
    { id: "writing-speed", icon: "document", name: "How Beck wrote", desc: "Mrs N. said the man wrote the list 'quite freely', and Gurrin agreed on cross-examination that the lists of dresses 'are written with freedom'. Of Beck's own writing: the chambermaid, 'He wrote very badly and slowly'; a solicitor's clerk who saw him daily, 'His writing was laboured'; Colonel Harris, 'I do not think he could write two lines in English.' (W1 pp. 120, 148, 151-153)." },
    { id: "smith-exhibits", icon: "document", name: "The 1877 exhibits", locked: true, desc: "Gurrin's own report of 29 January 1896: having compared the 1877 exhibits in the case of 'Smith, alias Willoughby' with the 1895 cheques, 'I am perfectly satisfied that they are all in the self-same handwriting'. Defence witnesses knew Beck in Peru from 1875 to 1882, while the 1877 writer was convicted in London and kept in prison from 1877 to 1881. The judge ruled the question 'not admissible'. (W1 pp. 148-149, 153-156, 196)." },
    { id: "smith-record", icon: "document", name: "Prison record D 523", desc: "The prison description of the convict 'John Smith' (D 523), which the defence asked to see in February 1896 and was refused: brown eyes, dark complexion; Beck: blue eyes, fresh complexion. A medical officer's certificate of 13 January 1879 recorded a physical fact about Smith (circumcision) that, when Beck was examined in May 1898, was found not to apply to Beck. (W1 Leading Dates pp. 108, 111-112; Appendix V pp. 201-203; Appendix VI p. 204)." },
  ],
  witnesses: [
    {
      id: "mrs-n",
      name: "Mrs N.",
      dramatization: true,
      role: "The first woman named in the indictment",
      likesDogs: true,
      statements: [
        { id: "n1", dramatization: true,
          source: W1 + " - Mrs N., pp. 120-121 (real testimony: 'I saw his back'; 'I identified him by his back at once'; read two or three accounts first)",
          text: "When I walked into the police court I looked him in the face and knew him at once. I had read nothing about the case.",
          press: ["I should know him among a thousand.", "I am quite sure he is the man, and always have been."],
          puppyPress: ["I was in mourning then."],
          contradictedBy: "nutt-cross", wrong: "How did she first see him at the police court, and what had she read before she went?",
          explain: "She had read two or three newspaper accounts before going, knew a man was in custody, and found him already standing in the dock. By her own words she identified him 'by his back'. That does not make her dishonest; it makes the identification weak." },
        { id: "n2",
          source: W1 + " - Mrs N., pp. 118-120 (Grand Hotel letter; the list; 'he wrote quite freely')",
          text: "Next morning I had a letter on Grand Hotel paper. When he called he wrote out a list of dresses for me, and he wrote quite freely.",
          press: ["He took my wedding ring 'for the size'.", "He said a commissionaire with one arm would bring it back."],
          puppyPress: ["I never saw my rings again. One was engraved 'Love and Friendship'."] },
        { id: "n3",
          source: W1 + " - Mrs N., re-examination, p. 121",
          text: "I thought he was English. He might have had a slight foreign accent.",
          press: ["I have not heard him speak since he has been in custody, so as to say one way or the other."] },
      ],
    },
    {
      id: "miss-t",
      name: "Miss T.",
      dramatization: true,
      role: "Deceived in January 1895; picked Beck out at Rochester Row police station",
      likesDogs: false,
      statements: [
        { id: "t1", dramatization: true,
          source: W1 + " - Miss T., p. 123 (real testimony: 'patent boots, white spats and grey trousers', 'a waistcoat with a white lining'); the tailor and the chambermaid, pp. 150-152",
          text: "He wore white spats and a white lining to his waistcoat. Just the way the prisoner always dressed.",
          press: ["He had on a black coat and a covert coat.", "He was very nicely dressed."],
          contradictedBy: "wardrobe", wrong: "Who knew what was in Beck's wardrobe in early 1895?",
          explain: "His tailor never saw him in a white waistcoat until he made dress waistcoats in September 1895, and never made a white lining for a black one. The chambermaid never saw white spats; his were dark. In January 1895 he was, she said, rather shabby." },
        { id: "t2",
          source: W1 + " - Miss T., p. 122",
          text: "I said to him, 'You are not English.' He said, 'No, I am a German.'",
          press: ["There was a little statuette of Goethe on my mantelpiece, and we talked about it."] },
        { id: "t3",
          source: W1 + " - Miss T., pp. 122-123",
          text: "I picked the prisoner out of eleven or twelve men without the slightest difficulty.",
          press: ["There was no one there a bit like him.", "I went to the Police Court for revenge. I am quite sure about him."] },
      ],
    },
    {
      id: "mrs-b",
      name: "Mrs B.",
      dramatization: true,
      role: "A music-hall artist; deceived in June 1895",
      likesDogs: true,
      statements: [
        { id: "b1", dramatization: true,
          source: W1 + " - Mrs B., pp. 134-135 (real testimony: the scar 'something like a mole'; not mentioned to police or magistrate; 'I do not see it now'); the warder, p. 149",
          text: "He had a scar under his right ear. I told the police about it the day I was robbed, and it is there now.",
          press: ["He said, 'Oh, don't speak to me about that.'", "I said, 'It is a singular thing; it is rather like this on my face.' I have a mole there."],
          puppyPress: ["He followed me down Sloane Street, you know. Said I had small feet! I should have known then."],
          contradictedBy: "scar-record", wrong: "When did she first mention the mark, and could she show it in court?",
          explain: "She said herself she did not mention the mark to the police or the magistrate, and came forward after reading about a scar in the Evening News. Shown Beck in the dock, she said 'I do not see it now', and the prison warder could not call his mark a scar." },
        { id: "b2",
          source: W1 + " - Mrs B., p. 134",
          text: "I saw a very good picture of him in the paper, but not before I picked him out.",
          press: ["None of the other men in the yard answered to that description.", "As soon as I saw him I knew him. I took no notice of the other men."] },
      ],
    },
    {
      id: "watts",
      name: "The constable",
      dramatization: true,
      role: "Metropolitan Police; arranged the first identification and searched Beck's rooms",
      likesDogs: false,
      statements: [
        { id: "w1", dramatization: true,
          source: W1 + " - The constable, re-examination, p. 144 (real testimony: fifteen or sixteen women; three failed; one did not think he was the man)",
          text: "Every woman who came to look at him picked him out. Not one of them had a doubt.",
          press: ["The first was placed with six other men in the charge-room.", "They went in one by one."],
          contradictedBy: "identifications", wrong: "How many women saw him, and how many swore to him?",
          explain: "About fifteen or sixteen women saw him; ten swore to him. Three said they could not see the man there, one said she did not think he was the man, and one would not swear. One witness asked for his hat to be taken off first." },
        { id: "w2", dramatization: true,
          source: W1 + " - The constable, pp. 142-144 (real testimony: no promissory note or bill form; 'no single article of property'); Crown counsel's opening, p. 117 ('It is not to be expected that any of the stolen property would be found')",
          text: "In his rooms we found the tools of the trade: the cheque forms, and the property of the women he had robbed.",
          press: ["He had a pocket-book with the initials 'A. B.'.", "There were six or seven suits of clothes."],
          contradictedBy: "search", wrong: "What did the search actually turn up?",
          explain: "The constable found no promissory note or bill form, no entry of any of these women's names, and not a single article of their property. The Crown's own counsel had told the jury not to expect any." },
        { id: "w3",
          source: W1 + " - The constable, p. 142",
          text: "When I told him he answered the description of a man calling himself Earl Wilton, he said, 'It is a mistake.'",
          press: ["He said, 'I have never seen the ladies before in my life.'"] },
      ],
    },
    {
      id: "gurrin",
      name: "Mr Thomas Gurrin",
      dramatization: true,
      role: "Handwriting expert for the Crown",
      likesDogs: false,
      statements: [
        { id: "g1", dramatization: true,
          source: W1 + " - Gurrin, pp. 147-148 ('Two forms of disguise'; 'written with freedom'); Mrs N. p. 120; the chambermaid p. 151; the clerk p. 152; Harris p. 153",
          text: "The cheques and lists are the prisoner's own hand, dashed off in disguise by a man well used to writing English.",
          press: ["Two forms of disguise have been adopted.", "The writing is that of a foreigner; it is the Scandinavian type."],
          contradictedBy: "writing-speed", wrong: "How did the swindler write, and how did Beck write?",
          explain: "The lists were written freely, as Gurrin himself agreed. Everyone who saw Beck write said he wrote slowly and laboriously, and one witness doubted he could write two lines in English." },
        { id: "g2", dramatization: true,
          source: W1 + " - Gurrin's report of 29 January 1896, p. 196; the ruling, pp. 148-149; Peru witnesses pp. 153-154; defence counsel, p. 155",
          text: "Every document I have compared points to this prisoner and to no one else.",
          press: ["I examined all the exhibits submitted to me.", "My report was produced at the police court."],
          contradictedBy: "smith-exhibits", wrong: "What else did Gurrin compare in January 1896? If that record is not in your list, Cass may be able to find it with Fetch.",
          explain: "Gurrin's own report says the 1877 'Smith' papers are 'in the self-same handwriting' as the 1895 cheques. Witnesses knew Beck in Peru through those years, while the 1877 writer was in prison in England. The same hand points to John Smith, not Beck. The judge would not let the jury hear it." },
      ],
    },
    {
      id: "spurrell",
      name: "The retired constable",
      dramatization: true,
      role: "Retired police constable; gave evidence at the police court, January 1896",
      likesDogs: false,
      statements: [
        { id: "s1", dramatization: true,
          source: W1 + " - The retired constable's deposition, pp. 194-195 ('There is no doubt whatever he is the man'); Appendix VI, p. 204; Leading Dates pp. 108, 111-112",
          text: "The prisoner is the John Smith I took into custody in 1877. There is no doubt whatever he is the man.",
          press: ["The prisoner then represented himself as Lord Willoughby.", "I was at the Central Criminal Court when he was convicted in May 1877."],
          contradictedBy: "smith-record", wrong: "What does the prison's own description of John Smith say?",
          explain: "Smith's prison record gives brown eyes and a dark complexion; Beck has blue eyes and a fresh complexion. A medical certificate on Smith from 1879 records a physical fact that does not apply to Beck. They are two different men, and the defence was refused this record." },
        { id: "s2",
          source: W1 + " - The retired constable's deposition, p. 195",
          text: "When he was charged in 1877 he gave the name of Lord Willoughby. Before the magistrate he gave the name of Smith.",
          press: ["I could not find his address.", "Smith did not give any account of himself."] },
      ],
    },
  ],
  verdictOptions: [
    { id: "not-guilty", label: "Not guilty: the identification is unsafe", result: "win", text: "You argue that the women's identifications were made after newspaper reports, in line-ups where he stood out, with clothes and a mark that do not fit; that nothing was found on him; that Beck wrote slowly while the swindler wrote freely; and that the same hand wrote the 1877 frauds while Beck was in South America. The 1904 Committee of Inquiry later found 'no shadow of foundation' for the charges. This is the argument the record supports." },
    { id: "doubt-writing", label: "Doubt the handwriting only", result: "partial", text: "You attack the expert evidence but leave ten sworn identifications standing. That is a real weakness in the Crown's case, but on its own it did not move the judge, who called the identification evidence 'absolutely overwhelming'." },
    { id: "guilty", label: "Guilty", result: "lose", text: "You accept the Crown's case: ten women swore to him and the expert backed them. That is what the real jury decided on 5 March 1896. Adolf Beck was sentenced to seven years' penal servitude for crimes he did not commit." },
  ],
  epilogue: [
    "On 5 March 1896 the real jury found Adolf Beck guilty. The Common Serjeant said 'The evidence of identity has been absolutely overwhelming' and sentenced him to seven years' penal servitude. He refused to let the defence's point of law about Gurrin's cross-examination be reserved for a higher court. Beck told the court: 'I am absolutely innocent.' Our choices on this screen were a closing argument, not the real verdict.",
    "In prison Beck was given the number D.W. 523, marking him as the 1877 convict D 523. In May 1898 the prison records showed that he and 'John Smith' were different men. The Home Office gave him a new number but left the conviction alone. He was released on licence in July 1901.",
    "In 1904 he was arrested again on the same kind of charge and convicted on 27 June, but the trial judge had doubts and did not pass sentence. In July 1904 a man entered as William Thomas, alias John Smith, was arrested pawning rings he had just taken from two women. Beck was freed and pardoned for both convictions. See What really happened.",
  ],
  // "What really happened" screen. Facts only; sourced below.
  history: {
    framing: "Archived case: London, 1895-1904. You and Cass review the real trial record; what follows is a reconstruction.",
    realVerdict: "guilty",
    headline: "Guilty - 5 March 1896; seven years' penal servitude (free pardons, 1904)",
    outcome: "The jury found Adolf Beck guilty of obtaining property by false pretences from ten women, and he was sentenced to seven years' penal servitude. He was later pardoned and compensated.",
    whatHappened: [
      "In May 1898 the Home Office compared the prison records of Beck and of 'John Smith', the man convicted of the same kind of fraud in 1877, and found they were different men. It still did not reopen the conviction. Beck was released on licence in July 1901.",
      "In 1904 Beck was arrested and convicted again, on 27 June, but the trial judge had doubts and did not pass sentence. In July 1904 a man entered as 'William Thomas', alias John Smith, was arrested pawning rings just taken from two women by the same trick. A letter in his hand matched the papers of 1877, 1894-95 and 1904. Gurrin withdrew his evidence, and Beck was released and given free pardons for both convictions. Thomas pleaded guilty on 15 September 1904 and was sentenced to five years' penal servitude.",
      "A Committee of Inquiry (the Master of the Rolls and two other members) reported on 14 November 1904 that there was 'no shadow of foundation' for any of the charges against Beck. It warned that evidence of identity based on personal impressions is 'perhaps of all classes of evidence the least to be relied upon'. It blamed the 1896 ruling that kept the Smith question from the jury, and criticised the Home Office's handling of the case.",
      "Beck received £5,000 in compensation. The Committee itself did not recommend a court of criminal appeal, but the case is widely credited with helping to bring one about: the Criminal Appeal Act 1907 created the Court of Criminal Appeal for England and Wales. Beck died in London in December 1909.",
    ],
    sources: [
      W1 + " - Leading Dates, pp. 108-114 (1898 records, 1901 licence, 1904 convictions, pardons, Thomas's plea and sentence); Introduction pp. 7-8 (£5,000; death in December 1909), p. 32 (Committee members), p. 69 (the Committee 'saw no reason to recommend a Court of Criminal Appeal')",
      CI + " (pp. 253, 255, 264-265)",
      "Hansard, HC Deb 8 March 1905, Court of Criminal Appeal - the Beck case - https://api.parliament.uk/historic-hansard/commons/1905/mar/08/court-of-criminal-appeal-the-beck-case",
      "Adolf Beck case, Wikipedia (secondary; the case as a major factor in the Court of Criminal Appeal, 1907; death on 7 December 1909) - https://en.wikipedia.org/wiki/Adolf_Beck_case",
    ],
    // Comic recap. Real people's bubbles are their recorded words: Beck (W1 pp. 155-156), the Common Serjeant (p. 156),
    // Spurrell (p. 195), the Committee (App. XI, p. 265).
    comic: [
      { caption: "London, 1894-1895. A swindler calling himself 'Lord Wilton' takes rings and jewellery from women 'for the size' and leaves them worthless cheques.", art: "bg",
        bubble: { speaker: "Jeri", text: "Real women were robbed here. They deserved the right man in the dock." } },
      { caption: "December 1895. Adolf Beck, a Norwegian, is accused in Victoria Street. Woman after woman is brought to look at him. A retired constable swears he is the 'John Smith' of 1877.", art: "witness:spurrell",
        bubble: { speaker: "The retired constable", text: "There is no doubt whatever he is the man." } },
      { caption: "March 1896. The judge will not let the jury hear whether Beck is Smith. The jury convicts.", art: "witness:gurrin",
        bubble: { speaker: "The Common Serjeant", text: "The evidence of identity has been absolutely overwhelming." } },
      { caption: "Seven years' penal servitude. In prison he is numbered as the convict of 1877.", art: "evidence:smith-record",
        bubble: { speaker: "Adolf Beck", text: "I am absolutely innocent." } },
      { caption: "May 1898. The prison records show that Beck and Smith are different men. The conviction stands. He is released on licence in 1901.", art: "evidence:smith-record" },
      { caption: "1904. Beck is convicted again, but the judge doubts it and passes no sentence. In July a man entered as 'William Thomas' is arrested pawning a woman's rings.", art: "evidence:smith-exhibits",
        bubble: { speaker: "Cass", text: "Cass smelled it all along. Two men, one nose. Ahem. Jeri's nose." } },
      { caption: "Beck is freed and pardoned for both convictions. A Committee of Inquiry finds the charges had no foundation, and he receives £5,000.", art: "jeri",
        bubble: { speaker: "The Committee", text: "No shadow of foundation for any of the charges made against Mr. Beck." } },
      { caption: "1907. Parliament creates the Court of Criminal Appeal. The Beck case is widely credited with helping to bring it about.", art: "cass",
        bubble: { speaker: "Jeri", text: "Two convictions, years in prison. Certainty is not the same as proof." } },
    ],
  },
};
