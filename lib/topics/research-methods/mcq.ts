import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "research-methods-m1",
    title: "MCQ Paper 1 — Variables, Hypotheses, Designs & Sampling",
    questions: [
      {
        kind: "mcq",
        id: "research-methods-m1-q01",
        question:
          "Dr Lim tests whether drinking 200 ml of peppermint tea or 200 ml of warm water affects the number of anagrams solved in 3 minutes. What is the **operationalised Dependent Variable (DV)**?",
        options: [
          "The number of anagrams solved accurately in 3 minutes",
          "Whether participants drank 200 ml of peppermint tea or 200 ml of warm water",
          "Cognitive problem-solving ability",
          "Room temperature in the testing laboratory",
        ],
        answerIndex: 0,
        explanation:
          "The DV is the measured outcome operationalised in exact units — the number of anagrams solved in 3 minutes. Peppermint tea vs warm water is the operationalised IV, 'cognitive problem-solving ability' is un-operationalised, and room temperature is a situational variable.",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: ["Ask: what is Dr Lim measuring at the end of the 3 minutes, and in what exact units?"],
        strategy: "Separate manipulated IV from measured DV",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q02",
        question:
          "Which statement is a properly **operationalised non-directional (two-tailed) hypothesis**?",
        options: [
          "Participants who study flashcards will recall more French words out of 30 than those who re-read notes.",
          "There will be a difference in the number of French words recalled out of 30 between participants who study flashcards for 10 minutes and those who re-read notes for 10 minutes.",
          "There will be no significant difference in the number of French words recalled out of 30 between flashcard users and note re-readers.",
          "Studying flashcards causes a difference in memory compared with re-reading notes.",
        ],
        answerIndex: 1,
        explanation:
          "A non-directional hypothesis predicts 'a difference' without stating which group will score higher, while operationalising both IV (10 minutes flashcards vs 10 minutes re-reading) and DV (words recalled out of 30). Predicting 'more words' is directional, 'no significant difference' is null, and 'memory' is un-operationalised.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Non-directional hypotheses predict a difference without saying 'higher' or 'more'.",
          "Check that BOTH the study method time and the exact score out of 30 are stated.",
        ],
        strategy: "Check direction + operationalisation",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q03",
        question:
          "In a study on lighting and typing accuracy, all bright-light participants are tested at 09:00 and all dim-light participants are tested at 22:00 when exhausted. Time of day has become a **confounding variable** because it:",
        options: [
          "Was deliberately operationalised by the researcher as a second Dependent Variable alongside the number of typing errors made",
          "Varied randomly and unpredictably across individuals in both lighting conditions, adding minor unsystematic noise to typing scores",
          "Varied systematically with the Independent Variable, making it unclear whether light level or fatigue caused the accuracy difference",
          "Standardised the testing procedure across conditions by keeping lighting conditions separated, thereby improving internal validity",
        ],
        answerIndex: 2,
        explanation:
          "An extraneous variable turns into a confounding variable when it changes systematically alongside the IV (every dim-light participant was also tired at 22:00), destroying internal validity.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Compare how an extraneous nuisance differs from a systematic confound.",
          "Notice that every person in one IV condition also shares the exact same late-night timing.",
        ],
        strategy: "Spot systematic co-variation with the IV",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q04",
        question:
          "Why would a psychologist use a **double-blind procedure** rather than a single-blind procedure in a caffeine-pill study?",
        options: [
          "To eliminate participant order effects without needing counterbalancing",
          "To ensure the sample is proportionally representative of the target population",
          "To convert qualitative interview transcripts into quantitative tallies",
          "To control both participant demand characteristics and unconscious investigator effects",
        ],
        answerIndex: 3,
        explanation:
          "Single-blind hides condition allocation from participants (curbing demand characteristics), whereas double-blind ALSO hides condition allocation from the researcher interacting with them (curbing unconscious investigator cues and biased scoring).",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Who is kept 'blind' in single-blind vs double-blind?",
          "Remember Clever Hans: even honest researchers give away subtle body-language cues when they know the condition.",
        ],
        strategy: "Match control technique to specific bias",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q05",
        question:
          "Piliavin et al. (1969) staged collapses on real New York subway trains while manipulating whether the confederate carried a cane or smelled of alcohol. What type of research method is this?",
        options: [
          "Laboratory experiment",
          "Field experiment",
          "Natural (quasi) experiment",
          "Covert non-participant correlation",
        ],
        answerIndex: 1,
        explanation:
          "Because the researchers actively manipulated the IV (cane vs drunk appearance) inside an everyday real-world environment (the New York subway), it is a field experiment — combining natural behaviour with experimental manipulation.",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["Check two things: was the setting everyday life, and did the researchers deliberately stage/manipulate the IV?"],
        strategy: "Check setting + who controls the IV",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q06",
        question:
          "Researchers compare lung-function and memory test scores of factory workers exposed to solvents for 10 years against office workers who were not exposed. Why is this a **natural/quasi experiment** rather than a field experiment?",
        options: [
          "The Independent Variable occurred naturally without the researcher manipulating it or randomly allocating people to conditions",
          "The Dependent Variable was measured using qualitative open interviews rather than numbers",
          "All testing took place inside a university laboratory room",
          "The same workers completed both conditions using ABBA counterbalancing",
        ],
        answerIndex: 0,
        explanation:
          "In a natural/quasi experiment, the IV (long-term solvent exposure) pre-exists rather than being manipulated by the researcher, and participants cannot be randomly allocated to conditions — even if the DV is measured in a controlled lab.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Did the psychologist assign people to breathe factory solvents for 10 years?",
          "Natural experiments rely on pre-existing groups rather than researcher manipulation.",
        ],
        strategy: "Ask who created the IV groups",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q07",
        question:
          "What is the **main advantage** of a **repeated measures design** compared with an independent measures design?",
        options: [
          "Order effects such as practice, boredom, and fatigue are completely eliminated because each participant takes part in both conditions",
          "Demand characteristics are far lower because completing all levels of the Independent Variable hides the hypothesis from participants",
          "Individual participant differences (such as baseline IQ or eyesight) are completely controlled because each person serves as their own control",
          "Only one identical stimulus set or word list is ever required across both memory conditions, saving preparation time without carry-over",
        ],
        answerIndex: 2,
        explanation:
          "Because the exact same people complete Condition A and Condition B, between-group participant variables (e.g. unequal IQ) vanish completely, and half as many participants are needed. Order effects and demand characteristics are its limitations.",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["In repeated measures, Group A and Group B are the exact same individuals!"],
        strategy: "Compare designs on participant variables vs order effects",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q08",
        question:
          "How does **ABBA counterbalancing** improve a repeated measures experiment with 24 participants?",
        options: [
          "It stops participants from ever getting tired or practised during the second condition",
          "12 participants do Condition A then B while 12 do Condition B then A, balancing order effects equally across both conditions",
          "It pairs the 24 participants into 12 twin-like pairs matched on pre-test IQ scores",
          "It guarantees the 24 participants proportionally match the age strata of the target population",
        ],
        answerIndex: 1,
        explanation:
          "Counterbalancing does NOT prevent fatigue or practice from happening — instead, having half complete A→B and half B→A spreads any second-trial fatigue or practice equally across Condition A and Condition B.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Beware the examiner trap: does counterbalancing stop tiredness, or balance it?",
          "Split the sample into two equal halves taking opposite condition orders.",
        ],
        strategy: "Watch out for 'stops' vs 'balances' order effects",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q09",
        question:
          "A psychology student stands outside a shopping-mall MRT exit at lunchtime and asks the first 25 passers-by who agree to fill out a sleep habit scale. Which sampling method is this?",
        options: [
          "Random sampling",
          "Stratified sampling",
          "Systematic sampling",
          "Opportunity sampling",
        ],
        answerIndex: 3,
        explanation:
          "Recruiting whoever happens to be conveniently present and willing at the time is opportunity sampling — NOT random sampling (which requires every member of a complete population list to have an equal mathematical chance).",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["'Random people in the street' in everyday slang is NOT random sampling in CIE 0266!"],
        strategy: "Spot the 'random people in the street' trap",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q10",
        question:
          "A secondary school has **800 students**: **320 in Lower Secondary** and **480 in Upper Secondary**. For a **stratified sample of 50 students**, how many **Upper Secondary** students should be randomly selected?",
        options: [
          "25 Upper Secondary students",
          "30 Upper Secondary students",
          "20 Upper Secondary students",
          "48 Upper Secondary students",
        ],
        answerIndex: 1,
        explanation:
          "Upper Secondary makes up 480 ÷ 800 = 0.60 (60%) of the target population. 0.60 × 50 = 30 Upper Secondary students (and 20 Lower Secondary students).",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "First find the fraction of the 800 students who are in Upper Secondary (480 / 800).",
          "Multiply that fraction by the desired sample size of 50.",
        ],
        strategy: "Proportion × target sample size",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q11",
        question:
          "Which sampling technique involves placing a poster on a community noticeboard and testing only the people who email the researcher offering to take part?",
        options: [
          "Volunteer (self-selecting) sampling",
          "Systematic sampling",
          "Random sampling",
          "Matched pairs sampling",
        ],
        answerIndex: 0,
        explanation:
          "Participants actively put themselves forward in response to an advert — volunteer (self-selecting) sampling, which risks volunteer bias because keen, helpful people with spare time are over-represented.",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["Participants choose ('select') themselves after seeing an advert."],
        strategy: "Match recruitment method to sampling label",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q12",
        question:
          "An alphabetical register lists **600 employees**. A researcher picks a random starting point between 1 and 15 and then selects **every 15th name** on the list to obtain 40 participants. Which sampling method is used?",
        options: [
          "Stratified sampling",
          "Opportunity sampling",
          "Systematic sampling",
          "Volunteer sampling",
        ],
        answerIndex: 2,
        explanation:
          "Selecting every nth individual (600 ÷ 40 = every 15th name) from an ordered sampling frame is systematic sampling.",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["Look for the 'every nth person on a list' rule."],
        strategy: "Every nth item = systematic",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q13",
        question:
          "What is the **crucial difference** between **random sampling** and **random allocation**?",
        options: [
          "Random sampling uses a coin toss, whereas random allocation uses an alphabetical list",
          "Random sampling only works in field experiments, whereas random allocation only works in questionnaires",
          "Random sampling selects participants from the target population; random allocation assigns already-recruited participants into experimental conditions",
          "Random sampling controls order effects, whereas random allocation controls social desirability bias",
        ],
        answerIndex: 2,
        explanation:
          "Random sampling happens at recruitment (population → sample, boosting population validity/generalisability), whereas random allocation happens inside an independent-measures experiment (sample → Group A vs Group B, curbing participant confounding variables).",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Think about the two stages of an experiment: recruiting people vs splitting them into Condition A and Condition B.",
          "Which one boosts generalisability to the target population, and which one balances IQ/age across Condition A and B?",
        ],
        strategy: "Separate population→sample from sample→condition",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q14",
        question:
          "A researcher studying reaction times gives identical printed instructions, uses the exact same 60 Hz monitor, and tests every participant in the same quiet booth at 21 °C. This control is called:",
        options: [
          "Counterbalancing",
          "Presumptive consent",
          "Event sampling",
          "Standardisation",
        ],
        answerIndex: 3,
        explanation:
          "Keeping instructions, apparatus and environmental conditions identical for every participant is standardisation — controlling situational extraneous variables and boosting replicability/reliability.",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: ["Every participant receives the exact same 'standard' procedure."],
        strategy: "Same procedure for all = standardisation",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q15",
        question:
          "In a memory study where the **same** participants recall words in Quiet vs Noisy conditions, why MUST the researcher prepare **two different word lists of matched syllable length and familiarity** instead of reusing the same 20 words?",
        options: [
          "Because using two separate word lists converts a laboratory repeated-measures design into a naturalistic field experiment, eliminating order effects without counterbalancing",
          "Because reusing identical words lets memorisation from Trial 1 inflate Trial 2 scores, while unmatched lists would introduce word difficulty as an extraneous variable",
          "Because repeated-measures designs require twice as many participants as independent-measures designs, so each half of the sample needs an unrelated vocabulary list",
          "Because testing two separate matched word lists ensures the recall scores are recorded as qualitative descriptive data rather than numerical frequencies",
        ],
        answerIndex: 1,
        explanation:
          "Reusing the exact same word list causes massive practice carry-over, whereas using an easier or harder second list confounds the IV with list difficulty — so matched equivalent lists are essential.",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Imagine being tested twice on the exact same 20 words!",
          "Now imagine List 1 has 4-letter nouns and List 2 has 14-letter scientific terms — what new threat appears?",
        ],
        strategy: "Anticipate both practice carry-over and stimulus difficulty",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q16",
        question:
          "During a laboratory study testing whether sad music lowers puzzle scores, a participant guesses the hypothesis and deliberately sabotages her own score in the happy-music room to ruin the researcher's prediction. What specific bias is this?",
        options: [
          "The 'screw-you' effect, a form of participant demand characteristics",
          "An unconscious investigator effect caused by researcher body language",
          "Social desirability bias aimed at appearing unusually cheerful and kind",
          "An order effect caused by mental fatigue across repeated music trials",
        ],
        answerIndex: 0,
        explanation:
          "Demand characteristics happen whenever cues reveal the aim and participants change their natural behaviour — either trying to confirm it (the 'please-you' effect) or deliberately sabotaging it (the 'screw-you' effect). A common student trap is blaming investigator effects, which stem from unconscious cues given by the researcher rather than deliberate participant sabotage.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Demand characteristics do not only make participants try to help confirm the hypothesis!",
          "Think about the two opposite ways a participant can react after guessing what the researcher expects.",
        ],
        strategy: "Distinguish 'please-you' vs 'screw-you' demand characteristics",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q17",
        question:
          "A cognitive psychologist uses a computer random number generator to shuffle the presentation order of 20 concrete nouns and 20 abstract nouns on a memory test instead of arranging the list manually. What is the main purpose of this **randomisation**?",
        options: [
          "To guarantee that every person in the wider target population has an equal chance of entering the study",
          "To balance practice and fatigue across two separate conditions in a repeated measures experiment",
          "To prevent participants from discovering whether they received an active drug or an inert placebo",
          "To use chance to order stimuli so unconscious researcher bias or predictable patterns cannot skew recall",
        ],
        answerIndex: 3,
        explanation:
          "Randomisation uses chance (such as a lottery draw or random number generator) when ordering stimuli or assigning materials so researcher preferences or predictable item sequences cannot bias the DV. Students often confuse randomisation of materials with random sampling (recruiting from a target population) or ABBA counterbalancing (rotating condition order).",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Notice what is being randomised here: the order of words inside the task, not who is recruited!",
          "Ask what bias could creep in if the researcher chose the word order by hand.",
        ],
        strategy: "Randomisation removes researcher bias from stimulus ordering",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q18",
        question:
          "In a **matched pairs** sleep study using 16 pairs of participants matched on baseline alertness, one partner from Pair 9 withdraws halfway through the week. What is the direct methodological consequence of this dropout?",
        options: [
          "The remaining partner automatically completes both conditions under a repeated measures design",
          "The study becomes a natural experiment because random allocation no longer applies to any pair",
          "The co-partner's scores from Pair 9 are also lost, reducing the usable dataset by two participants",
          "No data is lost because the remaining partner's score can simply be compared with any other participant",
        ],
        answerIndex: 2,
        explanation:
          "In a matched pairs design, each participant's data is analysed alongside their specifically pre-tested partner — so if one twin or matched partner drops out, the whole pair's data must be excluded. A common trap is assuming the surviving partner can simply be paired with someone else, which destroys the controlled baseline match.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Think about how matched pairs scores are compared: Pair 9's Condition A score is paired specifically with Pair 9's Condition B score.",
          "What happens to an unmatched partner when their twin or pre-tested match leaves the study?",
        ],
        strategy: "Recall matched pairs attrition drops the whole pair",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q19",
        question:
          "A researcher tests whether a brand-new herbal aroma affects reaction times. No previous study has tested this aroma, and two existing theories make opposite predictions. Which hypothesis is **most scientifically appropriate**?",
        options: [
          "A non-directional (two-tailed) hypothesis predicting a difference in reaction time without specifying which group is faster",
          "A directional (one-tailed) hypothesis predicting the herbal aroma group will react significantly faster in milliseconds",
          "A positive correlational hypothesis linking aroma concentration with faster speed without using a control condition",
          "A directional hypothesis predicting slower reactions because researchers should always guess one direction beforehand",
        ],
        answerIndex: 0,
        explanation:
          "A non-directional (two-tailed) hypothesis predicts that there will be a difference without stating which condition will score higher or lower, and is used specifically when prior evidence is absent or contradictory. A common trap is writing a directional hypothesis even when no previous research or consistent theory supports one direction.",
        difficulty: "challenge",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Check the rule for choosing between directional and non-directional hypotheses.",
          "When previous findings are absent or mixed, should you commit to 'faster' or predict 'a difference'?",
        ],
        strategy: "Absent or mixed prior evidence → non-directional hypothesis",
      },
      {
        kind: "mcq",
        id: "research-methods-m1-q20",
        question:
          "A researcher lists all 400 residents of a 20-floor apartment tower by flat number (20 flats per floor, where Flat 01 on every floor is a spacious corner unit) and selects every 20th resident starting at Flat 01. Why does **systematic sampling** fail here?",
        options: [
          "Because systematic sampling can only be used with stratified ratios rather than a numbered sampling frame",
          "Because picking every 20th name relies on subjective researcher judgement when choosing who to approach",
          "Because residents who live on higher floors are mathematically excluded from having any number on the list",
          "Because a hidden periodic pattern in the ordered list causes only corner-unit residents to be selected, creating bias",
        ],
        answerIndex: 3,
        explanation:
          "Systematic sampling is objective (eliminating researcher choice bias), yet fails whenever an ordered list contains a hidden periodic pattern that coincides with the nth interval — here every 20th entry lands on a corner unit on every floor, producing an unrepresentative sample. A common student trap is blaming subjective researcher judgement, which is actually a flaw of opportunity sampling rather than systematic sampling.",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Count who gets picked if you start at Flat 01 and step forward by 20 each time: #1, #21, #41, #61…",
          "What feature repeats every 20 flats in this tower's ordered list?",
        ],
        strategy: "Check ordered lists for hidden periodic patterns",
      },
    ],
  },
  {
    id: "research-methods-m2",
    title: "MCQ Paper 2 — Non-Experimental Methods, Ethics, Reliability & Validity",
    questions: [
      {
        kind: "mcq",
        id: "research-methods-m2-q01",
        question:
          "A questionnaire asks: *'On a scale from 1 (Never) to 5 (Every night), how often do you wake up after midnight?'* What type of question is this, and what type of data does it produce?",
        options: [
          "Closed rating-scale question producing quantitative data",
          "Open question producing qualitative data",
          "Closed question producing qualitative data",
          "Unstructured probe producing secondary data",
        ],
        answerIndex: 0,
        explanation:
          "Respondents choose from fixed numerical options (1–5), making it a closed rating/Likert-style question that directly yields numerical (quantitative) data.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["Fixed numerical choices = closed + quantitative."],
        strategy: "Check response format and numerical output",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q02",
        question:
          "When asked in a face-to-face interview *'How often do you donate change to charity?'*, participants claim they donate far more often than covert street observations show. Which bias best explains this gap?",
        options: [
          "Order effects (fatigue)",
          "Social desirability bias",
          "Retroactive interference",
          "Investigator double-blind bias",
        ],
        answerIndex: 1,
        explanation:
          "Social desirability bias occurs when respondents exaggerate prosocial or admirable behaviours (and hide unflattering ones) to appear kind and respectable to the researcher.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["People want to look admirable and generous in front of an interviewer."],
        strategy: "Link self-report inflation to social desirability",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q03",
        question:
          "Compared with a **structured interview**, a key **strength** of an **unstructured interview** is that:",
        options: [
          "Every participant answers identical questions in the exact same order, maximising test-retest reliability",
          "The interviewer can tailor follow-up questions to explore unexpected, complex feelings in rich qualitative depth",
          "Responses can be tallied instantly into a histogram without any coding",
          "Interviewer bias and subjectivity are completely eliminated",
        ],
        answerIndex: 1,
        explanation:
          "Unstructured interviews sacrifice strict standardisation in exchange for flexibility — allowing the interviewer to build rapport and probe novel insights deeply (higher qualitative validity, lower reliability).",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Structured = rigid script (reliable); Unstructured = flexible conversation (deep insight).",
          "Ask what an interviewer can do when a participant mentions something surprising.",
        ],
        strategy: "Trade off reliability vs rich validity",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q04",
        question:
          "Two psychologists sit disguised as shoppers on a mall bench, secretly tallying how many teenagers hold doors open for strangers without joining any group. How should this observation be classified?",
        options: [
          "Naturalistic, covert, non-participant observation",
          "Controlled, overt, participant observation",
          "Naturalistic, overt, participant observation",
          "Controlled, covert, participant observation",
        ],
        answerIndex: 0,
        explanation:
          "Shopping mall = naturalistic setting; disguised/secret = covert (teenagers unaware); sitting apart without joining teenage groups = non-participant.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Check all three pairs: Naturalistic vs Controlled? Covert vs Overt? Participant vs Non-participant?",
          "Are the observers hidden, in an everyday setting, and staying outside the group?",
        ],
        strategy: "Classify observations across all 3 dimensions",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q05",
        question:
          "Which of the following is a well-**operationalised behavioural category** for a classroom observation of 'student engagement'?",
        options: [
          "Student feels intrinsically motivated by the lesson",
          "Student pays keen attention to the teacher",
          "Student raises hand above shoulder height to ask or answer a question",
          "Student enjoys working collaboratively with peers",
        ],
        answerIndex: 2,
        explanation:
          "Behavioural categories must be directly visible, objective physical or verbal actions ('raises hand above shoulder height') rather than invisible mental states ('feels motivated', 'pays keen attention', 'enjoys').",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Two independent observers cannot see inside a student's mind!",
          "Pick the action two cameras/observers would count identically.",
        ],
        strategy: "Reject invisible feelings; pick visible actions",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q06",
        question:
          "An observer watches a busy nursery playground for 30 minutes and ticks a checklist **only once every 60 seconds on the beep** to record what Child A is doing at that instant. Which sampling method is being used?",
        options: [
          "Event sampling",
          "Stratified sampling",
          "Time sampling",
          "Systematic population sampling",
        ],
        answerIndex: 2,
        explanation:
          "Recording behaviour at fixed periodic intervals (every 60 seconds) is time sampling — ideal when continuous behaviour is too busy to tally every single occurrence, though brief acts between beeps are missed.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["Fixed clock intervals (every 60s) vs counting every event whenever it happens."],
        strategy: "Fixed clock beep = time sampling",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q07",
        question:
          "Milner et al.'s (1968) decades-long investigation of amnesic patient H.M. using interviews, IQ tests and memory tasks is a classic **case study**. What is the **primary limitation** of case studies?",
        options: [
          "They only collect quantitative numbers and cannot capture personal detail",
          "Findings from one unique individual (such as H.M.'s specific surgical brain lesion) may not generalise to the wider population",
          "They can never falsify existing psychological theories",
          "They always violate confidentiality by publishing the patient's full legal name during their lifetime",
        ],
        answerIndex: 1,
        explanation:
          "Because a case study examines a single atypical person or small group (n = 1), population validity / generalisability is low — H.M.'s pre-existing severe epilepsy or exact surgical lesion might make him unusual (note: Milner protected confidentiality using initials 'H.M.'!).",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "How big is the sample in a study of one rare brain-injured patient?",
          "Remember Milner DID protect his identity as 'H.M.', and H.M. DID falsify unitary memory views!",
        ],
        strategy: "Evaluate n = 1 generalisability",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q08",
        question:
          "A psychologist measures two continuous co-variables in 60 students: **daily minutes of mindfulness practice** and **exam-week anxiety score (out of 50)**. As mindfulness minutes **increase**, anxiety scores **steadily decrease**. What does this show?",
        options: [
          "A zero correlation between mindfulness and anxiety",
          "Proof that mindfulness directly causes lower anxiety",
          "A positive correlation between mindfulness and anxiety",
          "A negative correlation between mindfulness minutes and anxiety scores",
        ],
        answerIndex: 3,
        explanation:
          "When one co-variable increases as the other co-variable decreases, it is a negative (inverse) correlation — and because no IV was manipulated, it still cannot prove cause and effect.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["X goes UP while Y goes DOWN — and beware claiming 'proof of cause'!"],
        strategy: "Opposite directions = negative correlation (never causation)",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q09",
        question:
          "Why is it **always wrong** in CIE 0266 to write *'The Independent Variable in this correlation was hours of revision'*?",
        options: [
          "Because hours of revision must always be labelled the Dependent Variable while exam score serves as the Independent Variable",
          "Because in a correlational study the researcher measures two naturally varying co-variables without manipulating an IV",
          "Because correlational studies can only analyse qualitative nominal categories rather than continuous numerical measurements",
          "Because correlational designs allocate participants into matched pairs beforehand, replacing the IV with a control group",
        ],
        answerIndex: 1,
        explanation:
          "Only experiments have an IV (manipulated) and DV (measured). Correlations measure two existing continuous **co-variables** to test their association.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Did the researcher force students to revise for fixed numbers of hours?",
          "Correlations have Co-variable 1 and Co-variable 2 — never IV and DV!",
        ],
        strategy: "Use 'co-variables' exclusively for correlations",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q10",
        question:
          "A researcher wishes to study 13-year-old pupils' bedtime phone habits. Under psychological **ethical guidelines**, how must **informed consent** be obtained?",
        options: [
          "Obtain written permission solely from the school headteacher, since pupils under 16 cannot give or withhold personal assent",
          "Administer the bedtime questionnaire first to avoid demand characteristics, then collect retrospective consent during the debrief",
          "Obtain informed consent from a parent/legal guardian AND assent/agreement from the 13-year-old pupils beforehand",
          "Allow 13-year-old pupils to sign their own sole consent forms, provided the anonymous questionnaire takes under ten minutes",
        ],
        answerIndex: 2,
        explanation:
          "Participants under 16 cannot legally give sole informed consent — researchers must obtain parental/guardian informed consent beforehand alongside the young person's own willingness (assent) and right to withdraw.",
        difficulty: "warmup",
        guideRef: "ethics-reliability-validity",
        hints: ["Check the age rule (<16 years old) and WHEN consent must be given."],
        strategy: "Under-16 = parental consent + child assent beforehand",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q11",
        question:
          "Before running a field study that involves mild deception, a psychologist describes the exact procedure to 30 people from the **same target population** (who will NOT be in the actual study) and asks whether they would find it acceptable. What ethical method is this?",
        options: [
          "Retrospective debriefing",
          "Presumptive consent",
          "Test-retest reliability",
          "Double-blind standardisation",
        ],
        answerIndex: 1,
        explanation:
          "Asking a similar peer group whether they would consent — so researchers can 'presume' real participants would agree too without spoiling natural behaviour — is presumptive consent.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "The researcher asks a comparable group beforehand to 'presume' how actual participants would feel.",
          "Distinguish presumptive consent (peer group) from prior general consent (same participants consenting to 'one of several procedures').",
        ],
        strategy: "Similar peer group asked beforehand = presumptive consent",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q12",
        question:
          "Which action is **NOT** a required part of a full ethical **debrief** after a study involving mild deception?",
        options: [
          "Revealing the true aim of the research and explaining why deception was necessary",
          "Reminding participants of their right to withdraw their data now that they know the true aim",
          "Publishing participants' full names in the final journal report to thank them publicly",
          "Reassuring participants and answering questions so they leave in the same psychological state in which they arrived",
        ],
        answerIndex: 2,
        explanation:
          "Publishing participants' real names breaches **confidentiality/anonymity**! A proper debrief explains the true aim, offers data withdrawal, and restores pre-study psychological wellbeing while keeping identities strictly anonymous.",
        difficulty: "warmup",
        guideRef: "ethics-reliability-validity",
        hints: ["Spot the option that breaks confidentiality!"],
        strategy: "Check DRIP + Confidentiality",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q13",
        question:
          "A new 'Optimism Questionnaire' is completed by the same 40 adults in March and again in April. Every adult gets almost the exact same score both times, yet the questions actually measure **extraversion** rather than optimism! This questionnaire has:",
        options: [
          "High reliability and high validity",
          "Low reliability but high validity",
          "High test-retest reliability, but low validity",
          "High ecological validity, but zero inter-observer reliability",
        ],
        answerIndex: 2,
        explanation:
          "Consistent scores across March and April demonstrate high **test-retest reliability**, while measuring extraversion instead of optimism means it fails to measure what it claims to measure — **low validity**.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Remember the faulty bathroom scales: consistent every time = reliable; measuring the wrong thing = invalid.",
          "March vs April with the same test = test-retest.",
        ],
        strategy: "Separate consistency (reliability) from accuracy (validity)",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q14",
        question:
          "How can two researchers directly **improve the inter-observer reliability** of a playground observation whose pilot trial produced a weak correlation of +0.42 between their tallies?",
        options: [
          "Switch from a naturalistic playground to an unstructured interview",
          "Redefine vague checklist items into tighter, concrete operationalised behavioural categories and practise coding a training video together",
          "Increase the sample from 20 children to 200 children using the exact same vague checklist",
          "Plot the data on a bar chart instead of a scattergraph",
        ],
        answerIndex: 1,
        explanation:
          "Low inter-observer agreement happens when categories are ambiguous/subjective. Tightening operationalisation and joint observer training ensure both observers count the exact same behaviours consistently.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Why did the two observers disagree (+0.42) while watching the exact same children?",
          "Fixing vague behavioural categories fixes observer disagreement!",
        ],
        strategy: "Diagnose ambiguity → fix via operationalisation + training",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q15",
        question:
          "Participants memorise nonsense trigrams (`XQJ`, `BKP`) flashed on a lab screen to test everyday memory. Critics argue people rarely memorise meaningless three-letter strings in daily life. Which specific type of validity is being criticised?",
        options: [
          "Test-retest reliability (consistency across trials)",
          "Population validity (generalisability across people)",
          "Ecological validity (mundane realism of the task)",
          "Internal validity (control of confounding variables)",
        ],
        answerIndex: 2,
        explanation:
          "Artificial tasks lacking mundane realism (nonsense syllables vs real-world shopping lists or conversations) limit **ecological validity** — how well findings generalise to everyday real-life situations.",
        difficulty: "challenge",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Is the criticism about who the participants were (population), confounds (internal), or artificiality vs everyday life (ecological)?",
          "Nonsense trigrams lack mundane realism.",
        ],
        strategy: "Distinguish internal, ecological, and population validity",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q16",
        question:
          "On a 25-item motivation questionnaire where every single statement is positively phrased (*'I always enjoy teamwork'*, *'I always stay focused'*), several respondents tick 'Agree' down the whole sheet without reading carefully. Which self-report pitfall is occurring?",
        options: [
          "Volunteer sampling bias affecting population generalisability",
          "Observer subjectivity arising from un-operationalised categories",
          "Investigator expectancy cues leaking during face-to-face probing",
          "Acquiescence bias ('yea-saying'), agreeing with statements regardless of content",
        ],
        answerIndex: 3,
        explanation:
          "Acquiescence bias ('yea-saying') is the tendency for questionnaire respondents to agree with statements automatically regardless of their actual feelings — especially when all items are worded in the same positive direction. Students often mix this up with investigator effects or observer subjectivity, neither of which explains automatic agreement on a written questionnaire.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Notice that respondents are mechanically saying 'yes / agree' down every positively worded line.",
          "Recall the specific self-report pitfall nicknamed 'yea-saying'.",
        ],
        strategy: "Automatic agreeing = acquiescence bias ('yea-saying')",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q17",
        question:
          "A clinical researcher asks every teenage interviewee the exact same six core questions about pre-exam sleep routines, but adds tailored follow-up probes whenever a pupil mentions recurring stress dreams. What interview format is used, and what is its main strength?",
        options: [
          "Semi-structured interview, combining reliable core comparisons with flexible qualitative depth",
          "Unstructured interview, eliminating all standardised questions so every conversation is unique",
          "Structured interview, forbidding any follow-up prompts so every script remains strictly identical",
          "Closed Likert questionnaire, turning every spoken dream narrative directly into numerical scores",
        ],
        answerIndex: 0,
        explanation:
          "A semi-structured interview uses a fixed core set of standardised questions (supporting comparison and reliability) alongside the freedom to ask adaptive follow-up probes (boosting rich qualitative depth and validity). A common trap is labelling it completely unstructured just because follow-up probes are allowed, ignoring the fixed core questions.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Notice the two features together: six identical core questions PLUS flexible follow-up probes.",
          "Which interview style blends structured reliability with unstructured depth?",
        ],
        strategy: "Core script + follow-up probes = semi-structured interview",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q18",
        question:
          "A psychologist joins a youth basketball team as a regular player to observe prosocial leadership from the inside, but after three weeks develops close friendships and begins overlooking teammates' selfish fouls on the tally sheet. Which limitation of **participant observation** does this show?",
        options: [
          "Missing insider social context because the observer watches silently from a distant balcony",
          "Inability to observe naturally occurring everyday behaviour inside a real-world sporting venue",
          "Breaching the ethical rule against using participant initials when reporting anonymised tallies",
          "Loss of objectivity as emotional involvement with the group biases what the observer records",
        ],
        answerIndex: 3,
        explanation:
          "Participant observation offers rich insider understanding of group norms, but becoming part of the group risks losing objectivity so the observer stops recording behaviour impartially. Students often confuse this with non-participant observation's limitation (watching from a distance and missing social context).",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Compare the role trade-off: insider insight vs impartial recording.",
          "What happened to the researcher's fairness once she befriended the teammates?",
        ],
        strategy: "Participant role risk = loss of objectivity",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q19",
        question:
          "Under psychological ethical guidelines for **privacy**, why is covert observation considered ethically acceptable in a busy railway concourse yet strictly unacceptable inside a gym changing room or private bedroom?",
        options: [
          "People in public spaces already expect to be seen by strangers, whereas private settings carry an expectation of privacy",
          "Commuters in public railway concourses automatically sign written informed consent forms before entering the station",
          "Covert observations in private rooms always have lower ecological validity than observations in busy public spaces",
          "Researchers can easily give every passer-by in a railway concourse an individual verbal debrief immediately afterwards",
        ],
        answerIndex: 0,
        explanation:
          "The ethical guideline of **privacy** allows covert observation only in public places where people already expect their behaviour to be visible to strangers, never in private settings like bedrooms or changing rooms. A tempting trap is thinking public commuters give informed consent or receive full debriefs, which is usually impractical in busy stations.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Focus on the ethical guideline of privacy rather than ecological validity.",
          "Where do everyday people already expect strangers to see their behaviour?",
        ],
        strategy: "Privacy permits covert watching only in public spaces",
      },
      {
        kind: "mcq",
        id: "research-methods-m2-q20",
        question:
          "A student evaluates a 1960s field study on helping strangers use public coin-operated payphones and argues that the findings may no longer apply in modern society because almost everyone uses personal smartphones. Which specific type of validity is being questioned?",
        options: [
          "Internal validity, concerning whether confounding variables altered results inside the original study",
          "Population validity, concerning whether the original sample included equal numbers of both genders",
          "Inter-observer reliability, concerning whether two raters agreed on their original tally codes",
          "Temporal validity, concerning whether findings from decades ago still hold true in modern society",
        ],
        answerIndex: 3,
        explanation:
          "**Temporal validity** examines whether psychological findings collected in an earlier historical era (such as the 1960s) still apply accurately to modern life and technology. Students commonly confuse this with internal validity (confounds inside the experiment) or ecological validity (artificiality of the task itself).",
        difficulty: "challenge",
        guideRef: "ethics-reliability-validity",
        hints: [
          "'Temporal' comes from the Latin root for time (decades ago vs today).",
          "Ask whether the criticism is about historical era change rather than lab artificiality or sample gender.",
        ],
        strategy: "1960s findings vs modern society = temporal validity",
      },
    ],
  },
  {
    id: "research-methods-m3",
    title: "MCQ Paper 3 — Data Types, Descriptive Statistics, Tables & Graphs",
    questions: [
      {
        kind: "mcq",
        id: "research-methods-m3-q01",
        question:
          "Prot et al. analysed numerical rating scales alongside cross-cultural survey totals, whereas Hewitt (2022) recorded rich written descriptions of children's play dialogues. Written transcripts of children's spoken words are:",
        options: [
          "Primary quantitative data",
          "Qualitative data",
          "Continuous histogram interval data",
          "Nominal mode-only numerical data",
        ],
        answerIndex: 1,
        explanation:
          "Non-numerical words, quotes and rich descriptions of behaviour are **qualitative data**, whereas numerical scores and counts are quantitative data.",
        difficulty: "warmup",
        guideRef: "data-analysis-graphs",
        hints: ["Words/quotes = qualitative (quality); numbers/counts = quantitative (quantity)."],
        strategy: "Qualitative = words; Quantitative = numbers",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q02",
        question:
          "A psychologist downloads anonymised national hospital admission statistics from the Ministry of Health website to compare winter vs summer insomnia referrals. These statistics are an example of:",
        options: [
          "Primary qualitative data",
          "Secondary quantitative data",
          "Experimental double-blind primary data",
          "Case-study qualitative transcripts",
        ],
        answerIndex: 1,
        explanation:
          "Hospital statistics already collected by someone else for another purpose are **secondary** data, and admission counts/rates are **quantitative**.",
        difficulty: "warmup",
        guideRef: "data-analysis-graphs",
        hints: ["First-hand = primary; pre-existing archive collected by others = secondary."],
        strategy: "Classify source (primary/secondary) + form (quant/qual)",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q03",
        question:
          "Nine participants recall the following numbers of words in a serial recall trial: **12, 7, 15, 9, 12, 6, 18, 11, 12**. What are the **median** and **mode** of this dataset?",
        options: [
          "Median = 9, Mode = 12",
          "Median = 11.3, Mode = 18",
          "Median = 11, Mode = 9",
          "Median = 12, Mode = 12",
        ],
        answerIndex: 3,
        explanation:
          "First sort all 9 scores in ascending order: `6, 7, 9, 11, 12, 12, 12, 15, 18`. The middle (5th) score is **12** (median), and **12** appears three times — more than any other score (mode = 12). Picking `9` (the 4th score before sorting) or `11` (the 4th sorted score) instead of the 5th sorted score is a classic trap!",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Sort the 9 numbers from smallest to largest FIRST!",
          "With 9 ordered scores, the 5th number is the median, and the most frequent number is the mode.",
        ],
        strategy: "Always sort ascending before reading the median",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q04",
        question:
          "Eight commuters wait the following times (in seconds) before helping a person who dropped groceries: **8, 10, 11, 12, 14, 15, 16, 114**. Why should the researcher report the **median (13 s)** rather than the **mean (25 s)**?",
        options: [
          "Because the median incorporates the exact numerical value of every single commuter's score, making it mathematically more sensitive than the mean",
          "Because the extreme outlier (114 s) heavily inflates the mean, making 25 s higher than 7 of the 8 commuters, whereas the median is unaffected by outliers",
          "Because timed helping latencies measured in seconds are nominal categorical data, for which calculating an arithmetic mean is mathematically invalid",
          "Because in any positively skewed distribution with a high outlier, the median always sits above the mean and represents the upper boundary of scores",
        ],
        answerIndex: 1,
        explanation:
          "One extreme outlier (114 s) pulls the mean up to 25 s — misrepresenting almost everyone in the sample — whereas the median (halfway between 12 s and 14 s = 13 s) accurately reflects typical helping latency.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Compare 25 seconds against the first seven commuters (8 to 16 seconds)!",
          "Which measure of central tendency resists extreme anomalous scores?",
        ],
        strategy: "Spot outliers → justify the median",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q05",
        question:
          "A survey asks 120 students to choose their single favourite revision location: *Library (48), Bedroom (39), Café (21), Park (12)*. Which measure of central tendency is the **ONLY** valid choice here?",
        options: [
          "Mean",
          "Median",
          "Mode",
          "Range",
        ],
        answerIndex: 2,
        explanation:
          "Revision locations (*Library, Bedroom, Café, Park*) are **nominal/categorical** data — you cannot average 'Library + Park ÷ 2', so only the **mode** (*Library*, most frequent category) makes mathematical sense.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Can you add 'Library' + 'Bedroom' and divide by 2?",
          "Nominal named categories only have a most-frequent category!",
        ],
        strategy: "Nominal categories → Mode only",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q06",
        question:
          "Look at this summary table from a sleep-hygiene experiment:\n\n| Condition | Mean Hours Slept | Range (Hours) |\n|---|---|---|\n| No Screens Before Bed | 8.1 | 1.2 |\n| 60 Min TikTok Before Bed | 6.4 | 3.9 |\n\nWhich conclusion accurately interprets **both** the mean and the range?",
        options: [
          "The No-Screens group slept longer on average AND had much more varied, inconsistent sleep durations",
          "The TikTok group slept longer on average, while the No-Screens group had more varied sleep durations",
          "The No-Screens group slept longer on average (8.1 vs 6.4 h) AND slept more consistently around that average (smaller range of 1.2 h vs 3.9 h)",
          "Both groups showed identical consistency, proving screen light causes insomnia in every single teenager",
        ],
        answerIndex: 2,
        explanation:
          "Higher mean (8.1 h > 6.4 h) = longer average sleep; smaller range (1.2 h < 3.9 h) = tighter clustering / greater consistency across participants in the No-Screens group.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Mean = average performance; Range = spread/consistency.",
          "Does a smaller range (1.2 vs 3.9) mean MORE consistent or LESS consistent?",
        ],
        strategy: "Smaller range = higher consistency",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q07",
        question:
          "In a bystander experiment, **18 out of 45** participants in a 5-person group helped within 60 seconds. What **percentage** of participants helped, and what is the **simplest ratio** of **helpers to non-helpers**?",
        options: [
          "40%, and ratio 2 : 3",
          "40%, and ratio 2 : 5",
          "18%, and ratio 3 : 2",
          "60%, and ratio 3 : 5",
        ],
        answerIndex: 0,
        explanation:
          "Percentage helping = (18 ÷ 45) × 100 = 40%. Non-helpers = 45 − 18 = 27. Helpers : Non-helpers = 18 : 27; dividing both by 9 gives **2 : 3** (beware 2 : 5, which compares helpers to total!).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "First calculate 18 ÷ 45 × 100 for the percentage.",
          "Watch the wording: 'helpers to non-helpers' means 18 : (45 − 18), NOT 18 : 45!",
        ],
        strategy: "Subtract from total to find the complement group for ratios",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q08",
        question:
          "Mean words recalled rose from **12 words** before mnemonic training to **15 words** after mnemonic training. What is the **percentage increase** in mean recall?",
        options: [
          "20%",
          "3%",
          "80%",
          "25%",
        ],
        answerIndex: 3,
        explanation:
          "Percentage change always divides the change (15 − 12 = 3) by the **original** value (12): (3 ÷ 12) × 100 = **25%** (dividing 3 by the new value 15 gives the classic 20% trap!).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Find the increase (15 − 12 = 3).",
          "Divide by the ORIGINAL baseline (12), NOT the new score (15)!",
        ],
        strategy: "Change ÷ Original × 100",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q09",
        question:
          "Which graph is **most appropriate** to display the **mean depth-estimation error (cm)** across three separate conditions: *Monocular Vision*, *Binocular Vision*, and *Motion Parallax*?",
        options: [
          "A histogram with touching bars",
          "A scattergraph with a line of best fit",
          "A bar chart with equal gaps between the three condition bars",
          "A continuous cumulative frequency curve",
        ],
        answerIndex: 2,
        explanation:
          "The three experimental conditions are **discrete categories**, so a **bar chart with gaps between the bars** (conditions on x-axis, mean error on y-axis) is correct.",
        difficulty: "warmup",
        guideRef: "data-analysis-graphs",
        hints: ["Separate named conditions = discrete categories → bar chart with gaps!"],
        strategy: "Discrete categories → Bar chart (gaps)",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q10",
        question:
          "A psychologist records the continuous distribution of infant first-word ages grouped into class intervals (`8–10.9 months`, `11–13.9 months`, `14–16.9 months`, `17–19.9 months`). Which graph should be drawn, and how should the bars look?",
        options: [
          "A histogram with NO gaps between adjacent bars",
          "A bar chart with wide gaps between bars",
          "A scattergraph with infant names on the x-axis",
          "A pie chart with a line of best fit",
        ],
        answerIndex: 0,
        explanation:
          "Continuous numerical data grouped into contiguous class intervals is plotted as a **histogram** with **touching bars (no gaps)** to show the uninterrupted numerical scale.",
        difficulty: "warmup",
        guideRef: "data-analysis-graphs",
        hints: ["Continuous grouped numerical intervals → Histogram (bars hug with no gaps)!"],
        strategy: "Continuous intervals → Histogram (no gaps)",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q11",
        question:
          "A student plots 20 participants' **hours of daily gaming** on the x-axis against their **empathy score** on the y-axis. Each plotted dot on this **scattergraph** represents:",
        options: [
          "The mean score of an entire experimental group",
          "One variable only (either gaming hours OR empathy score, so 40 dots are drawn for 20 people)",
          "One individual participant's pair of scores (their gaming hours AND their empathy score)",
          "The range between the highest and lowest scorer",
        ],
        answerIndex: 2,
        explanation:
          "In a correlation scattergraph, 20 participants produce **20 dots** — each coordinate `(x, y)` pairs Participant i's Co-variable 1 score with their Co-variable 2 score.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "How many dots appear on a scattergraph of 20 people?",
          "Each person has an x-coordinate AND a y-coordinate!",
        ],
        strategy: "1 dot = 1 participant's (x, y) co-variable pair",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q12",
        question:
          "Researchers transcribe 30 unstructured interviews with insomniacs, create a coding list of recurring themes (*'racing thoughts'*, *'money worries'*, *'noise'*), and tally how many times each theme appears. This technique is called:",
        options: [
          "Content analysis (coding qualitative data into quantitative frequencies)",
          "ABBA counterbalancing (rotating condition order to balance order effects)",
          "Time sampling (recording visible actions at fixed periodic intervals)",
          "Stratified sampling (matching subgroup proportions to a target population)",
        ],
        answerIndex: 0,
        explanation:
          "Categorising qualitative text/transcripts into operationalised coding units and counting their frequencies converts qualitative material into quantitative data (content/thematic coding).",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Notice the shift: rich interview words → counted theme frequencies!",
          "This bridges qualitative transcripts and quantitative tallies.",
        ],
        strategy: "Tallying themes in transcripts = content analysis / coding",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q13",
        question:
          "Six participants score **4, 6, 6, 8, 10, 14** on a visual-illusion error scale (mm). What is the **mean** minus the **median** of this dataset?",
        options: [
          "0 mm",
          "2 mm",
          "10 mm",
          "1 mm",
        ],
        answerIndex: 3,
        explanation:
          "Sum = 4 + 6 + 6 + 8 + 10 + 14 = 48, so **Mean** = 48 ÷ 6 = **8 mm**. The data is already ordered; with N = 6, the **Median** is halfway between the 3rd (6) and 4th (8) scores = (6 + 8) ÷ 2 = **7 mm**. Mean − Median = 8 − 7 = **1 mm**.",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Calculate the mean of all 6 numbers first (sum ÷ 6).",
          "Find the median of an even set (average of 3rd and 4th ordered numbers), then subtract!",
        ],
        strategy: "Compute Mean and even-N Median step-by-step",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q14",
        question:
          "Before running a full 200-person questionnaire, Dr Rao tests the draft questions on **8 volunteers** to check whether any instructions or items are confusing or ambiguous. This small-scale trial run is called a:",
        options: [
          "Meta-analysis",
          "Pilot study",
          "Longitudinal case study",
          "Quasi-experiment",
        ],
        answerIndex: 1,
        explanation:
          "A **pilot study** is a small preliminary 'dress rehearsal' conducted before the main study to spot unclear questions, ceiling/floor effects or timing flaws and save time/money before full data collection.",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: ["A small test flight before launching the full-scale investigation!"],
        strategy: "Small trial run to fix flaws = pilot study",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q15",
        question:
          "Every single participant in Dr Koh's memory test scores **20 out of 20** in BOTH the Caffeine condition and the Water condition because the 20 words were far too easy (`cat, dog, sun...`). Why does this **ceiling effect** ruin internal validity?",
        options: [
          "Because everyone hit the maximum possible score in both conditions, hiding any genuine improvement that caffeine might have produced",
          "Because identical scores of 20 out of 20 eliminate the statistical mode and prevent the researcher from calculating a mean or range",
          "Because an overly easy word list artificially exaggerates the gap between caffeine and water scores, producing a false positive difference",
          "Because achieving 100% accuracy in both conditions violates informed consent and proves participants colluded to guess the hypothesis",
        ],
        answerIndex: 0,
        explanation:
          "A ceiling effect occurs when a task is so easy that almost everyone scores near 100% (or a floor effect when so hard everyone scores near 0%), masking any real effect of the IV on the DV — easily caught by running a pilot study first!",
        difficulty: "challenge",
        guideRef: "ethics-reliability-validity",
        hints: [
          "If a baseline group already scores 20/20, can the experimental group score higher than 20/20?",
          "Hitting the top roof of the scale masks any true IV difference!",
        ],
        strategy: "Check task difficulty (ceiling/floor effects)",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q16",
        question:
          "A researcher conducts a **meta-analysis** combining published results from 35 sleep-deprivation experiments run by other laboratories over the past two decades. What is a major **limitation** of relying on this **secondary data**?",
        options: [
          "Secondary datasets are always too small to identify broad patterns across populations",
          "Meta-analyses can only combine qualitative interview transcripts and never numerical scores",
          "Secondary data always takes longer and costs far more to collect than primary lab trials",
          "Original studies may have used inconsistent definitions or weaker controls that do not exactly match the new aim",
        ],
        answerIndex: 3,
        explanation:
          "Secondary data (such as hospital archives or a meta-analysis of published studies) is fast, cheap, and large-scale, but the researcher had no control over how the original teams operationalised variables or controlled confounds, so data quality may not precisely match the new aim. A common student trap is thinking secondary data is slower or smaller than primary data, when speed and scale are actually its main strengths.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Remember the trade-off for secondary data: fast and large-scale, BUT collected by someone else!",
          "What problem arises when you did not design the original operationalisations or controls yourself?",
        ],
        strategy: "Secondary data weakness = mismatched definitions / variable quality",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q17",
        question:
          "Ten Year 11 students record how many hours they slept the night before a psychology mock exam: **5, 6, 6, 6, 7, 8, 8, 8, 9, 10**. What is the correct description of the **mode** of this dataset?",
        options: [
          "The mode is 7.3 hours because all ten values average out to 7.3",
          "The dataset is bimodal with modes of 6 hours and 8 hours because both tie for the highest frequency",
          "There is no mode because two different numbers appear the same number of times",
          "The mode is 7.5 hours because 7 and 8 lie in the exact middle of the ordered list",
        ],
        answerIndex: 1,
        explanation:
          "Both `6` and `8` occur three times (more than any other value), so the dataset is **bimodal** with two modes: **6 hours and 8 hours**. Common traps include calculating the mean (`7.3`), finding the median (`7.5`), or wrongly assuming a tie means there is 'no mode' (a dataset has no mode only when every score appears equally often, such as once each).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Count how many times each sleep duration appears in the list.",
          "When two values tie for the highest frequency, remember the term 'bimodal'!",
        ],
        strategy: "Two values tying for highest frequency = bimodal",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q18",
        question:
          "Eleven children complete a word-naming speed test and score (in seconds): **6, 7, 7, 8, 8, 8, 9, 9, 9, 10, 29** (one child stopped to tie a shoelace). Why does reporting only the **range (23 s)** give a misleading view of dispersion here?",
        options: [
          "Because the range cannot mathematically be calculated whenever the sample size is an odd number",
          "Because the range averages every single score together, hiding the exact value of the shoelace outlier",
          "Because the range uses only the highest and lowest scores, so one extreme outlier inflates the spread of an otherwise tight cluster",
          "Because a range of 23 seconds proves the dataset is nominal categorical data rather than continuous timing data",
        ],
        answerIndex: 2,
        explanation:
          "Because `Range = Highest − Lowest` (`29 − 6 = 23 s`), it depends exclusively on the two extreme values; one anomalous score (`29 s`) massively inflates the range even though ten of the eleven children clustered tightly between 6 s and 10 s. A frequent trap is confusing the range with the mean by claiming the range uses every score in the dataset.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Look at the first ten children's scores (`6` to `10` s) versus the eleventh child (`29` s).",
          "How many scores from the list are actually used in the formula Highest − Lowest?",
        ],
        strategy: "Range uses only the two extremes → vulnerable to outliers",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q19",
        question:
          "A student plots 25 participants' age (years) on the x-axis against reaction time (ms) on the y-axis on a **scattergraph**, then connects every adjacent dot from left to right with a jagged zig-zag line. Why is this graphing error wrong?",
        options: [
          "Scattergraphs plot individual co-variable pairs and should use a single straight line of best fit if a clear trend exists, never dot-to-dot lines",
          "Scattergraphs must be drawn as touching vertical bars with no gaps rather than individual coordinate points",
          "Scattergraphs require putting discrete named categories on the x-axis with equal gaps left between each participant",
          "Scattergraphs should plot only the overall group mean as one single dot so individual participant variation is removed",
        ],
        answerIndex: 0,
        explanation:
          "On a correlation scattergraph, each point represents one participant's pair of co-variable scores, and any overall trend is summarised by a single straight **line of best fit** — never by joining dots dot-to-dot. Students often confuse scattergraph rules with histogram touching bars or bar-chart category gaps.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Remember how a scattergraph summarises the trend across plotted co-variable dots.",
          "Should you trace zig-zags through every person's dot, or draw one smooth trend line?",
        ],
        strategy: "Scattergraphs use a line of best fit, never dot-to-dot",
      },
      {
        kind: "mcq",
        id: "research-methods-m3-q20",
        question:
          "When evaluating quantitative rating scales (1–5) against qualitative diary entries in a dream-anxiety study, what does a CIE 0266 examiner mean by saying **quantitative data** can be **reductionist**?",
        options: [
          "Quantitative data always requires a smaller sample size than qualitative case studies, reducing population validity",
          "Quantitative scores are too subjective to graph cleanly on bar charts or summarise using central tendency statistics",
          "Quantitative data automatically breaches confidentiality because numerical totals identify participants by name",
          "Boiling complex thoughts, emotions, and personal reasons down to bare numbers strips away rich human meaning and context",
        ],
        answerIndex: 3,
        explanation:
          "Quantitative data is objective, reliable, and quick to compare statistically, yet it is **reductionist** because condensing rich feelings and individual explanations into single numbers strips away depth and personal context. A common trap is claiming quantitative data is subjective or hard to graph — those are actually limitations of qualitative data.",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Think about the root word 'reduce': what gets lost when an entire scary dream is reduced to a single rating of '4'?",
          "Contrast what quantitative numbers gain (objectivity) with what they lose (personal meaning).",
        ],
        strategy: "Reductionism = losing rich meaning and context in bare numbers",
      },
    ],
  },
  {
    id: "research-methods-m4",
    title: "MCQ Paper 4 — Experimental Control, Variables & Sampling Applications",
    questions: [
      {
        kind: "mcq",
        id: "research-methods-m4-q01",
        question:
          "In a hazard-perception study, Group 1 watches a 3-minute driving clip on a **15-inch laptop screen** from 60 cm away while Group 2 watches the same clip on a **5-inch smartphone screen** from 60 cm away; both press a button whenever a cyclist appears. What is the **operationalised Independent Variable (IV)**?",
        options: [
          "The number of cyclists accurately detected by button press during the 3-minute clip",
          "The constant viewing distance of 60 cm maintained for every participant in the booth",
          "Viewing the 3-minute driving clip on a 15-inch laptop screen versus a 5-inch smartphone screen",
          "Visual attention and general hazard awareness among teenage and adult road users",
        ],
        answerIndex: 2,
        explanation:
          "The IV is the factor deliberately manipulated between conditions in exact units — screen size (15-inch laptop screen vs 5-inch smartphone screen). Students commonly confuse the IV with the measured DV (number of cyclists detected) or with a standardised situational control (the fixed 60 cm viewing distance).",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: ["Ask which exact factor the researcher deliberately changed between Group 1 and Group 2."],
        strategy: "IV = what differs by design between conditions",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q02",
        question:
          "A school psychologist wants to operationalise **'stress'** as a measurable Dependent Variable immediately before a timed maths quiz. Which measure is properly **operationalised** for CIE 0266?",
        options: [
          "Self-rated stress score on a scale from 1 (calm) to 10 (extremely anxious) completed 2 minutes before the quiz",
          "Whether the student appears generally nervous or worried while walking into the classroom",
          "How stressed the student feels overall about school exams during the academic term",
          "The general level of mental pressure caused by taking a difficult classroom assessment",
        ],
        answerIndex: 0,
        explanation:
          "Operationalisation defines a fuzzy concept like stress in exact, measurable, replicable units — such as a self-rated numerical scale from 1 (calm) to 10 (extremely anxious) recorded at a specified time. A common student trap is choosing vague everyday descriptions like 'appears nervous' or 'feels stressed overall', which cannot be measured consistently or replicated.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Check which wording gives exact numerical units that another researcher could replicate identically.",
          "Eliminate fuzzy everyday phrases like 'appears nervous' or 'general mental pressure'.",
        ],
        strategy: "Look for exact measurable units and clear timing",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q03",
        question:
          "A student writes: *'Listening to classical music will prove that students have higher intelligence than listening to silence.'* Aside from failing to operationalise variables, what major scientific error appears in this hypothesis?",
        options: [
          "It uses independent groups instead of a repeated measures counterbalanced sequence",
          "It names two separate conditions rather than testing a single baseline group alone",
          "It predicts a directional outcome rather than predicting that any difference is due to chance",
          "It claims the experiment will 'prove' an abstract trait instead of predicting an observable DV difference",
        ],
        answerIndex: 3,
        explanation:
          "Scientific psychology relies on falsifiability and tests observable predictions — hypotheses should never claim an experiment 'will prove' or 'will cause' a vague concept, but instead state the predicted difference in an operationalised DV. A common trap is thinking directional predictions are forbidden, when directional hypotheses are completely valid whenever prior theory supports them.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Spot the scientifically forbidden word claiming absolute certainty rather than testable evidence.",
          "Remember that hypotheses predict observable differences in the DV, never absolute 'proof'.",
        ],
        strategy: "Never write 'will prove' in a scientific hypothesis",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q04",
        question:
          "During a word-fluency experiment, the researcher unconsciously smiles warmly and leans forward whenever participants in the 'encouraged' condition speak, yet keeps a flat, unsmiling expression for the 'neutral' group. Which threat to internal validity is occurring?",
        options: [
          "Participant order effects caused by fatigue during the second fluency trial",
          "Investigator (experimenter) effects biasing participant performance via unconscious cues",
          "Volunteer sampling bias caused by self-selecting unusually confident speakers",
          "Acquiescence bias caused by respondents ticking positive items automatically",
        ],
        answerIndex: 1,
        explanation:
          "**Investigator (experimenter) effects** happen when a researcher's unconscious cues — such as tone of voice, smiling, body language, or leading prompts — systematically influence how participants perform or how scores are recorded. A common student trap is blaming participant-side factors like order effects or acquiescence bias when the bias clearly originates from the researcher's behaviour.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Who is accidentally creating the biased cues here — the participant or the researcher?",
          "Smiling warmly for one condition only is a classic unconscious researcher cue.",
        ],
        strategy: "Unconscious researcher cues = investigator effects",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q05",
        question:
          "In a herbal-lozenge attention trial, participants do not know whether they sucked a rosemary lozenge or a matching sugar placebo (single-blind), **but** the researcher handing out the lozenges knows who received rosemary and grades their timed puzzles. Which bias remains **uncontrolled**?",
        options: [
          "Investigator effects from the researcher's unconscious tone, prompts, or biased scoring",
          "Participant demand characteristics triggered by tasting an obvious rosemary label",
          "Order effects arising from each participant completing both lozenge conditions twice",
          "Population validity flaws caused by drawing names from a stratified sampling frame",
        ],
        answerIndex: 0,
        explanation:
          "A single-blind procedure keeps participants unaware of their condition (curbing demand characteristics), yet leaves **investigator effects** uncontrolled whenever the researcher interacting with participants or scoring tests knows who received the active treatment. Students often assume single-blind blocks all experimental bias, forgetting that only a double-blind procedure blocks both demand characteristics and investigator effects.",
        difficulty: "core",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Compare who is blind in single-blind vs double-blind procedures.",
          "Because the researcher still knows who got rosemary, whose bias can still leak into the trial?",
        ],
        strategy: "Single-blind leaves investigator effects open",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q06",
        question:
          "Why is a **double-blind procedure** practically **impossible** in a sleep-laboratory experiment comparing participants who sleep for **4 hours** against participants who sleep for **8 hours**?",
        options: [
          "Because sleep-deprivation studies must always be classified as correlations with no manipulated IV",
          "Because independent measures designs can never use standardisation or third-party coding",
          "Because both participants and sleep-lab staff inevitably know how many hours were spent asleep",
          "Because blinding procedures are ethically banned whenever adult volunteers spend a night in a lab",
        ],
        answerIndex: 2,
        explanation:
          "Double-blind works when conditions can be disguised identically (such as caffeine vs decaf capsules coded by a third party), but neither participants nor researchers running an overnight sleep lab can stay unaware of whether someone slept 4 hours or 8 hours. A common student trap is thinking double-blind is legally banned in sleep labs rather than physically impossible when the IV cannot be hidden.",
        difficulty: "challenge",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Compare disguising two identical pills versus disguising 4 hours vs 8 hours of overnight sleep!",
          "Can you keep a participant awake for 4 extra hours without them noticing?",
        ],
        strategy: "Blinding requires conditions that can be convincingly disguised",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q07",
        question:
          "Which group contains **ONLY participant extraneous variables** (with zero situational variables included)?",
        options: [
          "Room temperature, lighting brightness, unclear instructions, and hallway noise",
          "Prior vocabulary knowledge, time of day, monitor glare, and background chatter",
          "Baseline eyesight, room seating layout, individual IQ, and test time limit",
          "Individual IQ, visual acuity, prior subject knowledge, and personal fatigue level",
        ],
        answerIndex: 3,
        explanation:
          "**Participant variables** are pre-existing individual differences inside the people taking part (such as IQ, eyesight, prior knowledge, and personal fatigue), whereas room temperature, lighting, noise, instructions, and time of day are **situational variables**. Students frequently lose marks by mixing one environmental factor like time of day or lighting into a list of participant variables.",
        difficulty: "warmup",
        guideRef: "variables-hypotheses-controls",
        hints: ["Check every single item in each list: reject any list containing room or procedural conditions!"],
        strategy: "Participant = inside the person; Situational = in the room/procedure",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q08",
        question:
          "A psychologist stages a dropped-envelope trial on a busy high street, manipulating whether the confederate wears a neat suit or torn jeans, and tallies how many passers-by pick up the envelope. What are two classic **limitations** of this **field experiment**?",
        options: [
          "Low ecological validity due to artificial lab cubicles, plus severe participant practice effects",
          "Less control over extraneous situational variables like weather or crowds, plus lack of informed consent",
          "Inability to manipulate an Independent Variable, plus complete absence of quantitative data",
          "High risk of researcher fatigue from pre-testing twins, plus reliance on secondary archive statistics",
        ],
        answerIndex: 1,
        explanation:
          "Field experiments boost ecological validity and natural behaviour in real-world settings, yet trade away tight control over unpredictable situational variables (weather, passing crowds, street noise) and raise ethical concerns over lack of informed consent. A common student trap is claiming field experiments have low ecological validity or do not manipulate an IV — those describe lab experiments and natural experiments respectively.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Recall the trade-off of moving an experiment onto a real high street.",
          "Think of one methodological weakness (control) and one ethical weakness (consent).",
        ],
        strategy: "Field experiment drawbacks = less situational control + consent issues",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q09",
        question:
          "Psychologists compare reading comprehension scores of children in a remote island community **before** and **after** television broadcasting arrives for the first time. Why can they **NOT** be certain that television alone caused any score change?",
        options: [
          "Because naturalistic studies cannot calculate mean scores or plot bar charts across time periods",
          "Because before-and-after studies always require double-blind third-party coding to measure reading",
          "Because testing children in their real local schools eliminates all ecological validity from the study",
          "Because the IV varied naturally with no random allocation, leaving confounding variables uncontrolled",
        ],
        answerIndex: 3,
        explanation:
          "In a **natural/quasi experiment** (such as comparing communities before and after TV arrives), the researcher neither manipulates the IV nor randomly allocates participants to conditions — so confounding changes over time or participant differences mean cause and effect cannot be established with certainty. Students often mistakenly think the lack of lab setting alone stops mean comparisons, when the real issue is absence of manipulation and random allocation.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Did the researchers randomly assign half the island children to receive television and half not to?",
          "Without random allocation or full control over simultaneous changes, what threatens cause-and-effect claims?",
        ],
        strategy: "Natural experiment = no random allocation → uncertain causation",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q10",
        question:
          "Dr Nair wants **30 scores in Condition A** and **30 scores in Condition B**. How many total participants are needed in an **independent measures design** compared with a **repeated measures design**, and what key bias affects independent measures?",
        options: [
          "60 participants instead of 30; individual participant variables may differ between the two groups",
          "30 participants instead of 60; order effects such as practice and boredom skew the second condition",
          "60 participants instead of 30; seeing both conditions makes participants guess the aim easily",
          "30 participants instead of 60; pre-testing twin pairs is slow and drops both partners on attrition",
        ],
        answerIndex: 0,
        explanation:
          "Independent measures uses different participants in each condition, requiring twice as many participants (60 vs 30) and risking **participant variables** (e.g. one group happening by chance to have sharper memory) confounding the DV. A common trap is attaching order effects or seeing both conditions to independent measures — those are limitations of repeated measures.",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["Different people in Group A and Group B means 30 + 30 = 60 participants — and what differs between two separate groups?"],
        strategy: "Independent measures = 2× sample size + participant variable risk",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q11",
        question:
          "After recruiting 50 volunteers for a concentration experiment, a psychologist uses a random number generator to assign 25 volunteers to the Quiet room and 25 to the Café-Noise room. What does this **random allocation** achieve?",
        options: [
          "It guarantees the 50 volunteers represent every age and cultural group across the entire nation",
          "It removes the need to standardise room lighting, printed instructions, or test time limits",
          "It distributes individual participant variables fairly across conditions by chance, improving internal validity",
          "It balances practice and fatigue effects across trials by making every volunteer complete both rooms",
        ],
        answerIndex: 2,
        explanation:
          "**Random allocation** uses chance to split already-recruited participants into experimental conditions so individual differences (IQ, age, alertness) spread evenly across groups rather than clustering systematically in one condition, strengthening internal validity. Students routinely fall for the trap of confusing random allocation with random sampling (representing the national population) or counterbalancing (repeated measures).",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Notice the 50 volunteers are ALREADY recruited — now they are being split into Quiet vs Café-Noise.",
          "Does splitting an existing sample into two groups fix population generalisability or balance participant variables?",
        ],
        strategy: "Random allocation balances participant variables across conditions",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q12",
        question:
          "Why might a psychologist choose a **matched pairs design** (pre-testing and pairing participants on baseline reaction speed) instead of an **independent measures design** when comparing two dashboard warning alarms?",
        options: [
          "Matched pairs needs only half as many participants and requires zero extra pre-testing time",
          "Matched pairs reduces participant-variable differences between conditions while still avoiding order effects",
          "Matched pairs makes participants 100% identical on every cognitive, emotional, and physical trait",
          "Matched pairs lets every participant hear both warning alarms sequentially to control demand characteristics",
        ],
        answerIndex: 1,
        explanation:
          "A matched pairs design keeps different participants in each condition (eliminating order effects like practice or fatigue) while pre-testing and pairing on a DV-relevant variable to substantially reduce participant-variable confounds. A common student trap is overstating that matching makes two people 100% identical — matching is never perfect and pre-testing is time-consuming.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Compare matched pairs against independent measures on BOTH order effects and participant variables.",
          "Watch out for extreme words like '100% identical' or 'zero extra time'!",
        ],
        strategy: "Matched pairs = no order effects + reduced participant variables",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q13",
        question:
          "In a repeated measures recall experiment, mental fatigue lowers every participant's second test score by exactly **4 words**. Under **ABBA counterbalancing** (20 participants complete A→B; 20 complete B→A), how does fatigue affect the comparison between Condition A's mean and Condition B's mean?",
        options: [
          "Fatigue still occurs on Trial 2, lowering Condition A's mean and Condition B's mean equally by 2 words each so the bias cancels out",
          "Fatigue is completely prevented from happening on Trial 2, so every participant scores 4 words higher in both conditions",
          "Fatigue lowers only Condition B's mean by 4 words while leaving Condition A's mean completely unaffected",
          "Fatigue doubles to an 8-word drop in Condition A because half the sample starts in reverse order",
        ],
        answerIndex: 0,
        explanation:
          "Counterbalancing never stops fatigue from happening: 20 people lose 4 words on Condition B (lowering B's 40-person mean by 2 words) and 20 people lose 4 words on Condition A (lowering A's 40-person mean by 2 words), cancelling out the unfair advantage between means. The classic CIE 0266 trap is claiming counterbalancing 'stops' or 'prevents' order effects from occurring.",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Check the algebra: half of Condition A's scores are Trial 2 (−4) and half are Trial 1 (0) — what is the average drop on Condition A?",
          "Now compute the exact same average drop for Condition B!",
        ],
        strategy: "Counterbalancing distributes order bias equally across both means",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q14",
        question:
          "A researcher aims to generalise findings about bedtime smartphone routines to **all 15-year-old secondary pupils in Malaysia**, and collects questionnaires from 120 pupils across three schools in Kuala Lumpur. What is the **target population**?",
        options: [
          "The 120 pupils who completed the questionnaire across the three Kuala Lumpur schools",
          "Every teenager and adult who owns a smartphone anywhere in Southeast Asia",
          "Only the students in the three Kuala Lumpur schools who sleep fewer than six hours",
          "All 15-year-old secondary pupils in Malaysia to whom the researcher wants to generalise",
        ],
        answerIndex: 3,
        explanation:
          "The **target population** is the entire defined group of individuals to whom a researcher intends to generalise their findings (all 15-year-old secondary pupils in Malaysia), whereas the 120 Kuala Lumpur pupils form the **sample**. Students frequently mix up the target population with the smaller sample actually tested.",
        difficulty: "warmup",
        guideRef: "experiments-designs-sampling",
        hints: ["Target population = the whole intended group; Sample = the smaller subset actually tested."],
        strategy: "Separate target population (whole group) from sample (tested subset)",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q15",
        question:
          "A psychologist uses a random number generator to pick **12 students** from a complete register of 600 secondary pupils. Even though this is true **random sampling**, what are two realistic limitations?",
        options: [
          "Random selection gives the researcher biased personal choice over which friendly pupils to approach",
          "A small random draw can still be unrepresentative by chance, and selected pupils may refuse to join",
          "Random sampling prevents pupils from exercising their ethical right to withdraw once chosen",
          "Random sampling guarantees proportional representation of every subgroup automatically even at N = 12",
        ],
        answerIndex: 1,
        explanation:
          "Random sampling eliminates researcher choice bias, yet with a small draw (N = 12) pure chance can still produce an unrepresentative freak sample (e.g. 10 boys and 2 girls), and individuals drawn from the register still have the right to refuse participation. A common trap is confusing random sampling with stratified sampling by claiming random draws automatically guarantee exact subgroup proportions.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Think about flipping a fair coin 12 times: can it still land heads 10 times just by luck?",
          "And if a pupil's number is drawn, can you force them to participate?",
        ],
        strategy: "Random sampling limitations = chance freak sample + refusals",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q16",
        question:
          "A nutrition psychologist posts an advert on a university social-media page inviting students to join a study on morning breakfast focus and tests the first 40 who email back. Why does **volunteer bias** weaken population validity here?",
        options: [
          "Because the researcher personally walked up to friends in a canteen and avoided strangers",
          "Because the sampling frame was sorted alphabetically, causing a hidden periodic list pattern",
          "Because self-selecting volunteers tend to be more curious, cooperative, or have more spare time than non-volunteers",
          "Because participants who reply to posters are mathematically prevented from being randomly allocated to conditions",
        ],
        answerIndex: 2,
        explanation:
          "Volunteer (self-selecting) sampling attracts a distinct personality profile — people who are more eager, inquisitive, conscientious, or have extra free time — creating **volunteer bias** that lowers population validity when generalising to less motivated or busier students. A common student trap is blaming researcher face-to-face choice, which is a flaw of opportunity sampling rather than volunteer sampling.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Who actually bothers to email a researcher after seeing a poster or social-media advert?",
          "Compare volunteer bias (self-selection traits) against opportunity sampling bias (researcher convenience).",
        ],
        strategy: "Volunteer bias = unusually eager/cooperative self-selectors",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q17",
        question:
          "A sports centre has **250 members**: `100 swimmers`, `90 runners`, and `60 cyclists`. For a **stratified sample of 50 members**, how many **runners** and how many **cyclists** should be randomly selected?",
        options: [
          "20 runners and 15 cyclists",
          "18 runners and 12 cyclists",
          "17 runners and 17 cyclists",
          "9 runners and 6 cyclists",
        ],
        answerIndex: 1,
        explanation:
          "Runners make up `90 ÷ 250 = 0.36` (36%) of the target population, so `0.36 × 50 = 18` runners. Cyclists make up `60 ÷ 250 = 0.24` (24%), so `0.24 × 50 = 12` cyclists (leaving `20` swimmers; `20 + 18 + 12 = 50`). A common trap is dividing 50 equally across the three strata (`17` each) or dividing 90 and 60 by 10 instead of finding exact population proportions.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Calculate each stratum's fraction out of 250 first (`90/250` and `60/250`).",
          "Notice that 50 is exactly one-fifth of 250 — divide each subgroup size by 5!",
        ],
        strategy: "(Stratum ÷ Total) × Sample size",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q18",
        question:
          "After accurately calculating that a stratified sample of 40 college students requires **24 Arts** and **16 Science** students, a researcher grabs the first 24 Arts friends she meets in the library and 16 Science friends from her café table. Why is this **NO LONGER** valid stratified sampling?",
        options: [
          "Because 24 plus 16 equals 40, which is too small to calculate percentages or condition means",
          "Because true stratified sampling requires equal numbers (20 Arts and 20 Science) in every subgroup",
          "Because Arts and Science students cannot ethically be tested inside the same experimental design",
          "Because true stratified sampling requires random selection within each stratum, not opportunity sampling of friends",
        ],
        answerIndex: 3,
        explanation:
          "Stratified sampling has two mandatory steps: (1) calculate exact subgroup proportions matching the target population, AND (2) **randomly select** participants from a complete list inside each stratum. Approaching friends in a library or café collapses the second step into biased **opportunity sampling**. Students often mistakenly think calculating the right subgroup counts alone completes stratified sampling.",
        difficulty: "core",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Check BOTH halves of the stratified sampling definition: proportional counts + HOW individuals are picked from each subgroup.",
          "What sampling method did the researcher actually use inside the Arts and Science strata?",
        ],
        strategy: "Stratified = proportional counts + random selection inside each stratum",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q19",
        question:
          "In a revision-method study, participants in **both** the Mind-Map group and the Summary group score only `0` or `1` out of 30 because obscure Latin botanical words were flashed for just 0.2 seconds each. What measurement flaw occurred, and how could it have been avoided?",
        options: [
          "A floor effect masked any genuine IV difference; running a pilot study beforehand would have spotted the excessive difficulty",
          "A ceiling effect artificially doubled the gap between groups; using a double-blind procedure would have lowered scores",
          "Inter-observer unreliability distorted the recall tally; using event sampling would have fixed the timing",
          "Volunteer bias lowered recall in both groups; switching to systematic sampling would have made the Latin words easier",
        ],
        answerIndex: 0,
        explanation:
          "A **floor effect** happens when a task is so difficult that nearly everyone clusters near 0%, making it impossible to detect whether one IV condition actually outperforms the other — a flaw easily caught by running a small **pilot study** beforehand so exposure times can be calibrated. Students often confuse floor effects (clustering near 0%) with ceiling effects (clustering near 100%).",
        difficulty: "challenge",
        guideRef: "variables-hypotheses-controls",
        hints: [
          "Contrast everyone hitting the roof (100% = ceiling) versus everyone hitting the bottom (0% = floor).",
          "Which small trial run before the main study catches tasks that are way too hard or too easy?",
        ],
        strategy: "Everyone near 0% = floor effect → fix via pilot study",
      },
      {
        kind: "mcq",
        id: "research-methods-m4-q20",
        question:
          "Cognitive researchers test 20 right-handed adults and 20 left-handed adults inside a soundproofed university laboratory using standardised 100 ms visual flashes. Why is this **STILL** classified as a **natural/quasi experiment** rather than a true laboratory experiment?",
        options: [
          "Because visual reaction times measured in milliseconds are continuous co-variables in a correlation",
          "Because testing 40 adults in a university building always lacks ecological validity and standardisation",
          "Because handedness is a pre-existing participant trait that the researcher cannot manipulate or randomly allocate",
          "Because true laboratory experiments can only be conducted using repeated measures ABBA counterbalancing",
        ],
        answerIndex: 2,
        explanation:
          "Even when conducted inside a tightly standardised laboratory room, a study is a **natural/quasi experiment** whenever the IV (such as handedness, age, or brain injury) varies naturally and cannot be manipulated or randomly allocated by the researcher. A classic student trap is seeing the word 'laboratory' and automatically calling the method a laboratory experiment without checking who controlled the IV.",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Ignore the room for a second and ask: did the researcher CREATE who was left-handed or right-handed?",
          "Recall the guide table: a natural/quasi experiment can occur in a controlled OR real-world setting!",
        ],
        strategy: "Pre-existing IV (even inside a lab!) = natural/quasi experiment",
      },
    ],
  },
  {
    id: "research-methods-m5",
    title: "MCQ Paper 5 — Self-Reports, Observations, Correlations & Ethics",
    questions: [
      {
        kind: "mcq",
        id: "research-methods-m5-q01",
        question:
          "Which questionnaire item on teenage sleep habits is most seriously flawed because it acts as a **leading question**?",
        options: [
          "How many hours of sleep did you get last night to the nearest half hour?",
          "Don't you agree that irresponsible late-night phone scrolling ruins teenagers' sleep quality?",
          "On a scale from 1 (Very rested) to 5 (Exhausted), how did you feel waking up today?",
          "Describe your typical routine during the thirty minutes before going to sleep.",
        ],
        answerIndex: 1,
        explanation:
          "A **leading question** uses loaded, judgemental phrasing ('Don't you agree that irresponsible… ruins…') that nudges respondents toward one expected answer, undermining validity. Students sometimes mistake closed rating scales or open questions for leading questions, even though neutral wording on either format avoids pushing a particular viewpoint.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["Spot the question that uses loaded emotional phrasing to push the respondent into agreeing."],
        strategy: "Loaded phrases like 'Don't you agree…' = leading question",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q02",
        question:
          "A workplace psychologist sends 150 employees a questionnaire containing only open questions such as *'Explain in detail what keeps you motivated at work.'* What is a key **limitation** of relying solely on **open questions** with a large sample?",
        options: [
          "Respondents are forced into oversimplified Yes/No boxes that prevent unexpected insights",
          "Open questions can only be administered face-to-face and cannot be answered in writing",
          "Open questions produce quantitative scores that distort averages when outliers are present",
          "Detailed written replies are slow to analyse numerically and vulnerable to researcher interpretation bias",
        ],
        answerIndex: 3,
        explanation:
          "Open questions yield rich qualitative insights, but with 150 respondents the varied prose answers are time-consuming to summarise numerically and open to subjective researcher interpretation bias. A common trap is assigning the limitation of **closed** questions ('forced into oversimplified boxes') to open questions instead.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Imagine reading and comparing 150 separate essays about workplace motivation!",
          "Separate the drawbacks of open questions (hard to quantify, subjective coding) from closed questions (lacks depth).",
        ],
        strategy: "Open questions = rich qualitative validity, hard/subjective to analyse",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q03",
        question:
          "During a **structured interview** on school transitions, a student briefly mentions feeling isolated at lunchtime, yet the interviewer sticks rigidly to the script and immediately reads Question 6 about homework. Which limitation of **structured interviews** is shown?",
        options: [
          "Inability to ask flexible follow-up probes prevents exploring unexpected, meaningful insights",
          "Low test-retest reliability because every interviewee receives completely different questions",
          "High risk of participant attrition because structured interviews must be longitudinal over years",
          "Absence of standardisation makes comparing responses across interviewees virtually impossible",
        ],
        answerIndex: 0,
        explanation:
          "Structured interviews use fixed, pre-set questions in the exact same order — maximising reliability and comparability, **but** sacrificing flexibility so interviewers cannot probe interesting new leads that emerge mid-conversation. Students frequently confuse structured with unstructured interviews and falsely claim structured interviews have low reliability or lack standardisation.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Structured interviews gain high reliability from a rigid script — what do they lose in exchange?",
          "Notice that the interviewer missed a crucial clue about lunchtime isolation.",
        ],
        strategy: "Structured trade-off: high reliability vs no probing flexibility",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q04",
        question:
          "In an **unstructured interview** about helping strangers, the interviewer subtly frowns whenever a respondent admits walking past someone in need and nods warmly whenever they mention donating money. How does this **interviewer bias** affect the research?",
        options: [
          "It improves inter-observer reliability by standardising emotional warmth across all interviewees",
          "It converts an unstructured qualitative conversation into a controlled laboratory experiment",
          "It distorts what respondents feel safe admitting, lowering both reliability and validity of the self-reports",
          "It eliminates social desirability bias by encouraging interviewees to share completely honest flaws",
        ],
        answerIndex: 2,
        explanation:
          "Unstructured interviews are highly vulnerable to **interviewer bias**: subtle non-verbal approval or disapproval pushes interviewees toward socially desirable stories and away from honest disclosures, damaging both consistency across interviews (reliability) and accuracy (validity). A common trap is assuming friendly nodding reduces social desirability when selective warmth actually intensifies it.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Think about how an interviewee reacts when the interviewer frowns at honesty and smiles at generosity!",
          "Does selective approval make answers more truthful or more biased?",
        ],
        strategy: "Interviewer bias distorts disclosure → lowers validity & reliability",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q05",
        question:
          "In Ainsworth's Strange Situation, mothers who have agreed to take part interact with their infants inside a specially arranged laboratory playroom while trained observers record attachment behaviours silently from behind a one-way mirror. How is this observation classified on **setting** and **awareness**?",
        options: [
          "Naturalistic, overt observation",
          "Naturalistic, covert observation",
          "Controlled, overt observation",
          "Controlled, covert observation",
        ],
        answerIndex: 2,
        explanation:
          "A structured playroom set up by researchers is a **controlled** observation (replicable, though less natural than home). Because the mothers agreed to take part and knew they were being observed, it is **overt**. The one-way mirror only reduces how intrusive the observers are. Students commonly misclassify it as covert because the observers are hidden, or as naturalistic because toys are present.",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["Check two dimensions: structured lab room (controlled vs naturalistic), and whether the people being watched KNOW they are being observed (overt vs covert). A hidden observer is not the same as a covert observation."],
        strategy: "Structured playroom = controlled; consenting participants = overt",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q06",
        question:
          "Two observers sit visibly at the back of a Year 7 classroom holding clipboards and announce they are tallying polite teamwork; for the next 40 minutes, pupils behave far more politely than usual. Which limitation of **overt observation** occurred?",
        options: [
          "Violation of privacy because pupils were watched secretly without any awareness",
          "Reactivity / socially desirable acting triggered because participants know they are being watched",
          "Loss of objectivity because the observers joined the pupils' group projects as teammates",
          "Ceiling effect caused by using fixed 30-second time intervals on a playground checklist",
        ],
        answerIndex: 1,
        explanation:
          "Overt observation is ethically transparent, **but** knowing an observer is actively watching triggers socially desirable behaviour and reactivity (the Hawthorne effect), lowering the validity of the recorded actions. A common student trap is citing privacy breaches — privacy issues belong to **covert** observation, whereas reactivity belongs to **overt** observation.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "The pupils KNOW observers are watching them tally politeness — how does that change their natural behaviour?",
          "Contrast overt observation's drawback (acting politely for watchers) with covert observation's drawback (ethics/privacy).",
        ],
        strategy: "Overt observation weakness = socially desirable acting (reactivity)",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q07",
        question:
          "A single observer attempts to use **event sampling** to tally every smile, shared toy, and spoken compliment among 25 energetic nursery children simultaneously, quickly falling behind and missing half the actions. Why would **time sampling** solve this practical problem?",
        options: [
          "Recording behaviour only at fixed intervals (e.g. every 30 seconds) makes fast, busy settings manageable to tally",
          "Time sampling guarantees that zero brief or infrequent behaviours can ever be missed during the session",
          "Time sampling eliminates the need to write operationalised behavioural categories before observing",
          "Time sampling converts a busy nursery observation automatically into a controlled laboratory experiment",
        ],
        answerIndex: 0,
        explanation:
          "When behaviour is rapid and overlapping in a busy setting, **time sampling** (recording what is happening only at fixed clock intervals, e.g. every 30 seconds) keeps data recording manageable — though its own trade-off is missing behaviours occurring between intervals. Students often fall for the trap of thinking time sampling misses nothing, when catching every single occurrence is actually the strength of event sampling.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Why did event sampling overwhelm the single observer in a room of 25 busy children?",
          "How does checking the tally sheet only on fixed 30-second beats help manage overload?",
        ],
        strategy: "Busy overlapping behaviours → Time sampling makes recording manageable",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q08",
        question:
          "An observer watches a quiet university library for two hours to record how often students whisper to borrow a spare charger from a stranger — a rare act occurring roughly three times per hour. Why is **event sampling** much better than 5-minute **time sampling** here?",
        options: [
          "Because event sampling prevents students in the library from realising they are being observed",
          "Because 5-minute time sampling can only record qualitative interview quotes rather than tally counts",
          "Because event sampling records every infrequent act whenever it happens, whereas 5-minute intervals would likely miss it",
          "Because event sampling automatically establishes inter-observer reliability above +0.80 with one observer",
        ],
        answerIndex: 2,
        explanation:
          "**Event sampling** is ideal for **infrequent**, discrete behaviours because the observer counts every single occurrence throughout the two hours, whereas checking only once every 5 minutes in time sampling would almost certainly miss brief charger requests happening between ticks. A common trap is thinking time sampling is always superior simply because it follows a regular clock schedule.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Imagine a 10-second whispered request happening at minute 2:30 while a time-sampling observer only looks at minute 0:00 and 5:00!",
          "Which sampling method is specifically recommended for infrequent behaviours?",
        ],
        strategy: "Infrequent target behaviour → Event sampling",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q09",
        question:
          "Even though Milner et al.'s (1968) longitudinal case study focused on a single amnesic patient (**H.M.**, {{n = 1}}), why was this case study scientifically powerful for memory theory?",
        options: [
          "It achieved maximum population validity across every age and cultural group worldwide",
          "It falsified universal theories treating memory as one single store by showing intact STM with impaired LTM",
          "It used random allocation to assign H.M. into both surgical and non-surgical laboratory conditions",
          "It eliminated all reliance on qualitative observations by recording only a single reaction-time score",
        ],
        answerIndex: 1,
        explanation:
          "A classic strength of case studies is their power to **falsify** universal psychological theories: H.M. retained normal short-term digit span while unable to form new long-term memories, disproving any model claiming STM and LTM are one single system. A common student trap is thinking {{n = 1}} means a case study has zero scientific value, forgetting that a single clear counterexample can overturn a universal claim.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Recall what H.M.'s preserved STM and lost LTM consolidation proved about human memory stores.",
          "How many clear exceptions does it take to falsify a universal claim?",
        ],
        strategy: "Case study power = falsifying universal theories + studying rare cases",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q10",
        question:
          "Apart from low population generalisability ({{n = 1}}), what are **two other methodological limitations** of longitudinal **case studies**?",
        options: [
          "Inability to combine multiple methods (triangulation), plus forcing participants into closed Yes/No answers",
          "Mandatory manipulation of harmful brain injuries, plus excessive counterbalancing order effects",
          "Complete absence of real-world ecological detail, plus inability to study rare clinical conditions",
          "Reliance on potentially inaccurate retrospective memories, plus risk of subjective bias from researcher attachment",
        ],
        answerIndex: 3,
        explanation:
          "Because longitudinal case studies often follow one individual closely over years and reconstruct childhood history, they risk inaccurate **retrospective memories** and **subjective researcher bias** if the psychologist becomes emotionally attached to the participant. Students frequently fall for the trap of thinking case studies cannot triangulate methods — triangulation (combining interviews, tests, scans, and observations) is actually a signature strength of case studies.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Think about two human memory and emotional risks when studying one person over many years.",
          "Remember that triangulation and studying rare conditions are STRENGTHS, not limitations!",
        ],
        strategy: "Case study flaws: n=1 generalisability, retrospective recall, researcher attachment",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q11",
        question:
          "A scattergraph plots 35 teenagers' **shoe size (EU)** on the x-axis against their **vocabulary test score (out of 40)** on the y-axis. The plotted points form a completely random cloud with no upward or downward pattern. What does this show?",
        options: [
          "Zero (no) correlation — there is no systematic relationship between shoe size and vocabulary score",
          "A negative correlation — as shoe size increases, vocabulary test scores steadily decrease",
          "A weak positive correlation — larger shoe sizes directly cause slightly higher vocabulary scores",
          "An experimental null confound — the researcher forgot to leave gaps between histogram bars",
        ],
        answerIndex: 0,
        explanation:
          "Points scattered randomly like a cloud with no upward or downward slope indicate **zero (no) correlation** — the two co-variables have no systematic relationship. A classic student misconception is confusing **zero correlation** (no relationship) with a **negative correlation** (a genuine inverse relationship sloping downward).",
        difficulty: "warmup",
        guideRef: "non-experimental-methods",
        hints: ["Random cloud with no upward or downward slope = which type of correlation?"],
        strategy: "Random cloud = zero correlation (never call it negative!)",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q12",
        question:
          "A correlational survey finds a strong positive association between **daily hours of social-media scrolling** and **loneliness score (1–20)**. What does the **directionality problem** specifically mean here?",
        options: [
          "The scattergraph line slopes downward instead of upward, making the relationship negative",
          "Participants used closed rating scales rather than open interviews to report their scrolling",
          "It is unclear whether heavy social-media scrolling increases loneliness or whether lonely people scroll more",
          "The researcher failed to write a directional hypothesis before recruiting the survey sample",
        ],
        answerIndex: 2,
        explanation:
          "The **directionality problem** is one of two core reasons why correlation never proves causation: even if Co-variable X and Co-variable Y are strongly linked, we cannot determine whether X causes Y (scrolling increases loneliness) or Y causes X (already-lonely people turn to social media more often). Students often confuse the directionality problem with the slope sign of the correlation (positive vs negative).",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Ask: does X → Y, or could Y → X in reverse?",
          "Do not confuse 'directionality problem' (which variable causes which) with positive vs negative slope!",
        ],
        strategy: "Directionality problem = could X cause Y, or Y cause X?",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q13",
        question:
          "A survey discovers a strong positive correlation between **number of books in a child's home** and **child's reading comprehension score (out of 50)**. Which explanation best illustrates the **third-variable problem**?",
        options: [
          "Children who already read quickly may ask their parents to buy even more storybooks each month",
          "The researcher plotted book counts on the y-axis instead of on the horizontal x-axis",
          "Three different teachers graded the reading comprehension papers without checking inter-rater reliability",
          "An unmeasured factor such as family income or parental education could independently raise both book ownership and reading scores",
        ],
        answerIndex: 3,
        explanation:
          "The **third-variable problem** arises when an unmeasured external factor (such as household income or parental education) independently drives both Co-variable 1 and Co-variable 2, creating a strong association even if buying books alone did not cause higher reading scores. A common trap is picking reverse causation (fast readers asking for more books), which is the **directionality problem** rather than a third variable.",
        difficulty: "core",
        guideRef: "non-experimental-methods",
        hints: [
          "Look for an UNMEASURED outside factor (Z) that drives both home books (X) and reading score (Y).",
          "Distinguish third-variable (Z causes X and Y) from reverse directionality (Y causes X)!",
        ],
        strategy: "Third-variable problem = unmeasured Z independently drives both X and Y",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q14",
        question:
          "Dr Chen measures two naturally varying co-variables in 45 office workers — **daily minutes spent walking outdoors** and **evening mood score (1–10)** — with no prior prediction about whether the link is upward or downward. Which prediction is a properly operationalised **non-directional correlational hypothesis**?",
        options: [
          "Office workers who walk outdoors for 30 minutes will score significantly higher on evening mood (1–10) than those who stay indoors.",
          "There will be a significant correlation between daily minutes of outdoor walking and self-rated evening mood score from 1 to 10.",
          "There will be a significant positive correlation between daily minutes of outdoor walking and self-rated evening mood score from 1 to 10.",
          "There will be no significant correlation between outdoor exercise and general emotional happiness; any link is due to chance.",
        ],
        answerIndex: 1,
        explanation:
          "A **non-directional correlational hypothesis** predicts a 'correlation' (or 'relationship') between two operationalised continuous co-variables (daily minutes of outdoor walking AND evening mood score 1–10) without specifying positive or negative direction. Common student traps include writing an experimental 'difference' prediction, stating 'positive correlation' (which makes it directional), or writing a null hypothesis.",
        difficulty: "challenge",
        guideRef: "non-experimental-methods",
        hints: [
          "Check three boxes: (1) uses 'correlation/relationship' (NOT 'difference'), (2) does NOT say positive or negative, and (3) operationalises BOTH co-variables.",
          "Eliminate any option that predicts a direction ('positive') or predicts 'no correlation' (null)!",
        ],
        strategy: "Non-directional correlation = 'correlation between [Co-var 1] and [Co-var 2]'",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q15",
        question:
          "A university student signs up for a 45-minute visual-illusion experiment promising a $10 book voucher, feels uncomfortable after 15 minutes, and asks to stop. Under the **Right to Withdraw** guideline, what MUST the researcher do?",
        options: [
          "Require the student to finish at least 30 minutes so the statistical mean is not distorted",
          "Allow the student to leave immediately, but keep their partial data and cancel the $10 voucher",
          "Allow the student to leave immediately without penalty or losing the promised reward, and let them withdraw their data",
          "Ask the student's parents for written consent before permitting the adult student to exit the lab",
        ],
        answerIndex: 2,
        explanation:
          "Under **Right to Withdraw**, participants must be free to leave at any stage — and withdraw their data afterwards — without penalty, guilt, or forfeiture of a promised reward. A frequent student trap is thinking researchers may withhold the promised voucher or retain partial scores once a participant exits early.",
        difficulty: "warmup",
        guideRef: "ethics-reliability-validity",
        hints: ["Right to withdraw covers BOTH leaving without losing the promised reward AND withdrawing data afterwards."],
        strategy: "Right to withdraw = leave anytime + keep reward + withdraw data",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q16",
        question:
          "Before a laboratory memory study where disclosing the true hypothesis would trigger demand characteristics, actual participants sign a form agreeing to take part in 'one of several cognitive trials, one of which may involve mild temporary deception'. What ethical workaround is this?",
        options: [
          "Prior general consent",
          "Presumptive consent",
          "Retrospective debriefing",
          "Confidential anonymisation",
        ],
        answerIndex: 0,
        explanation:
          "**Prior general consent** obtains agreement beforehand from the actual participants to take part in a range of possible procedures (including mild deception) without revealing the exact manipulation in advance. Students commonly confuse this with **presumptive consent**, which asks a *separate* similar peer group — not the actual participants — whether they would find the study acceptable.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Notice WHO signed the form beforehand: the actual participants themselves, NOT a separate peer group!",
          "Distinguish prior general consent (actual participants agree to a menu of studies) from presumptive consent (asking a separate peer group).",
        ],
        strategy: "Actual participants agree beforehand to possible procedures = prior general consent",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q17",
        question:
          "A student writes in an exam essay: *'Although participants were misled at the start, the researchers gave a detailed debrief at the end, so informed consent was fully met.'* Why does this claim lose marks in CIE 0266?",
        options: [
          "Because debriefing is only allowed in correlational surveys and never in laboratory experiments",
          "Because debriefing violates confidentiality by revealing participants' private scores publicly",
          "Because written debriefing removes participants' ethical right to withdraw their collected data",
          "Because informed consent must happen BEFORE taking part; debriefing happens afterwards to mitigate harm and offer data withdrawal",
        ],
        answerIndex: 3,
        explanation:
          "Informed consent requires telling participants about the procedure and risks **before** they agree to participate; **debriefing** occurs **after** the study ends to reveal deception, reassure participants, and offer retrospective data withdrawal — it cannot retroactively create informed consent or undo breaches that happened during the trial. Treating debriefing as a substitute for prior consent is one of the top CIE 0266 exam misconceptions.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Compare the TIMING of informed consent (before) versus debriefing (after).",
          "Can explaining what happened AFTER an experiment count as agreeing BEFORE taking part?",
        ],
        strategy: "Consent = BEFORE; Debriefing = AFTER (mitigates, never replaces consent)",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q18",
        question:
          "Under the **Protection from Harm** ethical guideline, what threshold defines the maximum level of physical or psychological risk acceptable in psychological research?",
        options: [
          "Risk must be no greater than participants encounter in everyday life, and they must leave in their pre-study psychological state",
          "Any level of severe psychological embarrassment is acceptable provided participants receive payment afterwards",
          "Physical harm is strictly prohibited, whereas temporary severe humiliation or guilt is permitted without debriefing",
          "Risk is evaluated solely by whether the sample size exceeds 100 consenting university undergraduates",
        ],
        answerIndex: 0,
        explanation:
          "**Protection from Harm** covers both physical and psychological wellbeing (stress, humiliation, guilt): any risk must be **no greater than in everyday life**, and researchers must ensure participants leave in the same psychological state as they arrived. A common student trap is forgetting that psychological harm (distress, embarrassment, guilt) is protected just as strictly as physical injury.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Remember Protection from Harm applies equally to physical AND psychological harm.",
          "What benchmark does the guide use for acceptable everyday risk?",
        ],
        strategy: "Harm threshold = no greater than everyday life (physical + psychological)",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q19",
        question:
          "A researcher administers a new 15-item study-habits questionnaire to the same 50 students in Week 1 and again in Week 3, finding a weak correlation of `+0.38` between the two sets of scores. What does this indicate, and how should the researcher fix it?",
        options: [
          "Strong test-retest reliability; publish immediately without modifying any wording",
          "Low test-retest reliability; rewrite vague or ambiguous items into clear closed questions and re-test",
          "High inter-observer reliability; recruit a second observer to watch students complete the form",
          "Low temporal validity; wait another twenty years before giving the questionnaire a third time",
        ],
        answerIndex: 1,
        explanation:
          "Giving the same questionnaire to the same participants on two occasions tests **test-retest reliability**; a strong positive correlation (typically `≥ +0.80`) indicates consistency, so `+0.38` reveals **low test-retest reliability** that should be fixed by rewriting ambiguous questions into clear, unambiguous closed items. A common trap is confusing test-retest reliability (same test twice) with inter-observer reliability (two observers watching simultaneously).",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Compare `+0.38` against the strong reliability benchmark (`≥ +0.80`).",
          "Why would the same people get wildly different scores on the same questionnaire two weeks apart?",
        ],
        strategy: "Test-retest < +0.80 = low reliability → clarify ambiguous items",
      },
      {
        kind: "mcq",
        id: "research-methods-m5-q20",
        question:
          "Using the dartboard analogy of measurement, suppose a new memory rating checklist yields wildly scattered, inconsistent scores every time it is repeated (very **low reliability**). What can be concluded about its **validity**?",
        options: [
          "It can still achieve high internal validity provided the sample was chosen via stratified sampling",
          "It automatically has high ecological validity because everyday human memory is unpredictable",
          "It can never be valid, because an inconsistent random measure cannot accurately measure a construct",
          "It is valid as long as the mean of the scattered scores happens to fall near the midpoint of the scale",
        ],
        answerIndex: 2,
        explanation:
          "A measurement tool can be **reliable without being valid** (consistently hitting the same wrong spot on a dartboard), **but an unreliable, randomly scattered measure can NEVER be valid** because it fails to accurately capture the true score consistently. Students frequently fall for the trap of thinking a large stratified sample or averaging random noise can rescue an unreliable tool's validity.",
        difficulty: "challenge",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Visualise the three dartboards in the guide: tightly clustered off-target, scattered everywhere, and tightly clustered on the bullseye.",
          "Can wildly scattered darts ever reliably hit the bullseye?",
        ],
        strategy: "Reliable ≠ automatically valid; Unreliable = NEVER valid",
      },
    ],
  },
  {
    id: "research-methods-m6",
    title: "MCQ Paper 6 — Data Analysis, Graphs, Calculations & Mixed Evaluation",
    questions: [
      {
        kind: "mcq",
        id: "research-methods-m6-q01",
        question:
          "A Year 11 student designs her own 10-item Likert rating questionnaire on background revision music and collects completed forms directly from 40 classmates for her investigation. Which two data classifications accurately describe her dataset?",
        options: [
          "Primary quantitative data",
          "Secondary quantitative data",
          "Primary qualitative data",
          "Secondary qualitative data",
        ],
        answerIndex: 0,
        explanation:
          "Because the student collected the responses first-hand specifically for her own research aim, it is **primary data**; because a Likert rating scale records numerical scores, it is **quantitative data**. Students often mislabel self-reports as qualitative automatically, forgetting that closed rating scales produce quantitative numbers.",
        difficulty: "warmup",
        guideRef: "data-analysis-graphs",
        hints: ["Ask two questions: collected first-hand (primary) or pre-existing (secondary)? Numbers (quantitative) or words (qualitative)?"],
        strategy: "First-hand + numerical ratings = primary quantitative",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q02",
        question:
          "Eight participants complete a colour-naming interference task in the following times (in seconds): **19, 24, 21, 26, 20, 22, 25, 23**. What is the **mean** completion time?",
        options: [
          "21.5 seconds",
          "22.0 seconds",
          "22.5 seconds",
          "23.5 seconds",
        ],
        answerIndex: 2,
        explanation:
          "Add all eight times together: `19 + 24 + 21 + 26 + 20 + 22 + 25 + 23 = 180` seconds. Divide the total by `N = 8`: `180 ÷ 8 = 22.5` seconds. A common arithmetic slip is dividing by `9` or mis-adding one score to get `22.0` or `23.5`.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Add all 8 completion times carefully — pair small and large numbers (`19 + 26 = 45`, `20 + 25 = 45`, etc.)!",
          "Divide the total sum (`180`) by the number of participants (`8`).",
        ],
        strategy: "Pair complementary values to sum cleanly, then divide by N",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q03",
        question:
          "Seven toddlers utter the following numbers of distinct nouns during a 10-minute play session: **18, 9, 32, 12, 16, 11, 21**. What is the **median** number of distinct nouns?",
        options: [
          "12 nouns",
          "16 nouns",
          "17 nouns",
          "23 nouns",
        ],
        answerIndex: 1,
        explanation:
          "Sort all seven scores in ascending order first: `9, 11, 12, 16, 18, 21, 32`. With `N = 7`, the exact middle (4th) value is **16 nouns**. Classic exam traps include picking `12` (the 4th number BEFORE sorting!), calculating the mean (`119 ÷ 7 = 17`), or calculating the range (`32 − 9 = 23`).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Never pick the middle value from an unsorted list — rewrite all 7 counts from lowest to highest first!",
          "Count to the 4th value in your ascending list.",
        ],
        strategy: "Sort ascending first → pick middle position",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q04",
        question:
          "Six adults rate their morning alertness out of 20: **16, 8, 14, 19, 11, 13**. What are the **median** and the **range** of these six ratings?",
        options: [
          "Median = 16.5, Range = 11",
          "Median = 13.5, Range = 3",
          "Median = 13, Range = 11",
          "Median = 13.5, Range = 11",
        ],
        answerIndex: 3,
        explanation:
          "Sort ascending first: `8, 11, 13, 14, 16, 19`. Because `N = 6` is even, average the 3rd (`13`) and 4th (`14`) values: `(13 + 14) ÷ 2 = 13.5` (median). For dispersion, `Range = Highest − Lowest = 19 − 8 = 11`. Tempting traps include averaging the unsorted middle pair (`14` and `19` → `16.5`) or subtracting the first and last unsorted scores (`16 − 13 = 3`).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Order the 6 scores from `8` up to `19` before doing any calculation.",
          "Average the 3rd and 4th ordered scores for the median, and subtract Lowest from Highest for the range.",
        ],
        strategy: "Sort → average middle pair for even N → Max − Min for range",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q05",
        question:
          "A laboratory experiment collects 40 reaction times that form a symmetrical distribution between 240 ms and 310 ms with **no extreme outliers**. Why is the **mean** generally preferred over the median and mode for this dataset?",
        options: [
          "Because the mean ignores the highest and lowest scores so small fluctuations cannot affect it",
          "Because the mean is the only measure of central tendency that works on nominal categories",
          "Because the mean uses every single score in the dataset, making it the most sensitive representative average",
          "Because the mean automatically measures dispersion and consistency alongside average speed",
        ],
        answerIndex: 2,
        explanation:
          "When numerical data has no extreme outliers or strong skew, the **mean** is the most informative measure of central tendency because it incorporates the exact magnitude of **every score** in the dataset (unlike the median, which ignores exact values above and below the midpoint, or the mode). Students sometimes fall for the trap of thinking the mean works on nominal categories (that is the mode) or measures spread (that is the range).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Notice the key clue: NO extreme outliers are present!",
          "Which measure of central tendency takes account of every individual numerical value?",
        ],
        strategy: "Symmetrical numerical data without outliers → Mean uses all scores",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q06",
        question:
          "In a street helping trial, **36 out of 80** pedestrians paused to pick up dropped folders within 30 seconds. What **percentage** of pedestrians helped?",
        options: [
          "45%",
          "36%",
          "55%",
          "44%",
        ],
        answerIndex: 0,
        explanation:
          "Apply `(part ÷ total) × 100`: `(36 ÷ 80) × 100 = 0.45 × 100 = 45%`. Common traps include writing the raw helper count (`36%`), calculating the non-helper percentage (`44 ÷ 80 = 55%`), or subtracting `80 − 36 = 44%`.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Divide the helper count (`36`) by the total pedestrians (`80`), then multiply by `100`.",
          "Check your simplification: `36 / 80` simplifies to `9 / 20` — multiply numerator and denominator by `5`!",
        ],
        strategy: "(Part ÷ Total) × 100",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q07",
        question:
          "After completing a 4-week sleep-hygiene programme, participants' mean time to fall asleep dropped from **40 minutes** to **28 minutes**. What was the **percentage decrease** in mean sleep-onset time?",
        options: [
          "12%",
          "30%",
          "42.9%",
          "70%",
        ],
        answerIndex: 1,
        explanation:
          "First find the raw decrease: `40 − 28 = 12` minutes. Then divide by the **original** baseline (`40` minutes) and multiply by `100`: `(12 ÷ 40) × 100 = 30%`. Classic traps are writing the raw drop as a percentage (`12%`), dividing by the *new* value (`12 ÷ 28 = 42.9%`), or computing `28 ÷ 40 = 70%` (remaining percentage rather than decrease).",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Subtract `40 − 28` to get the drop (`12` minutes).",
          "Divide `12` by the ORIGINAL starting time (`40`), never by the new time (`28`)!",
        ],
        strategy: "(Decrease ÷ Original baseline) × 100",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q08",
        question:
          "During a structured playground observation, researchers tally **28 instances of sharing** and **21 instances of refusing to share**. What is the **ratio of refusing to sharing** in its **simplest form**?",
        options: [
          "4 : 3",
          "3 : 7",
          "4 : 7",
          "3 : 4",
        ],
        answerIndex: 3,
        explanation:
          "Check the exact order requested — **refusing : sharing** = `21 : 28`. Dividing both sides by their highest common factor (`7`) yields **3 : 4**. The most frequent exam error is reversing the order into `4 : 3` (sharing : refusing) or comparing one subgroup to the total (`49`) to produce `3 : 7` or `4 : 7`.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Read the exact order asked: 'refusing to sharing' puts `21` FIRST and `28` SECOND!",
          "Divide both `21` and `28` by their highest common factor (`7`).",
        ],
        strategy: "Match exact order asked → divide both parts by HCF",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q09",
        question:
          "Two revision-coaching methods both produce an identical **mean score of 70%**, yet Method 1 has a **range of 8%** (`66%–74%`) whereas Method 2 has a **range of 80%** (`20%–100%`). What is the most accurate statistical conclusion?",
        options: [
          "Both methods achieve the same average score, but Method 1 is far more consistent while Method 2 is highly polarising",
          "Method 2 is much more consistent and effective for every learner because its highest score reached 100%",
          "Method 1 has lower reliability because its narrow 8% spread prevents calculating a valid median or mode",
          "Because both means equal 70%, the two coaching methods produced identical student outcomes across the sample",
        ],
        answerIndex: 0,
        explanation:
          "Comparing **both** central tendency (mean) and dispersion (range) reveals the full picture: both methods average 70%, yet Method 1's tiny range (`8%`) shows tight, consistent effectiveness for all students whereas Method 2's massive range (`80%`) shows huge spread and inconsistency. A common student trap is thinking a larger range means 'better' or ignoring range whenever two means match.",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Same mean (`70%`) tells you average level is tied — what does comparing range `8%` vs `80%` tell you?",
          "Remember: a SMALLER range means scores are MORE consistent around the average!",
        ],
        strategy: "Pair central tendency (mean) with dispersion (range = consistency)",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q10",
        question:
          "After testing 60 participants across two memory conditions, a student prepares a **summary table** for a CIE 0266 psychology report. What should a well-constructed **summary table** contain?",
        options: [
          "All 60 raw individual participant names and unaveraged scores listed in random testing order",
          "A continuous line of best fit drawn diagonally through each condition's qualitative interview quotes",
          "Clear condition labels, units, and summary descriptive statistics such as totals, means/medians, and ranges",
          "Only the single highest score from each experimental condition so extreme outliers are highlighted",
        ],
        answerIndex: 2,
        explanation:
          "A **summary table** condenses raw scores into clearly labelled condition averages (mean or median), totals, and measures of dispersion (range) with exact units so trends can be compared at a glance — never dumping 60 unaveraged raw rows (and never publishing real participant names, which breaches confidentiality). A common student trap is pasting raw participant-by-participant lists into a summary report without computing descriptive statistics.",
        difficulty: "warmup",
        guideRef: "data-analysis-graphs",
        hints: ["Ask what makes a table a *summary* table rather than a raw data dump."],
        strategy: "Summary tables show labelled condition averages & dispersion with units",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q11",
        question:
          "A psychologist times how long 90 students take to solve a spatial puzzle, groups the continuous times into contiguous bands (`0–19 s`, `20–39 s`, `40–59 s`, `60–79 s`), and counts how many students fall into each band. Which graph is correct, and why?",
        options: [
          "A bar chart with equal gaps between bars, because each 20-second time band is an unrelated nominal category",
          "A scattergraph with one dot per band, because puzzle times represent two separate continuous co-variables",
          "A bar chart with touching bars, because bar charts and histograms follow identical x-axis spacing rules",
          "A histogram with touching bars and no gaps, because the x-axis displays continuous numerical class intervals",
        ],
        answerIndex: 3,
        explanation:
          "Grouped continuous numerical data (`0–19 s`, `20–39 s`, etc.) must be displayed as a **histogram** whose bars **touch with NO gaps**, reflecting the continuous numerical scale along the x-axis. The most frequent CIE 0266 graphing error is drawing a bar chart with gaps for continuous intervals or treating bar charts and histograms as interchangeable.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Check the x-axis: are `0–19 s`, `20–39 s`, `40–59 s` discrete named categories or continuous numerical intervals?",
          "Use the guide mnemonic: B-Gaps (Bar chart) vs H-Hug (Histogram touching bars)!",
        ],
        strategy: "Continuous numerical class intervals → Histogram (touching bars)",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q12",
        question:
          "A scattergraph plotting **weekly hours of part-time employment** (x-axis) against **average nightly sleep hours** (y-axis) for 40 sixth-formers forms a tight cluster sloping downward from top-left to bottom-right. Which interpretation is scientifically valid?",
        options: [
          "There is a zero correlation because the dots slope downward rather than rising from left to right",
          "There is a strong negative correlation: more work hours are associated with fewer sleep hours, without proving causation",
          "The scattergraph proves that working a part-time job directly causes sleep deprivation in every sixth-former",
          "There is a strong positive correlation because both co-variables show a tight cluster near the line of best fit",
        ],
        answerIndex: 1,
        explanation:
          "A tight downward-sloping cluster (top-left to bottom-right) indicates a **strong negative correlation** — as Co-variable X (work hours) rises, Co-variable Y (sleep hours) tends to fall — yet because no IV was manipulated, causation cannot be concluded. Students repeatedly fall for two traps: calling a downward slope 'zero/weak correlation' or jumping straight from a strong correlation to causal 'proof'.",
        difficulty: "core",
        guideRef: "data-analysis-graphs",
        hints: [
          "Trace the slope from left to right: as X goes UP, does Y go UP or DOWN?",
          "Check that your chosen conclusion respects the golden rule: correlation ≠ causation!",
        ],
        strategy: "Tight downward cluster = strong negative correlation (never causal proof)",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q13",
        question:
          "Five participants achieve the following scores out of 30 on a spatial-rotation quiz: **13, 16, 18, 20, y**. If the **mean** across all five participants is **19**, what is the value of **y**?",
        options: [
          "17",
          "19",
          "28",
          "24",
        ],
        answerIndex: 2,
        explanation:
          "Work backwards from `Total = Mean × N`: all five scores must sum to `19 × 5 = 95`. The first four scores sum to `13 + 16 + 18 + 20 = 67`. Subtracting gives `y = 95 − 67 = 28` (verify: `95 ÷ 5 = 19`). Common traps are picking `19` (assuming the missing score equals the mean) or `17` (rounding the mean of the first four scores `67 ÷ 4 = 16.75`).",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "If 5 scores have a mean of 19, what must all 5 scores add up to in total (`5 × 19`)?",
          "Add the 4 known scores (`13 + 16 + 18 + 20`) and subtract that sum from `95`.",
        ],
        strategy: "Work backwards: Missing score = (Mean × N) − Sum of known scores",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q14",
        question:
          "In the **`GRAVE`** framework used to evaluate psychology studies in CIE 0266, what does the letter **A** prompt you to discuss?",
        options: [
          "Application — how useful the study's findings are in real-life settings such as schools, hospitals, therapy, or policing",
          "Anonymity — whether every participant was assigned random initials instead of having their real name published",
          "Allocation — whether participants were placed into conditions using independent measures or ABBA counterbalancing",
          "Accuracy — whether two independent observers achieved a correlation of at least +0.80 on a behavioural checklist",
        ],
        answerIndex: 0,
        explanation:
          "In **`GRAVE`**, **G** = Generalisability, **R** = Reliability, **A** = **Application** (real-world usefulness in clinics, classrooms, therapy, or policing), **V** = Validity, and **E** = Ethics. Students sometimes invent an 'A' term like Anonymity (which belongs under **E** for Ethics) or Accuracy (which relates to **V** for Validity / **R** for Reliability).",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Spell out every letter of GRAVE: G-eneralisability, R-eliability, A-______, V-alidity, E-thics.",
          "Think about how a psychological finding helps people in everyday institutions like hospitals or schools.",
        ],
        strategy: "GRAVE A = Application (real-world usefulness)",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q15",
        question:
          "A bystander-helping experiment tests 50 British university students from a single London campus and claims its findings represent universal human helping behaviour worldwide. Which specific aspect of validity is most directly undermined?",
        options: [
          "Internal validity, because London campus rooms cannot be standardised for temperature or instructions",
          "Test-retest reliability, because university students cannot complete a helping trial on two separate days",
          "Temporal validity, because conducting an experiment in London always reflects outdated 1960s culture",
          "Population validity, because a narrow WEIRD student sample cannot safely generalise to other ages or cultures",
        ],
        answerIndex: 3,
        explanation:
          "**Population validity** (generalisability) assesses whether the tested sample faithfully mirrors the wider target population across age, gender, and culture. Generalising from a narrow, ethnocentric WEIRD sample (50 British undergraduates) to all humans worldwide severely limits population validity. A common trap is confusing population validity (who was tested) with internal validity (control of confounds inside the lab).",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Focus on WHO is in the sample (50 British undergraduates) versus WHO the conclusion claims to cover (all humans worldwide).",
          "Which specific type of validity addresses sample representativeness across age and culture?",
        ],
        strategy: "Narrow WEIRD sample → low population validity (generalisability)",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q16",
        question:
          "When a psychologist moves an experimental manipulation from a soundproofed university booth out onto a busy city shopping street, how do **internal validity** and **ecological validity** typically shift?",
        options: [
          "Both internal validity and ecological validity decrease sharply because passers-by act artificially",
          "Ecological validity increases due to natural everyday behaviour, while internal validity decreases due to less control over situational confounds",
          "Internal validity increases because crowds eliminate extraneous variables, while ecological validity decreases",
          "Both internal validity and ecological validity reach 100% because street pedestrians cannot drop out",
        ],
        answerIndex: 1,
        explanation:
          "Moving from a laboratory experiment to a field experiment creates a classic validity trade-off: **ecological validity increases** because participants behave naturally in an everyday environment (fewer demand characteristics), whereas **internal validity decreases** because unpredictable extraneous situational variables (weather, passing noise, crowds) are much harder to standardise. A frequent trap is claiming both validities rise or fall together.",
        difficulty: "core",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Recall the trade-off between lab experiments and field experiments.",
          "Real street = more natural (ecological ↑), harder to control weather/crowds (internal ↓).",
        ],
        strategy: "Lab → Field shifts Ecological Validity UP and Internal Validity DOWN",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q17",
        question:
          "Two observers independently code **50 video intervals** of classroom cooperation using the same behavioural checklist and record identical tallies on **32 intervals**. What is their **percentage agreement**, and what does it indicate?",
        options: [
          "64% agreement — weak inter-observer reliability (below 80%), needing tighter behavioural categories and joint observer training",
          "64% agreement — strong inter-observer reliability because any agreement above 50% confirms consistent coding",
          "32% agreement — low test-retest reliability because the observers watched fewer than 100 intervals",
          "72% agreement — strong ecological validity proving the classroom video captured natural cooperation",
        ],
        answerIndex: 0,
        explanation:
          "Percentage agreement = `(32 ÷ 50) × 100 = 64%`. Because strong inter-observer reliability requires roughly `≥ 80%` agreement (or a correlation of `≥ +0.80`), `64%` indicates **weak inter-observer reliability** that must be improved by operationalising categories more tightly and training observers together. A tempting trap is thinking any score above 50% counts as strong reliability, or mistaking percentage agreement for ecological validity.",
        difficulty: "challenge",
        guideRef: "ethics-reliability-validity",
        hints: [
          "Compute `(32 ÷ 50) × 100` first (doubling 32 gives the percentage out of 100!).",
          "Compare your percentage against the standard `≥ 80%` (`+0.80`) benchmark for strong inter-observer reliability.",
        ],
        strategy: "(Agreed ÷ Total) × 100 → compare against 80% benchmark",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q18",
        question:
          "Five participants record reaction times of **200, 210, 220, 230, 240** ms (Mean = `220 ms`, Median = `220 ms`). A sixth participant momentarily drops the response mouse and scores **820 ms**. How do the **mean** and **median** change?",
        options: [
          "The mean shifts slightly to 225 ms while the median jumps sharply to 320 ms",
          "Both the mean and the median jump identically by 100 ms to 320 ms",
          "The mean jumps sharply to 320 ms while the median shifts only slightly to 225 ms",
          "The mean stays unchanged at 220 ms while the median jumps to 240 ms",
        ],
        answerIndex: 2,
        explanation:
          "Adding `820 ms` raises the total sum from `1,100` to `1,920 ms`, so the new **mean** jumps by 100 ms to `1,920 ÷ 6 = 320 ms`. Meanwhile, in the sorted list `200, 210, 220, 230, 240, 820`, the new **median** is `(220 + 230) ÷ 2 = 225 ms` (shifting by just 5 ms!). This numerically proves why the median resists extreme outliers whereas the mean is heavily distorted — beware the trap of swapping which statistic moved by 100 ms.",
        difficulty: "challenge",
        guideRef: "data-analysis-graphs",
        hints: [
          "Compute the new 6-person mean: `(1,100 + 820) ÷ 6`.",
          "Find the new 6-person median by averaging the 3rd (`220`) and 4th (`230`) ordered values!",
        ],
        strategy: "Compute new mean (N=6) vs new median (middle pair) to see outlier sensitivity",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q19",
        question:
          "A secondary school has **600 pupils** (`360 girls` and `240 boys`). A researcher draws a **stratified sample of 30 pupils** for a **repeated measures** memory study using ABBA counterbalancing, keeping equal gender proportions in both order groups. How many **girls** complete Condition B first and Condition A second?",
        options: [
          "18 girls",
          "9 girls",
          "6 girls",
          "15 girls",
        ],
        answerIndex: 1,
        explanation:
          "Step 1 (Stratification): Girls make up `360 ÷ 600 = 0.60` (60%) of the school, so `0.60 × 30 = 18` girls are randomly selected into the sample (plus 12 boys). Step 2 (ABBA counterbalancing): Half of the girls complete A→B (`9` girls) and half complete B→A (`9` girls). Common traps are stopping at Step 1 (`18` total girls), computing boys in B→A (`6`), or forgetting stratification and taking half of 30 (`15`).",
        difficulty: "challenge",
        guideRef: "experiments-designs-sampling",
        hints: [
          "Step 1: Find how many girls out of the 30-pupil stratified sample (`(360 / 600) × 30`).",
          "Step 2: Divide the selected girls in half so 50% do A→B and 50% do B→A!",
        ],
        strategy: "Two-step: Stratified subgroup count → Halve for AB/BA order group",
      },
      {
        kind: "mcq",
        id: "research-methods-m6-q20",
        question:
          "A developmental psychologist wants to investigate whether chronic severe sleep deprivation (3 hours per night for 6 months) impairs school memory in 14-year-olds. Why must she choose a **correlational or natural/quasi design** rather than a laboratory experiment?",
        options: [
          "Because laboratory experiments can never measure quantitative school memory scores in teenagers",
          "Because correlational studies automatically establish stronger cause-and-effect proof than experiments",
          "Because 14-year-olds cannot legally participate in any psychological research even with parental consent",
          "Because deliberately depriving 14-year-olds of sleep for 6 months would breach Protection from Harm, so naturally occurring sleep must be measured instead",
        ],
        answerIndex: 3,
        explanation:
          "Manipulating an IV that causes severe physical or psychological damage (forcing 14-year-olds onto 3 hours of sleep for 6 months) would flagrantly violate **Protection from Harm**, so researchers use **natural/quasi experiments** or **correlational designs** to study naturally occurring sleep differences ethically (with parental consent + assent). A common trap is thinking correlational designs prove causation better, when they trade away causal certainty specifically to stay ethical.",
        difficulty: "challenge",
        guideRef: "non-experimental-methods",
        hints: [
          "Ask what ethical guideline (DRIP) would be broken if a researcher forced 14-year-olds to sleep only 3 hours per night for 6 months.",
          "When manipulating an IV is unethical or impossible, which non-experimental or quasi methods step in?",
        ],
        strategy: "Unethical IV manipulation → natural/quasi or correlational design",
      },
    ],
  },
];
