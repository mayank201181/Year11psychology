import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "prosocial-behaviour-m1",
    title: "MCQ Paper 1: Bystander Intervention & Cost–Reward",
    questions: [
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q01",
        question:
          "Which statement accurately distinguishes **altruism** from the broader category of **prosocial behaviour** in CIE 0266 Psychology?",
        options: [
          "Altruism is helping motivated purely by concern for another's welfare at personal cost with no expected reward, whereas prosocial behaviour covers any voluntary act aimed at helping.",
          "Prosocial behaviour applies exclusively to helping close genetic relatives for inclusive fitness, whereas altruism refers to any everyday kindness shown toward unrelated strangers.",
          "Altruism is the broad umbrella term for any voluntary helpful action including helping for praise, whereas prosocial behaviour is restricted to anonymous acts with no self-benefit.",
          "Prosocial behaviour is an automatic involuntary biological reflex triggered by distress, whereas altruism refers solely to planned financial donations made through charitable groups.",
        ],
        answerIndex: 0,
        explanation:
          "Prosocial behaviour is the umbrella term for any voluntary action intended to help others (even if done for praise, reciprocity, or guilt relief). Altruism is a subtype motivated purely by unselfish desire to help another at personal cost without expecting external or internal reward.",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Think about which term is the broad umbrella and which term depends strictly on unselfish motivation.",
        ],
        strategy: "Define umbrella vs subtype",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q02",
        question:
          "In **Latané & Darley's (1968)** intercom seizure laboratory experiment, what were the percentages of participants who reported the emergency before the end of the seizure when they believed **0**, **1**, or **4** other bystanders were also listening?",
        options: [
          "50%, 62%, and 95%",
          "85%, 62%, and 31%",
          "95%, 50%, and 18%",
          "75%, 45%, and 10%",
        ],
        answerIndex: 1,
        explanation:
          "Latané & Darley (1968) found that 85% reported the seizure when alone with the victim (0 other bystanders), 62% when 1 other bystander was believed present, and 31% when 4 other bystanders were believed present. Note that 95% and 50% belong to Piliavin et al. (1969).",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Helping started high (over four-fifths) when alone and dropped to roughly one-third with four other listeners.",
        ],
        strategy: "Recall core study figures",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q03",
        question:
          "Passengers on a bus hear a loud bang under the chassis. Everyone glances around, sees fellow passengers calmly scrolling on their phones, and concludes the sound was just a harmless pothole. Which psychological barrier and step of **Latané & Darley's (1970)** model does this illustrate?",
        options: [
          "Diffusion of responsibility at Step 3 (assuming personal responsibility)",
          "Skill deficit at Step 4 (knowing how to help)",
          "Pluralistic ignorance at Step 2 (interpreting the event as an emergency)",
          "Sensory overload at Step 1 (noticing the event)",
        ],
        answerIndex: 2,
        explanation:
          "Passengers already noticed the bang (passed Step 1), so sensory overload is ruled out. Using other bystanders' calm outward behaviour to conclude an ambiguous event is safe is pluralistic ignorance at Step 2 — before personal responsibility (Step 3) is even considered.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Did the passengers fail to hear the bang, or did they misread what the bang meant?",
          "Check which concept explains misinterpreting an ambiguous event by copying calm witnesses.",
        ],
        strategy: "Pinpoint the exact cognitive step",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q04",
        question:
          "Why did **Latané & Darley (1968)** place each New York University student in a separate soundproof cubicle using a one-way intercom turn system?",
        options: [
          "To prevent participants from withdrawing before the 6-minute seizure recording ended",
          "To maximise mundane realism by mimicking everyday face-to-face conversations",
          "To test whether male students experience stronger physiological arousal than female students",
          "To eliminate visual cues and discussion between bystanders, isolating diffusion of responsibility from pluralistic ignorance",
        ],
        answerIndex: 3,
        explanation:
          "In a shared waiting room, bystanders can see each other's calm expressions (pluralistic ignorance) and talk about who will act. Soundproof cubicles and turn-limited microphones removed facial cues and communication, proving that merely knowing others are listening causes diffusion of responsibility.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Ask what two processes get tangled up when bystanders can see one another's faces.",
          "Think about internal validity: what extraneous cue did soundproof cubicles remove?",
        ],
        strategy: "Link procedure to internal validity",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q05",
        question:
          "During a swimming gala, a spectator sees a swimmer struggling in deep water, realises nobody else has noticed, and feels responsible to act — yet freezes at the poolside because she cannot swim and sees no lifebuoy. At which step of **Latané & Darley's 5-step model** did intervention fail?",
        options: [
          "Step 4: Knowing how to help (deciding one has the competence/form of assistance)",
          "Step 2: Interpreting the event as an emergency (overcoming pluralistic ignorance)",
          "Step 3: Assuming personal responsibility (overcoming diffusion of responsibility)",
          "Step 1: Noticing the event (attending to distress cues amid surrounding distractions)",
        ],
        answerIndex: 0,
        explanation:
          "She saw the swimmer (Step 1), recognised the drowning emergency (Step 2), and accepted personal duty (Step 3). She was blocked at Step 4 because she lacked swimming competence and rescue equipment.",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Trace Steps 1, 2, and 3 in the stem — all three succeeded before she froze.",
        ],
        strategy: "Step-by-step elimination",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q06",
        question:
          "In **Piliavin, Rodin & Piliavin's (1969)** New York subway field experiment, what were the spontaneous helping rates (before the 70-second model intervened) for the **cane** victim versus the **drunk** victim?",
        options: [
          "85% for the cane victim and 31% for the drunk victim",
          "95% (62/65 trials) for the cane victim and 50% (19/38 trials) for the drunk victim",
          "100% for the cane victim and 10% for the drunk victim",
          "63% for the cane victim and 18% for the drunk victim",
        ],
        answerIndex: 1,
        explanation:
          "Piliavin et al. (1969) observed spontaneous passenger help before 70 seconds on 62 out of 65 cane trials (95%, median latency 5 s) compared with 19 out of 38 drunk trials (50%, median latency 109 s).",
        difficulty: "warmup",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Remember the mnemonic: 'Cane 95 in 5; Drunk 50 in 109'.",
        ],
        strategy: "Recall core study figures",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q07",
        question:
          "How did **Piliavin et al.'s (1969)** findings regarding **bystander group size** compare with **Latané & Darley's (1968)** laboratory seizure findings?",
        options: [
          "Both studies found that larger groups sharply slowed helping due to diffusion of responsibility.",
          "Piliavin et al. found diffusion of responsibility for the cane victim but reverse diffusion for the drunk victim.",
          "Piliavin et al. found no diffusion of responsibility — carriages with 7 or more witnesses actually helped the cane victim faster than carriages with 1 to 3 witnesses.",
          "Piliavin et al. did not record carriage passenger numbers because covert observation made counting impossible.",
        ],
        answerIndex: 2,
        explanation:
          "Contrary to Latané & Darley (1968), Piliavin et al. (1969) found zero evidence of diffusion of responsibility on the subway: larger groups (7+ passengers) had shorter response latencies for the cane victim than small groups (1–3) because the collapse was visually unmistakable and passengers were trapped in the carriage.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Could subway passengers avoid seeing the collapsed victim on an express run?",
          "Compare audible-only cubicle isolation against a visible collapse in a locked train car.",
        ],
        strategy: "Contrast lab vs field findings",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q08",
        question:
          "According to **Piliavin's Arousal–Cost–Reward Matrix**, what is the most likely outcome when **BOTH** the cost of helping (e.g. risk of violence) **AND** the cost of not helping (e.g. intense guilt watching a victim suffer) are **high**?",
        options: [
          "Immediate direct physical intervention by bystanders, because high guilt always overrides personal danger in the cost–reward calculation",
          "Walking away calmly with minimal emotional conflict, because high danger immediately eliminates physiological arousal and personal guilt",
          "Unpredictable helping driven purely by personal social norms and mood, because both cost variables cancel out in the decision matrix",
          "Indirect help (calling emergency services) or cognitive reinterpretation (redefining the victim as not needing or deserving help)",
        ],
        answerIndex: 3,
        explanation:
          "When direct intervention feels too risky (high cost of helping) yet walking away feels intensely guilty (high cost of not helping), bystanders resolve the dilemma either by lowering helping cost via indirect assistance (phoning police) or lowering non-helping guilt via cognitive reinterpretation (blaming the victim or minimising severity).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Direct help is blocked by high danger, yet walking away triggers high guilt.",
          "How can a bystander lower either the danger of acting or the guilt of not acting?",
        ],
        strategy: "Read the 2×2 Cost–Reward Matrix",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q09",
        question:
          "Which pattern of **gender and race** effects did **Piliavin et al. (1969)** observe among helpers on the New York subway?",
        options: [
          "90% of spontaneous first helpers were male, and a slight same-race helping preference appeared only in the drunk condition.",
          "90% of spontaneous first helpers were female, and strong same-race bias appeared in both cane and drunk conditions.",
          "Men and women helped at identical 50% rates, and passengers only helped victims of their own race.",
          "Women helped the drunk victim faster than men because empathic concern overrode physical risk.",
        ],
        answerIndex: 0,
        explanation:
          "Although men made up roughly 60% of carriage passengers, 90% of first helpers were male (consistent with lower physical risk/effort costs for lifting an adult man and traditional male protector norms). Same-race preference emerged only when the victim was drunk (high cost of helping), not when ill with a cane.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Consider physical lifting cost and social role expectations for lifting a collapsed adult man.",
          "Did race matter when the victim clearly had an innocent medical need (cane)?",
        ],
        strategy: "Link demographics to cost-reward",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q10",
        question:
          "Why is **Piliavin et al.'s (1969)** Arousal–Cost–Reward Model classified as an **egoistic** rather than altruistic explanation of prosocial behaviour?",
        options: [
          "Because it claims bystanders never feel physiological arousal when witnessing emergencies",
          "Because its central premise is that bystanders help primarily to relieve their own unpleasant physiological arousal at minimal personal cost",
          "Because it argues only genetically related kin ever receive help on public transport",
          "Because it assumes bystanders help solely to win cash rewards from authorities",
        ],
        answerIndex: 1,
        explanation:
          "In Piliavin's model, witnessing suffering causes aversive physiological arousal; helping is chosen instrumentally as the most efficient way to eliminate the bystander's own unpleasant internal state — making the ultimate motive self-serving (egoistic).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Whose discomfort is the bystander ultimately trying to switch off in Piliavin's model?",
          "Recall the strict definition of egoistic vs altruistic motivation.",
        ],
        strategy: "Identify ultimate motivation",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q11",
        question:
          "In **Levine, Norenzayan & Philbrick's (2001)** cross-cultural field study across **23 large cities**, which two variables best predicted differences in street helping rates?",
        options: [
          "High economic purchasing power (positively linked to helping) and cultural values of *simpatía* (negatively linked to helping)",
          "Total metropolitan population size (positively linked to helping) and strict public policing density (negatively linked to helping)",
          "Cultural values of *simpatía* (positively linked to helping) and economic productivity / purchasing power per capita (negatively linked to helping)",
          "High pedestrian walking pace (positively linked to helping) and average national winter temperature (negatively linked to helping)",
        ],
        answerIndex: 2,
        explanation:
          "Levine et al. (2001) found that cities with Latin American simpatía traditions (e.g. Rio de Janeiro ~93%, San José ~91%) had the highest helping rates, whereas helping was lower overall in countries with higher economic productivity, and the lowest rates were in cities such as Kuala Lumpur, New York and Singapore.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Which cultural norm in Rio de Janeiro and San José promoted warmth toward strangers?",
          "How did a country's economic purchasing power correlate with helping?",
        ],
        strategy: "Connect culture and pace of life",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q12",
        question:
          "Which ethical criticism applies **specifically** to **Piliavin et al.'s (1969)** subway field experiment in a way that did *not* apply to **Latané & Darley's (1968)** laboratory study?",
        options: [
          "Participants were deceived about the true aim of the emergency",
          "Participants experienced temporary emotional arousal when witnessing an emergency",
          "Only male participants were exposed to the staged emergency",
          "Commuters gave zero prior consent, could not withdraw between express stops, and were never debriefed afterwards",
        ],
        answerIndex: 3,
        explanation:
          "Both studies used deception and induced distress, and Piliavin's sample included both men and women. However, Latané & Darley obtained lab participation consent and thoroughly debriefed every student afterwards, whereas Piliavin's 4,450 express-train commuters could neither consent, exit a moving train for 7.5 minutes, nor receive a debrief.",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Eliminate issues shared by BOTH studies (deception and distress).",
          "What happens to consent, withdrawal, and debriefing on a non-stop express subway train?",
        ],
        strategy: "Compare ethical trade-offs",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q13",
        question:
          "In **Darley & Batson's (1973)** 'Good Samaritan' situational study, theological seminary students walked past a slumped, coughing stranger in an alleyway. Which situational variable caused helping to plunge from **63%** to **10%**?",
        options: [
          "High time pressure (being told they were already late for their talk)",
          "Being asked to prepare a talk on seminary career jobs rather than the Good Samaritan parable",
          "Presence of four passive confederates standing silently in the alley",
          "The stranger holding a brown paper bag smelling of alcohol",
        ],
        answerIndex: 0,
        explanation:
          "Time pressure dominated helping: 63% helped in low hurry, 45% in medium hurry, and just 10% in high hurry — remarkably, even students rushing to deliver a sermon on the Good Samaritan stepped right over the victim!",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Think about Step 1 (noticing) and the personal cost of delay when running late.",
          "Which situational variable varied across low (63%), medium (45%), and high (10%) conditions?",
        ],
        strategy: "Isolate situational variables",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q14",
        question:
          "A cyclist wipes out on wet tarmac outside a café with **10** patrons watching from under the awning. Nobody speaks, and each patron assumes one of the other nine patrons has already dialled 995. What percentage of equal personal responsibility sits on each patron, and why might **audience inhibition** also stop someone from running out?",
        options: [
          "20% share; fear of catching a cold in the rain",
          "10% share; fear of embarrassment or looking incompetent in front of café onlookers if the cyclist is unhurt",
          "100% share; belief that cyclists always prefer to recover without assistance",
          "5% share; physiological inability to hear noises through café glass",
        ],
        answerIndex: 1,
        explanation:
          "Across 10 witnesses, equal diffusion of responsibility leaves 100% ÷ 10 = 10% perceived obligation per patron (Step 3). Audience inhibition (Step 5) adds fear of social embarrassment in front of watching peers if one's help is clumsy or unwanted.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Divide 100% equally across the 10 watching patrons.",
          "What does 'audience inhibition' mean at Step 5 of Latané & Darley's model?",
        ],
        strategy: "Combine calculation with concept",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q15",
        question:
          "Which methodological advantage makes **Latané & Darley (1968)** stronger than **Piliavin et al. (1969)** for establishing a strict **cause-and-effect** relationship between group size and helping?",
        options: [
          "Naturalistic commuter behaviour free from laboratory artificiality",
          "A much larger sample of 4,450 diverse urban adults",
          "Random allocation to standardised perceived group sizes using an identical pre-recorded seizure tape",
          "Testing two different victim types (ill vs drunk) in the same setting",
        ],
        answerIndex: 2,
        explanation:
          "In Piliavin's subway field study, carriage crowd size varied naturally with time of day (an uncontrolled quasi-variable, so the types of passenger on busier trains could confound group size). Latané & Darley randomly allocated students to 2-, 3-, or 6-person conditions while playing the exact same tape, giving superior internal validity.",
        difficulty: "challenge",
        guideRef: "bystander-apathy",
        hints: [
          "Did Piliavin et al. randomly assign how many commuters boarded each subway car?",
          "Why does random allocation + a pre-recorded audio stimulus strengthen causal inference?",
        ],
        strategy: "Evaluate internal validity",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q16",
        question:
          "In Study 1 of **Levine, Prosser, Evans & Reicher's (2005)** football-fan field experiment, male Manchester United fans passed an injured jogger clutching his ankle. What percentages helped when the jogger wore a **Manchester United shirt**, a **Liverpool rival shirt**, or a **plain unbranded shirt**?",
        options: [
          "70% for Manchester United, 33% for Liverpool, and 92% for the plain shirt",
          "85% for Manchester United, 62% for Liverpool, and 31% for the plain shirt",
          "95% for Manchester United, 50% for Liverpool, and 22% for the plain shirt",
          "92% for Manchester United, 30% for Liverpool, and 33% for the plain shirt",
        ],
        answerIndex: 3,
        explanation:
          "When Manchester United identity was made salient in Study 1, 92% (12/13) helped the injured in-group Man Utd jogger, compared with only 30% for the rival Liverpool shirt and 33% (4/12) for the plain shirt. A common trap is confusing these figures with Latané & Darley's 85%/62%/31% or Piliavin's 95%/50%.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Helping was over 90% for the shared in-group shirt and around one-third for both non-Man-Utd shirts.",
          "Do not mix up Levine et al. (2005) with the 85% / 62% / 31% seizure results.",
        ],
        strategy: "Recall exact core study rates",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q17",
        question:
          "In Study 2 of **Levine et al. (2005)**, researchers primed Manchester United fans with a broader shared identity (*'being a football fan'* in general). How did this superordinate identity affect helping for the **Liverpool rival shirt** and the **plain unbranded shirt**?",
        options: [
          "Helping rose sharply for both shirts (to 70% for Liverpool and 72% for plain) because priming made participants more empathetic overall.",
          "Helping for the Liverpool rival shirt surged from 30% to 70%, whereas helping for the plain unbranded shirt stayed low at 22%.",
          "Helping for the Liverpool rival shirt dropped further to 18%, while helping for the plain unbranded shirt jumped to 82%.",
          "Helping remained unchanged at 30% for the Liverpool rival shirt and 33% for the plain shirt, showing rivalries cannot be reframed.",
        ],
        answerIndex: 1,
        explanation:
          "Widening the in-group boundary to 'football fan' recategorised the Liverpool wearer as part of 'us', boosting helping from 30% to 70%, while the plain-shirt jogger stayed outside that category (22%). Students often fall into the trap of assuming priming lifted helping for everyone equally, which the 22% plain-shirt rate rules out.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Does someone in a plain unbranded shirt visibly belong to the superordinate group 'football fans'?",
          "Recall how much Liverpool helping rose when the shared boundary expanded.",
        ],
        strategy: "Track shifting in-group boundaries",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q18",
        question:
          "During post-experiment interviews in **Latané & Darley (1968)**, participants who had **not** reported the simulated seizure showed sweaty palms, trembling hands, and acute anxiety. What did this reveal about bystander non-intervention?",
        options: [
          "Non-helpers experienced intense moral conflict and emotional distress rather than cold indifference or callousness.",
          "Non-helpers had completely failed Step 1 by failing to notice the victim's choking sounds over the intercom.",
          "Non-helpers realised immediately that the seizure was a pre-recorded tape and felt annoyed at being deceived.",
          "Non-helpers had lower sympathetic arousal than helpers, proving bystanders remain physiologically calm in groups.",
        ],
        answerIndex: 0,
        explanation:
          "Physical signs of distress (sweaty palms, trembling hands) showed non-helpers were torn by acute conflict over whether someone else had already intervened, refuting the common misconception that 'bystander apathy' means witnesses are cold, unfeeling, or oblivious to the emergency.",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Think about why someone who truly did not care would NOT have trembling hands and sweaty palms.",
        ],
        strategy: "Challenge the literal label 'apathy'",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q19",
        question:
          "In **Piliavin's Arousal–Cost–Reward Matrix**, what behavioural outcome is predicted when **BOTH** the cost of helping **AND** the cost of not helping are **low**?",
        options: [
          "Immediate urgent direct intervention in under 5 seconds regardless of the bystander's mood",
          "Guaranteed walking away from the victim coupled with harsh cognitive reinterpretation",
          "Indirect emergency intervention by telephoning police rather than approaching personally",
          "Variable helping that depends largely on situational social norms and the bystander's mood",
        ],
        answerIndex: 3,
        explanation:
          "When neither helping nor ignoring carries heavy personal cost (the low/low quadrant of Piliavin's matrix), helping is variable and governed by personal norms and current mood. A frequent student trap is confusing this cell with high-cost/high-cost (indirect help or reinterpretation) or high-help-cost/low-non-help-cost (leave/ignore).",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Recall all four quadrants of Piliavin's 2×2 Cost–Reward Matrix.",
          "When stakes are low on both axes, there is neither strong guilt pushing you nor strong danger blocking you.",
        ],
        strategy: "Map all four quadrants of the 2×2 matrix",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m1-q20",
        question:
          "In **Latané & Darley's (1968)** intercom seizure study, how did **mean response latency** (time taken to report the emergency) change across the **2-person (0 others)**, **3-person (1 other)**, and **6-person (4 others)** conditions?",
        options: [
          "It stayed constant at roughly 52 seconds across all three perceived group sizes.",
          "It fell from 166 seconds when alone to 93 seconds with 1 other listener and 52 seconds with 4 others.",
          "It lengthened from 52 seconds when alone to 93 seconds with 1 other listener and 166 seconds with 4 others.",
          "It lengthened from 5 seconds when alone to 70 seconds with 1 other listener and 109 seconds with 4 others.",
        ],
        answerIndex: 2,
        explanation:
          "As perceived bystander count rose, mean response time slowed markedly: 52 s (0 other bystanders), 93 s (1 other bystander), and 166 s (4 other bystanders). A classic student error is quoting 5 s and 109 s, which are Piliavin et al.'s (1969) subway median latencies for the cane and drunk victims.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "More bystanders made helpers *slower*, so latency must increase across the three conditions.",
          "Watch out for Piliavin's 5 s / 70 s / 109 s subway timings!",
        ],
        strategy: "Separate Latané & Darley timings from Piliavin timings",
      },
    ],
  },
  {
    id: "prosocial-behaviour-m2",
    title: "MCQ Paper 2: Biological, Empathy-Altruism & Social Learning",
    questions: [
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q01",
        question:
          "In **Hamilton's Rule** (`{{r * B > C}}`) for **kin selection**, what does the symbol **{{r}}** represent?",
        options: [
          "The reciprocal probability that a stranger will return a favour next week",
          "The rate of vicarious reinforcement observed in family role models",
          "The reduction in physiological heart-rate arousal after helping",
          "The coefficient of genetic relatedness (probability that helper and recipient share a gene by descent)",
        ],
        answerIndex: 3,
        explanation:
          "In Hamilton's (1964) kin selection formula r × B > C, r is the coefficient of genetic relatedness (e.g. 0.50 for full siblings/parents/offspring, 0.25 for aunts/grandparents, 0.125 for first cousins), B is reproductive benefit to recipient, and C is reproductive cost to helper.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "Think about why close relatives have a larger value of r than distant cousins.",
        ],
        strategy: "Define formula symbols",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q02",
        question:
          "According to **kin selection theory**, what are the correct coefficients of genetic relatedness (**{{r}}**) for (i) a **full sibling**, (ii) an **aunt**, and (iii) a **first cousin**?",
        options: [
          "0.50, 0.25, and 0.125",
          "1.00, 0.50, and 0.25",
          "0.50, 0.50, and 0.25",
          "0.25, 0.125, and 0.0625",
        ],
        answerIndex: 0,
        explanation:
          "Full siblings share on average 50% of segregating alleles (r = 0.50), aunts/uncles/grandparents/half-siblings share 25% (r = 0.25), and first cousins share 12.5% (r = 0.125). Only monozygotic (identical) twins have r = 1.00.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "Start at 0.50 for a full sibling and halve r for each generational step outward.",
        ],
        strategy: "Halve relatedness per step",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q03",
        question:
          "A helper faces a personal reproductive cost of **{{C = 0.20}}** to provide a survival benefit of **{{B = 1.00}}** to one relative. Under **Hamilton's Rule** (`{{r * B > C}}`), for which relative will kin selection **NOT** favour the helping act?",
        options: [
          "Identical twin (r = 1.00)",
          "First cousin (r = 0.125)",
          "Full brother (r = 0.50)",
          "Maternal grandmother (r = 0.25)",
        ],
        answerIndex: 1,
        explanation:
          "Compute r × B for each relative: identical twin = 1.00 > 0.20; full brother = 0.50 > 0.20; grandmother = 0.25 > 0.20; first cousin = 0.125 × 1.00 = 0.125, which is LESS than C = 0.20, failing Hamilton's Rule.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Multiply each relative's r by B = 1.00 and check whether the product is strictly greater than 0.20.",
          "Which relative has r < 0.20?",
        ],
        strategy: "Substitute into Hamilton's Rule",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q04",
        question:
          "Two unrelated neighbours take turns feeding each other's cats during holidays, knowing that if either neighbour refuses to reciprocate, future favours will stop. Which evolutionary mechanism explains this behaviour?",
        options: [
          "Inclusive fitness via shared alleles",
          "Pluralistic ignorance",
          "Trivers's (1971) reciprocal altruism",
          "Hoffman's love-withdrawal socialisation",
        ],
        answerIndex: 2,
        explanation:
          "Because the neighbours are genetically unrelated (r = 0), kin selection cannot apply. Trivers's (1971) reciprocal altruism explains cooperation between non-relatives when repeated interactions allow mutual low-cost favours and cheater detection.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "Notice the neighbours are unrelated (r = 0) and interact repeatedly over time.",
        ],
        strategy: "Check relatedness r = 0 vs r > 0",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q05",
        question:
          "In **Rushton et al.'s (1986)** twin study of **573 adult twin pairs**, approximately what proportion of variance in **altruism and empathy** was attributed to **additive genetic factors**, **shared family environment**, and **unique non-shared environment**?",
        options: [
          "~100% genetic, ~0% shared family environment, ~0% non-shared environment",
          "~20% genetic, ~60% shared family environment, ~20% non-shared environment",
          "~0% genetic, ~50% shared family environment, ~50% non-shared environment",
          "~50% genetic, ~0% shared family environment, ~50% unique non-shared environment",
        ],
        answerIndex: 3,
        explanation:
          "Rushton et al. (1986) found MZ twin correlations (~0.53–0.54) roughly double DZ correlations (~0.20–0.25), estimating ~50% additive genetic variance, ~0% shared upbringing variance, and ~50% unique non-shared environmental variance (plus measurement error).",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Remember nature and unique experience split the variance roughly in half.",
          "Surprisingly, shared household upbringing accounted for almost zero variance in Rushton's model.",
        ],
        strategy: "Recall core twin-study split",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q06",
        question:
          "Which criticism is a valid **methodological limitation** of **Rushton et al.'s (1986)** twin study of altruism?",
        options: [
          "Altruism was measured via postal self-report questionnaires, which are vulnerable to social desirability bias rather than observing real costly helping.",
          "The sample included only 12 monozygotic and dizygotic twin pairs from one hospital, making statistical heritability estimates too small to generalise.",
          "Dizygotic twins share 100% of their segregating genes while monozygotic twins share only 50%, preventing researchers from isolating genetic variance.",
          "Twins were placed in isolated intercom cubicles and deceived into believing their co-twin was suffering a seizure, breaching ethical protection from harm.",
        ],
        answerIndex: 0,
        explanation:
          "Rushton et al. (1986) had a large sample (573 twin pairs) and compared MZ (100% shared DNA) against DZ (~50% shared DNA), but relied entirely on postal self-report scales — meaning twins could exaggerate their own generosity (social desirability bias).",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "How did Rushton et al. actually measure whether twins were altruistic — by watching them or asking them?",
          "What bias affects people rating their own kindness on paper?",
        ],
        strategy: "Critique self-report validity",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q07",
        question:
          "According to **Batson's Empathy–Altruism Hypothesis**, what happens when a bystander feels high **personal distress** (rather than empathic concern) and **escaping the scene is easy**?",
        options: [
          "They help at an 82% rate to ensure the victim recovers fully.",
          "They leave the scene without helping, because walking away relieves their own anxiety more cheaply than intervening.",
          "They summon four additional bystanders to increase inclusive fitness.",
          "They help even more enthusiastically than in the difficult-escape condition.",
        ],
        answerIndex: 1,
        explanation:
          "Personal distress is self-oriented anxiety aimed at reducing the bystander's own discomfort (egoistic motive). When escape is easy, leaving stops exposure to the victim's suffering at minimal cost — in Batson et al. (1981), helping dropped from 64% (difficult escape) to 18% (easy escape).",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Distinguish self-oriented personal distress from other-oriented empathic concern.",
          "What is the easiest way to stop your own anxiety if you are allowed to walk out the door?",
        ],
        strategy: "Trace Batson's dual pathways",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q08",
        question:
          "In **Batson et al.'s (1981)** 'Elaine' electric-shock experiment, which crucial finding supported the existence of **true altruism**?",
        options: [
          "Low-empathy participants never helped Elaine even when forced to watch all 10 shock trials.",
          "Participants only helped Elaine when promised $20 by the experimenter.",
          "High-empathy participants still volunteered to take Elaine's shocks at a very high rate (91%) even when they could easily leave after Trial 2.",
          "Participants helped Elaine faster when four other observers were watching.",
        ],
        answerIndex: 2,
        explanation:
          "If high-empathy observers had been motivated egoistically just to avoid watching Elaine suffer, they would have taken the easy exit after Trial 2. The fact that 91% stayed to take shocks in the easy-escape condition (no lower than the 82% in difficult escape) supports genuine other-oriented altruism.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Focus on the High Empathy + Easy Escape cell of Batson's 2×2 design.",
          "Why does helping when you could freely walk out refute simple distress-avoidance?",
        ],
        strategy: "Focus on the decisive 2×2 cell",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q09",
        question:
          "A Year 11 student watches an older prefect receive warm praise from the principal after helping a lost Year 7 student find her classroom. The next day, the Year 11 student guides another new pupil to assembly. Which **Social Learning Theory** concept best explains this?",
        options: [
          "Genetic kin selection",
          "Pluralistic ignorance",
          "Negative-state relief",
          "Vicarious reinforcement",
        ],
        answerIndex: 3,
        explanation:
          "In Bandura's Social Learning Theory, vicarious reinforcement occurs when an observer becomes more motivated to imitate a behaviour after seeing a role model rewarded or praised for performing it — without receiving the initial reward directly.",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Who received the principal's praise first — the Year 11 observer or the prefect model?",
        ],
        strategy: "Spot vicarious vs direct reward",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q10",
        question:
          "In **Bryan & Test's (1967)** roadside field experiment in Los Angeles, motorists were ~65% more likely (58 vs 35 stops per 2,000 cars) to stop for a woman with a flat tyre if they had just driven past a staged scene 400 metres earlier showing a man changing another woman's tyre. Which process does this demonstrate?",
        options: [
          "Prosocial role-model imitation / observational learning",
          "Biological oxytocin administration",
          "Cognitive reinterpretation of high-cost emergencies",
          "Inductive parental discipline",
        ],
        answerIndex: 0,
        explanation:
          "Seeing a helpful roadside model reminded motorists of the social norm of helping and demonstrated an actionable prosocial script, increasing observational imitation 400 metres down the road.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "What changed between the experimental and control motorists? Presence of an earlier helpful model!",
          "Connect this to Bandura's observational learning.",
        ],
        strategy: "Identify IV in modelling studies",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q11",
        question:
          "Which pair correctly contrasts the **norm of reciprocity** with the **norm of social responsibility**?",
        options: [
          "Reciprocity obliges us to help vulnerable strangers without expecting return favours, whereas social responsibility instructs us to repay only people who have assisted us before.",
          "Reciprocity instructs us to return help to those who have helped us, whereas social responsibility instructs us to help dependent people in need even if they can never pay us back.",
          "Reciprocity applies exclusively to close biological relatives who share DNA by descent, whereas social responsibility applies exclusively to paid workplace roles and formal contracts.",
          "Reciprocity reduces charitable giving whenever unsolicited small gifts are offered, whereas social responsibility encourages diffusion of responsibility inside large crowded groups.",
        ],
        answerIndex: 1,
        explanation:
          "Gouldner's (1960) reciprocity norm requires returning favours to prior benefactors, whereas Berkowitz's (1972) social responsibility norm obliges us to assist vulnerable/dependent people (e.g. young children, frail elderly, sick commuters) without expecting payback.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Can a frail elderly stranger or newborn baby 'pay you back' equally? Which norm covers helping them?",
          "What does 'reciprocal' mean in everyday English?",
        ],
        strategy: "Contrast twin social norms",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q12",
        question:
          "How did **Cialdini et al. (1987)** challenge **Batson's Empathy–Altruism Hypothesis** using the **Negative-State Relief Model**?",
        options: [
          "They argued that high-empathy participants only volunteered to take Elaine's shocks because they expected cash payment or public praise from the experimenter.",
          "They replicated Batson's easy-escape procedure and found that high-empathy participants actually helped significantly less often than low-empathy participants.",
          "They argued empathetic observers feel personal sadness that persists even if they walk out the door, so helping is still an egoistic way to lift their own sad mood.",
          "They claimed that empathetic observers experience zero emotional distress when watching a victim suffer, proving helping is driven purely by innate kin selection.",
        ],
        answerIndex: 2,
        explanation:
          "Cialdini argued that perspective-taking makes observers sad, and physically leaving the lab does not erase sadness in memory — therefore, helping Elaine might still be an egoistic mood-boosting strategy rather than pure selflessness.",
        difficulty: "challenge",
        guideRef: "empathy-social-learning",
        hints: [
          "Think about why physically walking away might stop acute alarm, yet fail to erase sadness.",
          "How does 'Negative-State Relief' reframe kindness as mood repair?",
        ],
        strategy: "Evaluate competing theories",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q13",
        question:
          "Which sequence gives **Bandura's (1977)** four mediational cognitive processes in **Social Learning Theory** in the correct order?",
        options: [
          "Motivation → Imitation → Habituation → Extinction",
          "Notice → Interpret → Responsibility → Implement",
          "Attention → Retention → Motor reproduction → Motivation",
          "Sensation → Arousal → Cost analysis → Reward",
        ],
        answerIndex: 2,
        explanation:
          "Bandura's (1977) four mediational steps (mnemonic ARMM) are Attention (noticing the model's prosocial act), Retention (encoding the script in memory), Motor reproduction (possessing physical/practical skill to perform it), and Motivation (expecting direct or vicarious reinforcement).",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Use the mnemonic A-R-M-M (Attention, Retention, Motor reproduction, Motivation).",
        ],
        strategy: "Use ARMM mnemonic",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q14",
        question:
          "Which real-world action poses the **strongest challenge** to purely **evolutionary explanations** (kin selection and reciprocal altruism) of human helping?",
        options: [
          "A mother undergoing painful surgery to donate bone marrow so her biological daughter can recover from a serious illness",
          "Two university flatmates taking turns cooking evening meals and sharing revision notes throughout a busy final exam week",
          "A neighbourhood bakery owner giving regular loyal customers a complimentary box of pastries every Lunar New Year holiday",
          "An anonymous tourist diving onto railway tracks to save an unrelated stranger in a city she will leave forever that evening",
        ],
        answerIndex: 3,
        explanation:
          "Saving a daughter fits kin selection (r = 0.50); flatmates and loyal customers fit reciprocal altruism (repeated interactions). Risking one's life anonymously for an unrelated stranger with zero chance of future encounter violates both r × B > C (since r = 0) and reciprocity — pointing instead to empathy-altruism or internalised moral norms.",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "Eliminate scenarios where r > 0 (kin) or where repeated future favours are possible (reciprocity).",
          "Look for r = 0 + high personal cost + zero future contact.",
        ],
        strategy: "Test boundary conditions of a theory",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q15",
        question:
          "Which neurochemical is most closely linked in biological psychology to **social bonding, trust, and in-group empathy**?",
        options: [
          "Melatonin",
          "Oxytocin",
          "Cortisol",
          "Adrenaline",
        ],
        answerIndex: 1,
        explanation:
          "Oxytocin (secreted by the hypothalamus/posterior pituitary) promotes social bonding, maternal care, trust, and empathic sensitivity toward in-group members. Melatonin regulates sleep; cortisol and adrenaline mediate stress responses.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "Which neuropeptide is nicknamed the 'bonding' or 'trust' hormone?",
        ],
        strategy: "Match hormone to function",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q16",
        question:
          "In **Rushton's (2004)** compulsory twin study of **322 adult twin pairs** completing the 22-item Social Responsibility Questionnaire, how did biometric modelling divide the variance in prosocial social responsibility?",
        options: [
          "42% genetic factors, 23% shared family environment, and 35% non-shared unique environment",
          "50% genetic factors, 0% shared family environment, and 50% non-shared unique environment",
          "85% genetic factors, 10% shared family environment, and 5% non-shared unique environment",
          "23% genetic factors, 42% shared family environment, and 35% non-shared unique environment",
        ],
        answerIndex: 0,
        explanation:
          "Rushton (2004) analysed 174 MZ and 148 DZ twin pairs (322 total) and attributed 42% of variance in social responsibility to genetics, 23% to shared family environment, and 35% to non-shared unique environment. Students often confuse this with Rushton et al.'s (1986) ~50% / ~0% / ~50% split for altruism and empathy, or invert 42% and 23%.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Distinguish Rushton (2004) on social responsibility (322 pairs) from Rushton et al. (1986) on altruism (573 pairs).",
          "In 2004, genetics was just over two-fifths and shared environment was nearly a quarter.",
        ],
        strategy: "Keep 2004 and 1986 twin stats distinct",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q17",
        question:
          "In **Burnstein, Crandall & Kitayama's (1994)** cross-cultural study of American and Japanese participants, when did genetic relatedness (**{{r}}**) most strongly determine whom people chose to help?",
        options: [
          "Only during minor everyday errands such as lending a pen or picking up groceries, where helping cost was very low",
          "Only among Japanese participants from collectivist backgrounds, whereas American participants ignored family ties completely",
          "Equally strongly across both minor everyday favours and fatal emergencies, showing relatedness never interacts with stakes",
          "Overwhelmingly in life-or-death house-fire rescue scenarios, where participants favoured close young kin over distant relatives",
        ],
        answerIndex: 3,
        explanation:
          "Burnstein et al. (1994) found that in life-or-death scenarios (high reproductive benefit B), both American and Japanese respondents strongly prioritized close, young kin (r = 0.50) over distant kin (r = 0.125), whereas relatedness mattered far less in trivial everyday favours. A common trap is assuming kin selection only operates in everyday chores or only in one culture.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "In Hamilton's Rule (r × B > C), when is reproductive benefit B highest?",
          "Contrast a house-fire rescue against doing a routine errand.",
        ],
        strategy: "Link study conditions to reproductive stakes",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q18",
        question:
          "What is the **equal environments assumption** critique when evaluating twin studies of altruism such as **Rushton et al. (1986)** and **Rushton (2004)**?",
        options: [
          "Twin studies wrongly assume monozygotic twins share only 50% of their genes rather than 100%.",
          "Twin studies fail to control for whether twins live in cities with high or low pedestrian walking speeds.",
          "Monozygotic twins look identical and may be treated more similarly by parents and peers than dizygotic twins, inflating genetic estimates.",
          "Twin studies automatically assign dizygotic twins to different adoptive homes, preventing any measure of shared family upbringing.",
        ],
        answerIndex: 2,
        explanation:
          "Twin heritability models assume MZ and DZ twins raised together experience equally similar environments. If identical-looking MZ twins actually receive more similar treatment from parents and peers than DZ twins, part of their extra similarity on altruism scales reflects environment rather than DNA. Avoid confusing this with DNA percentages (MZ = 100%, DZ ≈ 50%).",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "Ask whether parents and classmates truly treat identical twins and fraternal twins identically.",
          "If MZ twins share *more* similar social experiences, which estimate (genetic or environmental) gets inflated?",
        ],
        strategy: "Evaluate hidden assumptions in twin designs",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q19",
        question:
          "How did **Batson et al. (1981)** operationally manipulate the two independent variables — **empathy level** and **ease of escape** — in the 'Elaine' electric-shock experiment?",
        options: [
          "Empathy was varied via questionnaire value similarity to Elaine; escape was varied by letting observers leave after Trial 2 versus watching Trials 3–10.",
          "Empathy was varied by paying participants cash bonuses; escape was varied by locking the cubicle door versus leaving the corridor unlocked.",
          "Empathy was varied by showing Elaine wearing a rival team shirt; escape was varied by adding four passive confederates to the room.",
          "Empathy was varied by administering nasal oxytocin spray; escape was varied by turning off the laboratory intercom after one minute.",
        ],
        answerIndex: 0,
        explanation:
          "Batson et al. (1981) induced High Empathy by telling female undergraduates that Elaine shared very similar personal values (Low Empathy = dissimilar values) and manipulated Escape Difficulty by allowing Easy-Escape participants to leave after Trial 2 while Difficult-Escape participants had to observe Trials 3–10. Students often confuse Batson's similarity manipulation with Levine's shirt study or biological oxytocin trials.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "What questionnaire information made observers feel close to 'Elaine' before the shocks began?",
          "Recall how many shock trials Easy-Escape observers had to watch compared with Difficult-Escape observers.",
        ],
        strategy: "Know exact operationalised IVs",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m2-q20",
        question:
          "In **Rushton & Teachman's (1978)** developmental study, children watched an adult model generously donate tokens to a needy child named 'Bobby'. What long-term finding did this study provide for **Social Learning Theory**?",
        options: [
          "Children imitated the adult model only while the experimenter stood watching and stopped donating the next day.",
          "Children who observed the generous model donated significantly more tokens themselves, and this increase lasted weeks later.",
          "Children refused to donate any tokens unless they first received an unsolicited charity gift triggering reciprocity.",
          "Children donated tokens only when told 'Bobby' was their biological cousin, supporting kin selection over modelling.",
        ],
        answerIndex: 1,
        explanation:
          "Rushton & Teachman (1978) found that watching a generous adult model significantly increased children's own token donations — an effect still measurable weeks later, supporting durable retention of prosocial scripts in Bandura's Social Learning Theory. A common trap is assuming modelling only works briefly under adult surveillance (which is actually Hoffman's criticism of power assertion).",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Did the modelling effect vanish immediately, or did children retain the generous behaviour over time?",
        ],
        strategy: "Connect study outcome to SLT retention",
      },
    ],
  },
  {
    id: "prosocial-behaviour-m3",
    title: "MCQ Paper 3: Parenting, Media & Synoptic CIE 0266 Evaluation",
    questions: [
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q01",
        question:
          "According to **Hoffman (2000)**, which parental discipline style is most effective at cultivating **internalised empathy and long-term prosocial behaviour** in children?",
        options: [
          "Power assertion — using strict punishments and confiscating privileges whenever a child refuses to share",
          "Love withdrawal — ignoring the child until they apologise",
          "Permissive non-intervention — never commenting when a child hurts a peer",
          "Inductive reasoning — calmly explaining how the child's behaviour affected another person's feelings and suggesting ways to repair harm",
        ],
        answerIndex: 3,
        explanation:
          "Hoffman's inductive discipline directs the child's attention to the victim's distress and the causal link from the child's own action, training perspective-taking and internalised moral motivation rather than external fear.",
        difficulty: "warmup",
        guideRef: "media-parental-influences",
        hints: [
          "Which style teaches *why* someone else feels hurt rather than making the child fear punishment?",
        ],
        strategy: "Contrast internalisation vs fear",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q02",
        question:
          "Why does **power-assertive** parenting often fail to produce prosocial behaviour when adults are **not watching**?",
        options: [
          "Harsh threats focus the child on self-focused fear and external compliance ('don't get caught') rather than empathic concern for peers.",
          "Power-assertive discipline relies too heavily on calm perspective-taking explanations, leaving young children unsure of explicit behavioural rules.",
          "Strict punishment completely suppresses physiological arousal when children witness peer distress, making them unable to notice emergencies.",
          "Because children only imitate warm peers rather than adult authority figures, parental discipline styles have zero effect on supervised behaviour.",
        ],
        answerIndex: 0,
        explanation:
          "Punishment and threats arouse self-oriented anger/anxiety and tie behaviour to external surveillance; once the authority figure leaves, external motivation vanishes because internalised empathy was never built.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Think about where the child's attention goes during a punishment threat — onto the hurt peer or onto themselves?",
          "Link to external vs internalised motivation.",
        ],
        strategy: "Trace emotional focus",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q03",
        question:
          "In **Prot et al.'s (2014)** investigation of prosocial media, what were the samples and designs of **Study 1** and **Study 2**?",
        options: [
          "Study 1: 36 infants on a glass table; Study 2: 109 male college students in an outdoor field",
          "Study 1: 2,202 adolescents and young adults surveyed across 7 countries; Study 2: 3,034 Singaporean youths tracked across 3 waves over 2 years",
          "Study 1: 4,450 New York subway riders; Study 2: 573 adult twin pairs in London",
          "Study 1: 72 New York University intercom students; Study 2: 23 cities tested with dropped pens",
        ],
        answerIndex: 1,
        explanation:
          "Prot et al. (2014) combined a 7-country cross-cultural correlational study of 2,202 adolescents and young adults (Australia, China, Croatia, Germany, Japan, Romania, USA) with a 2-year, 3-wave longitudinal study of 3,034 children and adolescents in Singapore.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Recall the large cross-national survey plus the 2-year Singapore school panel!",
          "Eliminate samples from Gibson & Walk, Piliavin, Rushton, and Latané & Darley.",
        ],
        strategy: "Match named study to exact sample",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q04",
        question:
          "In **Prot et al. (2014)** Study 2, which psychological variable acted as the **mediator** linking Wave 1 prosocial video game play to Wave 3 prosocial helping?",
        options: [
          "Fear of parental punishment at Wave 2",
          "Pluralistic ignorance at Wave 2",
          "Trait empathy at Wave 2",
          "Walking speed at Wave 2",
        ],
        answerIndex: 2,
        explanation:
          "Across both the 7-country cross-sectional sample and the 3-wave Singapore longitudinal study, prosocial media exposure predicted increases in trait empathy, which in turn predicted higher prosocial helping behaviour.",
        difficulty: "warmup",
        guideRef: "media-parental-influences",
        hints: [
          "What emotional-cognitive trait sits as the bridge between prosocial games and real-world helping?",
        ],
        strategy: "Identify the mediating variable",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q05",
        question:
          "Why was **Study 2** of **Prot et al. (2014)** methodologically crucial for strengthening **Study 1**?",
        options: [
          "Study 2 randomly assigned Singaporean youths to play cooperative or neutral games in a laboratory and timed real helping, establishing full experimental causation.",
          "Study 2 replaced Study 1's self-report scales with covert naturalistic street observations across 23 cities, eliminating social desirability bias in helping scores.",
          "Study 2 widened Study 1's single-nation Singapore sample by surveying 2,202 youths across seven Eastern and Western nations to improve population generalisability.",
          "Study 2's 3-wave longitudinal design controlled for Wave 1 baseline helping, showing prosocial gaming preceded later empathy and helping gains rather than just prior kindness.",
        ],
        answerIndex: 3,
        explanation:
          "A single cross-sectional snapshot (Study 1) suffers from the directionality problem: kind youths might simply pick kind games. Tracking 3,034 Singaporean youths across 3 waves over 2 years while controlling for Wave 1 baseline helping demonstrated temporal precedence.",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "What can a 3-wave longitudinal design establish that a one-off cross-sectional survey cannot?",
          "Think about the 'selection effect' (do kind kids pick kind games, or do kind games build kindness?).",
        ],
        strategy: "Compare cross-sectional vs longitudinal",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q06",
        question:
          "In **Whiting & Whiting's (1975)** *Six Cultures Study*, children in rural Kenya, Mexico, and the Philippines showed markedly higher everyday altruistic behaviour than children in middle-class US Orchard Town primarily because:",
        options: [
          "Children in those collectivist communities routinely performed genuine family-care responsibilities such as tending younger siblings and household tasks.",
          "Children in Kenya, Mexico, and the Philippines played 4 hours of prosocial video games daily in 1975.",
          "Children in Orchard Town shared 0% of their genes with their siblings.",
          "Parents in rural Kenya relied exclusively on love withdrawal.",
        ],
        answerIndex: 0,
        explanation:
          "Whiting & Whiting (1975) showed that assigning children meaningful, interdependent responsibilities that genuinely benefit family welfare (such as sibling caregiving) rehearses prosocial habits daily.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "What everyday household duties differed between collectivist rural communities and affluent suburban USA in 1975?",
          "Connect guided practice of caregiving to prosocial development.",
        ],
        strategy: "Link cultural practice to behaviour",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q07",
        question:
          "According to **Clary & Miller's (1986)** study of crisis-hotline volunteers, what combination of **parental modelling and preaching** produced volunteers who sustained their commitment for the full 6 months?",
        options: [
          "Parents who lectured weekly about charity while never volunteering themselves ('hypocritical' models)",
          "Parents who both expressed warm prosocial values AND actively modelled costly helping behaviour themselves",
          "Parents who paid children cash for every chore completed at home",
          "Parents who forbade children from discussing emotions at the dinner table",
        ],
        answerIndex: 1,
        explanation:
          "Consistent parental models who practised the generosity they preached fostered internalised sustained volunteering, whereas 'hypocritical' models (preaching without practising) produced volunteers who quit early.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Compare 'practising what you preach' against hypocritical preaching.",
          "Which builds durable internalised values?",
        ],
        strategy: "Evaluate model consistency",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q08",
        question:
          "How does Buckley & Anderson's **General Learning Model (GLM)** explain why cooperative video games can have a powerful prosocial effect?",
        options: [
          "Cooperative games activate innate biological kin-selection reflexes by convincing the brain that online avatars share genetic relatedness with the player.",
          "Players absorb prosocial norms purely through passive unconscious exposure during gaming, without needing active practice, emotion, or feedback rewards.",
          "Players actively rehearse prosocial cognitive scripts, practise perspective-taking, and receive immediate positive reinforcement for helping teammates.",
          "Playing cooperative games heightens audience inhibition and personal distress, forcing players to help strangers later purely to escape guilty arousal.",
        ],
        answerIndex: 2,
        explanation:
          "Unlike passive television, interactive cooperative games require the learner to choose helpful actions repeatedly and reward cooperation immediately — strengthening prosocial cognitive scripts and trait empathy.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Combine cognitive scripts with active participation and operant reinforcement.",
          "Why is *playing* a rescue game more active than *watching* a cartoon?",
        ],
        strategy: "Synthesise cognitive + learning mechanisms",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q09",
        question:
          "Which of these four prosocial behaviour studies used a **naturalistic field experiment** with covert observers?",
        options: [
          "Latané & Darley (1968)",
          "Rushton et al. (1986)",
          "Prot et al. (2014)",
          "Piliavin, Rodin & Piliavin (1969)",
        ],
        answerIndex: 3,
        explanation:
          "Piliavin et al. (1969) manipulated victim type (cane vs drunk) on real New York express subway trains while two female observers covertly recorded commuter responses. Latané & Darley was a lab experiment; Rushton et al. and Prot et al. were non-experimental questionnaire studies.",
        difficulty: "warmup",
        guideRef: "cost-reward-piliavin",
        hints: [
          "A field experiment manipulates an IV in a real-world everyday setting.",
        ],
        strategy: "Classify core study methodology",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q10",
        question:
          "In **Latané & Darley's (1968)** smoke-filled waiting room study, **75%** of solo participants reported smoke within 6 minutes, compared with **10%** when placed with two passive confederates who shrugged and kept filling out forms. What is the **65 percentage-point** drop primarily evidence for?",
        options: [
          "Pluralistic ignorance — using calm confederates as social proof that the smoke was harmless steam or air-conditioning",
          "Lack of motor competence — forgetting how to walk through a waiting-room door",
          "Kin selection — assuming confederates were first cousins",
          "Overjustification — losing intrinsic interest in questionnaires",
        ],
        answerIndex: 0,
        explanation:
          "Smoke seeping through a wall vent is ambiguous (fire vs harmless steam). Seeing two calm confederates ignore it led naive participants into pluralistic ignorance at Step 2 (interpreting the event as a non-emergency).",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Unlike the intercom seizure study, participants in the smoke room could *see* the calm confederates.",
          "Which Step 2 barrier occurs when calm witnesses make an ambiguous hazard look safe?",
        ],
        strategy: "Distinguish smoke room vs intercom cubicles",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q11",
        question:
          "Mei-Ling collapses with heat exhaustion at an outdoor concert. Her sister (**{{r = 0.50}}**) sprints through the crowd to help immediately, a nurse (**{{r = 0}}**) steps in because she knows heat-stroke first aid, and a bystander who just watched a paramedic drama helps carry water. Which **three** explanations work *together* in this single event?",
        options: [
          "Reciprocal altruism (sister), pluralistic ignorance in Latané & Darley's model (nurse), and power-assertive discipline (bystander)",
          "Kin selection (sister), Step 4 competence in Latané & Darley's model (nurse), and prosocial media script activation (bystander)",
          "Vicarious reinforcement (sister), audience inhibition at Step 5 (nurse), and cognitive reinterpretation of victim need (bystander)",
          "Diffusion of responsibility (sister), negative-state mood relief (nurse), and love-withdrawal socialisation (bystander)",
        ],
        answerIndex: 1,
        explanation:
          "Real-world helping is multi-determined (holistic): evolutionary kin relatedness motivates the sister (r = 0.50), medical training clears Step 4 competence for the nurse, and recent prosocial media primes helping scripts in the bystander.",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "Match each helper (sister, trained nurse, drama viewer) to her specific psychological driver.",
          "Notice how biological, cognitive, and social-learning factors complement rather than exclude each other.",
        ],
        strategy: "Apply holistic multi-level analysis",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q12",
        question:
          "Why does **Prot et al. (2014)** have dramatically higher **population generalisability** than **Latané & Darley (1968)**?",
        options: [
          "Prot et al. randomly sampled 72 male and female university undergraduates in New York, whereas Latané & Darley tested only a single clinical case.",
          "Prot et al. observed 4,450 commuting adults covertly on public subway trains across Manhattan, whereas Latané & Darley tested only preschool infants.",
          "Prot et al. sampled over 5,200 male and female youths across 8 diverse Eastern and Western nations (7 countries in Study 1 plus Singapore in Study 2).",
          "Prot et al. tested 573 adult monozygotic and dizygotic twin pairs from a British register, whereas Latané & Darley sampled only one school in Singapore.",
        ],
        answerIndex: 2,
        explanation:
          "Latané & Darley (1968) used an ethnocentric sample of 72 students from one New York university (WEIRD sample). Prot et al. (2014) sampled 2,202 youths across Australia, China, Croatia, Germany, Japan, Romania, and the USA plus 3,034 youths in Singapore, spanning collectivist and individualist cultures.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Compare a single-university US college sample against 8 countries across East and West.",
          "Use CIE 0266 population validity reasoning.",
        ],
        strategy: "Compare sample diversity (WEIRD vs cross-cultural)",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q13",
        question:
          "A charity Campaign A sends plain donation envelopes; Campaign B encloses a free packet of flower seeds with a handwritten thank-you note and receives **twice as many donations**. Campaign B succeeded by activating:",
        options: [
          "Diffusion of responsibility",
          "The norm of reciprocity",
          "Audience inhibition",
          "Genetic inclusive fitness",
        ],
        answerIndex: 1,
        explanation:
          "Receiving an unsolicited gift creates a psychological obligation under Gouldner's (1960) norm of reciprocity to return a favour by donating.",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Why does receiving a small gift first make people feel obliged to give back?",
        ],
        strategy: "Spot reciprocity nudges",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q14",
        question:
          "In **Greitemeyer's (2009)** media experiments, university students who listened to songs with **prosocial lyrics** (*'Heal the World'*, *'Help!'*) versus neutral lyrics subsequently:",
        options: [
          "Reported higher state empathy and donated significantly more of their participation fee to a non-profit charity",
          "Reported lower personal distress but ignored an intercom emergency whenever four other listeners were present",
          "Showed lower trait empathy and made harsher moral judgements because lyrical distractions lowered cognitive attention",
          "Donated the exact same amount as neutral-lyric listeners, showing audio media cannot prime helping scripts",
        ],
        answerIndex: 0,
        explanation:
          "Consistent with the General Learning Model and Prot et al. (2014), prosocial song lyrics primed prosocial thoughts and empathic feelings, increasing real charitable donations.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Apply the General Learning Model: prosocial media primes prosocial cognition + empathy → helping.",
          "Check which outcome measures real prosocial behaviour.",
        ],
        strategy: "Extend GLM from games to music",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q15",
        question:
          "Suppose a researcher wants to prove **experimentally** (with full cause-and-effect validity) whether playing a cooperative rescue video game increases real helping in Year 11 students. Which design fixes the main methodological limitation of **Prot et al. (2014)**?",
        options: [
          "Posting an anonymous online self-report survey across five schools asking 500 Year 11 gamers to rate their weekly rescue-game hours and how helpful they consider themselves",
          "Conducting semi-structured retrospective interviews with parents about which cooperative games their teenagers played at age six, then coding themes of childhood kindness",
          "Randomly allocating students to play a cooperative rescue game or a matched neutral game for 20 minutes, then counting how many 'accidentally' spilled pencils each student picks up",
          "Tracking monozygotic and dizygotic Year 11 twin pairs across two school terms to correlate their self-chosen weekly video-game genres with teacher ratings of classroom empathy",
        ],
        answerIndex: 2,
        explanation:
          "Prot et al. (2014) used non-experimental self-report surveys. Randomly allocating participants to a prosocial vs neutral game (manipulated IV with standardized playtime) and covertly measuring an objective behavioural DV (pencils picked up) eliminates selection bias and social desirability bias to establish causation.",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "What two weaknesses remained in Prot et al. (2014)? Non-experimental correlation + self-report bias.",
          "How do random allocation and a covert behavioural DV solve both?",
        ],
        strategy: "Design an experimental upgrade",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q16",
        question:
          "According to **Eisenberg et al. (2006)**, how do **parental warmth and secure attachment** encourage children to respond with **empathic concern** rather than overwhelming **personal distress**?",
        options: [
          "Warm parents shield children from ever seeing anyone upset, preventing physiological arousal from developing.",
          "Warm parents use strict time-outs to extinguish crying, teaching children to suppress all emotional reactions.",
          "Warm parents reward every helpful chore with money, turning empathy into an extrinsic operant habit.",
          "Sensitive caregivers who comfort a child's distress teach emotional self-regulation, preventing self-focused panic so the child can focus on others.",
        ],
        answerIndex: 3,
        explanation:
          "Eisenberg et al. (2006) showed that warm, sensitive comforting teaches children how to regulate their own anxiety. Because they are not overwhelmed by self-focused personal distress, they can direct compassionate empathic concern outward toward a suffering peer. A common misconception is confusing warmth with shielding children from all emotions or using cash rewards.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "What internal skill do children learn when caregivers sensitively soothe their distress?",
          "Link that skill to Batson's distinction between personal distress and empathic concern.",
        ],
        strategy: "Link attachment warmth to emotion regulation",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q17",
        question:
          "When a child refuses to share toys with a younger sibling, a caregiver reacts with cold silence and refuses to speak or show affection for the rest of the evening. According to **Hoffman (1970; 2000)**, what is the primary effect of this **love-withdrawal** technique?",
        options: [
          "It breeds high anxiety and fear of abandonment rather than genuine perspective-taking or empathy.",
          "It builds intrinsic prosocial values more reliably than inductive reasoning because the child reflects in silence.",
          "It increases genetic inclusive fitness by reminding the child of shared family relatedness.",
          "It eliminates personal distress so the child becomes calmer and more willing to comfort peers.",
        ],
        answerIndex: 0,
        explanation:
          "Hoffman classified cold silence and withholding affection as love withdrawal, which floods the child with self-focused anxiety over losing parental love rather than teaching them how the other child felt. Students sometimes confuse love withdrawal with calm inductive reasoning because neither involves shouting.",
        difficulty: "warmup",
        guideRef: "media-parental-influences",
        hints: [
          "Notice that withdrawing affection is quiet, yet makes the child intensely anxious about themselves rather than the sibling.",
        ],
        strategy: "Distinguish Hoffman's three discipline styles",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q18",
        question:
          "In Study 2 of **Prot et al. (2014)**, Wave 1 prosocial video-game play still predicted higher Wave 2 empathy and Wave 3 helping even after researchers statistically controlled for which set of variables?",
        options: [
          "Twin zygosity, oxytocin levels, pedestrian walking speed, and subway carriage density",
          "School exam grades, household income, daily sleep duration, and sibling count",
          "Wave 1 baseline helping, gender, violent video-game play, and total video-game time",
          "Football team allegiance, time-pressure hurry condition, and ease of laboratory escape",
        ],
        answerIndex: 2,
        explanation:
          "Prot et al. (2014) Study 2 controlled for Wave 1 baseline helping (ruling out simple prior kindness), gender, violent game play, and total video-game time across 3,034 Singaporean youths over 2 years. Watch out for distractors importing variables from twin studies, Levine's city study, or Batson's lab experiment.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Which key baseline measure had to be controlled to test whether games predicted *increases* in helping?",
          "Also check which media and family confounds (violent gaming, total play time, gender) were controlled.",
        ],
        strategy: "Identify longitudinal statistical controls",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q19",
        question:
          "How do the naturalistic field experiments of **Piliavin et al. (1969)** and **Levine et al. (2005)** complement each other in explaining real-world emergency helping?",
        options: [
          "Both studies found that larger bystander groups consistently slowed helping through diffusion of responsibility.",
          "Piliavin et al. tested only everyday non-emergency dropped pens, whereas Levine et al. staged subway collapses.",
          "Both studies concluded that biological kin selection (r = 0.50) overrides situational cues during urban emergencies.",
          "Piliavin showed perceived victim blame and helping cost shape aid, while Levine showed shared in-group identity shifts aid.",
        ],
        answerIndex: 3,
        explanation:
          "In Piliavin et al. (1969), the victim's condition (ill cane 95% vs drunk 50%) altered costs of helping and blame; in Levine et al. (2005), the ankle injury stayed identical while shared football-fan identity shifted helping from 30% to 70%–92%. A common exam mistake is mixing up Levine et al. (2001) dropped-pen cities with Levine et al. (2005) football fans.",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "What did Piliavin vary about the collapsed victim, and what did Levine et al. (2005) vary about the injured jogger?",
          "Do not confuse Levine et al. (2001) with Levine et al. (2005)!",
        ],
        strategy: "Synthesise complementary field studies",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m3-q20",
        question:
          "First-aid trainers instruct a conscious casualty in a crowded shopping mall to make eye contact with **one specific bystander** and say: *'You in the blue shirt — I am having chest pain, please call 995!'* Which **two steps** of **Latané & Darley's (1970)** model does this strategy directly clear?",
        options: [
          "Step 1 (noticing) and Step 4 (knowing how to perform open-heart surgery)",
          "Step 2 (interpreting an unambiguous emergency) and Step 3 (eliminating diffusion of responsibility)",
          "Step 3 (increasing audience inhibition) and Step 5 (triggering cognitive reinterpretation)",
          "Step 2 (increasing pluralistic ignorance) and Step 4 (raising reciprocal altruism)",
        ],
        answerIndex: 1,
        explanation:
          "Explicitly stating 'I am having chest pain' removes ambiguity so pluralistic ignorance cannot block Step 2 (interpreting the event as an emergency), while pointing at 'You in the blue shirt' places 100% personal duty on one individual, breaking diffusion of responsibility at Step 3. Avoid confusing clearing Step 2/3 with increasing pluralistic ignorance or audience inhibition.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "What does stating 'I am having chest pain' remove (ambiguity at Step 2)?",
          "What does pointing at *one* specific person eliminate (shared duty at Step 3)?",
        ],
        strategy: "Apply 5-step model to real-world intervention",
      },
    ],
  },
  {
    id: "prosocial-behaviour-m4",
    title: "MCQ Paper 4: Bystander Models, Field Studies & Social Identity",
    questions: [
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q01",
        question:
          "Sensationalised newspaper reports of which real-life 1964 event in New York directly inspired **Bibb Latané and John Darley** to investigate **bystander apathy**?",
        options: [
          "The collapse of an ill commuter aboard the New York 8th Avenue express subway",
          "The refusal of seminary students to stop for a coughing stranger in an alleyway",
          "The murder of Kitty Genovese outside her apartment building in New York",
          "The failure of Manchester United fans to assist an injured jogger on campus",
        ],
        answerIndex: 2,
        explanation:
          "Sensationalised 1964 reports claiming dozens of neighbours ignored the murder of Kitty Genovese prompted Latané and Darley to study why groups fail to intervene. Students sometimes confuse this historical trigger with Piliavin's 1969 New York subway field study or Darley & Batson's 1973 Good Samaritan experiment.",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Think of the famous 1964 New York case that launched social psychology's bystander research.",
        ],
        strategy: "Recall historical origins of bystander research",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q02",
        question:
          "A commuter wearing noise-cancelling headphones and reading messages on his smartphone walks straight past an elderly passenger quietly asking for help on a noisy concourse. At which step of **Latané & Darley's (1970)** model did helping first break down?",
        options: [
          "Step 1: Noticing the event, blocked by sensory overload and smartphone distraction",
          "Step 2: Interpreting the event as an emergency, blocked by pluralistic ignorance",
          "Step 3: Assuming personal responsibility, blocked by diffusion of responsibility",
          "Step 5: Deciding to implement help, blocked by audience inhibition and legal fear",
        ],
        answerIndex: 0,
        explanation:
          "Because noise-cancelling headphones, urban noise, and smartphone focus prevented the commuter from perceiving the elderly passenger's request at all, intervention failed at Step 1 (Noticing the event). A frequent student trap is blaming pluralistic ignorance (Step 2) or diffusion of responsibility (Step 3) even when the bystander never registered the event.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Did the commuter even hear or see the elderly passenger asking for help?",
          "Recall what blocks the very first gate of Latané & Darley's 5-step cognitive decision model.",
        ],
        strategy: "Check Step 1 before later gates",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q03",
        question:
          "Which experimental design did **Latané & Darley (1968)** use to test the **2-person, 3-person, and 6-person** intercom conditions, and why was this choice necessary?",
        options: [
          "Repeated measures design, because every student needed to hear the seizure three times to test learning",
          "Matched pairs design, because monozygotic and dizygotic twins were paired across separate cubicles",
          "Longitudinal panel design, because New York University students were surveyed across three waves over two years",
          "Independent measures design, because experiencing the simulated seizure once would reveal the deception and cause order effects",
        ],
        answerIndex: 3,
        explanation:
          "Latané & Darley (1968) used an independent measures design where each New York University student experienced only one perceived group size; hearing the staged seizure a second time would destroy deception and create massive order effects. Students often mislabel laboratory experiments as repeated measures without checking whether deception can be repeated.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Could the same participant convincingly believe the exact same confederate had a sudden seizure three separate times?",
          "Recall the exact design named in the Latané & Darley (1968) study summary.",
        ],
        strategy: "Match experimental design to procedural logic",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q04",
        question:
          "A certified first-aider notices a diner collapse, immediately recognises cardiac arrest, accepts sole responsibility, and knows CPR — yet hesitates because restaurant guests are staring and she worries about being sued if she injures a rib. Which step of **Latané & Darley's (1970)** model is blocking her?",
        options: [
          "Step 4: Knowing how to help, because she lacks the practical skills needed for resuscitation",
          "Step 5: Deciding to implement help, blocked by audience inhibition and fear of legal liability",
          "Step 3: Assuming personal responsibility, blocked by dividing duty across restaurant diners",
          "Step 2: Interpreting the event as an emergency, blocked by calmly seated onlookers",
        ],
        answerIndex: 1,
        explanation:
          "The first-aider passed Steps 1 (noticed), 2 (recognised cardiac arrest), 3 (accepted sole duty), and 4 (certified in CPR). Fear of looking foolish in front of onlookers (audience inhibition) and concern over legal liability block Step 5 (Deciding to implement help). Do not confuse Step 4 (lacking skill) with Step 5 (having skill yet hesitating to act).",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Notice that she already has CPR certification — so Step 4 (competence) is passed!",
          "Which final gate is blocked by audience inhibition, danger, or legal liability?",
        ],
        strategy: "Distinguish Step 4 competence from Step 5 execution",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q05",
        question:
          "A lecturer faints in front of **25** seated university students. Assuming equal **diffusion of responsibility** across all potential helpers, what percentage of personal duty rests on each student, and how does this compare with **Latané & Darley's (1968)** 6-person intercom condition?",
        options: [
          "4% per student — one-fifth of the 20% share held by each of the 5 listeners in the 6-person intercom group",
          "25% per student — slightly more than the 20% share held by each listener in the 6-person intercom group",
          "20% per student — identical to the 20% share held by each listener in the 6-person intercom group",
          "4% per student — half of the 8% share held by each listener in the 6-person intercom group",
        ],
        answerIndex: 0,
        explanation:
          "With 25 potential helpers (excluding the fainted lecturer), each student carries 100% ÷ 25 = 4% share of duty. In Latané & Darley's 6-person condition (1 victim + 5 listeners), each listener carried 100% ÷ 5 = 20%, so 4% is exactly one-fifth of 20%. A common mistake is dividing by 6 instead of 5 listeners (forgetting to exclude the victim).",
        difficulty: "challenge",
        guideRef: "bystander-apathy",
        hints: [
          "Use the formula {{100 / n}}% with n = 25 students.",
          "In Latané & Darley's 6-person group, remember 1 person is the victim and 5 are listeners ({{100 / 5}} = 20%).",
        ],
        strategy: "Exclude the victim when counting helpers",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q06",
        question:
          "In **Piliavin, Rodin & Piliavin's (1969)** New York subway field experiment, exactly how many seconds into the 7.5-minute non-stop express journey did the confederate victim stagger forward and collapse in the critical area?",
        options: [
          "5 seconds into the journey",
          "52 seconds into the journey",
          "70 seconds into the journey",
          "150 seconds into the journey",
        ],
        answerIndex: 2,
        explanation:
          "The victim consistently staggered and collapsed face-up exactly 70 seconds after the express train departed. Students frequently confuse 70 s (collapse onset and early-model wait) with 5 s (median spontaneous latency for the cane victim), 52 s (Latané & Darley's solo latency), or 150 s (the late-model condition).",
        difficulty: "warmup",
        guideRef: "cost-reward-piliavin",
        hints: [
          "It is the same number of seconds used for the early model helper timing after the collapse.",
        ],
        strategy: "Anchor exact procedural timings",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q07",
        question:
          "In **Piliavin et al. (1969)**, teams of **four researchers** boarded each New York subway carriage through separate doors. How were their four roles assigned?",
        options: [
          "Two male victims aged 18–21, one female subway guard, and one male covert observer",
          "One male victim aged 26–35, one male model helper, and two female covert observers",
          "One female victim carrying a cane, two male drunk confederates, and one overt interviewer",
          "Two female model helpers, one male victim aged 50–60, and one male train conductor",
        ],
        answerIndex: 1,
        explanation:
          "Each four-person research team comprised one male victim (aged 26–35), one male model helper who intervened on delayed trials, and two female covert observers seated in the adjacent area recording passenger counts, race, latencies, and remarks. Do not confuse the two female covert observers with overt post-trial interviewers (commuters were never debriefed).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Recall who collapsed, who acted as the backup helper, and who recorded the data secretly.",
          "Were the observers male or female, and were they overt or covert?",
        ],
        strategy: "Recall exact field-team structure",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q08",
        question:
          "Alongside victim appearance (cane vs drunk) and victim race (White vs Black), what was the **third independent variable** systematically varied in **Piliavin et al. (1969)**?",
        options: [
          "Carriage temperature (cool morning express vs hot afternoon express)",
          "Victim age (teenage student vs retired pensioner)",
          "Express journey duration (2 minutes vs 6 minutes vs 10 minutes)",
          "Model helper timing (no model vs early model at 70 s vs late model at 150 s)",
        ],
        answerIndex: 3,
        explanation:
          "Piliavin et al. manipulated three IVs: victim condition (cane vs drunk), victim race (3 White vs 1 Black confederates), and model timing (no model, early model at 70 s, or late model at 150 s). Carriage size was NOT manipulated by researchers — it was a naturally occurring variable, which is a common exam trap.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Remember the second male confederate on the four-person subway team — what was his role?",
          "Eliminate variables that researchers could not experimentally control on a public train.",
        ],
        strategy: "Separate manipulated IVs from natural variables",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q09",
        question:
          "How does **Piliavin's Arousal–Cost–Reward Model** explain why slight **same-race favouritism** appeared **only** in the **drunk** condition and **not** in the **cane** condition of **Piliavin et al. (1969)**?",
        options: [
          "Because commuters could not visually identify a victim's race unless he was holding a brown paper bag",
          "Because all three Black confederates were assigned exclusively to the cane condition while White confederates played the drunk",
          "Because in the cane condition low helping cost and high guilt pushed almost everyone to help, whereas the high-cost drunk condition gave bystanders an excuse not to help an out-group victim",
          "Because the drunk victim triggered genetic kin selection among same-race passengers, whereas the cane victim triggered pluralistic ignorance",
        ],
        answerIndex: 2,
        explanation:
          "When helping cost was low and guilt was high (cane victim), 95% of trials received rapid help across racial lines. When helping cost was high and victim blame lowered guilt (drunk victim), passengers felt freer to withhold help from an out-group victim. Notice also that there were 3 White confederates and 1 Black confederate, not the reverse.",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Compare the net cost–reward pressure to help an innocent ill commuter versus a blamed drunk commuter.",
          "When is racial bias most likely to surface — when norms strongly demand helping or when high cost offers an excuse not to help?",
        ],
        strategy: "Explain interaction effects with Cost–Reward",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q10",
        question:
          "Which combination accurately states the **sample size and trial breakdown** of **Piliavin, Rodin & Piliavin's (1969)** New York 8th Avenue IND subway field experiment?",
        options: [
          "Approximately 4,450 commuters across 103 trials (65 cane trials and 38 drunk trials)",
          "Approximately 573 commuters across 23 trials (13 cane trials and 10 drunk trials)",
          "Approximately 3,034 commuters across 103 trials (50 cane trials and 53 drunk trials)",
          "Approximately 11,783 commuters across 65 trials (38 cane trials and 27 drunk trials)",
        ],
        answerIndex: 0,
        explanation:
          "Piliavin et al. (1969) observed roughly 4,450 unsuspecting subway riders (~45% Black, ~55% White; mean ~43 per car) across 103 trials: 65 cane trials and 38 drunk trials. A common exam error is swapping in sample numbers from Rushton et al. (573 twin pairs) or Prot et al. (3,034 / 2,202 youths).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Check that cane trials plus drunk trials add up to 103, with more cane trials than drunk trials.",
          "Avoid sample sizes belonging to Rushton or Prot et al.",
        ],
        strategy: "Verify exact core study sample counts",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q11",
        question:
          "Which three **non-emergency street field tests** did **Levine, Norenzayan & Philbrick (2001)** stage across **23 large cities** worldwide?",
        options: [
          "Staging a subway collapse, staging an intercom seizure, and staging a jogger slipping in a football shirt",
          "Asking for bus fare, staging a flat tyre on a highway, and dropping charity tokens into a kettle",
          "Asking pedestrians to sign a petition, staging a fainting commuter, and spilling hot coffee in a café",
          "Accidentally dropping a pen, a person in a leg brace dropping magazines, and a blind pedestrian with a white cane waiting at traffic lights",
        ],
        answerIndex: 3,
        explanation:
          "Levine et al. (2001) measured everyday non-emergency stranger helping using three standardised field tests: a dropped pen, a pedestrian in a leg brace dropping magazines, and a blind pedestrian with a white cane waiting to cross traffic lights. Do not confuse these with emergency collapses (Piliavin; Levine et al. 2005) or flat tyres (Bryan & Test 1967).",
        difficulty: "warmup",
        guideRef: "cost-reward-piliavin",
        hints: [
          "All three tasks were low-cost, everyday *non-emergency* street situations involving a pen, magazines, and a crossing.",
        ],
        strategy: "Distinguish Levine (2001) from Levine (2005)",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q12",
        question:
          "In **Levine et al.'s (2001)** 23-city field study, which cities recorded the **highest** overall helping rates (~86%–93%) and which recorded the **lowest** (~40%–48%)?",
        options: [
          "Highest: New York, Singapore, and Kuala Lumpur; Lowest: Rio de Janeiro, San José, and Lilongwe",
          "Highest: Rio de Janeiro, San José, and Lilongwe; Lowest: Kuala Lumpur, New York, and Singapore",
          "Highest: London, Tokyo, and New York; Lowest: Manchester, Liverpool, and Singapore",
          "Highest: Australia, Germany, and Japan; Lowest: China, Croatia, and Romania",
        ],
        answerIndex: 1,
        explanation:
          "The top helping cities were Rio de Janeiro (~93%), San José in Costa Rica (~91%), and Lilongwe in Malawi (~86%), while the lowest were Kuala Lumpur (~40%), New York (~45%), and Singapore (~48%). Students often invert the list by assuming wealthier cities help more, or confuse the cities with Prot et al.'s (2014) seven surveyed nations.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Remember that Latin American *simpatía* norms boosted helping while fast-paced, high-GDP hubs scored lowest.",
          "Eliminate the list of seven countries from Prot et al. (2014).",
        ],
        strategy: "Link city rankings to simpatía vs pace of life",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q13",
        question:
          "Why was it methodologically vital for **Levine, Prosser, Evans & Reicher (2005)** to include a **plain unbranded shirt** condition alongside the Manchester United and Liverpool FC shirts?",
        options: [
          "To test whether plain cotton fabrics trigger stronger physiological arousal than coloured polyester kits",
          "To satisfy ethical guidelines by ensuring one-third of campus participants were not deceived about the injury",
          "To increase the total number of bystanders standing around the injured jogger on each campus trial",
          "To provide a neutral baseline distinguishing genuine in-group favouritism from active hostility toward a rival out-group",
        ],
        answerIndex: 3,
        explanation:
          "Because the rival Liverpool shirt (30%) and neutral plain shirt (33%) received almost identical low helping in Study 1 while the Man Utd shirt received 92%, the plain-shirt control proved the effect was driven by strong in-group favouritism rather than special hostility against Liverpool. Students sometimes wrongly assume plain shirts eliminated deception — all conditions staged the same ankle injury.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Compare Study 1's rates: Man Utd 92%, Liverpool 30%, Plain 33%.",
          "What would the plain shirt rate have looked like if participants helped neutral strangers normally but specifically hated Liverpool?",
        ],
        strategy: "Understand the logic of a neutral control",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q14",
        question:
          "In Study 2 of **Levine et al. (2005)**, after priming the inclusive identity *'being a football fan'*, helping for the **Liverpool rival shirt** jumped to **70%**, while helping for the **plain unbranded shirt** remained low at **22%**. What critical conclusion does that low **22%** establish?",
        options: [
          "The inclusive prime made participants generally impatient and less helpful toward everyone on campus.",
          "Manchester United students preferred helping strangers in plain shirts only when no rivals were present.",
          "The inclusive prime specifically expanded in-group boundaries to cover rival football fans rather than merely boosting general helping mood.",
          "Liverpool fans secretly replaced the Manchester United participants during Study 2 trials.",
        ],
        answerIndex: 2,
        explanation:
          "If the Study 2 questionnaire had simply put students in a warmer, more generous general mood, helping would also have risen for the plain-shirt jogger. Because the plain shirt stayed at 22% while the Liverpool shirt surged from 30% to 70%, the boost was driven specifically by shared superordinate group membership ('football fans').",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "What alternative explanation ('general good mood') would predict a jump in plain-shirt helping too?",
          "Who falls inside the boundary 'football fans' — the Liverpool wearer or the plain-shirt wearer?",
        ],
        strategy: "Rule out alternative mood explanations",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q15",
        question:
          "Which **population validity** limitation weakens the generalisability of **Levine et al.'s (2005)** social-identity emergency helping study?",
        options: [
          "It surveyed only adolescents in Singapore across two years, limiting application to Western cultures.",
          "It tested an all-male sample of British Manchester United fans on a university campus, introducing androcentric and cultural bias.",
          "It studied only monozygotic and dizygotic twins from a single London register, excluding non-twin adults.",
          "It observed only rush-hour commuters on New York express subway lines, excluding daytime pedestrians.",
        ],
        answerIndex: 1,
        explanation:
          "Levine et al. (2005) sampled male Manchester United supporters at a British university, meaning results may not automatically generalise to women, non-students, or non-sporting identities in other cultures (androcentrism and population bias). Be careful not to mix up Levine et al.'s sample with Prot et al. (Singapore), Rushton (London twins), or Piliavin (NYC subway).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Check the gender, age group, and hobby of the participants in Levine et al. (2005).",
          "Recall which CIE 0266 evaluation term describes an all-male sample.",
        ],
        strategy: "Link population bias to exact study sample",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q16",
        question:
          "Walking past a dimly lit alley, a bystander sees an aggressive mugger knock a tourist to the ground. Feeling strong empathic distress yet fearing violent assault if he intervenes physically, the bystander hides behind a wall and immediately phones emergency services. Which cell and response in **Piliavin's Cost–Reward Matrix** does this represent?",
        options: [
          "High cost of helping + High cost of not helping → Indirect help",
          "Low cost of helping + High cost of not helping → Direct intervention",
          "High cost of helping + Low cost of not helping → Leave the scene and ignore",
          "Low cost of helping + Low cost of not helping → Norm and mood dependent",
        ],
        answerIndex: 0,
        explanation:
          "Risk of violent assault makes direct helping high-cost, while strong empathic distress makes ignoring the hurt tourist high-cost. Calling emergency services from safety is Piliavin's 'indirect help' solution for the High Help Cost / High Non-Help Cost cell. Students sometimes misclassify phoning police as 'leaving the scene', overlooking that the bystander actively arranges assistance.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Classify both axes: physical assault risk = high cost of helping; strong empathic guilt = high cost of not helping.",
          "Phoning emergency services helps the victim without stepping into physical danger.",
        ],
        strategy: "Map scenario to exact matrix quadrant",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q17",
        question:
          "A sixth-form student volunteers every Saturday at a community food bank **solely** to strengthen her university scholarship application and earn praise from her head of year. How is her behaviour accurately classified in CIE 0266 Psychology?",
        options: [
          "Pure altruism, because volunteering unpaid hours at a food bank always counts as altruistic regardless of motive",
          "Neither prosocial behaviour nor altruism, because expecting praise cancels out any voluntary benefit to recipients",
          "Prosocial behaviour but NOT altruism, because the act voluntarily benefits others yet is driven by egoistic personal gain",
          "Kin selection, because helping community members automatically increases direct genetic fitness",
        ],
        answerIndex: 2,
        explanation:
          "Prosocial behaviour covers ANY voluntary act intended to benefit others regardless of motive, so volunteering at a food bank qualifies as prosocial. However, because her motive is personal gain (scholarship and praise), it fails the strict definition of altruism (zero expected reward). A frequent error is assuming egoistic motives stop an act from being prosocial at all.",
        difficulty: "warmup",
        guideRef: "bystander-apathy",
        hints: [
          "Does the food bank benefit from her voluntary work? Yes → prosocial. Is her motive completely selfless? No → not altruism.",
        ],
        strategy: "Test voluntary benefit vs pure motive separately",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q18",
        question:
          "Why was measuring **both** the **percentage helping before the end of the seizure** AND **mean response latency in seconds** a methodological strength in **Latané & Darley (1968)**?",
        options: [
          "It eliminated the need for post-experiment debriefing because quantitative timers caused no distress.",
          "It converted an artificial laboratory study into a naturalistic field experiment with high mundane realism.",
          "It allowed researchers to measure genetic heritability across identical and fraternal university students.",
          "It produced sensitive quantitative data showing larger groups reduced both the likelihood of helping and the speed of those who did help.",
        ],
        answerIndex: 3,
        explanation:
          "Measuring binary helping rate (85% → 62% → 31%) alongside continuous response latency (52 s → 93 s → 166 s) gave rich, precise quantitative DVs demonstrating that diffusion of responsibility slows intervention even among participants who eventually decide to help. Beware distractors claiming quantitative measurement fixes ecological validity or ethics.",
        difficulty: "challenge",
        guideRef: "bystander-apathy",
        hints: [
          "What extra insight did latency (52 s → 93 s → 166 s) reveal about the people who *did* eventually help?",
          "Focus on measurement precision rather than ethics or mundane realism.",
        ],
        strategy: "Evaluate operationalised dependent variables",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q19",
        question:
          "Why did **Darley & Batson's (1973)** finding that only **10%** of hurried seminary students helped a coughing stranger — even when rushing to preach on the Good Samaritan parable — challenge **dispositional** explanations of helping?",
        options: [
          "It showed that an immediate situational pressure (running late) can override strong personal religious values and compassionate traits.",
          "It proved that seminary students had lower empathy scores than non-religious university students in every condition.",
          "It demonstrated that personality traits account for 90% of helping behaviour when victims look ill.",
          "It revealed that helping only occurs when bystanders can escape the alleyway easily.",
        ],
        answerIndex: 0,
        explanation:
          "Seminary students trained in compassion — even with the Good Samaritan story fresh in mind — dropped from 63% helping (low hurry) to 45% (moderate hurry) and 10% (high hurry), showing situational factors can overpower personal dispositions. A common mistake is thinking the study showed seminary students were callous rather than highlighting situational power.",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Distinguish *dispositional* (internal personality/values) from *situational* (external circumstances like being late).",
          "Even students about to deliver a sermon on kindness walked past the victim when rushed!",
        ],
        strategy: "Apply situational vs dispositional debate",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m4-q20",
        question:
          "Singapore's SCDF *myResponder* smartphone app alerts CPR-trained volunteers within 400 metres of a verified 995 cardiac arrest and maps the nearest AED. How does this real-world tool systematically counter **Latané & Darley's (1970)** cognitive barriers?",
        options: [
          "It activates genetic kin selection by pairing cardiac patients only with biological siblings within 400 metres.",
          "It clears Step 1 (phone alert), Step 2 (verified 995 emergency removes ambiguity), Step 3 (targeted alert cuts diffusion), and Step 4 (trained users + AED map).",
          "It relies on Hoffman's power assertion by fining nearby citizens who decline to open the application.",
          "It induces pluralistic ignorance and personal distress so bystanders flee the scene to leave space for paramedics.",
        ],
        answerIndex: 1,
        explanation:
          "The *myResponder* alert breaks four sequential bottlenecks simultaneously: noticing via alarm (Step 1), clear 995 confirmation removing ambiguity (Step 2), direct individual notification countering diffusion (Step 3), and CPR training plus AED location securing competence (Step 4). Avoid distractors importing unrelated mechanisms like kin selection or power assertion.",
        difficulty: "challenge",
        guideRef: "bystander-apathy",
        hints: [
          "Map each app feature (loud alert, verified 995 call, individual ping, trained user + AED map) onto Steps 1–4.",
          "Recall how targeted emergency alerts break bystander apathy.",
        ],
        strategy: "Apply theory to real-world intervention design",
      },
    ],
  },
  {
    id: "prosocial-behaviour-m5",
    title: "MCQ Paper 5: Evolution, Twin Studies, Empathy & Social Learning",
    questions: [
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q01",
        question:
          "In **W. D. Hamilton's (1964)** evolutionary theory of kin selection, **inclusive fitness** is defined as the sum of which two components?",
        options: [
          "Personal distress reduction plus vicarious social reinforcement from peer groups",
          "Direct fitness (one's own offspring) plus indirect fitness (extra survival and reproduction of genetic relatives)",
          "Additive genetic heritability plus shared family upbringing measured across monozygotic twins",
          "Physical lifting competence plus emotional self-regulation learned from warm caregivers",
        ],
        answerIndex: 1,
        explanation:
          "Hamilton defined inclusive fitness as direct fitness (reproductive success via one's own offspring) plus indirect fitness (boosting the reproductive success of genetic relatives who carry copies of shared alleles). A common misconception is confusing indirect fitness with reciprocal favours from unrelated friends or shared twin environment.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "Think of the two ways copies of your alleles can reach the next generation: through your own children OR through your relatives.",
        ],
        strategy: "Break term into direct + indirect components",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q02",
        question:
          "According to **Hamilton's Rule** (`{{r * B > C}}`), what minimum benefit-to-cost ratio (`{{B / C}}`) is required for kin selection to favour a costly helping act toward (i) a **half-sibling** (`{{r = 0.25}}`) and (ii) a **first cousin** (`{{r = 0.125}}`)?",
        options: [
          "{{B > 1 * C}} for a half-sibling and {{B > 2 * C}} for a first cousin",
          "{{B > 2 * C}} for a half-sibling and {{B > 4 * C}} for a first cousin",
          "{{B > 4 * C}} for a half-sibling and {{B > 6 * C}} for a first cousin",
          "{{B > 4 * C}} for a half-sibling and {{B > 8 * C}} for a first cousin",
        ],
        answerIndex: 3,
        explanation:
          "Rearranging r × B > C gives B > C / r. For a half-sibling (r = 0.25 = 1/4), B must exceed 4C; for a first cousin (r = 0.125 = 1/8), B must exceed 8C. Students often fall into the trap of treating a half-sibling like a full sibling (r = 0.50 → B > 2C) or confusing a first cousin with an aunt (B > 4C).",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Rearrange {{r * B > C}} by dividing both sides by {{r}} to find {{B > C / r}}.",
          "Remember that {{1 / 0.25 = 4}} and {{1 / 0.125 = 8}}.",
        ],
        strategy: "Take reciprocal of relatedness r",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q03",
        question:
          "A rescuer faces a personal survival cost of **{{C = 0.60}}** to pull **two half-siblings** (`{{r = 0.25}}` each) from a flooded car, where each rescued half-sibling gains a survival benefit of **{{B = 1.00}}**. Using `{{n * r * B > C}}`, does kin selection favour this rescue?",
        options: [
          "No, because 2 × 0.25 × 1.00 = 0.50, which is less than the personal cost C = 0.60",
          "Yes, because 2 × 0.50 × 1.00 = 1.00, which exceeds the personal cost C = 0.60",
          "Yes, because saving two relatives always guarantees inclusive fitness exceeds 0.60",
          "No, because half-siblings have genetic relatedness r = 0.125, giving only 0.25",
        ],
        answerIndex: 0,
        explanation:
          "Half-siblings share r = 0.25 of their alleles by descent. Substituting n = 2, r = 0.25, and B = 1.00 gives 2 × 0.25 × 1.00 = 0.50, which is strictly LESS than C = 0.60, so Hamilton's Rule is not satisfied. The classic student trap is substituting r = 0.50 (full sibling) instead of r = 0.25 (half-sibling).",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Check the relatedness r of a *half*-sibling (0.25), not a *full* sibling (0.50).",
          "Multiply n × r × B = 2 × 0.25 × 1.00 and compare the result with C = 0.60.",
        ],
        strategy: "Substitute carefully into n × r × B > C",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q04",
        question:
          "In **Madsen et al.'s (2007)** cross-cultural experiment with **British and South African Zulu** participants, what behavioural measure provided empirical support for **kin selection theory**?",
        options: [
          "Participants reported higher self-rated altruism scores on postal questionnaires when raised as monozygotic twins.",
          "Participants ran faster to pick up dropped magazines for fellow football fans than for rival supporters.",
          "Participants endured a painful wall-sit squat longest to earn money or food for r = 0.50 kin, less for r = 0.25 kin, and least for r = 0.125 kin.",
          "Participants donated twice as many charity tokens after receiving a free gift from an adult role model.",
        ],
        answerIndex: 2,
        explanation:
          "Madsen et al. (2007) used an objective, physically costly measure — holding a painful wall-sit squat — and showed across both British and South African Zulu cultures that willingness to endure personal cost declined systematically with genetic relatedness (0.50 > 0.25 > 0.125). Unlike Rushton's postal self-reports, this avoided social desirability bias.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Recall the physically painful task Madsen et al. (2007) used so helping carried a real cost C.",
          "Notice how holding time tracked Hamilton's exact relatedness ladder: 0.50 → 0.25 → 0.125.",
        ],
        strategy: "Match supporting study to behavioural measure",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q05",
        question:
          "In **Robert Trivers's (1971)** theory of **reciprocal altruism**, which evolved psychological mechanisms prevent selfish 'free-riders' from exploiting cooperative non-relatives in stable social groups?",
        options: [
          "Pluralistic ignorance and audience inhibition that discourage witnesses from calling attention to themselves",
          "Cognitive reinterpretation and love withdrawal that make victims blame themselves for emergencies",
          "Sensory overload and high pedestrian walking pace that reduce eye contact among city strangers",
          "Cheater-detection emotions such as gratitude toward reliable reciprocators and moral outrage or ostracism toward free-riders",
        ],
        answerIndex: 3,
        explanation:
          "Trivers (1971) proposed that reciprocal altruism among unrelated individuals (r = 0) depends on evolved cheater-detection mechanisms: gratitude motivates repaying faithful partners, while moral outrage and social ostracism cut off free-riders who take help without returning it. Do not confuse cheater-detection with bystander-apathy barriers like pluralistic ignorance.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "How does a stable group reward trustworthy helpers and punish people who take favours without paying them back?",
        ],
        strategy: "Identify evolutionary safeguards against cheating",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q06",
        question:
          "How did the estimated contribution of **shared family environment** differ between **Rushton et al. (1986)** (altruism and empathy) and **Rushton (2004)** (social responsibility)?",
        options: [
          "Shared family environment accounted for 50% in Rushton et al. (1986) but fell to 0% in Rushton (2004).",
          "Shared family environment accounted for roughly 0% in Rushton et al. (1986) but rose to 23% in Rushton (2004).",
          "Shared family environment accounted for exactly 42% in both studies, proving genetics was minor.",
          "Neither study estimated shared family environment because both sampled only adopted singletons.",
        ],
        answerIndex: 1,
        explanation:
          "In Rushton et al. (1986; 573 pairs on altruism/empathy), shared upbringing accounted for ~0% (~50% genes, ~50% unique environment). In Rushton (2004; 322 pairs on the 22-item Social Responsibility Questionnaire), shared family environment accounted for 23% alongside 42% genetics and 35% unique environment — showing civic responsibility reflects shared family values more than raw empathy traits.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Compare Rushton et al. (1986)'s 50% / 0% / 50% split with Rushton (2004)'s 42% / 23% / 35% split.",
          "Look at the middle number (shared family environment) in both studies.",
        ],
        strategy: "Compare 1986 vs 2004 biometric splits",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q07",
        question:
          "In **Rushton et al.'s (1986)** postal questionnaire study of **573 adult twin pairs**, how did monozygotic (MZ) and same-sex dizygotic (DZ) twin correlations compare specifically on the **empathy** scale?",
        options: [
          "MZ twins correlated at r = 0.54 compared with r = 0.20 for DZ twins",
          "MZ twins correlated at r = 0.25 compared with r = 0.53 for DZ twins",
          "MZ twins correlated at r = 0.92 compared with r = 0.30 for DZ twins",
          "MZ twins correlated at r = 0.42 compared with r = 0.35 for DZ twins",
        ],
        answerIndex: 0,
        explanation:
          "In Rushton et al. (1986), MZ twin similarity was more than double DZ similarity on empathy (r = 0.54 MZ vs r = 0.20 DZ) and roughly double on altruism (r = 0.53 MZ vs r = 0.25 DZ). Watch out for traps that invert MZ and DZ correlations or confuse Rushton's correlations with Levine et al.'s (2005) 92%/30% rates or Rushton's (2004) 42%/35% variance percentages.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "MZ twins (100% shared genes) must correlate roughly twice as strongly as DZ twins (~50% shared genes).",
          "Recall the exact empathy pair (0.54 vs 0.20), right alongside altruism (0.53 vs 0.25).",
        ],
        strategy: "Recall exact MZ vs DZ correlations",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q08",
        question:
          "Why does comparing **monozygotic (MZ)** twins and **dizygotic (DZ)** twins raised together in the same home allow researchers like **Rushton (2004)** to estimate genetic heritability?",
        options: [
          "MZ twins are raised in completely separate households whereas DZ twins share the same home, isolating environment cleanly.",
          "DZ twins share 0% of their genes while MZ twins share 50%, creating a clear baseline for comparing environmental learning.",
          "Both share family upbringing, so substantially higher MZ similarity (100% DNA) over DZ similarity (~50% DNA) indicates genetic influence.",
          "Postal self-report questionnaires statistically remove all shared parenting and cultural influences from twin correlation scores.",
        ],
        answerIndex: 2,
        explanation:
          "When MZ and DZ twins grow up together, family socioeconomic status and household culture are held broadly constant. If shared upbringing alone explained kindness, MZ and DZ correlations would be nearly equal; substantially higher MZ correlation (100% shared DNA vs ~50% for DZ) therefore indicates additive genetic variance. Do not confuse DZ relatedness (~50%) with unrelated strangers (0%).",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "What factor is roughly held constant when both MZ and DZ pairs grow up in their family home?",
          "Compare the genetic overlap of MZ twins (100%) versus DZ twins (~50%).",
        ],
        strategy: "Explain twin-study causal logic",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q09",
        question:
          "Alongside the neuropeptide **oxytocin**, which brain systems are linked in biological psychology to empathic sensitivity and the rewarding *'helper's high'* experienced during prosocial acts?",
        options: [
          "Anterior insula and anterior cingulate empathy circuits alongside mesolimbic dopamine reward centres",
          "Primary visual cortex and occipital depth-cue circuits alongside pineal melatonin release",
          "Broca's speech-production cortex and Wernicke's area alongside adrenal cortisol spikes",
          "Cerebellar balance circuits and spinal motor reflexes alongside visual rod photoreceptors",
        ],
        answerIndex: 0,
        explanation:
          "Neurobiological research links prosocial helping to empathy processing in the anterior insula and anterior cingulate cortex, paired with activation of mesolimbic dopamine reward centres (producing the 'helper's high') and oxytocin bonding signals. Avoid distractors drawing on sleep hormones (melatonin), language areas (Broca's/Wernicke's), or visual perception circuits.",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Which neurotransmitter system is famous for reward ('helper's high')?",
          "Look for the anterior insula / anterior cingulate paired with dopamine reward centres.",
        ],
        strategy: "Link neuroanatomy to empathy and reward",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q10",
        question:
          "Both **Rushton et al. (1986)** (~50%) and **Rushton (2004)** (35%) found a large proportion of variance in prosociality came from the **non-shared unique environment**. What does *non-shared environment* actually mean for twins growing up in the same house?",
        options: [
          "Random genetic mutations occurring in monozygotic twins before birth so their inherited DNA profiles diverge",
          "Common household wealth, neighbourhood safety, and shared parenting rules experienced identically by both twins",
          "Universal evolutionary instincts inherited identically by every human population across collectivist and Western societies",
          "Individual experiences unique to each twin — such as different friends, teachers, or treatment — plus measurement error",
        ],
        answerIndex: 3,
        explanation:
          "Non-shared environment captures everything that makes two siblings in the same household *different* from each other: separate peer groups, different teachers, unique illnesses or life events, and differing parent-child interactions (plus measurement error). A very common student misconception is confusing non-shared environment with shared household culture or family wealth.",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "Ask what environmental experiences can differ between two twins even though they live under the same roof.",
          "Contrast *shared* environment (makes siblings alike) with *non-shared* environment (makes siblings differ).",
        ],
        strategy: "Define non-shared vs shared environment",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q11",
        question:
          "In **Batson's Empathy–Altruism Hypothesis**, which emotional profile accurately defines **empathic concern** rather than **personal distress**?",
        options: [
          "Self-focused alarm, unease, and anxiety that motivate the observer to escape the uncomfortable scene as quickly as possible",
          "Other-focused sympathy, compassion, and warmth triggered by perspective-taking and perceived similarity to the suffering person",
          "Physiological indifference and emotional detachment that prevent bystanders from noticing emergencies at Step 1",
          "Fear of social embarrassment and public criticism when helping a stranger in front of watching onlookers",
        ],
        answerIndex: 1,
        explanation:
          "Batson defines empathic concern as an other-oriented emotional state (sympathy, compassion, warmth sparked by perspective-taking and similarity) that motivates genuine altruism. Self-focused alarm and unease describe *personal distress*, which leads to egoistic escape — mixing up these two emotions is one of the most frequent CIE 0266 exam traps.",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Keep track of whose welfare the emotion focuses on: self-focused (personal distress) vs other-focused (empathic concern).",
        ],
        strategy: "Check self-focused vs other-focused orientation",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q12",
        question:
          "In **Batson et al. (1981)**, making escape **easy** rather than difficult cut helping by **46 percentage points** in the low-empathy group (64% → 18%), whereas in the high-empathy group helping did not fall at all (82% with difficult escape, 91% with easy escape). What does this stark contrast demonstrate?",
        options: [
          "Low-empathy participants never help under any circumstances, whereas high-empathy participants help 100% of the time.",
          "Difficult escape reduces helping across both conditions by triggering audience inhibition.",
          "Easy escape dramatically collapses egoistic distress-driven helping, yet does not reduce altruistic helping motivated by empathic concern.",
          "Participants helped Elaine purely because they believed four other listeners were monitoring their decisions.",
        ],
        answerIndex: 2,
        explanation:
          "The 46 percentage-point plunge (64% → 18%) shows low-empathy observers helped primarily when trapped into watching Elaine suffer (egoistic distress relief), whereas high-empathy observers helped at 91% with an easy exit (82% with a difficult one), so an easy exit did not reduce their helping. Notice also that low-empathy participants DID help at 64% when escape was difficult — a trap students often miss.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Compare the 46-point drop in the low-empathy group with the high-empathy group's result when the exit door opened after Trial 2.",
          "Remember low-empathy participants still helped at 64% when escape was blocked!",
        ],
        strategy: "Interpret a 2×2 interaction pattern",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q13",
        question:
          "Which methodological limitation most accurately evaluates **Batson et al.'s (1981)** 'Elaine' electric-shock laboratory experiment?",
        options: [
          "Low ecological validity and population bias, because female US undergraduates reacting to staged laboratory shocks may not generalise to diverse real-world emergencies",
          "Zero internal validity, because researchers failed to manipulate empathy or escape difficulty systematically across conditions",
          "Lack of ethical debriefing, because female undergraduates walked onto a moving express subway train and could never be contacted afterwards",
          "Reliance on twin zygosity records, which violated the equal environments assumption across identical and fraternal pairs",
        ],
        answerIndex: 0,
        explanation:
          "While Batson et al.'s (1981) 2 × 2 laboratory design had high internal control, watching staged laboratory electric shocks lacks mundane realism (low ecological validity) and testing only female US undergraduates introduces population/gender bias. Avoid transferring field-study ethics (subway debriefing) or twin-study critiques onto Batson's lab experiment.",
        difficulty: "challenge",
        guideRef: "empathy-social-learning",
        hints: [
          "Check the sample (female undergraduates) and the task (watching staged lab shocks).",
          "Eliminate criticisms that actually belong to Piliavin's subway study or Rushton's twin study.",
        ],
        strategy: "Match evaluation strictly to Batson's procedure",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q14",
        question:
          "Within **Social Learning Theory**, how does the mechanism demonstrated by **Moss & Page (1972)** differ from the mechanism demonstrated by **Rushton & Teachman (1978)**?",
        options: [
          "Moss & Page tested genetic kin selection in twins, whereas Rushton & Teachman tested cross-cultural city walking speeds.",
          "Moss & Page showed direct positive reinforcement when helpers receive praise or gratitude, whereas Rushton & Teachman showed observational modelling after watching a generous adult donate tokens.",
          "Moss & Page studied harsh power-assertive punishment, whereas Rushton & Teachman studied cold love withdrawal.",
          "Moss & Page tested prosocial song lyrics in university labs, whereas Rushton & Teachman tracked Singaporean video-game players.",
        ],
        answerIndex: 1,
        explanation:
          "Moss & Page (1972) demonstrated direct positive reinforcement — praising or thanking a helper directly increases their likelihood of helping again. Rushton & Teachman (1978) demonstrated observational modelling/vicarious learning — children who watched an adult model generously donate tokens to 'Bobby' donated significantly more themselves even weeks later. Do not confuse direct reinforcement with vicarious/modelled learning!",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Recall who received praise directly (Moss & Page) versus who watched a model donate tokens to 'Bobby' (Rushton & Teachman).",
          "Keep direct positive reinforcement distinct from observational modelling.",
        ],
        strategy: "Distinguish direct vs vicarious SLT evidence",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q15",
        question:
          "Alongside their famous Los Angeles highway flat-tyre field study, what **second** real-world demonstration of prosocial modelling did **Bryan & Test (1967)** report?",
        options: [
          "Subway commuters helped a collapsed man with a cane in 5 seconds after watching a confederate model intervene.",
          "Manchester United students helped an injured Liverpool jogger after completing a football-fan questionnaire.",
          "Seminary students stopped to help a slumped coughing stranger when running early for a parable lecture.",
          "Shoppers donated significantly more money to a Salvation Army kettle immediately after watching a confederate model donate.",
        ],
        answerIndex: 3,
        explanation:
          "Bryan & Test (1967) showed prosocial role-model imitation in two real-world settings: motorists passing a helpful tyre-changing model 400 m earlier (~65% more stops) AND shoppers donating more to a Salvation Army kettle right after seeing a confederate drop money in. Students often remember only the flat tyre and mistakenly attribute the kettle study to Piliavin or Levine.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Think of a festive/street charitable collection container outside shops.",
          "Eliminate studies by Piliavin (subway), Levine (football), and Darley & Batson (seminary).",
        ],
        strategy: "Recall paired field evidence in Bryan & Test",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q16",
        question:
          "A 7-year-old watches a paramedic perform chest compressions on television, clearly remembers every step, and feels excited to help after seeing the paramedic praised — yet physically lacks the upper-body strength to perform adult CPR. Which of **Bandura's (1977)** four mediational processes prevents imitation here?",
        options: [
          "Attention, because the child failed to watch the television demonstration closely",
          "Retention, because the child immediately forgot the sequence of rescue steps",
          "Motor reproduction, because the child lacks the physical capability to enact the remembered behaviour",
          "Motivation, because the child did not witness any vicarious praise for the paramedic",
        ],
        answerIndex: 2,
        explanation:
          "The child paid Attention (watched closely), achieved Retention (remembered every step), and gained Motivation (saw the paramedic praised — vicarious reinforcement). The sole bottleneck is Motor Reproduction, because a 7-year-old lacks the physical strength required to compress an adult chest. A common trap is confusing lack of physical ability with lack of motivation.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Check each step of ARMM against the stem: watched (A ✓), remembered (R ✓), eager after praise (M2 ✓).",
          "Which process requires having the physical skill or strength to perform the modelled act?",
        ],
        strategy: "Eliminate passed ARMM steps systematically",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q17",
        question:
          "According to **Berkowitz (1972)**, under what specific condition do people commonly feel excused from following the **norm of social responsibility**?",
        options: [
          "Whenever the victim is a young child or elderly pedestrian who clearly cannot pay the helper back",
          "Whenever bystanders judge that the victim is personally to blame for causing their own predicament",
          "Whenever the helper has previously received a small free gift such as charity address labels",
          "Whenever bystanders are in a calm, unhurried mood with plenty of spare time",
        ],
        answerIndex: 1,
        explanation:
          "Berkowitz (1972) noted that the social responsibility norm obliges us to help dependent individuals *provided* they are not blamed for creating their own trouble — directly paralleling Piliavin et al.'s (1969) lower helping for the drunk commuter (50%) than the ill cane commuter (95%). Receiving a free gift triggers Gouldner's *reciprocity* norm, not social responsibility.",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Think back to why commuters helped the ill cane victim (95%) far more than the drunk victim (50%).",
          "Does blaming the victim strengthen or weaken the moral duty to assist?",
        ],
        strategy: "Connect social responsibility norm to attribution of blame",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q18",
        question:
          "According to **Gouldner (1960)**, what **two** twin moral rules define the universal **norm of reciprocity**?",
        options: [
          "We should help those who have helped us, and we should not injure or harm those who have helped us.",
          "We should help only biological relatives (r ≥ 0.25), and we should avoid helping all unrelated strangers.",
          "We should help dependent people who cannot repay us, and we should punish anyone who looks calm in a crowd.",
          "We should offer direct physical help only when escape is difficult, and walk away whenever escape is easy.",
        ],
        answerIndex: 0,
        explanation:
          "Gouldner (1960) formulated the norm of reciprocity around two core obligations: (1) help those who have helped you, and (2) never harm those who have helped you — explaining why small unsolicited gifts like free charity address labels can double donations. Do not confuse reciprocity with Berkowitz's social responsibility norm (helping dependent others without payback).",
        difficulty: "warmup",
        guideRef: "empathy-social-learning",
        hints: [
          "Reciprocity governs how we treat people who have previously assisted us — both positively (helping) and negatively (not harming).",
        ],
        strategy: "Recall Gouldner's exact two-part norm",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q19",
        question:
          "Why is **Bandura's** concept of **vicarious reinforcement** described as a crucial bridge between strict **behaviourism** and **cognitive psychology**?",
        options: [
          "Because it rejects all environmental learning and attributes prosocial behaviour entirely to oxytocin and dopamine.",
          "Because it insists that children will imitate a helpful model only after receiving direct physical food rewards themselves.",
          "Because it explains helping exclusively through unconscious physiological arousal on crowded public trains.",
          "Because without receiving any direct reward themselves, the observer forms an internal cognitive expectancy that helping leads to social warmth and respect.",
        ],
        answerIndex: 3,
        explanation:
          "Strict behaviourism requires direct reinforcement of the learner's own behaviour. Vicarious reinforcement bridges behaviourism and cognition because observing a model get praised builds an internal *cognitive expectancy* ('If I help, I will earn warmth and approval too') that motivates future imitation without any prior direct reward.",
        difficulty: "challenge",
        guideRef: "empathy-social-learning",
        hints: [
          "In vicarious reinforcement, did the observer receive a direct reward first? No!",
          "What internal mental belief does watching the praised model create inside the observer's mind?",
        ],
        strategy: "Identify the cognitive mediational element",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m5-q20",
        question:
          "An adult secretly donates blood at a mobile clinic during a city shortage, knowing she will never meet the recipient, shares no DNA with the patient (`{{r = 0}}`), and tells nobody so she receives zero praise. Which explanation best accounts for this act?",
        options: [
          "Hamilton's (1964) kin selection theory, because donating blood increases indirect genetic fitness via shared alleles",
          "Trivers's (1971) reciprocal altruism, because the anonymous patient will detect cheaters and repay the donor next week",
          "Batson's Empathy–Altruism Hypothesis or Berkowitz's internalised social responsibility norm, because neither shared DNA nor future reciprocity applies",
          "Hoffman's power-assertive discipline, because anonymous donors act solely out of fear of immediate adult punishment",
        ],
        answerIndex: 2,
        explanation:
          "With r = 0 (unrelated stranger), kin selection fails; with total anonymity and a one-off act, neither Trivers's future reciprocity nor fear of adult punishment (power assertion) applies. Other-focused empathic concern (Batson) or an internalised norm of social responsibility toward vulnerable patients (Berkowitz) provides a far stronger explanation.",
        difficulty: "challenge",
        guideRef: "biological-evolutionary",
        hints: [
          "Check each theory's required conditions: r > 0 (kin selection)? Repeated contact (reciprocity)? Adult surveillance (power assertion)?",
          "Which explanation works even when an act is anonymous, unrelated, and unrewarded?",
        ],
        strategy: "Test boundary conditions across competing theories",
      },
    ],
  },
  {
    id: "prosocial-behaviour-m6",
    title: "MCQ Paper 6: Parenting, Prosocial Media & CIE 0266 Research Methods",
    questions: [
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q01",
        question:
          "Which option accurately matches all **three** of **Hoffman's (1970; 2000)** parental discipline styles to their characteristic developmental outcome?",
        options: [
          "Inductive reasoning → high anxiety; power assertion → intrinsic empathy; love withdrawal → external compliance",
          "Inductive reasoning → external compliance; power assertion → perspective-taking; love withdrawal → empathic concern",
          "Inductive reasoning → bystander apathy; power assertion → reciprocal altruism; love withdrawal → cognitive reinterpretation",
          "Inductive reasoning → internalised empathy; power assertion → fear-driven external compliance; love withdrawal → high anxiety without empathy",
        ],
        answerIndex: 3,
        explanation:
          "Hoffman showed that inductive reasoning (explaining harm to the victim's feelings) cultivates perspective-taking and internalised empathy, power assertion (threats/punishment) yields only external compliance under surveillance, and love withdrawal (cold silence/refusing affection) breeds high anxiety rather than empathy. Students often conflate love withdrawal with inductive calm.",
        difficulty: "warmup",
        guideRef: "media-parental-influences",
        hints: [
          "Recall: only inductive reasoning builds *internalised empathy*; threats create fear, and withholding affection creates anxiety.",
        ],
        strategy: "Map all three Hoffman styles cleanly",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q02",
        question:
          "Many international schools replace punitive detentions with **restorative justice circles**, where a pupil who harmed a classmate listens directly to how their actions affected the peer and plans how to repair the harm. Which developmental framework underpins this practice?",
        options: [
          "Hoffman's power assertion, because circle meetings threaten harsher confiscation of privileges",
          "Hoffman's inductive reasoning, because focusing on the victim's feelings builds perspective-taking and empathy-based guilt",
          "Piliavin's cognitive reinterpretation, because circles encourage pupils to blame the injured victim",
          "Hamilton's kin selection, because classmates share a genetic relatedness coefficient of r = 0.50",
        ],
        answerIndex: 1,
        explanation:
          "Restorative justice applies Hoffman's inductive discipline directly: guiding young people to recognise the causal link between their action and a peer's hurt feelings cultivates healthy empathy-based guilt and intrinsic prosocial values. Punitive detentions represent power assertion, which relies on external fear rather than internalised care.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Compare punitive detention (external punishment) with hearing how a peer felt and repairing harm.",
          "Which of Hoffman's techniques teaches perspective-taking and victim empathy?",
        ],
        strategy: "Apply Hoffman's theory to school practice",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q03",
        question:
          "In **Clary & Miller's (1986)** study of civil-rights and crisis-hotline volunteers, what happened to volunteers whose parents verbally preached generosity while rarely volunteering themselves (*'hypocritical' models*)?",
        options: [
          "They stayed committed longer than all other volunteers because verbal lectures outweighed parental behaviour.",
          "They refused to sign up for any charity work at all because verbal preaching suppressed all empathy.",
          "They became short-lived helpers who dropped out far sooner than volunteers whose parents both preached and practised volunteering.",
          "They helped only close biological siblings and grandparents due to inconsistent modelling.",
        ],
        answerIndex: 2,
        explanation:
          "Clary & Miller (1986) found that 'hypocritical' parental models who preached kindness without practising it produced volunteers with short-lived commitment, whereas parents who both expressed warm values AND actively modelled volunteering fostered sustained long-term helping. A common error is assuming verbal preaching alone is enough — or that it prevents sign-up altogether.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Notice that children of 'hypocritical' models DID volunteer initially — what differed was how long they lasted!",
          "Contrast preaching alone against preaching + active parental modelling.",
        ],
        strategy: "Distinguish initial helping vs sustained commitment",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q04",
        question:
          "Observational fieldwork in **Whiting & Whiting's (1975)** *Six Cultures Study* contrasted children assigned daily family-survival duties against children in an affluent individualistic US town (Orchard Town). What quantitative gap in observed altruistic acts emerged?",
        options: [
          "100% of children in rural Kenya (with Mexico and the Philippines also high) scored high in altruism versus 8% in US Orchard Town",
          "50% of observations in rural Kenya, Mexico, and the Philippines versus 95% in US Orchard Town",
          "42% of observations in rural Kenya, Mexico, and the Philippines versus 23% in US Orchard Town",
          "63% of observations in rural Kenya, Mexico, and the Philippines versus 10% in US Orchard Town",
        ],
        answerIndex: 0,
        explanation:
          "Whiting & Whiting (1975) found that 100% of children in rural Kenya scored high in altruism, with children in Mexico and the Philippines also high (they routinely cared for younger siblings and supported family survival), compared with only 8% in individualistic middle-class US Orchard Town. Beware distractor percentages borrowed from Piliavin (95%/50%), Rushton 2004 (42%/23%), and Darley & Batson (63%/10%).",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "The gap between rural interdependent cultures and middle-class US Orchard Town was enormous — nearly everyone vs under one-tenth!",
          "Rule out percentages belonging to Piliavin, Rushton (2004), and Darley & Batson.",
        ],
        strategy: "Recall exact cross-cultural parenting figures",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q05",
        question:
          "Which exact group of **seven countries** made up the cross-cultural sample of **2,202** adolescents and young adults in Study 1 of **Prot et al. (2014)**?",
        options: [
          "Brazil, Costa Rica, Malawi, Malaysia, Singapore, the UK, and the USA",
          "Australia, China, Croatia, Germany, Japan, Romania, and the USA",
          "Canada, France, India, Kenya, Mexico, the Philippines, and Singapore",
          "Australia, China, Japan, Malaysia, New Zealand, Singapore, and the UK",
        ],
        answerIndex: 1,
        explanation:
          "Study 1 of Prot et al. (2014) surveyed 2,202 adolescents and young adults across seven Eastern and Western countries: Australia, China, Croatia, Germany, Japan, Romania, and the USA (while Study 2 followed 3,034 youths in Singapore). A very frequent student trap is placing Singapore inside Study 1's seven countries or mixing in Levine et al.'s (2001) city countries (Brazil, Costa Rica, Malawi, Malaysia).",
        difficulty: "warmup",
        guideRef: "media-parental-influences",
        hints: [
          "Remember Singapore was Study 2, NOT one of the seven nations in Study 1 — and avoid countries from Levine (2001) or Whiting & Whiting (1975).",
        ],
        strategy: "Separate Study 1 nations from Study 2 Singapore",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q06",
        question:
          "Alongside finding that habitual exposure to **prosocial media** correlated positively with trait empathy and helping across seven nations in **Prot et al. (2014)** Study 1, what contrasting pattern emerged for **violent media**?",
        options: [
          "Violent media correlated positively with trait empathy because action heroes rescued teammates.",
          "Violent media showed zero correlation with empathy in collectivist Asian nations but a positive correlation in Europe.",
          "Violent media was never measured in Study 1 because questionnaires asked only about cooperative children's television.",
          "Violent media correlated negatively with trait empathy across the cross-cultural sample.",
        ],
        answerIndex: 3,
        explanation:
          "Prot et al. (2014) Study 1 found a clear bidirectional media content pattern: prosocial video games, TV, and movies correlated positively with trait empathy and helping, whereas violent media correlated negatively with empathy across Eastern and Western cultures. This refutes the misconception that total screen time alone — rather than media *content* — drives outcomes.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Think about the General Learning Model: prosocial scripts build empathy, whereas violent scripts do the opposite.",
          "Check whether violent media had a positive, zero, or negative correlation with empathy.",
        ],
        strategy: "Contrast prosocial vs violent media content",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q07",
        question:
          "Why do cooperative video games (such as *Animal Crossing* or *Super Mario Sunshine*) often produce **stronger** prosocial learning effects than passively watching a helpful television programme, according to the **General Learning Model**?",
        options: [
          "Because video games eliminate the need for Bandura's attention and retention stages during learning",
          "Because television shows never contain any prosocial role models or helping scripts for children",
          "Because players actively enact helping choices and receive immediate operant positive reinforcement, combining Bandura's scripts with Skinner's reinforcement",
          "Because video games artificially raise genetic relatedness between online teammates to r = 0.50",
        ],
        answerIndex: 2,
        explanation:
          "Unlike passive television viewing, interactive cooperative games require the player to make repeated active helping decisions and deliver immediate positive reinforcement (points, grateful characters, team victory), fusing Bandura's observational cognitive scripts with Skinner's operant conditioning. Television (like *Sesame Street*) can still model helping, so claiming TV lacks prosocial models is a distractor trap.",
        difficulty: "core",
        guideRef: "media-parental-influences",
        hints: [
          "Contrast *passively watching* a character help versus *actively choosing* to help and immediately winning rewards.",
          "Recall how active gameplay combines Bandura (scripts) and Skinner (immediate positive reinforcement).",
        ],
        strategy: "Combine Bandura and Skinner inside the GLM",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q08",
        question:
          "Even though Study 2 of **Prot et al. (2014)** tracked **3,034 Singaporean youths** across **3 waves over 2 years** and controlled for Wave 1 baseline helping, why can it **still not** prove definitive experimental cause-and-effect?",
        options: [
          "It remained a non-experimental longitudinal self-report survey without random allocation to game conditions, leaving social desirability bias and unmeasured third variables possible.",
          "It sampled only 322 monozygotic and dizygotic twin pairs, so shared genetic factors could not be distinguished from video-game hours.",
          "It forced youths to watch electric shocks in a laboratory, creating artificial demand characteristics that ruined ecological validity.",
          "It measured helping at only a single snapshot in time, making it completely unable to establish temporal order.",
        ],
        answerIndex: 0,
        explanation:
          "Study 2 established temporal direction (Wave 1 gaming → Wave 2 empathy → Wave 3 helping), overcoming Study 1's single-snapshot weakness. However, because students were NOT randomly allocated to play prosocial vs neutral games and completed self-report questionnaires, unmeasured third variables and social desirability bias prevent strict causal proof. Students often overstate longitudinal surveys as 'proven experimental causation'.",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "Did Prot et al. randomly assign Singaporean students which video games to play for two years?",
          "Also check how empathy and helping were measured (self-report questionnaires vs covert behavioural observation).",
        ],
        strategy: "Distinguish longitudinal directionality from experimental causation",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q09",
        question:
          "Which option accurately matches each of these **four prosocial behaviour studies** to its primary **research method**?",
        options: [
          "Latané & Darley (1968) = field experiment; Piliavin et al. (1969) = lab experiment; Rushton (2004) = longitudinal panel; Prot et al. (2014) = twin study",
          "Latané & Darley (1968) = correlational survey; Piliavin et al. (1969) = case study; Rushton (2004) = lab experiment; Prot et al. (2014) = field experiment",
          "Latané & Darley (1968) = lab experiment; Piliavin et al. (1969) = twin study; Rushton (2004) = field experiment; Prot et al. (2014) = lab experiment",
          "Latané & Darley (1968) = lab experiment; Piliavin et al. (1969) = field experiment; Rushton (2004) = twin correlational questionnaire; Prot et al. (2014) = cross-sectional & longitudinal surveys",
        ],
        answerIndex: 3,
        explanation:
          "Accurately classifying core methods is essential for CIE 0266 Paper 1: Latané & Darley (1968) ran a controlled laboratory experiment; Piliavin et al. (1969) ran a naturalistic field experiment; Rushton (2004) ran a non-experimental twin questionnaire correlation; and Prot et al. (2014) combined a 7-country cross-sectional survey with a 2-year longitudinal survey.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Check each study's setting and whether an IV was manipulated: cubicles (lab), subway (field), twins (correlational), 7 nations + 2-year panel (surveys).",
          "Eliminate any option calling Rushton or Prot et al. an experiment.",
        ],
        strategy: "Verify method labels across all four core studies",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q10",
        question:
          "Why is **Latané & Darley's (1968)** intercom seizure study frequently evaluated as having **low ecological validity** despite its high internal validity?",
        options: [
          "Because participants were never randomly allocated to the 2-, 3-, or 6-person group conditions",
          "Because the researchers failed to standardise the timing of the confederate's choking sounds across trials",
          "Because listening to a pre-recorded disembodied voice through cubicle headphones differs sharply from witnessing a real face-to-face collapse in public",
          "Because over 4,450 commuting strangers crowded inside the university laboratory cubicles during testing",
        ],
        answerIndex: 2,
        explanation:
          "CIE 0266 mark schemes require linking 'low ecological validity' directly to the specific procedure: hearing an audio-only intercom recording while isolated in a soundproof cubicle lacks the visual cues, face-to-face contact, and realistic setting of a real street emergency (as seen when Piliavin's subway findings differed sharply). Standardisation and random allocation actually boosted *internal* validity.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Distinguish *internal validity* (standardised tape, random allocation) from *ecological validity* (real-life realism).",
          "Anchor your choice to the exact headphone/cubicle procedure.",
        ],
        strategy: "Link ecological validity to concrete procedure",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q11",
        question:
          "Why did **Piliavin et al.'s (1969)** subway field experiment achieve virtually **zero demand characteristics** compared with laboratory helping experiments?",
        options: [
          "The ~4,450 commuters did not know an experiment was occurring, so they could not alter their behaviour to please researchers.",
          "Every commuter signed a standardised informed-consent form before boarding the 8th Avenue express train at 59th Street.",
          "Subway passengers completed anonymous postal questionnaires at home rather than reacting to a live emergency collapse.",
          "Two female observers wore bright laboratory coats and announced the experimental aim over the subway carriage speakers.",
        ],
        answerIndex: 0,
        explanation:
          "Because covert observers recorded unsuspecting real-world commuters who believed the collapse was genuine, demand characteristics (guessing the aim and acting extra helpful to look good) were eliminated. Ironically, the exact covert design that prevented demand characteristics also caused the study's ethical breaches (no informed consent or debriefing).",
        difficulty: "core",
        guideRef: "cost-reward-piliavin",
        hints: [
          "What causes demand characteristics? Knowing you are being studied in an experiment!",
          "Did commuters on the 8th Avenue subway know they were participants?",
        ],
        strategy: "Connect covert observation to demand characteristics",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q12",
        question:
          "Which exact **sample size and zygosity breakdown** did **Rushton (2004)** analyse in his compulsory CIE 0266 twin study of **social responsibility**?",
        options: [
          "573 adult twin pairs (296 monozygotic pairs and 179 same-sex dizygotic pairs)",
          "322 adult twin pairs (174 monozygotic identical pairs and 148 dizygotic fraternal pairs)",
          "103 adult twin pairs (65 monozygotic identical pairs and 38 dizygotic fraternal pairs)",
          "3,034 adolescent twin pairs surveyed across three waves in Singapore",
        ],
        answerIndex: 1,
        explanation:
          "Rushton (2004) studied 322 adult twin pairs — 174 MZ identical pairs and 148 DZ fraternal pairs — completing the 22-item Social Responsibility Questionnaire (42% genetics, 23% shared, 35% non-shared). A classic exam trap is giving Rushton et al.'s (1986) 573 pairs (296 MZ, 179 same-sex DZ) or Piliavin's 103 trials (65 cane, 38 drunk).",
        difficulty: "core",
        guideRef: "biological-evolutionary",
        hints: [
          "Add 174 + 148 to check the exact total for Rushton (2004)!",
          "Do not confuse Rushton (2004) with Rushton et al. (1986)'s 573 pairs or Piliavin's 103 trials.",
        ],
        strategy: "Verify exact sample numbers across studies",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q13",
        question:
          "In **Piliavin et al. (1969)**, subway carriages with **7 or more witnesses** helped the cane victim faster than carriages with **1 to 3 witnesses**. Why can this finding **not** prove with strict experimental certainty that larger crowds *cause* faster helping?",
        options: [
          "Because the two female observers refused to record helping latencies whenever more than six passengers sat nearby",
          "Because commuters on crowded carriages were informed in advance that the victim was a confederate actor",
          "Because passenger group size was a naturally occurring quasi-variable rather than randomly allocated, so crowd density could be confounded with time of day or commuter type",
          "Because every single carriage on the 8th Avenue IND line contained an identical fixed number of exactly 43 passengers",
        ],
        answerIndex: 2,
        explanation:
          "While victim condition (cane vs drunk), race, and model timing were experimentally manipulated IVs, the number of passengers riding a public subway car fluctuated naturally with time of day — meaning the demographics or energy levels of passengers on busier trains could confound group size. Treating naturally occurring group size as a randomly allocated IV is a subtle CIE 0266 evaluation trap.",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "Ask: Did Piliavin et al. randomly allocate passengers into 'small carriage' vs 'large carriage' conditions?",
          "What extraneous variables vary alongside crowd density on public transport?",
        ],
        strategy: "Spot naturally occurring vs manipulated variables",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q14",
        question:
          "Deceiving New York University students into believing a fellow participant was choking during a severe epileptic seizure created acute psychological distress in **Latané & Darley (1968)**. How did the researchers partially mitigate this ethical breach?",
        options: [
          "By conducting a thorough post-experiment debriefing revealing the pre-recorded tape and reassuring every student that nobody had been harmed",
          "By paying every participant who left their cubicle early a large cash prize for altruism",
          "By warning all students before entering the cubicles that the seizure voice would be fake",
          "By letting commuters exit the subway train at the next local station without speaking to researchers",
        ],
        answerIndex: 0,
        explanation:
          "Because prior disclosure of the fake seizure would have destroyed valid behaviour, Latané & Darley partially mitigated deception and distress through full post-experiment debriefing, allowing students to see the pre-recorded tape and ask questions. Contrast this with Piliavin et al. (1969), where express subway commuters could never be debriefed.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Could they warn participants *before* the study without ruining the deception? No — what safeguard happens *after* a deceptive lab study?",
          "Contrast Latané & Darley's laboratory follow-up with Piliavin's subway field study.",
        ],
        strategy: "Evaluate ethical mitigation in lab experiments",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q15",
        question:
          "Viewed together, what nuanced conclusion do **Prot et al. (2014)** Study 1 and **Levine et al. (2001)** reveal about the role of **culture** in prosocial behaviour?",
        options: [
          "Culture has virtually no impact on helping because all 23 surveyed cities recorded nearly identical 50% stranger helping rates.",
          "Prosocial media boosts empathy and helping only in Western individualist nations while failing completely across collectivist East Asia.",
          "High economic GDP and rapid pedestrian walking speeds reliably strengthen Latin American *simpatía* norms across major global cities.",
          "Media-to-empathy learning appears universal across East and West, yet street helping rates still vary with *simpatía* and economic pace.",
        ],
        answerIndex: 3,
        explanation:
          "Prot et al. (2014) found the same prosocial media → empathy → helping pathway across 7 diverse individualist and collectivist nations plus Singapore (cultural universality of mechanism), whereas Levine et al. (2001) revealed huge cross-cultural differences in baseline city helping (~93% in Rio vs ~40%–48% in Kuala Lumpur, NYC, Singapore) linked to *simpatía* and economic productivity.",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "Did Prot et al.'s mediation pathway hold across both Eastern and Western cultures? Yes!",
          "Did Levine et al. (2001) find uniform street helping rates across 23 cities? No — they ranged from ~40% to ~93%!",
        ],
        strategy: "Synthesise universality vs cultural variation",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q16",
        question:
          "Contrasting **Batson's Empathy–Altruism Hypothesis** against **Piliavin's Arousal–Cost–Reward Model** and **Cialdini's Negative-State Relief Model** directly centres on which fundamental psychological debate?",
        options: [
          "Whether prosocial tendencies stem primarily from inherited twin genetics or warm parental socialisation",
          "Whether helping can be truly altruistic (other-focused) or is always egoistic (relieving one's own distress or sadness)",
          "Whether controlled laboratory cubicle studies achieve higher ecological validity than covert subway field experiments",
          "Whether pluralistic ignorance blocks intervention before or after Step 4 first-aid competence in emergencies",
        ],
        answerIndex: 1,
        explanation:
          "Batson argues empathic concern produces true other-oriented altruism (helping Elaine even in easy escape), whereas both Piliavin (relieving unpleasant physiological arousal) and Cialdini (relieving persistent personal sadness) argue helping is ultimately egoistic. Do not confuse the egoism–altruism debate with the nature–nurture debate (Rushton vs Bandura/Hoffman).",
        difficulty: "core",
        guideRef: "empathy-social-learning",
        hints: [
          "Ask what Piliavin's arousal-reduction and Cialdini's sadness-relief have in common against Batson's empathic concern.",
          "Is the core clash here genes vs environment, or self-serving vs selfless motivation?",
        ],
        strategy: "Identify the exact theoretical debate",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q17",
        question:
          "Which pairing of studies best contrasts **situational determinants** of helping with **genetic/biological influences** on prosociality?",
        options: [
          "Darley & Batson (1973) / Piliavin et al. (1969) versus Rushton (2004) / Rushton et al. (1986)",
          "Hoffman (2000) / Eisenberg et al. (2006) versus Bandura (1977) / Bryan & Test (1967)",
          "Prot et al. (2014) / Greitemeyer (2009) versus Whiting & Whiting (1975) / Clary & Miller (1986)",
          "Latané & Darley (1968) / Levine et al. (2005) versus Levine et al. (2001) / Darley & Batson (1973)",
        ],
        answerIndex: 0,
        explanation:
          "Darley & Batson (time pressure) and Piliavin et al. (victim appearance/costs) demonstrate powerful immediate *situational* determinants of helping, whereas Rushton (2004) and Rushton et al. (1986) demonstrate substantial *genetic* heritability (~42%–50%) via twin correlations. The other pairings compare two environmental/nurture approaches or two situational studies.",
        difficulty: "warmup",
        guideRef: "biological-evolutionary",
        hints: [
          "Look for one side testing immediate external circumstances (hurry, subway victim) and the other side testing genetic twin heritability.",
        ],
        strategy: "Classify studies by psychological approach",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q18",
        question:
          "A secondary school notices that Year 11 pupils routinely help fellow Year 11 classmates who drop heavy folders in the corridor, yet walk straight past younger Year 7 pupils who drop their books. Based directly on **Levine et al. (2005)**, which school-wide intervention is most likely to boost helping across year groups?",
        options: [
          "Installing louder corridor bells to increase sensory overload and pedestrian walking speed between lessons",
          "Assigning Year 11 pupils punitive detentions whenever they walk past a younger pupil without smiling",
          "Building an inclusive superordinate whole-school or house identity so Year 11s recategorise Year 7 pupils as shared in-group members",
          "Reminding Year 11 pupils that Year 7 pupils are genetically unrelated (r = 0) so kin selection does not apply",
        ],
        answerIndex: 2,
        explanation:
          "Just as priming a broader superordinate identity ('being a football fan') lifted Manchester United fans' helping of rival Liverpool shirts from 30% to 70% in Levine et al. (2005), fostering a shared whole-school or mixed-age house identity expands the boundary of 'us' so Year 7s are viewed as in-group members. Punitive detention reflects Hoffman's ineffective power assertion rather than Levine's social-identity mechanism.",
        difficulty: "challenge",
        guideRef: "cost-reward-piliavin",
        hints: [
          "How did Study 2 of Levine et al. (2005) get Manchester United fans to help an injured jogger in a rival Liverpool shirt?",
          "Apply *superordinate inclusive identity* to Year 11 and Year 7 students.",
        ],
        strategy: "Transfer social-identity findings to a novel setting",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q19",
        question:
          "Both **Latané & Darley (1968)** and **Batson et al. (1981)** used laboratory deception experiments with university students, yet how did the gender make-up of their participant samples differ?",
        options: [
          "Latané & Darley sampled equal numbers of men and women, whereas Batson et al. sampled exclusively elderly commuters.",
          "Latané & Darley sampled mostly female psychology students (59 women, 13 men), whereas Batson et al. sampled female undergraduates only — both narrow student samples limiting generalisation.",
          "Latané & Darley sampled female undergraduates in Kansas, whereas Batson et al. sampled male football fans in Manchester.",
          "Neither study had any gender bias because both recruited representative national random samples of 2,202 adolescents.",
        ],
        answerIndex: 1,
        explanation:
          "Latané & Darley (1968) tested 72 introductory psychology students at New York University (59 female, 13 male), while Batson et al. (1981) tested only female undergraduates in the 'Elaine' shock experiment — so both samples were mostly or entirely female students, limiting population generalisability. Notice Levine et al. (2005) was also male-only, whereas Prot et al. (2014) sampled both sexes across 8 nations.",
        difficulty: "core",
        guideRef: "bystander-apathy",
        hints: [
          "Check the gender of participants in Latané & Darley (1968) and in Batson et al. (1981).",
          "Recall how single-sex university samples affect population validity.",
        ],
        strategy: "Compare sample gender biases accurately",
      },
      {
        kind: "mcq",
        id: "prosocial-behaviour-m6-q20",
        question:
          "Why do contemporary CIE 0266 psychologists favour a **holistic (interactionist)** explanation of prosocial behaviour rather than relying exclusively on biological reductionism or situational determinism?",
        options: [
          "Twin studies demonstrated that adult prosocial behaviour is 100% learned from family environment with zero genetic variance.",
          "Field studies proved that neither trait empathy nor parental discipline styles ever influence real-world emergency helping rates.",
          "Laboratory intercom experiments and naturalistic subway field experiments consistently yield identical crowd-size helping effects.",
          "Twin data show ~42%–50% genetic variance alongside major environmental variance, so genes interact with parenting, media, identity, and costs.",
        ],
        answerIndex: 3,
        explanation:
          "No single level explains all human kindness: Rushton (2004; 1986) shows substantial genetic (~42%–50%) AND environmental (~50%–58%) variance; inductive parenting (Hoffman) and prosocial media (Prot et al.) cultivate trait empathy; while in-group identity (Levine 2005), time pressure (Darley & Batson), and arousal costs (Piliavin) govern whether a specific bystander intervenes in the moment.",
        difficulty: "challenge",
        guideRef: "media-parental-influences",
        hints: [
          "Think about how nature (Rushton/Hamilton), nurture (Hoffman/Bandura/Prot), and immediate situation (Latané & Darley/Piliavin/Levine) fit together.",
          "Reject extreme '100% environmental' or 'zero effect' reductionist statements.",
        ],
        strategy: "Synthesise across reductionism vs holism",
      },
    ],
  },
];
