import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "research-methods-p3",
    title: "Written Paper 3 — Experimental Design, Hypotheses, Controls & Sampling",
    questions: [
      {
        kind: "written",
        id: "research-methods-p3-q01",
        question:
          "A sports psychologist wants to test whether **hydration** improves **reaction speed** in teenage sprinters. Operationalise **one Independent Variable (IV)** and **one Dependent Variable (DV)** so another lab could replicate the study accurately. [2 marks]",
        marks: 2,
        modelAnswer:
          "Operationalised IV: whether sprinters drink 500 ml of plain water 30 minutes before testing compared with drinking 0 ml (no water) for two hours prior to testing. Operationalised DV: mean time in milliseconds taken to lift the front foot off a starting block after hearing a 90 dB starting tone across five trials.",
        markScheme: [
          {
            point: "Operationalises the IV into two concrete, measurable hydration conditions (e.g. exact ml of water vs no water / lower ml)",
            keywords: ["ml", "500", "water", "no water", "0 ml", "litres", "cups"],
          },
          {
            point: "Operationalises the DV in exact measurable speed units (e.g. milliseconds / seconds to press a button or leave starting block)",
            keywords: ["millisecond", "ms", "second", "starting block", "button", "ruler"],
          },
        ],
        commonError:
          "Writing 'IV = drinking water, DV = how fast they react' — without concrete amounts (e.g. 500 ml vs 0 ml) and exact timing units (milliseconds/seconds), neither variable is operationalised.",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "State BOTH exact quantities for the IV (e.g. 500 ml of water vs no water) AND exact measurable units (milliseconds or seconds) for the DV.",
        ],
        strategy: "Turn vague concepts into exact quantities and replicable units",
      },
      {
        kind: "written",
        id: "research-methods-p3-q02",
        question:
          "A researcher investigates whether studying from **printed paper** or a **backlit tablet screen** affects recall of historical dates, where prior studies show mixed results. Write a fully operationalised **non-directional (two-tailed) hypothesis** for this experiment. [2 marks]",
        marks: 2,
        modelAnswer:
          "There will be a significant difference in the number of historical dates correctly recalled out of 20 after 10 minutes of revision between participants who study from printed A4 paper and those who study from a backlit tablet screen.",
        markScheme: [
          {
            point: "Uses non-directional wording ('a difference' / 'significant difference') without predicting which medium scores higher",
            keywords: ["difference", "differ"],
          },
          {
            point: "Operationalises BOTH the IV (printed paper vs backlit tablet for a fixed study time) and the DV in concrete measurable units (e.g. dates recalled out of 20)",
            keywords: ["out of 20", "out of 15", "out of 30", "number of", "score out of", "minutes"],
          },
        ],
        commonError:
          "Writing 'printed paper will recall MORE dates' (which is directional, not non-directional) or omitting exact recall units such as 'out of 20'.",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Use 'There will be a difference in…' without saying 'higher' or 'more', and include an exact numerical score for the DV.",
        ],
        strategy: "Non-directional = 'a difference' + operationalised IV & DV",
      },
      {
        kind: "written",
        id: "research-methods-p3-q03",
        question:
          "Explain the difference between an **extraneous variable** and a **confounding variable**, using a concrete experimental example to show how an extraneous variable becomes confounding and threatens **internal validity**. [3 marks]",
        marks: 3,
        modelAnswer:
          "An extraneous variable is any unwanted nuisance variable other than the IV (such as room noise, temperature, or participant IQ) that could potentially affect the DV if left uncontrolled. A confounding variable occurs when that extraneous variable actually varies systematically alongside the IV. For example, if every student in a quiet-revision condition takes the recall test at 09:00 while every student in a music-revision condition is tested at 21:00 when exhausted, fatigue varies systematically with music, ruining internal validity because we can no longer tell whether music or tiredness caused lower recall.",
        markScheme: [
          {
            point: "Defines extraneous variable accurately (any unwanted variable other than IV that *could* affect the DV)",
            keywords: ["nuisance", "unwanted", "other than the iv", "could affect", "affect the dv"],
          },
          {
            point: "Defines confounding variable accurately (an extraneous variable that *varies systematically with the IV*)",
            keywords: ["systematically", "varies with the iv", "changes with the iv", "alongside the iv"],
          },
          {
            point: "Gives a clear contextual example and explains why internal validity is destroyed (cannot tell whether IV or confound caused the DV change)",
            keywords: ["cannot tell", "no longer tell", "whether", "09:00", "tired", "fatigue", "exhausted", "noise"],
          },
        ],
        commonError:
          "Treating extraneous and confounding variables as identical synonyms without noting that a confounding variable systematically co-varies with one condition of the IV.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Contrast 'could affect the DV' (extraneous) with 'actually varies systematically with the IV' (confounding).",
          "Give one concrete example where every participant in Condition B suffers an extra factor like late-night fatigue or loud noise.",
        ],
        strategy: "Define EV → Define systematic co-variation (CV) → Contextual example",
      },
      {
        kind: "written",
        id: "research-methods-p3-q04",
        question:
          "A research team tests a herbal calm capsule against an identical sugar placebo on public-speaking anxiety ratings (1–10). Explain how a **double-blind procedure** works in this study and explain **why** it is more effective than a **single-blind procedure** at protecting internal validity. [4 marks]",
        marks: 4,
        modelAnswer:
          "In a double-blind procedure, an independent third party codes the herbal capsules and identical-looking sugar placebos so that neither the participants nor the researcher running the speaking trial knows who took the active capsule. Like a single-blind procedure, keeping participants unaware prevents demand characteristics (such as feeling calmer purely because they expect the capsule to work). Crucially, however, double-blind goes further by keeping the researcher unaware too, eliminating unconscious investigator effects such as a warmer tone, reassuring smiles, or biased anxiety scoring toward the herbal group.",
        markScheme: [
          {
            point: "Explains double-blind mechanism: neither participants nor the researcher running the trial know condition allocation (coded by a third party)",
            keywords: ["neither", "third party", "codes", "researcher running", "both"],
          },
          {
            point: "Explains how participant blinding curbs demand characteristics / placebo expectations (shared with single-blind)",
            keywords: ["demand characteristic", "expect", "placebo", "guess"],
          },
          {
            point: "Identifies investigator (experimenter) effects as the extra bias left uncontrolled in single-blind",
            keywords: ["investigator effect", "experimenter effect", "researcher bias"],
          },
          {
            point: "Gives a concrete contextual example of investigator cues (e.g. warmer tone, smiling, encouraging prompts, or biased scoring)",
            keywords: ["tone", "smil", "body language", "scoring", "prompt", "reassuring"],
          },
        ],
        commonError:
          "Writing 'double-blind means blindfolding participants twice' or failing to specify that single-blind still leaves unconscious investigator effects uncontrolled.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "State WHO is kept unaware in double-blind (both participants AND the experimenter running the session, via a third party).",
          "Link single-blind to curbing demand characteristics, then name the extra researcher bias that ONLY double-blind blocks!",
        ],
        strategy: "Mechanism (neither knows) + Demand Characteristics + Investigator Effects",
      },
      {
        kind: "written",
        id: "research-methods-p3-q05",
        question:
          "Researchers compare memory scores of adults who experienced childhood concussions against adults with no history of head injury. Explain **one strength** and **one limitation** of using a **natural/quasi experiment** for this investigation. [4 marks]",
        marks: 4,
        modelAnswer:
          "A key strength is that a natural/quasi experiment enables psychologists to study variables that would be completely unethical or impossible to manipulate deliberately — researchers could never ethically inflict concussions on children to observe memory effects, yet natural variation allows valuable real-world evidence. A major limitation is that because the IV occurs naturally with no random allocation of participants into concussion vs non-concussion groups, pre-existing participant confounding variables (such as baseline IQ, lifestyle, or athletic risk-taking) cannot be ruled out, meaning researchers cannot be certain that concussion alone caused any memory difference.",
        markScheme: [
          {
            point: "Strength identified: allows study of naturally occurring variables that are unethical or impossible to manipulate",
            keywords: ["unethical", "impossible", "naturally occurring", "cannot manipulate"],
          },
          {
            point: "Strength contextualised: researchers could never ethically inflict concussions/head injuries on children",
            keywords: ["inflict", "deliberately cause", "head injur", "concussion"],
          },
          {
            point: "Limitation identified: no random allocation / researcher did not manipulate the IV, leaving participant confounding variables",
            keywords: ["no random allocation", "randomly allocate", "participant", "confound", "pre-existing"],
          },
          {
            point: "Limitation explained: cannot establish cause and effect with certainty (low internal validity)",
            keywords: ["cause and effect", "cause-and-effect", "certain", "internal validity", "cannot prove"],
          },
        ],
        commonError:
          "Claiming a natural experiment cannot take place in a laboratory or forgetting to connect 'no random allocation' to the inability to prove cause and effect.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Strength: why could psychologists never run a true lab experiment creating childhood concussions?",
          "Limitation: without random allocation to groups, what stops researchers proving concussion alone caused memory differences?",
        ],
        strategy: "Natural experiment = Ethical access to impossible IV vs No random allocation / weak causation",
      },
      {
        kind: "written",
        id: "research-methods-p3-q06",
        question:
          "An educational psychologist compares two phonics-reading apps using a **matched pairs design** with 40 seven-year-olds. Explain **one strength** and **one limitation** of using a **matched pairs design** in this study. [4 marks]",
        marks: 4,
        modelAnswer:
          "A strength is that each seven-year-old uses only one phonics app, completely avoiding order effects such as practice or fatigue, while pre-testing and pairing pupils on baseline reading ability substantially reduces participant variables between the two app groups. A limitation is that pre-testing all 40 children to match pairs is time-consuming and expensive — and matching is never 100% identical across every trait (such as attention span or home reading support), plus if one child in a pair is absent or drops out, their partner's data is also lost.",
        markScheme: [
          {
            point: "Strength point 1: avoids order effects (no practice or fatigue) because each child completes only one app condition",
            keywords: ["order effect", "practice", "fatigue", "only one"],
          },
          {
            point: "Strength point 2: substantially reduces participant variables via pre-testing and pairing on relevant baseline traits (e.g. reading score/age)",
            keywords: ["participant variable", "pre-test", "baseline", "reading ability", "reduce"],
          },
          {
            point: "Limitation identified: pre-testing is time-consuming/expensive OR matching is never 100% identical OR dropout loses the whole pair",
            keywords: ["time-consuming", "expensive", "never 100%", "not identical", "drop out", "drops out", "absent"],
          },
          {
            point: "Limitation explained in context (e.g. unmeasured traits like home support still differ, or losing one seven-year-old removes the partner's scores too)",
            keywords: ["partner", "whole pair", "attention", "home", "data is lost", "40 children"],
          },
        ],
        commonError:
          "Writing 'matched pairs eliminates all participant differences completely' — only repeated measures eliminates participant variables completely; matching merely reduces them and is never 100% identical.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Strength: highlight the dual win — zero order effects AND reduced participant variables via baseline reading pre-tests.",
          "Limitation: discuss pre-testing cost/time, imperfect matching on other traits, or losing a whole pair if one child is absent.",
        ],
        strategy: "Matched pairs = No order effects + lower p-vars vs slow/imperfect match/pair dropout",
      },
      {
        kind: "written",
        id: "research-methods-p3-q07",
        question:
          "A secondary school has **600 pupils**: **360 travel by bus** and **240 walk to school**. Describe step-by-step how a psychologist would select a **stratified sample of 50 pupils**, including the exact counts from each subgroup and **one strength** of this sampling technique. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, identify the two strata (bus travellers and walkers) and calculate their exact population proportions: bus pupils represent 360 ÷ 600 = 60% and walkers represent 240 ÷ 600 = 40%. Second, multiply each proportion by the target sample size of 50: 60% × 50 = 30 bus pupils and 40% × 50 = 20 walking pupils. Third, use a random selection method (such as assigning numbers and using a random number generator) inside each subgroup register to pick 30 bus travellers and 20 walkers. A key strength is that stratified sampling guarantees proportional representation of key strata, making it the most representative sampling method with high population validity/generalisability.",
        markScheme: [
          {
            point: "Calculates correct population proportions (60% bus and 40% walkers) or shows fraction working (360/600 and 240/600)",
            keywords: ["60%", "40%", "0.6", "0.4", "360", "240"],
          },
          {
            point: "Calculates exact sample counts accurately: 30 bus pupils and 20 walking pupils",
            keywords: ["30", "20"],
          },
          {
            point: "Specifies random selection inside each stratum (e.g. random number generator / lottery draw from each subgroup list)",
            keywords: ["random", "lottery", "hat", "generator"],
          },
          {
            point: "States strength: most representative / guarantees proportional subgroups → high generalisability / population validity",
            keywords: ["representative", "proportional", "generalis", "generaliz", "population validity"],
          },
        ],
        commonError:
          "Stopping after calculating 30 bus and 20 walkers without stating that individuals MUST be selected RANDOMLY within each stratum!",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Calculate the exact percentage of bus pupils (`360/600`) and walkers (`240/600`), then multiply each by `50`.",
          "Remember the crucial step AFTER finding `30` and `20`: HOW do you pick those specific pupils from each list? Then add one strength.",
        ],
        strategy: "Proportions → Exact counts (30 & 20) → Random selection inside strata → Representative strength",
      },
      {
        kind: "written",
        id: "research-methods-p3-q08",
        question:
          "A company wants to survey workplace motivation across its **500 employees** and is deciding between **volunteer (self-selecting) sampling** via a staffroom poster and **systematic sampling** from an alphabetical HR list. Explain **one limitation of volunteer sampling**, **one strength of systematic sampling**, and **one limitation of systematic sampling** in this context. [4 marks]",
        marks: 4,
        modelAnswer:
          "A key limitation of volunteer sampling is volunteer bias: employees who respond to a staffroom poster are likely to be unusually keen, opinionated, or have more spare time than busy or disengaged staff, lowering population validity across the 500 workers. A strength of systematic sampling (picking every nth name on the HR register, e.g. every 10th employee for a sample of 50) is objectivity, because following a fixed numerical interval eliminates researcher choice bias. However, a limitation of systematic sampling is that if the ordered HR list has a hidden periodic pattern — or if chosen employees decline — the sample can still end up subtly biased and unrepresentative.",
        markScheme: [
          {
            point: "Volunteer limitation: names volunteer bias (self-selecting staff tend to be unusually eager, motivated, or have spare time)",
            keywords: ["volunteer bias", "eager", "cooperative", "keen", "opinionated", "spare time", "free time"],
          },
          {
            point: "Volunteer impact: unrepresentative of quieter or disengaged staff across the 500 employees (low population validity)",
            keywords: ["unrepresentative", "population validity", "disengaged", "busy", "generalis", "generaliz"],
          },
          {
            point: "Systematic strength: objective / removes researcher choice bias by selecting every nth person from the register",
            keywords: ["objective", "researcher bias", "choice bias", "nth", "every 10th", "fixed interval"],
          },
          {
            point: "Systematic limitation: vulnerable to a hidden periodic pattern in the ordered list (or refusals from selected employees)",
            keywords: ["pattern", "periodic", "order", "refus", "decline"],
          },
        ],
        commonError:
          "Confusing volunteer sampling with opportunity sampling, or forgetting that systematic sampling's specific weakness is a hidden periodic pattern in the ordered sampling frame.",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "For volunteer sampling, explain WHO replies to a staffroom poster and why that skews motivation data.",
          "For systematic sampling, highlight objectivity (removing researcher choice) vs hidden periodic patterns in ordered lists.",
        ],
        strategy: "Volunteer bias vs Systematic objectivity & hidden list patterns",
      },
      {
        kind: "written",
        id: "research-methods-p3-q09",
        question:
          "During an unblinded laboratory study testing whether lavender scent improves arithmetic accuracy, participants spot the electric diffuser on the desk and alter their effort. Distinguish between the **'please-you' effect** and the **'screw-you' effect**, and explain how running a **pilot study** beforehand could help detect procedural flaws. [4 marks]",
        marks: 4,
        modelAnswer:
          "Both effects are forms of demand characteristics triggered when participants guess the study's aim from obvious cues like the visible diffuser. Under the 'please-you' effect, participants try extra hard to confirm the researcher's hypothesis (e.g. concentrating intensely in the lavender room to produce higher scores). Under the 'screw-you' effect, participants deliberately sabotage the study (e.g. rushing carelessly on purpose to disprove the predicted benefit). Running a small-scale pilot study with a handful of volunteers before the main trial allows the researcher to spot obvious cues, unclear instructions, or ceiling/floor effects in the arithmetic task and fix them before wasting time on full data collection.",
        markScheme: [
          {
            point: "Links both effects to demand characteristics (guessing the aim from cues such as the visible diffuser)",
            keywords: ["demand characteristic", "guess", "cue"],
          },
          {
            point: "Accurately describes the 'please-you' effect (trying to help confirm the hypothesis)",
            keywords: ["help", "confirm", "extra hard", "support"],
          },
          {
            point: "Accurately describes the 'screw-you' effect (deliberately sabotaging / trying to ruin or disprove the hypothesis)",
            keywords: ["sabotag", "ruin", "disprove", "wrong on purpose", "careless"],
          },
          {
            point: "Explains the role of a pilot study (small preliminary trial run to spot cues, unclear instructions, or ceiling/floor difficulty flaws before full testing)",
            keywords: ["small", "trial run", "preliminary", "unclear", "ceiling", "floor", "fix", "before"],
          },
        ],
        commonError:
          "Describing demand characteristics as ONLY trying to please the researcher and forgetting the opposite sabotage ('screw-you') reaction.",
        difficulty: "challenge",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Both effects happen after participants guess the aim — one tries to help confirm it, the other tries to sabotage it.",
          "Explain how a small-scale trial run ('dress rehearsal') catches obvious diffuser cues or bad task difficulty early.",
        ],
        strategy: "Define both demand-characteristic reactions + explain pilot study check",
      },
      {
        kind: "written",
        id: "research-methods-p3-q10",
        question:
          "**Design an Experiment (CIE 0266 Extended Paper 1 Style)**:\nA town council wants to test whether placing **a poster showing a pair of watching eyes** beside a public bicycle rack reduces littering compared with **a plain floral poster**. Design an ethical **independent measures field experiment** to test this. Clearly state:\n1. Your operationalised **IV** and **DV**.\n2. How you will allocate independent groups and standardise **two extraneous situational variables**.\n3. **Two ethical considerations** raised by this field study and how you will deal with each. [6 marks]",
        marks: 6,
        modelAnswer:
          "1) Operationalised variables: The IV is whether an A2 laminated poster showing a pair of direct watching eyes OR an identical-sized A2 floral poster is displayed at eye level beside the bicycle rack. The DV is the number of passers-by out of 50 observed per condition who drop an item of litter on the ground within 2 metres of the rack (Yes/No tally). 2) Design & standardisation: Using an independent measures design, different commuters are tested across matched weekday mornings (e.g. Week 1 Tuesday–Wednesday for Eyes, Week 2 Tuesday–Wednesday for Floral) so no commuter knowingly compares both posters. Standardise extraneous situational variables by running both conditions during the exact same 08:00–10:00 time slot, in dry weather only, with an identical empty recycling bin positioned 1 metre from the rack. 3) Ethics: First, covert field observation prevents prior informed consent; address this by obtaining presumptive consent from a comparable sample of local cyclists beforehand and observing only in a public street where people expect to be seen (upholding privacy). Second, uphold confidentiality and protection from psychological harm by recording only anonymous tally counts (no photos, video, or names) and never confronting or embarrassing anyone who litters.",
        markScheme: [
          {
            point: "Operationalises the IV clearly (specific size/placement of watching-eyes poster vs floral control poster)",
            keywords: ["eyes", "floral", "poster", "a2", "eye level", "display"],
          },
          {
            point: "Operationalises the DV in exact measurable units (e.g. count/proportion of cyclists dropping litter within a fixed distance/time, Yes/No)",
            keywords: ["number of", "count", "tally", "yes/no", "metre", "meter", "drop", "bin"],
          },
          {
            point: "Explains independent measures setup (different cyclists/days per condition) so different people experience each poster",
            keywords: ["different", "separate days", "week 1", "week 2", "independent"],
          },
          {
            point: "Standardises at least two concrete situational variables (e.g. same time of day, dry weather, identical bin distance/emptiness)",
            keywords: ["time of day", "08:00", "weather", "dry", "bin", "same location", "standardis"],
          },
          {
            point: "Identifies 1st ethical issue (lack of informed consent / privacy) with practical resolution (presumptive consent + public setting)",
            keywords: ["presumptive consent", "public", "privacy", "informed consent"],
          },
          {
            point: "Identifies 2nd ethical issue (confidentiality/anonymity OR protection from harm) with practical resolution (anonymous tallies / no photos or names / no confrontation)",
            keywords: ["anonym", "confidential", "no photo", "no name", "confront", "embarrass", "harm"],
          },
        ],
        commonError:
          "Forgetting to keep situational controls constant (e.g. testing Eyes on a rainy Sunday and Floral on a sunny Monday) or claiming commuters can all sign consent forms before walking past a street rack!",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Operationalise BOTH posters (same size/position) and an exact observable littering tally.",
          "Think about real-world street confounds (time of day, weather, overflowing bin) AND public-space ethics (presumptive consent, anonymity, zero confrontation).",
        ],
        strategy: "Check every extended-design bullet: IV/DV + Independent Groups + 2 Situational Controls + 2 Ethics & Fixes",
      },
    ],
  },
  {
    id: "research-methods-p4",
    title: "Written Paper 4 — Non-Experimental Methods, Ethics, Reliability, Validity & Data",
    questions: [
      {
        kind: "written",
        id: "research-methods-p4-q01",
        question:
          "A psychologist interviews teenagers about how they adjust to moving to a new school. Explain **one strength of a structured interview** and **one strength of an unstructured interview** for this study. [2 marks]",
        marks: 2,
        modelAnswer:
          "A strength of a structured interview is that asking identical pre-set questions in the exact same order ensures high reliability and makes answers easy to compare across all teenagers. A strength of an unstructured interview is that adapting follow-up questions to each teenager's answers builds rapport and uncovers rich qualitative depth and unexpected feelings (higher validity).",
        markScheme: [
          {
            point: "Structured interview strength: standardised fixed questions in the same order give high reliability / easy comparison",
            keywords: ["same order", "reliab", "standardis", "compare", "replicat"],
          },
          {
            point: "Unstructured interview strength: flexible follow-up probes build rapport and reveal rich qualitative depth / higher validity",
            keywords: ["follow-up", "rapport", "qualitative", "depth", "rich", "valid", "unexpected"],
          },
        ],
        commonError:
          "Swapping the two strengths by claiming structured interviews give deeper unexpected insights or unstructured interviews are easier to replicate reliably.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: [
          "Link Structured → fixed script / reliability / comparison, and Unstructured → flexible conversation / rapport / rich qualitative depth.",
        ],
        strategy: "Structured = Reliability & comparison; Unstructured = Rapport & rich depth",
      },
      {
        kind: "written",
        id: "research-methods-p4-q02",
        question:
          "A charity runs a face-to-face street survey asking passers-by: *'Don't you think every responsible citizen should recycle every single plastic bottle they use?'* Identify **two self-report biases or question flaws** in this survey and suggest **one concrete improvement** to increase validity. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, the item is a leading question because loaded words like 'Don't you think' and 'responsible citizen' pressure people into agreeing. Second, conducting the survey face-to-face triggers social desirability bias, as pedestrians will exaggerate recycling to appear virtuous to the interviewer. To improve validity, rewrite the item neutrally (e.g. 'Out of the last ten plastic bottles you used, how many did you place in a recycling bin?') and collect replies on an anonymous written or online questionnaire rather than aloud.",
        markScheme: [
          {
            point: "Identifies leading / loaded wording ('Don't you think… responsible citizen')",
            keywords: ["leading", "loaded", "pressure", "biased wording"],
          },
          {
            point: "Identifies social desirability bias (exaggerating recycling to look good face-to-face)",
            keywords: ["social desirability", "look good", "virtuous", "admirable", "exaggerat"],
          },
          {
            point: "Suggests a concrete valid improvement (neutral non-leading phrasing AND/OR anonymous self-completion questionnaire)",
            keywords: ["neutral", "anonym", "written", "online", "how many", "scale"],
          },
        ],
        commonError:
          "Saying 'make it an open question' without removing the leading wording ('Don't you think…') or reducing face-to-face social desirability pressure.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: [
          "Spot BOTH the biased wording ('Don't you think every responsible citizen…') AND the face-to-face pressure to look eco-friendly, then fix them.",
        ],
        strategy: "Spot Leading Wording + Social Desirability → Neutral + Anonymous fix",
      },
      {
        kind: "written",
        id: "research-methods-p4-q03",
        question:
          "A researcher wants to observe teamwork norms among teenage volunteers at a community garden. Compare **participant observation** and **non-participant observation** by explaining **one strength** and **one limitation** of **participant observation** relative to watching from outside the group. [4 marks]",
        marks: 4,
        modelAnswer:
          "A key strength of participant observation is that joining the gardening team allows the researcher to experience group norms, jokes, and subtle social cues from the inside, gaining rich ecological insight that a distant non-participant observer might misinterpret or miss. However, a key limitation compared with non-participant observation is the risk of losing objectivity: forming personal friendships with fellow volunteers can bias which teamwork acts the researcher notices or records, and actively digging/planting makes writing accurate real-time tallies harder.",
        markScheme: [
          {
            point: "Strength identified: researcher joins the group directly to gain insider experience",
            keywords: ["joins", "insider", "inside", "part of the group"],
          },
          {
            point: "Strength explained vs non-participant: captures subtle social context/meaning that a distant observer might miss (higher qualitative validity)",
            keywords: ["social context", "subtle", "miss", "valid", "insight", "norms"],
          },
          {
            point: "Limitation identified: risk of losing objectivity / subjective bias (or difficulty recording accurately while participating)",
            keywords: ["objectiv", "subjectiv", "bias", "harder to record", "tallies"],
          },
          {
            point: "Limitation explained in context: emotional involvement/friendships with teenage volunteers skew what is recorded compared with a detached non-participant observer",
            keywords: ["friendship", "emotional", "involvement", "attach", "detached", "distant"],
          },
        ],
        commonError:
          "Confusing participant/non-participant (observer role inside vs outside the group) with covert/overt (whether the group knows they are being watched)!",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Focus strictly on observer ROLE (joining the volunteers vs watching from a distance), NOT covert vs overt!",
          "Contrast deep insider social context against the danger of losing objectivity.",
        ],
        strategy: "Participant role = Insider context vs Risk of losing objectivity",
      },
      {
        kind: "written",
        id: "research-methods-p4-q04",
        question:
          "Compare **event sampling** and **time sampling** in a structured classroom observation of pupils helping classmates, explaining **when each method is most appropriate** and **one limitation of each**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Event sampling counts every single occurrence of a target helping act throughout the lesson and is most appropriate for infrequent, distinct behaviours (such as lending a calculator); however, its limitation is that during fast, overlapping bursts of classroom activity, the observer can become overwhelmed and miss acts. Time sampling records whatever helping behaviour is occurring only at fixed periodic intervals (e.g. every 30 seconds) and is most appropriate in very busy classrooms with frequent behaviour; however, its limitation is that brief helping acts occurring between the fixed intervals go completely unrecorded, producing an unrepresentative snapshot.",
        markScheme: [
          {
            point: "Event sampling best use: counting every occurrence — best for infrequent / discrete behaviours",
            keywords: ["every occurrence", "every time", "infrequent", "rare", "discrete"],
          },
          {
            point: "Event sampling limitation: fast / overlapping actions in busy scenes can overwhelm the observer and be missed",
            keywords: ["fast", "overlapping", "overwhelm", "busy", "miss"],
          },
          {
            point: "Time sampling best use: recording at fixed intervals (e.g. every 30 s) — best for managing busy, frequent classroom behaviour",
            keywords: ["fixed interval", "30 second", "60 second", "manageable", "busy", "frequent"],
          },
          {
            point: "Time sampling limitation: misses brief behaviours that happen between the fixed intervals (unrepresentative snapshot)",
            keywords: ["between", "unrecorded", "snapshot", "unrepresentative"],
          },
        ],
        commonError:
          "Defining event sampling as 'recording only one event' instead of counting EVERY occurrence of the target behaviour throughout the observation period.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "For event sampling: pair 'infrequent behaviours' (best use) with 'fast overlapping events missed' (limitation).",
          "For time sampling: pair 'busy frequent scenes' (best use) with 'behaviours occurring between fixed intervals missed' (limitation).",
        ],
        strategy: "Match each sampling method to its exact ideal setting + blind spot",
      },
      {
        kind: "written",
        id: "research-methods-p4-q05",
        question:
          "A researcher plans a covert observation in a shopping-centre food court where a confederate accidentally drops a tray of fruit to see whether passing teenagers help pick it up. Identify **two ethical issues** raised by this plan and explain a **practical way** to address each issue. [4 marks]",
        marks: 4,
        modelAnswer:
          "Issue 1 is deception and lack of prior informed consent (especially since passing teenagers may be under 16): the researcher can address this by obtaining presumptive consent from a comparable sample of teenagers and parents beforehand, securing ethical committee approval, and keeping covert observation strictly inside the public food court where people expect to be seen (respecting privacy). Issue 2 is confidentiality and potential psychological harm (embarrassment or guilt if a teenager walks past): the researcher can address this by recording only anonymous tally counts with zero names, photos, or video, keeping the spilled-fruit incident brief and non-threatening so distress stays no greater than everyday life.",
        markScheme: [
          {
            point: "Identifies 1st ethical issue (deception, lack of informed consent / under-16 consent, or right to withdraw)",
            keywords: ["deception", "informed consent", "under 16", "under-16", "withdraw"],
          },
          {
            point: "Gives practical resolution for 1st issue (presumptive consent, ethics approval, public-place privacy, or debriefing where feasible)",
            keywords: ["presumptive consent", "public", "privacy", "debrief", "committee"],
          },
          {
            point: "Identifies 2nd distinct ethical issue (protection from psychological harm/guilt OR confidentiality/anonymity)",
            keywords: ["harm", "guilt", "distress", "embarrass", "confidential", "anonym"],
          },
          {
            point: "Gives practical resolution for 2nd issue (anonymous tallies with no names/photos OR keeping incident brief/low-stress within everyday levels)",
            keywords: ["no name", "no photo", "tally", "brief", "everyday", "non-threatening"],
          },
        ],
        commonError:
          "Claiming the researcher can ask every teenager's parents for signed consent BEFORE dropping the tray — doing so would ruin the covert nature and trigger demand characteristics!",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Pick TWO distinct guidelines from DRIP + Confidentiality + Privacy (e.g. Deception/Consent and Confidentiality/Harm).",
          "Use realistic field workarounds: presumptive consent, public-space privacy, anonymous tallies, and everyday-level brief trials.",
        ],
        strategy: "Name 2 DRIP+CC issues + pair each with a practical field-study fix",
      },
      {
        kind: "written",
        id: "research-methods-p4-q06",
        question:
          "A researcher creates a new 12-item 'Sleep Routine Questionnaire' and checks its **test-retest reliability**, finding only a weak positive correlation (`+0.35`) between scores collected two weeks apart. Describe **how** test-retest reliability is assessed and explain **two practical ways** the researcher could improve the questionnaire's reliability. [4 marks]",
        marks: 4,
        modelAnswer:
          "To assess test-retest reliability, the researcher administers the exact same 12-item questionnaire to the exact same group of participants on two separate occasions (here two weeks apart) under standardised conditions and correlates the two sets of scores — strong reliability requires a correlation of roughly +0.80 or higher. First, the researcher can improve reliability by rewriting vague, ambiguous, or double-barrelled items into clear, concrete closed questions (such as exact Likert ratings or specific bedtime brackets). Second, the researcher can remove subjective open questions or standardise administration instructions and run a pilot study to verify that respondents interpret every question identically.",
        markScheme: [
          {
            point: "Describes procedure: give the exact same questionnaire to the same participants on two separate occasions",
            keywords: ["same questionnaire", "same test", "same participants", "two separate", "twice"],
          },
          {
            point: "Describes scoring check: correlate the two sets of scores (expecting a strong positive correlation ≥ +0.80)",
            keywords: ["correlat", "0.8", "+0.80", "80%", "strong positive"],
          },
          {
            point: "Improvement 1: rewrite vague or ambiguous wording into clear, specific closed items (e.g. Likert scales)",
            keywords: ["ambiguous", "vague", "rewrite", "closed", "likert", "clear"],
          },
          {
            point: "Improvement 2: standardise instructions/conditions OR remove unstable/open items OR pilot-test questions",
            keywords: ["standardis", "open question", "pilot", "remove", "identical"],
          },
        ],
        commonError:
          "Confusing test-retest reliability with inter-observer reliability (suggesting two observers watch participants fill out the form) instead of clarifying ambiguous items!",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Spell out the exact test-retest method (same test + same people + two occasions + correlate ≥ +0.80).",
          "Ask WHY the same respondents answered differently two weeks later (ambiguous items, unstandardised open questions) and fix those directly!",
        ],
        strategy: "Same test twice + Correlate (≥+0.80) → Clarify closed items + Standardise",
      },
      {
        kind: "written",
        id: "research-methods-p4-q07",
        question:
          "Consider two psychological datasets:\n- **Dataset A**: Reaction times (ms) of 7 adults: `290, 305, 310, 315, 320, 325, 1,450`.\n- **Dataset B**: 100 teenagers' single favourite dream genre (`Adventure: 42`, `School: 31`, `Flying: 19`, `Other: 8`).\n\nState the **most appropriate measure of central tendency** for Dataset A and for Dataset B, justifying **each** choice. [4 marks]",
        marks: 4,
        modelAnswer:
          "For Dataset A, the most appropriate measure is the median (315 ms), because 1,450 ms is an extreme anomalous outlier that would severely pull the arithmetic mean upward (to 473.6 ms, higher than six of the seven scores), whereas the median is unaffected by extreme values. For Dataset B, the most appropriate measure is the mode ('Adventure', chosen by 42 teenagers), because dream genres are nominal/categorical data that cannot be added or averaged numerically — only the most frequently occurring category makes mathematical sense.",
        markScheme: [
          {
            point: "Selects median for Dataset A",
            keywords: ["median"],
          },
          {
            point: "Justifies median for Dataset A: extreme outlier (1,450 ms) distorts/skews the mean, whereas median resists outliers",
            keywords: ["outlier", "1,450", "1450", "distort", "skew", "unaffected", "pull"],
          },
          {
            point: "Selects mode for Dataset B",
            keywords: ["mode"],
          },
          {
            point: "Justifies mode for Dataset B: dream genres are nominal/categorical data, so only the most frequent category ('Adventure') can be identified",
            keywords: ["nominal", "categor", "most frequent", "adventure", "cannot average", "cannot be added"],
          },
        ],
        commonError:
          "Choosing the mean for Dataset A without spotting the extreme 1,450 ms outlier, or trying to calculate a median on unordered nominal categories in Dataset B.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Look at the final number in Dataset A (`1,450 ms`) compared with the other six scores (`290`–`325 ms`)!",
          "Can you add 'Adventure' + 'School' and divide by 2 in Dataset B?",
        ],
        strategy: "Extreme outlier → Median; Nominal categories → Mode",
      },
      {
        kind: "written",
        id: "research-methods-p4-q08",
        question:
          "A psychologist investigating teenage insomnia can either analyse **anonymised national hospital sleep-clinic archives** (secondary quantitative data) or conduct **unstructured interviews analysed via content analysis**. Explain **one strength and one limitation of secondary data**, and explain how **content analysis** converts qualitative interview transcripts into quantitative data. [4 marks]",
        marks: 4,
        modelAnswer:
          "A strength of secondary hospital archive data is that it is fast, inexpensive, and provides a very large sample already collected across the nation, saving months of primary data gathering. A limitation is that because the records were originally collected by others for clinical rather than research purposes, the definitions of insomnia or quality controls may not precisely match the psychologist's hypothesis. In content analysis, the researcher reads through the qualitative interview transcripts, creates operationalised coding categories for recurring themes (such as 'exam worry' or 'late-night gaming'), and tallies how many times each theme appears to generate objective quantitative frequencies.",
        markScheme: [
          {
            point: "Secondary data strength: fast, cheap, and/or large-scale pre-existing dataset",
            keywords: ["fast", "quick", "cheap", "inexpensive", "large", "already collected"],
          },
          {
            point: "Secondary data limitation: collected by someone else so definitions, criteria, or quality controls may not exactly match the new aim",
            keywords: ["someone else", "original", "not match", "definition", "quality", "aim"],
          },
          {
            point: "Content analysis step 1: defines operationalised coding categories / recurring themes from the qualitative transcripts",
            keywords: ["coding", "categor", "theme", "transcript"],
          },
          {
            point: "Content analysis step 2: counts/tallies how often each theme occurs to produce quantitative numerical frequencies",
            keywords: ["tally", "tallies", "count", "frequenc", "how many times", "numerical"],
          },
        ],
        commonError:
          "Defining secondary data as 'qualitative data' — secondary data can be quantitative (hospital stats, meta-analyses) or qualitative (existing diaries); the distinction is WHO collected it first-hand!",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Contrast secondary data's speed/scale against having zero control over original definitions and quality.",
          "Explain BOTH steps of content analysis: creating theme categories + tallying their frequencies into numbers.",
        ],
        strategy: "Secondary (fast/large vs mismatched definitions) + Content Analysis (themes → tallies)",
      },
      {
        kind: "written",
        id: "research-methods-p4-q09",
        question:
          "Examine the summary results table from an experiment testing how **lighting colour** affects sustained-attention error counts on a 10-minute proofreading task:\n\n| Lighting Condition | Mean Proofreading Errors | Range of Errors |\n|---|---|---|\n| Cool White Light | 4.5 | 2 |\n| Warm Dim Light | 9.8 | 11 |\n\n1. Interpret what **both** the **mean** and the **range** reveal about proofreading accuracy across the two conditions.\n2. Name and justify the **most appropriate graph** to display the mean errors for these two conditions. [5 marks]",
        marks: 5,
        modelAnswer:
          "1) First, the mean number of proofreading errors in Cool White Light (4.5 errors) is less than half the mean in Warm Dim Light (9.8 errors), showing that cool white lighting led to markedly higher average proofreading accuracy (fewer mistakes). Second, the range in Cool White Light (2 errors) is much smaller than in Warm Dim Light (11 errors), indicating that participant accuracy was tightly clustered and consistent under cool white light, whereas performance under warm dim light varied widely across individuals. 2) The most appropriate graph is a bar chart (with equal gaps between bars) because the two lighting conditions (Cool White Light and Warm Dim Light) are discrete, separate categories plotted against mean proofreading errors on the y-axis.",
        markScheme: [
          {
            point: "Compares means using exact table figures (4.5 vs 9.8 errors)",
            keywords: ["4.5", "9.8", "less than half", "lower mean", "fewer errors"],
          },
          {
            point: "Interprets mean accurately (Cool White Light produced higher average proofreading accuracy / fewer mistakes)",
            keywords: ["more accurate", "higher average", "better accuracy", "fewer mistakes", "fewer errors on average"],
          },
          {
            point: "Compares ranges using exact figures (2 vs 11) and interprets consistency/spread (Cool White more consistent; Warm Dim more varied/dispersed)",
            keywords: ["consistent", "consistency", "spread", "varied", "clustered", "dispersed"],
          },
          {
            point: "Selects a bar chart (noting gaps between bars)",
            keywords: ["bar chart", "bar graph", "gaps"],
          },
          {
            point: "Justifies bar chart accurately: the two lighting conditions are discrete / separate nominal categories",
            keywords: ["discrete", "separate", "categor", "nominal"],
          },
        ],
        commonError:
          "Misreading error counts backwards (claiming 9.8 means 'better proofreading') — fewer ERRORS means BETTER accuracy! Also choosing a histogram instead of a bar chart for discrete lighting conditions.",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Watch the direction of the DV carefully: these are ERROR counts, so a LOWER mean (4.5 vs 9.8) means BETTER proofreading!",
          "Compare BOTH averages and consistency (range 2 vs 11), then justify why discrete categories require a bar chart with gaps.",
        ],
        strategy: "Check DV polarity (lower errors = better) + Mean & Range + Discrete → Bar chart",
      },
      {
        kind: "written",
        id: "research-methods-p4-q10",
        question:
          "Evaluate a **1972 controlled laboratory study** in which **30 male European university volunteers** completed a 20-minute artificial dot-tracking task after being deceived into thinking a buzzer signalled peer disapproval, and then received a full debrief afterwards. Using the **`GRAVE`** framework, evaluate **Population Validity (Generalisability)**, **Temporal Validity**, **Ecological Validity**, **Reliability**, and **Ethics**. [6 marks]",
        marks: 6,
        modelAnswer:
          "Population Validity (Generalisability): The small volunteer sample of 30 male European undergraduates is gender-biased (androcentric), culturally narrow (WEIRD), and prone to volunteer bias, so results cannot safely generalise to women, older non-students, or non-Western cultures. Temporal Validity: Because the data was collected in 1972, over five decades ago, social norms around peer disapproval and digital interaction have changed dramatically, questioning whether the findings still hold today. Ecological Validity: Tracking artificial dots in a controlled laboratory booth for 20 minutes lacks mundane realism compared with everyday workplace or social tasks, reducing ecological validity. Reliability: However, using a tightly controlled laboratory setup with standardised 20-minute timings and scripted buzzer cues makes exact replication straightforward, giving high reliability. Ethics (Issue): Misleading participants about peer disapproval breached deception/informed consent and risked psychological distress or embarrassment during the trial. Ethics (Evaluation of Debrief): Although a full debrief afterwards helps restore wellbeing, reveal the deception, and offer data withdrawal, debriefing happens *after* the study and cannot retroactively prevent the ethical breach or serve as prior informed consent.",
        markScheme: [
          {
            point: "Population validity: critiques narrow sample (30 male European university volunteers / volunteer bias) limiting generalisability to women, other ages, or non-Western cultures",
            keywords: ["androcentric", "women", "female", "weird", "volunteer bias", "non-western", "other cultures"],
          },
          {
            point: "Temporal validity: critiques historical age (1972 — decades ago) as social norms/technology have changed since then",
            keywords: ["1972", "decades ago", "modern", "changed", "outdated", "today"],
          },
          {
            point: "Ecological validity: critiques artificial 20-minute dot-tracking lab task as lacking mundane realism for everyday life",
            keywords: ["mundane realism", "artificial", "everyday", "real-world", "real life"],
          },
          {
            point: "Reliability strength: standardised controlled lab procedure/timings make replication easy and results consistent",
            keywords: ["standardis", "replicat", "consistent", "tightly controlled"],
          },
          {
            point: "Ethics critique: identifies deception / lack of informed consent AND psychological harm/distress from fake peer disapproval",
            keywords: ["deception", "informed consent", "distress", "embarrass", "psychological harm"],
          },
          {
            point: "Evaluates debrief accurately: restores wellbeing and offers data withdrawal afterwards, but cannot replace prior informed consent or prevent harm during the trial",
            keywords: ["after", "cannot replace", "retroactive", "data withdrawal", "restore", "wellbeing"],
          },
        ],
        commonError:
          "Writing 'the debrief fixed the ethics completely' or listing GRAVE headings generically without tying every critique directly to '1972', '30 male European volunteers', 'dot-tracking', and 'fake peer-disapproval buzzer'!",
        difficulty: "challenge",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Mine every single adjective in the stem: '1972' → Temporal; '30 male European volunteers' → Population; 'dot-tracking lab' → Ecological & Reliability; 'deceived buzzer + debrief' → Ethics!",
          "Remember the crucial nuance on debriefing: it mitigates harm afterwards, yet NEVER substitutes for prior informed consent!",
        ],
        strategy: "Contextualise every GRAVE pillar directly to the stem details",
      },
    ],
  },
];
