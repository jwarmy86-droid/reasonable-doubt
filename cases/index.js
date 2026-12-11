// Registry of playable cases. Add new case files here.
import borden from "./borden.js";
import smith from "./smith.js";
import slater from "./slater.js";
import crippen from "./crippen.js";
import ledger from "./ledger.js";
import maybrick from "./maybrick.js";
import fiction2 from "./fiction2.js";
import seddon from "./seddon.js";
import fiction3 from "./fiction3.js";
import bundyProsecutor from "./bundy-prosecutor.js";      // DRAFT, roleGroup "bundy-1979": three role files share
import bundyDefence from "./bundy-defence.js";            // cases/bundy-common.js; appended after the existing cases
import bundyInvestigator from "./bundy-investigator.js";  // (before the tutorial, which must stay last)
import thompson from "./thompson.js";                     // DRAFT real case (Bywaters and Thompson, 1922)
import beck from "./beck.js";          // bonus historical case: NOT a murder (fraud and mistaken identity); owner approved
import wrightProsecutor from "./wright-prosecutor.js";      // DRAFT, roleGroup "wright-2004": three role files share
import wrightDefence from "./wright-defence.js";            // cases/wright-common.js; appended after the existing cases
import wrightInvestigator from "./wright-investigator.js";  // (before the tutorial, which must stay last)
import dahmerProsecutor from "./dahmer-prosecutor.js";      // DRAFT (Historian-checked, fixes applied), roleGroup "dahmer-1992": three
import dahmerDefence from "./dahmer-defence.js";            // role files share cases/dahmer-common.js; no scene file (owner
import dahmerInvestigator from "./dahmer-investigator.js";  // rule: documents only)
import sutcliffeProsecutor from "./sutcliffe-prosecutor.js";      // DRAFT (Historian-checked, fixes applied), roleGroup "sutcliffe-1981": three role files share
import sutcliffeDefence from "./sutcliffe-defence.js";            // cases/sutcliffe-common.js
import sutcliffeInvestigator from "./sutcliffe-investigator.js";
import fiction4 from "./fiction4.js";   // DRAFT fiction, Harrowmere case 4 (The Cold Room); before the tutorial, which must stay last
import frank from "./frank.js";                       // DRAFT real case (State v. Leo Frank, 1913): clemency review
import maamtrasna from "./maamtrasna.js";             // DRAFT real case (R v Myles Joyce, 1882): the case for an inquiry
import webster from "./webster.js";                   // DRAFT real case (Commonwealth v. Webster, 1850): the clerk's charge
import bartlett from "./bartlett.js";                 // DRAFT real case (R v Adelaide Bartlett, 1886): the defence
import wuornosProsecutor from "./wuornos-prosecutor.js";      // DRAFT, roleGroup "wuornos-1992": three role files share
import wuornosDefence from "./wuornos-defence.js";            // cases/wuornos-common.js; no scene file (documents only)
import wuornosInvestigator from "./wuornos-investigator.js";
import bobbitt from "./bobbitt.js";                   // DRAFT real case, NOT a murder (Commonwealth v. Lorena Bobbitt, 1994); help-line end card
import leach from "./leach.js";                     // DRAFT real case, CHILD VICTIM (the Leach trial, Orlando 1980; owner decision 2026-11-15): Summary only
import tutorial from "./tutorial.js";  // Case 0 (guided tutorial): LAST here so index 0 stays Borden; the menu shows it first
export default [borden, smith, slater, crippen, ledger, maybrick, fiction2, seddon, fiction3, bundyProsecutor, bundyDefence, bundyInvestigator,
  thompson, beck, wrightProsecutor, wrightDefence, wrightInvestigator, dahmerProsecutor, dahmerDefence, dahmerInvestigator,
  sutcliffeProsecutor, sutcliffeDefence, sutcliffeInvestigator, fiction4, frank, maamtrasna, webster, bartlett,
  wuornosProsecutor, wuornosDefence, wuornosInvestigator, bobbitt, leach, tutorial];
