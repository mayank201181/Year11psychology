import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "prosocial-behaviour-p3",
    title: "Written Paper 3: Bystander Decisions, Social Identity & Biological Explanations",
    questions: [
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q01",
        question:
          "Define **prosocial behaviour**, explain how **altruism** differs from it, and give **one** concrete everyday example of a prosocial act that is *not* altruistic. [3 marks]",
        marks: 3,
        modelAnswer:
          "Prosocial behaviour is any voluntary action intended to benefit another person or group, regardless of the helper's motive. Altruism is a stricter subcategory in which helping is motivated purely by an unselfish desire to improve another person's welfare at a personal cost, with zero expectation of external or internal reward. For example, a student who volunteers at a charity solely to win praise from teachers or strengthen a university application is acting prosocially (voluntarily benefiting others) but not altruistically (because they expect personal gain).",
        markScheme: [
          {
            point: "Defines prosocial behaviour as any voluntary action intended to benefit others regardless of motive",
            keywords: ["voluntary", "benefit", "intended", "regardless"],
          },
          {
            point: "Defines altruism as helping purely for another's welfare at personal cost with no expected external or internal reward",
            keywords: ["unselfish", "purely", "welfare", "zero expectation", "no expected"],
          },
          {
            point: "Provides a concrete everyday example of voluntary helping driven by personal gain (e.g. praise, scholarship, tax relief, guilt relief)",
            keywords: ["praise", "application", "scholarship", "reputation", "reward", "guilt", "gain"],
          },
        ],
        commonError:
          "Writing that an act done for praise is 'not prosocial' — any voluntary act that benefits others is still prosocial; it simply fails to qualify as pure altruism.",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Treat prosocial behaviour as the broad umbrella (any voluntary helpful act) and altruism as the strict selfless subtype.",
          "Pick an everyday charitable act where the helper gains something back (like praise or CV credit).",
        ],
        strategy: "Define umbrella → define subtype → illustrate gap",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q02",
        question:
          "Describe the **procedure** (including the **independent variable** and **dependent variables**) of **Darley & Latané's (1968)** intercom seizure experiment, and explain why non-helpers' post-interview reactions challenged the view that bystanders are simply cold and indifferent. [4 marks]",
        marks: 4,
        modelAnswer:
          "Each New York University student (59 female, 13 male) sat alone in a soundproof cubicle speaking via headphones and a turn-limited microphone (two-minute turns) about adjusting to city university life, so participants could neither see nor coordinate with one another when a pre-recorded male confederate choked and pleaded for help during a simulated epileptic seizure. The independent variable was perceived group size: 2-person (0 other bystanders), 3-person (1 other bystander), or 6-person (4 other bystanders). The two dependent variables were the percentage leaving their cubicle to report the emergency before the end of the seizure (85%, 62%, 31%) and response latency in seconds (52 s, 93 s, 166 s). During debriefing interviews, non-helpers had sweaty palms, trembling hands, and high anxiety, proving they suffered acute moral conflict rather than callous apathy.",
        markScheme: [
          {
            point: "Describes core cubicle/intercom procedure: isolated soundproof cubicles, turn-limited microphones, pre-recorded simulated epileptic seizure",
            keywords: ["cubicle", "soundproof", "microphone", "pre-recorded", "epileptic", "two-minute"],
          },
          {
            point: "Correctly states the manipulated IV: perceived group size (2-person / 0 others, 3-person / 1 other, 6-person / 4 others)",
            keywords: ["group size", "2-person", "3-person", "6-person", "4 other"],
          },
          {
            point: "Correctly states both DVs: percentage reporting before the end of the seizure and response latency in seconds",
            keywords: ["percentage", "end of the seizure", "latency", "seconds", "85%", "31%"],
          },
          {
            point: "Explains post-interview evidence: sweaty palms, trembling hands, and anxiety proved intense moral conflict rather than cold indifference",
            keywords: ["sweaty", "trembling", "anxiety", "conflict", "callous"],
          },
        ],
        commonError:
          "Listing only helping percentage as the DV and omitting response latency in seconds, or forgetting the physical signs of anxiety (sweaty palms, trembling hands) during post-interviews.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Mention soundproof cubicles, two-minute intercom turns, and the pre-recorded confederate.",
          "State ALL THREE perceived group sizes (IV) and BOTH measured outcomes (DVs).",
          "Recall what non-helpers' hands and palms looked like after the 6-minute cut-off!",
        ],
        strategy: "Cover procedure + IV + 2 DVs + post-interview insight",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q03",
        question:
          "During rush hour at a railway station, Amir spots smoke seeping from a locker and immediately recognises a fire risk while nobody else is looking. However, holding two suitcases, he thinks: *'I have no idea how to operate that fire extinguisher, and commuters filming on their phones will laugh at me if it turns out to be harmless steam.'* Apply **Steps 4 and 5** of **Latané & Darley's (1970)** cognitive decision model to explain why Amir walks away without intervening. [4 marks]",
        marks: 4,
        modelAnswer:
          "Amir has already noticed the smoke (Step 1), recognised the fire risk (Step 2), and felt personally responsible because nobody else was looking (Step 3). First, Step 4 (knowing how to help / competence) blocks Amir because he lacks the practical skill to operate the station fire extinguisher, leaving him unsure what effective form of assistance to provide. Second, Step 5 (deciding to implement help) blocks him via audience inhibition: Amir fears public embarrassment and ridicule from filming commuters if the smoke proves to be a false alarm, alongside the physical inconvenience and danger of intervening while carrying two suitcases.",
        markScheme: [
          {
            point: "Correctly names Step 4: knowing how to help / possessing competence or form of assistance",
            keywords: ["step 4", "know how", "knowing how", "competence", "skill"],
          },
          {
            point: "Applies Step 4 to Amir: he lacks practical ability to operate the fire extinguisher",
            keywords: ["extinguisher", "operate", "practical", "form of assistance", "unsure"],
          },
          {
            point: "Correctly names Step 5: deciding to implement help and identifies audience inhibition (and/or danger/cost)",
            keywords: ["step 5", "implement", "audience inhibition"],
          },
          {
            point: "Applies Step 5 to Amir: fears looking foolish / being laughed at by filming commuters if it is a false alarm (plus inconvenience/danger with suitcases)",
            keywords: ["embarrassment", "ridicule", "foolish", "false alarm", "suitcases", "danger"],
          },
        ],
        commonError:
          "Writing about pluralistic ignorance (Step 2) or diffusion of responsibility (Step 3) when the stem explicitly asks for Steps 4 and 5 and confirms Amir already noticed the fire risk alone.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Check what Step 4 tests (competence/skills) and link it to the fire extinguisher.",
          "Check what Step 5 tests (implementing help) and link *audience inhibition* to the commuters filming on phones.",
        ],
        strategy: "Name exact step + barrier, then anchor to Amir",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q04",
        question:
          "Describe the **aim, procedure, and key findings** of **Levine, Prosser, Evans & Reicher's (2005)** compulsory social-identity helping study (covering both Study 1 and Study 2), and state its main conclusion. [5 marks]",
        marks: 5,
        modelAnswer:
          "Levine et al. (2005) aimed to test whether shared in-group social identity — and widening group boundaries — influences real-world emergency helping. In the campus field procedure, male Manchester United fans walking between buildings passed a confederate jogger who slipped, cried out, and clutched his ankle in pain while wearing either a Manchester United shirt (in-group), a rival Liverpool FC shirt (out-group), or a plain unbranded shirt. In Study 1, after answering questions making their Manchester United identity salient, 92% (12/13) helped the Manchester United shirt compared with only 30% for the Liverpool shirt and 33% (4/12) for the plain shirt. In Study 2, when researchers primed a broader superordinate identity ('being a football fan' in general), helping for the rival Liverpool shirt surged from 30% to 70%, while the plain unbranded shirt stayed low at 22%. The researchers concluded that bystanders preferentially help victims categorised as in-group members, and expanding the inclusive boundary of 'us' dramatically increases real-world emergency intervention.",
        markScheme: [
          {
            point: "States aim: testing whether shared in-group social identity and widening group boundaries affect real-life emergency helping",
            keywords: ["in-group", "social identity", "boundaries", "emergency"],
          },
          {
            point: "Describes procedure: male Manchester United fans walking between campus buildings passed a staged injured jogger clutching his ankle in Man Utd, Liverpool FC, or plain shirt",
            keywords: ["manchester united", "jogger", "ankle", "liverpool", "plain"],
          },
          {
            point: "Reports Study 1 results accurately: 92% (12/13) Man Utd vs 30% Liverpool rival and 33% (4/12) plain shirt",
            keywords: ["92%", "30%", "33%"],
          },
          {
            point: "Reports Study 2 results accurately: inclusive 'football fan' prime boosted Liverpool helping to 70% while plain shirt stayed low at 22%",
            keywords: ["football fan", "70%", "22%", "superordinate", "inclusive"],
          },
          {
            point: "States conclusion: bystanders preferentially assist in-group members and recategorising/widening 'us' sharply raises helping",
            keywords: ["categorised", "categorized", "expanding", "widening", "us", "preferentially"],
          },
        ],
        commonError:
          "Confusing Levine et al. (2005) football fans with Levine et al. (2001) 23-city dropped-pen helping, or omitting the plain-shirt baseline results (33% in Study 1; 22% in Study 2).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Include all three shirts (Manchester United, Liverpool FC, plain unbranded) in the ankle-injury campus scenario.",
          "Quote exact Study 1 percentages (92%, 30%, 33%) AND exact Study 2 shifts (Liverpool → 70%, plain → 22%).",
        ],
        strategy: "Aim → Procedure → Study 1 → Study 2 → Conclusion",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q05",
        question:
          "Late at night outside a convenience store, Chloe sees an aggressive stranger shove an elderly shopper onto the pavement. Chloe feels intense shock and guilt watching the shopper hurt, yet fears being attacked if she steps forward physically. Using **Piliavin's Arousal–Cost–Reward Matrix**, identify Chloe's cost combination and explain **two** distinct responses the model predicts she could take. [3 marks]",
        marks: 3,
        modelAnswer:
          "Chloe faces the high cost of helping (risk of physical assault from an aggressive attacker) combined with a high cost of not helping (intense empathic distress and self-blame for leaving an elderly shopper injured). First, Piliavin's matrix predicts she may reduce helping cost via indirect help — retreating to a safe distance and telephoning police or alerting store security to intervene. Second, she may lower the cost of not helping through cognitive reinterpretation — mentally redefining the incident as less serious or persuading herself that someone inside the store has already called an ambulance.",
        markScheme: [
          {
            point: "Identifies the exact matrix quadrant: BOTH high cost of helping (risk of assault) AND high cost of not helping (strong guilt/empathic distress)",
            keywords: ["high cost of helping", "high cost of not helping", "both high", "assault", "empathic distress"],
          },
          {
            point: "Explains Response 1: indirect help (calling police, alerting security/staff from safety to lower helping cost)",
            keywords: ["indirect", "police", "security", "safe", "telephoning", "calling"],
          },
          {
            point: "Explains Response 2: cognitive reinterpretation (mentally minimising severity, blaming the victim, or assuming someone else called to reduce guilt)",
            keywords: ["cognitive reinterpretation", "reinterpretation", "redefining", "minimis", "blaming"],
          },
        ],
        commonError:
          "Predicting that Chloe will simply walk away calmly without conflict — Piliavin predicts simple ignoring only when the cost of NOT helping is low, not when guilt is high.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Classify both axes of the 2×2 matrix for Chloe first (danger of intervening vs guilt of walking away).",
          "Recall the two ways to escape the high/high dilemma: lower helping cost (indirect action) or lower guilt (mental reframing).",
        ],
        strategy: "Identify quadrant + explain both high/high solutions",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q06",
        question:
          "Using findings from **Levine, Norenzayan & Philbrick (2001)** and **Darley & Batson (1973)**, explain how **cultural norms**, **economic pace of life**, and **immediate time pressure** influence helping toward strangers. [4 marks]",
        marks: 4,
        modelAnswer:
          "In Levine et al.'s (2001) field study staging three non-emergency tests (dropped pen, leg-brace magazines, blind pedestrian at traffic lights) across 23 large cities, cultural scripts of Latin American simpatía — valuing warmth, politeness, and interpersonal harmony — predicted the highest stranger helping in cities like Rio de Janeiro (~93%) and San José (~91%). Conversely, helping was lower in countries with high economic productivity (GDP/purchasing power), and the lowest rates were in cities such as Kuala Lumpur (~40%), New York (~45%), and Singapore (~48%). Similarly, at the individual situational level, Darley & Batson (1973) showed that immediate time pressure dramatically suppressed helping among seminary students walking past a slumped coughing stranger: 63% helped when unhurried and 45% in moderate hurry, plummeting to just 10% when running late — even when preparing a talk on the Good Samaritan parable.",
        markScheme: [
          {
            point: "Links Levine et al. (2001) 23-city study to cultural simpatía norms boosting warmth/helping (e.g. Rio ~93%, San José ~91%, Lilongwe ~86%)",
            keywords: ["simpatía", "simpatia", "rio", "san josé", "san jose", "23", "warmth"],
          },
          {
            point: "Explains negative link between high economic productivity (GDP/purchasing power) and helping (e.g. KL ~40%, NYC ~45%, Singapore ~48%)",
            keywords: ["economic productivity", "gdp", "purchasing power", "singapore", "kuala lumpur", "new york"],
          },
          {
            point: "Describes Darley & Batson (1973) seminary Good Samaritan hurry results (63% low hurry, 45% medium, 10% high hurry)",
            keywords: ["63%", "45%", "10%", "seminary", "good samaritan"],
          },
          {
            point: "Concludes that situational rush/pace reduces noticing and raises time-cost of stopping, overriding personal values",
            keywords: ["time", "late", "hurry", "situational", "override", "overriding", "unhurried"],
          },
        ],
        commonError:
          "Describing only Levine et al. (2001) or writing vaguely about 'friendly countries' without naming simpatía, fast walking pace/GDP, or Darley & Batson's 63% → 45% → 10% figures.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Name the Spanish cultural norm from Levine et al. (2001) plus top vs bottom cities.",
          "Include Darley & Batson's (1973) exact hurry percentages (63%, 45%, 10%) for seminary students.",
        ],
        strategy: "Culture (simpatía) + Pace/GDP + Time pressure stats",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q07",
        question:
          "Explain **Hamilton's (1964) kin selection theory** by defining **inclusive fitness** and applying **Hamilton's Rule** (`{{r * B > C}}`) to show why natural selection favours accepting a personal survival cost of **{{C = 0.35}}** to save a **full sister** (`{{B = 1.00}}`), but **not** a single **first cousin** (`{{B = 1.00}}`). [4 marks]",
        marks: 4,
        modelAnswer:
          "Hamilton's kin selection theory argues that natural selection favours genes promoting costly help toward biological relatives because doing so increases inclusive fitness — the sum of an individual's direct fitness (own offspring) and indirect fitness (extra survival and reproduction of kin carrying shared alleles). Under Hamilton's Rule (r × B > C), a full sister shares genetic relatedness r = 0.50, yielding r × B = 0.50 × 1.00 = 0.50; because 0.50 exceeds the personal cost C = 0.35, saving her increases net allele survival and is favoured by selection. In contrast, a single first cousin shares only r = 0.125, yielding r × B = 0.125 × 1.00 = 0.125; because 0.125 is smaller than C = 0.35, kin selection does not favour risking one's life for one first cousin alone.",
        markScheme: [
          {
            point: "Defines inclusive fitness as direct fitness (own offspring) plus indirect fitness (reproductive success of genetic relatives sharing alleles)",
            keywords: ["direct fitness", "indirect fitness", "offspring", "shared alleles", "alleles"],
          },
          {
            point: "Applies full sister relatedness r = 0.50 accurately: 0.50 × 1.00 = 0.50",
            keywords: ["0.50", "0.5", "50%"],
          },
          {
            point: "Concludes 0.50 > 0.35 satisfies r × B > C so saving the full sister is favoured by kin selection",
            keywords: ["exceeds", "greater", "favoured", "favored", "0.50 > 0.35"],
          },
          {
            point: "Applies first cousin relatedness r = 0.125 accurately: 0.125 × 1.00 = 0.125 < 0.35, so rescue is NOT favoured",
            keywords: ["0.125", "12.5%", "smaller", "less than", "not favour", "not favor"],
          },
        ],
        commonError:
          "Using r = 0.25 for a first cousin (which is actually an aunt, grandparent, or half-sibling) instead of r = 0.125, or forgetting to define both direct and indirect fitness.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Break inclusive fitness into direct + indirect fitness first.",
          "Check exact relatedness values: full sibling = 0.50, first cousin = 0.125, then compare both r × B products against 0.35.",
        ],
        strategy: "Define inclusive fitness → compute sibling → compute cousin",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q08",
        question:
          "Describe the **sample, measurement tool, and biometric findings** of **Rushton's (2004)** compulsory twin study of social responsibility, and explain **one** methodological limitation shared with **Rushton et al. (1986)**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Rushton (2004) studied a sample of 322 adult twin pairs, comprising 174 monozygotic (identical) pairs and 148 dizygotic (fraternal) pairs. Participants completed the 22-item Social Responsibility Questionnaire measuring prosocial attitudes and civic duty. Biometric modelling attributed 42% of variance in social responsibility to genetic factors, 23% to shared family environment, and 35% to non-shared unique environment (and error). A major methodological limitation shared with Rushton et al. (1986) is reliance on self-report questionnaires rather than observed costly helping: respondents may exaggerate their own civic kindness due to social desirability bias (alternatively, the equal environments assumption may be violated because identical-looking MZ twins are treated more similarly by parents and peers than DZ twins, inflating heritability estimates).",
        markScheme: [
          {
            point: "States exact sample: 322 adult twin pairs (174 MZ identical pairs and 148 DZ fraternal pairs)",
            keywords: ["322", "174", "148", "monozygotic", "dizygotic"],
          },
          {
            point: "Identifies measurement tool: 22-item Social Responsibility Questionnaire (self-report scale of prosocial attitudes/civic duty)",
            keywords: ["22-item", "questionnaire", "civic", "self-report", "scale"],
          },
          {
            point: "Reports exact biometric variance split: 42% genetic, 23% shared family environment, 35% non-shared unique environment",
            keywords: ["42%", "23%", "35%"],
          },
          {
            point: "Explains one shared limitation clearly: self-report social desirability bias (overclaiming kindness vs real emergencies) OR violation of the equal environments assumption",
            keywords: ["social desirability", "exaggerate", "equal environments", "treated more similarly", "inflating"],
          },
        ],
        commonError:
          "Mixing up Rushton (2004)'s sample and results (322 pairs; 42% / 23% / 35%) with Rushton et al. (1986)'s 573 pairs (~50% / ~0% / ~50%).",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Recall the exact 2004 counts: 322 twin pairs = 174 MZ + 148 DZ.",
          "Recall the exact variance percentages: 42% genes, 23% shared, 35% non-shared.",
          "Think about how questionnaires (social desirability) or MZ treatment (equal environments) threaten validity.",
        ],
        strategy: "Sample → Tool → Exact % split → Methodological critique",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q09",
        question:
          "Explain how the cross-cultural studies of **Burnstein, Crandall & Kitayama (1994)** and **Madsen et al. (2007)** provide empirical support for **kin selection**, and outline **one** neurobiological mechanism involved in human helping. [4 marks]",
        marks: 4,
        modelAnswer:
          "Burnstein, Crandall & Kitayama (1994) tested American and Japanese participants on hypothetical rescue choices and found that in high-stakes life-or-death house-fire scenarios, participants across both cultures overwhelmingly prioritised rescuing close, young kin (r = 0.50) over distant relatives (r = 0.125), whereas relatedness mattered far less in low-stakes everyday errands — matching Hamilton's prediction that kin selection peaks when reproductive benefit B is highest. Madsen et al. (2007) added objective behavioural support across British and South African Zulu participants: volunteers endured a physically painful wall-sit squat longest to earn money or food for r = 0.50 relatives, less for r = 0.25 relatives, and least for r = 0.125 relatives, showing willingness to pay real physical cost tracks genetic relatedness universally. At the neurobiological level, the neuropeptide oxytocin strengthens trust, social bonding, and in-group empathy, while helping activates anterior insula / anterior cingulate empathy circuits and mesolimbic dopamine reward centres ('helper's high').",
        markScheme: [
          {
            point: "Describes Burnstein et al. (1994): US & Japanese participants strongly favoured close/young kin (r = 0.50) over distant kin (r = 0.125) in life-or-death house-fire crises vs everyday errands",
            keywords: ["house-fire", "life-or-death", "japanese", "american", "errands", "close"],
          },
          {
            point: "Describes Madsen et al. (2007): British & South African Zulu participants held a painful wall-sit squat longer for closer kin (0.50 > 0.25 > 0.125)",
            keywords: ["wall-sit", "squat", "zulu", "british", "painful", "0.25"],
          },
          {
            point: "Explains cross-cultural/behavioural value: shows kin priority operates across diverse cultures and under real physical cost rather than mere self-report",
            keywords: ["cross-cultural", "diverse", "physical cost", "universally", "reproductive benefit", "objective"],
          },
          {
            point: "Outlines one accurate neurobiological mechanism: oxytocin (trust/bonding/in-group empathy) OR anterior insula/anterior cingulate empathy circuits OR mesolimbic dopamine ('helper's high')",
            keywords: ["oxytocin", "bonding", "anterior insula", "anterior cingulate", "dopamine", "helper's high"],
          },
        ],
        commonError:
          "Writing 'Burnstein and Madsen proved people love their families' without specifying life-or-death vs everyday errands, the painful wall-sit squat, or naming a real neurobiological mechanism.",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "Contrast house-fire life-or-death rescues against everyday errands in Burnstein et al. (1994).",
          "Recall the painful wall-sit squat used with British and Zulu participants in Madsen et al. (2007).",
          "Name oxytocin, anterior insula/cingulate circuits, or mesolimbic dopamine ('helper's high').",
        ],
        strategy: "Cite two cross-cultural studies + link to Hamilton + add neurobiology",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p3-q10",
        question:
          "Critically evaluate **Levine, Prosser, Evans & Reicher's (2005)** football-fan emergency helping study by discussing **three methodological strengths** and **three methodological or ethical limitations**, linking each point directly to the study's procedure. [6 marks]",
        marks: 6,
        modelAnswer:
          "First, Levine et al. (2005) achieved high ecological validity and zero demand characteristics because participants encountered an apparently genuine injured jogger outdoors while walking between university buildings, unaware an emergency trial was occurring. Second, manipulating the jogger's shirt alongside systematic identity priming across Study 1 (team identity) and Study 2 (inclusive 'football fan' identity) provided strong experimental evidence that recategorising group boundaries causally boosts rival helping from 30% to 70%. Third, including a plain unbranded shirt served as a vital neutral baseline control (33% in Study 1; 22% in Study 2), proving the effect reflected targeted in-group favouritism rather than a general good mood. However, fourth, sampling exclusively male British Manchester United university supporters introduces androcentric and cultural population bias, restricting generalisability to women or non-sporting communities. Fifth, ethically, staging a realistic ankle injury involved deception and induced acute emotional distress without prior informed consent to face an emergency. Finally, sixth, the staged slip and ankle sprain was a relatively low-danger campus incident, so findings may not generalise to severe, life-threatening emergencies involving high personal physical risk.",
        markScheme: [
          {
            point: "Strength 1: high ecological validity / mundane realism / low demand characteristics from naturalistic campus field setting",
            keywords: ["ecological validity", "mundane realism", "demand characteristics", "naturalistic", "unaware"],
          },
          {
            point: "Strength 2: strong causal demonstration via manipulated shirt IV and two-study identity priming (Study 1 vs Study 2 jump 30% → 70%)",
            keywords: ["priming", "causally", "causal", "manipulat", "70%", "recategoris"],
          },
          {
            point: "Strength 3: plain unbranded shirt provided an essential neutral baseline control ruling out general good mood (33% / 22%)",
            keywords: ["baseline", "control", "plain", "22%", "mood"],
          },
          {
            point: "Limitation 1: population/gender bias (androcentric, all-male British Manchester United university fans limit generalisability)",
            keywords: ["androcentric", "all-male", "male", "population bias", "generalis"],
          },
          {
            point: "Limitation 2: ethical concerns of deception, lack of prior consent to staged emergency, and temporary distress witnessing a painful fall",
            keywords: ["deception", "consent", "distress", "ethical", "painful"],
          },
          {
            point: "Limitation 3: low-risk campus ankle sprain may not generalise to dangerous life-threatening crises or non-sporting rivalries",
            keywords: ["life-threatening", "low-danger", "sprain", "physical risk", "non-sporting"],
          },
        ],
        commonError:
          "Stating generic evaluation bullet points ('low population validity', 'unethical') without tying every strength and limitation to Manchester United male fans, the plain-shirt baseline, and the staged campus ankle injury.",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "For strengths, evaluate: naturalistic field setting, Study 1→Study 2 priming manipulation, and the plain-shirt neutral control.",
          "For limitations, evaluate: all-male British Man Utd sample, deception/distress ethics, and severity/generalisability of a campus ankle sprain.",
        ],
        strategy: "3 linked strengths + 3 linked limitations (1 mark each)",
      },
    ],
  },
  {
    id: "prosocial-behaviour-p4",
    title: "Written Paper 4: Empathy–Altruism, Social Learning, Parenting, Media & Research Design",
    questions: [
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q01",
        question:
          "Distinguish between **empathic concern** and **personal distress** in **Batson's Empathy–Altruism Hypothesis**, and state the different behavioural prediction each makes when escaping an emergency is **easy**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Empathic concern is an other-focused emotional state of sympathy, compassion, and warmth triggered by perspective-taking and perceived similarity, generating genuine altruistic motivation aimed at relieving the victim's suffering. Personal distress is a self-focused state of anxiety, alarm, and unease that generates egoistic motivation aimed at ending one's own discomfort. Consequently, when escape is easy, bystanders feeling high personal distress walk away to relieve their anxiety cheaply (only 18% helped Elaine), whereas bystanders feeling high empathic concern still stay to help (91% helped Elaine) because leaving does not relieve the victim's pain.",
        markScheme: [
          {
            point: "Defines empathic concern as other-focused sympathy/compassion/warmth producing genuine altruistic motivation",
            keywords: ["other-focused", "other-oriented", "sympathy", "compassion", "warmth", "altruistic"],
          },
          {
            point: "Defines personal distress as self-focused anxiety/alarm/unease producing egoistic motivation to relieve own discomfort",
            keywords: ["self-focused", "self-oriented", "anxiety", "alarm", "unease", "egoistic"],
          },
          {
            point: "Contrasts easy-escape behaviour: personal distress leads to walking away/escaping (18%), whereas empathic concern still produces helping (91%)",
            keywords: ["walk away", "leave", "leaving", "18%", "91%", "stay"],
          },
        ],
        commonError:
          "Flipping the two terms and claiming that 'personal distress' causes selfless helping even when escape is easy.",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Focus on orientation: who is the emotion focused on (the suffering victim vs oneself)?",
          "Then predict what each person does when allowed to leave after Trial 2.",
        ],
        strategy: "Define Emotion 1 → Define Emotion 2 → Contrast easy-escape action",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q02",
        question:
          "Explain how **Cialdini et al.'s (1987) Negative-State Relief Model** challenges **Batson et al.'s (1981)** conclusion from the 'Elaine' electric-shock experiment, and identify **one** methodological limitation of Batson's experiment itself. [4 marks]",
        marks: 4,
        modelAnswer:
          "Batson et al. (1981) concluded that because 91% of high-empathy observers volunteered to take Elaine's shocks even in the easy-escape condition, their motivation must be genuinely altruistic. Cialdini et al. (1987) challenged this via the Negative-State Relief Model, arguing that perspective-taking induces personal sadness rather than purely unselfish care. Because walking out the laboratory door does not erase that sad mood from memory, staying to help Elaine is still an egoistic mood-repair strategy designed to make the observer feel better. Methodologically, Batson et al.'s (1981) experiment suffered from low ecological validity and gender/population bias: female university undergraduates responding to artificial laboratory shocks may not generalise to men or real-world public emergencies (plus ethical deception and distress).",
        markScheme: [
          {
            point: "Summarises Batson's altruistic claim (high-empathy observers stayed to take Elaine's shocks at 91% despite easy escape)",
            keywords: ["91%", "easy-escape", "easy escape", "altruistic", "volunteered"],
          },
          {
            point: "Explains Cialdini's core mechanism: high empathy creates personal sadness that persists even if the bystander physically leaves",
            keywords: ["sadness", "sad", "persists", "erase", "memory", "leaves"],
          },
          {
            point: "Concludes that under Negative-State Relief, helping remains an egoistic mood-repair strategy to lift one's own negative state",
            keywords: ["egoistic", "mood-repair", "mood", "feel better", "lift"],
          },
          {
            point: "Identifies one valid methodological/ethical limitation of Batson (1981): artificial lab shocks (low ecological validity), female-only undergraduate sample (population bias), or deception/distress",
            keywords: ["ecological validity", "female", "undergraduates", "population bias", "artificial", "deception"],
          },
        ],
        commonError:
          "Saying Cialdini claimed observers helped Elaine for money or social praise — Cialdini specifically argued helping repairs internal *sadness* that leaving the room cannot switch off.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Why does physically walking out of the lab stop *alarm*, yet fail to erase *sadness*?",
          "Add one specific procedural critique of Batson's 'Elaine' lab sample or setting.",
        ],
        strategy: "State Batson's claim → Cialdini's sadness counter → Critique Batson's method",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q03",
        question:
          "A disaster-relief charity mails households a free embroidered bookmark along with an appeal for funds to support orphaned infants after a cyclone. Explain how **both** the **norm of reciprocity (Gouldner, 1960)** and the **norm of social responsibility (Berkowitz, 1972)** work together in this appeal, and explain **one** condition under which the social responsibility norm weakens. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, enclosing the free embroidered bookmark activates Gouldner's (1960) norm of reciprocity — the internalised social rule that we should help (and never harm) those who have given us something first; receiving an unsolicited gift creates a feeling of obligation to repay the charity by donating, much like free charity address labels doubling donations. Second, highlighting orphaned infants activates Berkowitz's (1972) norm of social responsibility, which obliges society members to assist dependent, vulnerable individuals who cannot look after themselves even though the infants can never pay donors back. However, Berkowitz showed that the social responsibility norm weakens sharply when bystanders attribute personal blame to victims for causing their own predicament — for example, commuters blaming an intoxicated passenger in Piliavin et al. (1969) rather than seeing them as innocent.",
        markScheme: [
          {
            point: "Explains Gouldner's reciprocity norm: obligation to help those who have helped/given to us first",
            keywords: ["obligation", "repay", "return", "helped us", "given"],
          },
          {
            point: "Links reciprocity directly to the stem's free embroidered bookmark triggering donations",
            keywords: ["bookmark", "unsolicited", "gift", "address labels", "donat"],
          },
          {
            point: "Explains and links Berkowitz's social responsibility norm to vulnerable, dependent orphaned infants who cannot repay help",
            keywords: ["dependent", "vulnerable", "infants", "orphaned", "cannot pay", "cannot look after"],
          },
          {
            point: "Explains weakening condition: people withhold help when they blame victims for causing their own predicament",
            keywords: ["blame", "blamed", "fault", "predicament", "causing their own", "responsible"],
          },
        ],
        commonError:
          "Defining both norms abstractly without linking the embroidered bookmark to reciprocity and the helpless orphaned infants to social responsibility.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Match the free bookmark to Gouldner (1960) and the helpless orphaned infants to Berkowitz (1972).",
          "Remember Berkowitz's proviso: '*provided* victims are not blamed for causing their own situation'.",
        ],
        strategy: "Apply Norm 1 to stem + Apply Norm 2 to stem + State boundary condition",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q04",
        question:
          "Outline **Bandura's (1977)** four mediational cognitive processes of **Social Learning Theory** in their correct sequence, and cite **two** empirical studies showing how **role-model imitation** and **reinforcement** increase prosocial helping. [4 marks]",
        marks: 4,
        modelAnswer:
          "In Bandura's (1977) Social Learning Theory, acquiring a helpful behaviour passes through four sequential cognitive mediational steps: (1) Attention — noticing a prosocial role model's act; (2) Retention — encoding and storing the helping script in memory; (3) Motor reproduction — possessing the physical/practical ability to perform the behaviour; and (4) Motivation — expecting direct or vicarious reinforcement for helping. Empirical support for role-model imitation comes from Bryan & Test (1967), who found Los Angeles motorists were ~65% more likely to stop for a woman with a flat tyre after passing a helpful model changing another tyre 400 metres earlier (and shoppers donated more to a Salvation Army kettle after seeing a confederate donate). For reinforcement and durable modelling, Moss & Page (1972) showed direct positive reinforcement (praise and gratitude) strengthens subsequent helping, while Rushton & Teachman (1978) found children who watched a generous adult model donate tokens to 'Bobby' donated significantly more themselves even weeks later.",
        markScheme: [
          {
            point: "States all four mediational processes in exact sequence: Attention → Retention → Motor reproduction → Motivation",
            keywords: ["attention", "retention", "motor reproduction", "motivation"],
          },
          {
            point: "Briefly explains cognitive/behavioural role of the mediational steps (noticing, storing script, physical skill, expecting reward)",
            keywords: ["script", "memory", "ability", "skill", "expecting"],
          },
          {
            point: "Cites role-model imitation study accurately: Bryan & Test (1967) flat-tyre highway model (~65% increase, 400 m) and/or Salvation Army kettle",
            keywords: ["bryan", "flat tyre", "flat tire", "400", "salvation army", "kettle"],
          },
          {
            point: "Cites reinforcement/modelling study accurately: Moss & Page (1972) direct praise/gratitude OR Rushton & Teachman (1978) adult token donations to 'Bobby' persisting weeks later",
            keywords: ["moss", "gratitude", "praise", "teachman", "tokens", "bobby"],
          },
        ],
        commonError:
          "Mixing up the order of Retention and Motor reproduction, or describing Bobo doll aggression instead of prosocial Social Learning studies (Bryan & Test, Moss & Page, Rushton & Teachman).",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Use the ARMM sequence: Attention → Retention → Motor reproduction → Motivation.",
          "Cite prosocial SLT studies from the topic (Bryan & Test 1967; Moss & Page 1972; Rushton & Teachman 1978) — NOT aggressive Bobo doll experiments!",
        ],
        strategy: "Sequence ARMM + 2 named prosocial studies",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q05",
        question:
          "Explain how **parental warmth and secure attachment (Eisenberg et al., 2006)** and **consistent parental modelling (Clary & Miller, 1986)** cultivate lasting prosocial behaviour, contrasting consistent models with *'hypocritical'* models. [4 marks]",
        marks: 4,
        modelAnswer:
          "According to Eisenberg et al. (2006), warm, sensitive caregivers who comfort a child's own distress teach effective emotional self-regulation. Because securely attached children can regulate their own anxiety rather than feeling overwhelmed by self-focused personal distress, they have the emotional capacity to experience other-focused empathic concern toward peers in need. In addition, Clary & Miller's (1986) study of crisis-hotline volunteers (building on Rosenhan's 1970 study of civil-rights activists) demonstrated that sustained long-term volunteers grew up with consistent parental models who both preached kindness and actively practised volunteering themselves. By contrast, 'hypocritical' parents who lectured about charity without practising it produced short-lived helpers who dropped out early, showing children internalise actions more deeply than empty verbal sermons.",
        markScheme: [
          {
            point: "Explains Eisenberg et al. (2006): sensitive comforting teaches emotional self-regulation",
            keywords: ["self-regulation", "regulate", "comfort", "sensitive", "secure"],
          },
          {
            point: "Links regulation to Batson's distinction: prevents overwhelming personal distress, enabling other-focused empathic concern",
            keywords: ["personal distress", "empathic concern", "overwhelmed", "other-focused"],
          },
          {
            point: "Describes Clary & Miller (1986) consistent models: parents who both preached kindness AND actively modelled volunteering produced sustained volunteers",
            keywords: ["volunteers", "hotline", "civil-rights", "sustained", "preached", "practised", "practiced"],
          },
          {
            point: "Contrasts 'hypocritical' models: preaching without practising produced short-lived helpers who quit sooner",
            keywords: ["short-lived", "dropped out", "quit", "without practising", "without practicing", "empty"],
          },
        ],
        commonError:
          "Describing warm parenting vaguely as 'spoiling children' without mentioning emotional self-regulation and empathic concern, or forgetting what happened to volunteers raised by hypocritical models.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Connect warm soothing (Eisenberg) → emotional self-regulation → empathic concern instead of personal distress.",
          "Compare Clary & Miller's sustained crisis-hotline volunteers against short-lived helpers from preaching-only homes.",
        ],
        strategy: "Warmth mechanism + Consistent vs hypocritical modelling",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q06",
        question:
          "Contrast **Hoffman's love withdrawal** with **inductive reasoning**, and explain what **Whiting & Whiting's (1975) Six Cultures Study** revealed about everyday childhood responsibilities and altruism. [3 marks]",
        marks: 3,
        modelAnswer:
          "Hoffman's love withdrawal involves cold silence and refusing affection when a child misbehaves, which breeds high self-focused anxiety over losing parental approval rather than genuine empathy. By contrast, inductive reasoning calmly explains how the child's actions affected another person's feelings, nurturing perspective-taking, healthy empathy-based guilt, and intrinsic prosocial values. Cross-culturally, Whiting & Whiting's (1975) Six Cultures Study showed that children in rural Kenya, Mexico, and the Philippines — who routinely cared for younger siblings and performed vital household chores — scored high in altruism (100% of Kenyan children), compared with only 8% in individualistic middle-class US Orchard Town, demonstrating that guided everyday caregiving practice builds habitual altruism.",
        markScheme: [
          {
            point: "Explains love withdrawal accurately: cold silence / withholding affection breeds high anxiety rather than empathy",
            keywords: ["silence", "affection", "anxiety", "approval", "withholding"],
          },
          {
            point: "Contrasts inductive reasoning: explaining impact on victim's feelings builds perspective-taking and intrinsic prosocial values",
            keywords: ["feelings", "perspective-taking", "intrinsic", "internalised", "internalized", "guilt"],
          },
          {
            point: "Explains Whiting & Whiting (1975): sibling care / family duties led to high altruism in rural Kenya (100%)/Mexico/Philippines vs 8% in US Orchard Town",
            keywords: ["100%", "8%", "kenya", "mexico", "philippines", "orchard town", "siblings"],
          },
        ],
        commonError:
          "Confusing love withdrawal with power assertion (shouting/punishment) — love withdrawal is quiet emotional rejection that generates anxiety, whereas power assertion uses overt threats or punishment.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Define love withdrawal precisely (cold silence / refusing affection → high anxiety) and contrast with inductive reasoning.",
          "Quote Whiting & Whiting's exact rural vs US Orchard Town gap (100% in Kenya vs 8%) and explain why (sibling care/household duties).",
        ],
        strategy: "Contrast two Hoffman styles + link Whiting & Whiting data",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q07",
        question:
          "Using Buckley & Anderson's **General Learning Model (GLM)** and **Greitemeyer (2009)**, explain how prosocial media — including cooperative video games and prosocial song lyrics — increases helping, and explain why interactive video games often produce stronger effects than passive television. [4 marks]",
        marks: 4,
        modelAnswer:
          "Buckley & Anderson's General Learning Model (GLM) explains that repeated exposure to prosocial media (such as cooperative rescue games like Animal Crossing or Super Mario Sunshine, or educational shows like Sesame Street) activates and rehearses prosocial cognitive scripts while elevating short-term state empathy. Over repeated sessions, these cognitive scripts and emotional responses consolidate into higher long-term trait empathy, increasing real-world helping. Consistent with the GLM, Greitemeyer (2009) demonstrated experimentally that listening to songs with prosocial lyrics rather than neutral lyrics heightened state empathy and increased charitable donations. Interactive cooperative video games often produce stronger effects than passive television because players actively enact helping choices and receive immediate operant positive reinforcement (points, grateful characters, team victory), combining Bandura's observational scripts with Skinner's reinforcement.",
        markScheme: [
          {
            point: "Explains GLM cognitive/emotional pathway: rehearsing prosocial cognitive scripts elevates state empathy and builds long-term trait empathy",
            keywords: ["scripts", "state empathy", "trait empathy", "rehearse", "rehears"],
          },
          {
            point: "Cites concrete prosocial media examples (e.g. Animal Crossing, Super Mario Sunshine, Sesame Street)",
            keywords: ["animal crossing", "mario", "sesame street", "rescue", "cooperative"],
          },
          {
            point: "Cites Greitemeyer (2009): prosocial song lyrics elevated empathy and increased subsequent helping/donations compared with neutral lyrics",
            keywords: ["lyrics", "songs", "donations", "charity", "neutral"],
          },
          {
            point: "Explains active gaming vs passive TV: active enactment of helping choices + immediate operant positive reinforcement (Bandura + Skinner)",
            keywords: ["actively", "enact", "immediate", "operant", "skinner", "reinforcement", "points"],
          },
        ],
        commonError:
          "Stating simply that 'games teach children to be nice' without naming prosocial cognitive scripts, trait empathy, Greitemeyer's lyrical findings, or the active enactment + immediate operant reinforcement advantage over passive TV.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Trace the GLM chain: prosocial cognitive scripts → state empathy → trait empathy → helping.",
          "Contrast *passively watching* TV with *actively performing* helping choices for immediate rewards in a game (Bandura + Skinner).",
        ],
        strategy: "GLM chain + media examples + Greitemeyer + active vs passive",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q08",
        question:
          "Evaluate the research methodology of **Prot et al. (2014)** by explaining **two methodological strengths** (covering both Study 1 and Study 2), **two methodological limitations**, and the statistical role played by **empathy** in their model. [5 marks]",
        marks: 5,
        modelAnswer:
          "First, Study 1 achieved exceptional cross-cultural population validity by surveying 2,202 adolescents and young adults across seven diverse individualist and collectivist nations (Australia, China, Croatia, Germany, Japan, Romania, and the USA), showing the prosocial media link is not restricted to Western WEIRD samples. Second, Study 2's 3-wave longitudinal design tracking 3,034 Singaporean youths over 2 years established temporal direction by controlling for Wave 1 baseline helping, gender, violent game play, and total video-game time — refuting pure reverse causation (selection effect). Crucially, across both studies, trait empathy acted as a statistical mediator: prosocial media exposure increased empathy, which in turn drove higher prosocial helping. However, a key limitation is that both studies remained non-experimental surveys without random allocation to game conditions, so unmeasured third variables prevent strict causal proof. Additionally, relying on self-report questionnaires exposes media-use, empathy, and helping scores to social desirability bias and inaccurate recall.",
        markScheme: [
          {
            point: "Strength 1 (Study 1): huge cross-cultural population validity (2,202 youths across 7 Eastern & Western nations)",
            keywords: ["2,202", "2202", "seven", "7", "cross-cultural", "population validity"],
          },
          {
            point: "Strength 2 (Study 2): 3-wave 2-year Singapore longitudinal panel (3,034 youths) established temporal direction while controlling Wave 1 baseline helping/confounds",
            keywords: ["3,034", "3034", "temporal", "baseline", "singapore", "3-wave", "waves"],
          },
          {
            point: "Explains mediation role: trait empathy statistically mediated the pathway from prosocial media/games to increased helping",
            keywords: ["mediator", "mediated", "pathway", "wave 2"],
          },
          {
            point: "Limitation 1: non-experimental correlational design without random allocation leaves unmeasured third variables / stops short of strict causation",
            keywords: ["non-experimental", "random allocation", "third variable", "causal", "causation"],
          },
          {
            point: "Limitation 2: reliance on self-report scales introduces social desirability bias or recall inaccuracy",
            keywords: ["self-report", "social desirability", "recall", "exaggerat"],
          },
        ],
        commonError:
          "Claiming Prot et al. (2014) ran a laboratory experiment that proved cause-and-effect, or omitting empathy's specific role as a statistical *mediator*.",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "Give one strength for Study 1 (sample/cultures) and one strength for Study 2 (longitudinal temporal order + baseline controls).",
          "Name *empathy* explicitly as the statistical mediator, then critique non-experimental causation and self-report bias.",
        ],
        strategy: "S1 strength + S2 strength + Mediator + 2 limitations",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q09",
        question:
          "Evaluate **Darley & Latané's (1968)** intercom seizure experiment by explaining **one methodological strength**, **two methodological limitations** (ecological validity and population bias), and **two ethical considerations** (harm/deception and how the researchers mitigated it). [5 marks]",
        marks: 5,
        modelAnswer:
          "A major methodological strength is high internal validity: playing an identical pre-recorded seizure tape inside isolated soundproof cubicles standardised the emergency across every participant and eliminated visual facial cues, cleanly isolating diffusion of responsibility from pluralistic ignorance. However, the study suffers from low ecological validity because hearing a disembodied recorded voice through headphones in a university cubicle lacks the visual reality and face-to-face urgency of witnessing a real collapse in public. It also exhibits population bias (ethnocentrism) because the sample consisted solely of 72 introductory psychology undergraduates at New York University (59 female, 13 male), limiting generalisation to older adults, non-students, or non-Western cultures. Ethically, the experiment breached protection from harm and informed consent by deceiving students into believing a peer was having a life-threatening seizure, inducing acute distress such as trembling hands and sweaty palms. Nevertheless, the researchers partially mitigated this ethical harm by conducting a thorough post-experiment debriefing revealing the recording and ensuring every participant left reassured.",
        markScheme: [
          {
            point: "Strength: high internal validity from standardised pre-recorded tape and soundproof cubicles isolating diffusion of responsibility from visual cues/pluralistic ignorance",
            keywords: ["internal validity", "standardised", "standardized", "pre-recorded", "isolat", "visual"],
          },
          {
            point: "Limitation 1 (Ecological validity): hearing a disembodied audio voice over cubicle headphones differs sharply from witnessing a real face-to-face street emergency",
            keywords: ["disembodied", "headphones", "audio", "cubicle", "face-to-face", "artificial"],
          },
          {
            point: "Limitation 2 (Population bias): US introductory psychology students at a single New York university (ethnocentric/student sample) limit generalisability",
            keywords: ["new york", "single university", "ethnocentr", "undergraduates", "generalis"],
          },
          {
            point: "Ethical issue: deception and acute psychological distress/harm (sweaty palms, trembling hands) thinking a classmate was dying",
            keywords: ["deceiv", "deception", "distress", "harm", "trembling", "sweaty"],
          },
          {
            point: "Ethical mitigation: thorough post-experiment debriefing explaining the tape and reassuring participants",
            keywords: ["debrief", "reassur", "mitigat"],
          },
        ],
        commonError:
          "Writing generic phrases like 'low ecological validity' or 'bad ethics' without anchoring them to the headphone audio recording, the New York University student sample, sweating/trembling distress, and post-experiment debriefing.",
        difficulty: "challenge",
        guideRef: "bystander-apathy",
        hints: [
          "Link internal validity directly to the pre-recorded tape and isolated cubicles.",
          "Link ecological validity to headphones/disembodied voice, and population bias to New York University psychology students.",
          "Cover both the ethical breach (deception + distress) AND the mitigation (debriefing).",
        ],
        strategy: "1 linked strength + 2 linked limitations + 2 linked ethics",
      },
      {
        kind: "written",
        id: "prosocial-behaviour-p4-q10",
        question:
          "Design a **laboratory experiment** to test whether playing a **cooperative rescue video game** increases immediate helping behaviour in 15-year-old students compared with playing a **neutral puzzle game** (improving upon the non-experimental design of **Prot et al., 2014**). In your plan, specify: (1) an operationalised independent variable, (2) an operationalised behavioural dependent variable, (3) experimental design and allocation method, (4) **two** controlled extraneous variables, and (5) **two** ethical safeguards. [6 marks]",
        marks: 6,
        modelAnswer:
          "First, the operationalised independent variable (IV) is game genre played for exactly 20 minutes: the experimental condition plays a cooperative rescue game (e.g. Animal Crossing or a team-rescue level where players assist stranded characters) whereas the control condition plays a matched non-social neutral puzzle game (e.g. Tetris) with zero helping content. Second, the operationalised behavioural dependent variable (DV) is the exact number of pencils picked up (out of 20) — or latency in seconds to help — when a confederate researcher 'accidentally' knocks over a cup of 20 pencils right outside the cubicle immediately after gameplay. Third, an independent measures design with random allocation (e.g. drawing lots or a computer randomiser) assigns each 15-year-old to only one condition, preventing order effects and selection bias. Fourth, control extraneous variable 1 by keeping room lighting, noise, and play duration strictly standardised at 20 minutes across every trial. Fifth, control extraneous variable 2 by matching both games for difficulty, arousal/excitement level, and screen controls (or counterbalancing/standardising the confederate's neutral script and distance when dropping the pencils) so mood or excitement does not confound helping. Finally, sixth, apply ethical safeguards: obtain written parental informed consent and student assent for a 'video-game cognition study' (with right to withdraw at any point), keep all data strictly confidential/anonymous, and run a full post-experiment debriefing revealing the staged pencil drop.",
        markScheme: [
          {
            point: "Operationalises IV clearly: 20 minutes of cooperative rescue/helping game vs matched neutral puzzle game with zero helping content",
            keywords: ["20 minutes", "minutes", "control condition", "rescue", "puzzle", "animal crossing", "tetris"],
          },
          {
            point: "Operationalises objective behavioural DV: count of accidentally dropped pencils picked up (or timed helping latency / donation amount) immediately after play",
            keywords: ["pencils", "picked up", "count", "number of", "latency", "accidentally", "drops", "dropped"],
          },
          {
            point: "Specifies independent measures design with random allocation to eliminate order effects and participant selection bias",
            keywords: ["independent measures", "random allocation", "randomly", "order effects", "selection bias"],
          },
          {
            point: "Control 1: standardises session duration, instructions, and physical testing environment (noise/lighting/room)",
            keywords: ["standardis", "standardiz", "duration", "lighting", "noise", "instructions"],
          },
          {
            point: "Control 2: matches games for difficulty/excitement/arousal OR standardises confederate's script/behaviour/distance during the drop",
            keywords: ["difficulty", "excitement", "arousal", "confederate", "script", "distance", "matched"],
          },
          {
            point: "Specifies two ethical safeguards suitable for 15-year-olds: parental consent + student assent, right to withdraw, confidentiality, and full debriefing after deception",
            keywords: ["parental", "consent", "withdraw", "confidential", "debrief"],
          },
        ],
        commonError:
          "Measuring helping via a post-game self-report questionnaire (which fails to fix Prot et al.'s social desirability bias) or forgetting parental consent for 15-year-old minor participants!",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "Make the DV an *objective observable behaviour* (like picking up spilled pencils) rather than a self-report rating!",
          "Remember 15-year-olds are under 16 — include parental informed consent alongside full debriefing for the staged drop.",
          "Include two distinct extraneous controls (e.g. exact playtime + matching game difficulty/arousal or standardising the confederate).",
        ],
        strategy: "IV → Behavioural DV → Design/Randomisation → 2 Controls → 2 Ethics",
      },
    ],
  },
];
