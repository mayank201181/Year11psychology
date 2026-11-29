import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: Core Concepts, Studies & Definitions
  // =========================================================================
  {
    id: "motivation-and-needs-m1",
    title: "Motivation & Needs — MCQ Paper 1 (Core Theories & Studies)",
    questions: [
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q01",
        question:
          "Which of the following best demonstrates **intrinsic motivation**?",
        options: [
          "Practising piano chords every evening because discovering harmonies feels personally absorbing",
          "Completing maths homework on time solely to avoid an after-school detention",
          "Working weekend shifts at a café solely to save cash for concert tickets",
          "Answering lecture questions solely to collect extra-credit wooden chips",
        ],
        answerIndex: 0,
        explanation:
          "Intrinsic motivation comes from inherent enjoyment, curiosity or mastery inside the activity itself (playing piano for love of harmony). Avoiding detention, earning cash and collecting extra-credit chips all involve separable external consequences, making them extrinsic.",
        difficulty: "warmup",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Ask whether the reward is inside the activity itself or a separate prize/penalty afterwards.",
          "Eliminate any example driven by detention, money or extra-credit points.",
        ],
        strategy: "Locate locus of causality",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q02",
        question:
          "In a classroom **token economy**, what psychological role do the plastic stars or wooden chips themselves play?",
        options: [
          "Unconditioned primary reinforcers",
          "Secondary reinforcers exchanged later for backup reinforcers",
          "Growth (being) needs at the apex of self-actualisation",
          "Innate homeostatic biological drives",
        ],
        answerIndex: 1,
        explanation:
          "Tokens have no innate biological survival value on their own; they are **secondary reinforcers** that gain motivating power because learners can exchange them later for valued **backup reinforcers** (such as extra credit or privileges).",
        difficulty: "warmup",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Can you eat or drink a wooden token to survive?",
          "In operant conditioning, learned tokens are paired with valued backup rewards.",
        ],
        strategy: "Precise CIE terminology",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q03",
        question:
          "What experimental design did **Boniecki & Moore (2003)** use to test their university classroom token economy, and what happened in the final phase?",
        options: [
          "Independent-measures lab experiment; token students stayed higher forever",
          "Cross-sectional postal survey; older students ignored the tokens",
          "Single-group A-B-A reversal design; participation returned to baseline once tokens were withdrawn",
          "Matched-pairs twin study; identical twins raised their hands equally often",
        ],
        answerIndex: 2,
        explanation:
          "Boniecki & Moore (2003) tracked 63 undergraduates across an **A-B-A reversal field design** (Baseline A1 → Token Phase B → Withdrawal A2). Participation doubled and response latency fell during Phase B; participation then **reverted to baseline** in A2 once tokens stopped (although the faster responding persisted).",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Recall the three phases: no tokens (meetings 1–4), tokens (meetings 5–8), then tokens removed (meetings 9–11).",
          "What happens to operantly reinforced behaviour when external rewards stop?",
        ],
        strategy: "Match named study design & findings",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q04",
        question:
          "Under which exact condition is the **overjustification effect** most likely to occur?",
        options: [
          "Giving sincere, unexpected verbal praise after someone masters a difficult new skill",
          "Promising an expected tangible prize for an activity a child already enjoys intrinsically, then removing the prize",
          "Offering temporary tokens to help bored students start a tedious admin chore they previously avoided",
          "Allowing learners to choose their own essay topic from three equally challenging prompts",
        ],
        answerIndex: 1,
        explanation:
          "The overjustification effect occurs specifically when an **expected, tangible extrinsic reward** is introduced for an **already intrinsically enjoyable** task, shifting perceived causality outward so interest drops below baseline after withdrawal. Unexpected praise and task choice support intrinsic motivation.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Did the learner already love the task before any prize was offered?",
          "Expected tangible rewards crowd out internal interest; unexpected verbal praise does not.",
        ],
        strategy: "Check boundary conditions",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q05",
        question:
          "What is the correct bottom-to-top sequence of **Maslow's five-tier Hierarchy of Needs**?",
        options: [
          "Safety → Physiological → Esteem → Love & Belonging → Self-Actualisation",
          "Physiological → Love & Belonging → Safety → Esteem → Self-Actualisation",
          "Physiological → Safety → Esteem → Love & Belonging → Self-Actualisation",
          "Physiological → Safety → Love & Belonging → Esteem → Self-Actualisation",
        ],
        answerIndex: 3,
        explanation:
          "Maslow's hierarchy progresses upward from survival **Physiological** needs (Tier 1) → **Safety** (Tier 2) → **Love & Belonging** (Tier 3) → **Esteem** (Tier 4) → **Self-Actualisation** (Tier 5). Mixing up Love/Belonging and Esteem is one of the commonest CIE exam slips.",
        difficulty: "warmup",
        guideRef: "maslow-hierarchy",
        hints: [
          "Use the mnemonic: Please Stop Leaving Every Saturday.",
          "Friendship and belonging (Tier 3) come before status and esteem (Tier 4).",
        ],
        strategy: "Use ordered mnemonic",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q06",
        question:
          "How does Maslow distinguish **deficiency (D) needs** from a **growth / being (B) need**?",
        options: [
          "Deficiency needs arise from deprivation and subside once satisfied, whereas growth motivation continues or strengthens as potential is fulfilled",
          "Deficiency needs are only found in collectivist cultures, whereas growth needs are strictly biological reflexes",
          "Deficiency needs sit at the very top of the pyramid, whereas growth needs are food, water and sleep",
          "Deficiency needs require operant tokens, whereas growth needs depend on classical conditioning",
        ],
        answerIndex: 0,
        explanation:
          "Tiers 1–4 are **deficiency needs (D-needs)** (hunger, insecurity, loneliness, low esteem) whose tension fades once met. Tier 5 (**self-actualisation**) is a **growth need (B-need)** driven by realising personal potential rather than repairing a lack, so engaging in it sustains motivation.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "What happens to hunger motivation right after you eat a large meal?",
          "Contrast 'fixing a lack' (Tiers 1–4) with 'continuing to grow' (Tier 5).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q07",
        question:
          "Which three innate psychological needs form the core of **Deci & Ryan's Self-Determination Theory (SDT)**?",
        options: [
          "Homeostasis, Incentives and Unconscious Nostalgia",
          "Physiological survival, Financial safety and Social status",
          "Autonomy, Competence and Relatedness",
          "Specificity, Measurability and Time-boundedness",
        ],
        answerIndex: 2,
        explanation:
          "Deci & Ryan's Self-Determination Theory identifies **Autonomy** (volitional choice), **Competence** (effective mastery of optimal challenges) and **Relatedness** (warm social connection) — remembered via the mnemonic **ARC**.",
        difficulty: "warmup",
        guideRef: "self-determination-theory",
        hints: [
          "Recall the three-letter mnemonic ARC.",
          "Think of choice, mastery and belonging.",
        ],
        strategy: "Use acronym recall",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q08",
        question:
          "In **Calvo et al. (2010)**, what profile distinguished adolescent football players who **dropped out** one year later from those who persisted?",
        options: [
          "Higher intrinsic joy and higher relatedness, but excessive physical height",
          "Lower perceived autonomy and relatedness alongside higher amotivation and external regulation",
          "Identical autonomy and relatedness scores, differing only in hourly match pay",
          "Higher self-actualisation scores caused by authoritarian coaching commands",
        ],
        answerIndex: 1,
        explanation:
          "Tracking 492 teenage male Spanish footballers over one season, **Calvo et al. (2010)** found that dropouts reported significantly **lower satisfaction of autonomy and relatedness** (and lower intrinsic motivation) plus **higher external regulation and amotivation** than persisters.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Did players who quit feel supported in choice and belonging, or controlled and amotivated?",
          "Connect unsatisfied SDT needs to the lowest end of the motivation continuum (amotivation).",
        ],
        strategy: "Link study variables to outcome",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q09",
        question:
          "According to **Clark Hull's (1943) Biological Drive-Reduction Theory**, what is the precise difference between a **need** and a **drive**?",
        options: [
          "A need is the unpleasant psychological tension (such as feeling thirsty), whereas a drive is the objective cellular deficit (such as low body water) detected in tissue",
          "A need is an external environmental reward (such as a warm pastry or cash bonus), whereas a drive is a conscious SMART target set to organise future workplace effort",
          "A need is a higher-order humanistic growth desire (such as self-actualisation), whereas a drive is an operantly conditioned secondary token exchanged for backup prizes",
          "A need is the objective physiological deficit (such as cellular dehydration), whereas a drive is the unpleasant psychological tension (such as thirst) pushing action",
        ],
        answerIndex: 3,
        explanation:
          "In Hull's homeostatic sequence, a **need** is a biological tissue/physiological deficit (low water or blood glucose), which generates a **drive** — an aversive internal state of psychological arousal/tension (thirst or hunger) that energises behaviour to restore **homeostasis**.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Separate the bodily/cellular deficit from the felt psychological tension state.",
          "Dehydration in cells = need; feeling thirsty = drive.",
        ],
        strategy: "Distinguish paired terms",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q10",
        question:
          "Under Hull's classification, working extra hours to earn **money** or **promotion points** is driven by a:",
        options: [
          "Primary (innate) biological drive wired for immediate cellular survival",
          "Secondary (acquired) drive learned through association with primary needs",
          "Homeostatic physiological deficit triggered by tissue fluid imbalance",
          "Humanistic growth need operating independently of external reinforcement",
        ],
        answerIndex: 1,
        explanation:
          "Infants are not born craving currency or job titles; **money** and **grades** are **secondary (acquired) drives** because their motivating value is learned via association with securing **primary** survival needs such as food, water and warmth.",
        difficulty: "warmup",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Primary = unlearned biological survival; Secondary = learned via association.",
          "Can banknotes directly hydrate your cells without buying water?",
        ],
        strategy: "Classify innate vs learned",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q11",
        question:
          "Which everyday human behaviour poses the sharpest empirical challenge to **Hull's Drive-Reduction Theory**?",
        options: [
          "Drinking cold water immediately after running a marathon in hot weather",
          "Putting on a thick fleece jacket when room temperature drops to 8 °C",
          "Paying to skydive out of an aeroplane when well-fed, rested and physically safe",
          "Sleeping deeply after staying awake for twenty hours",
        ],
        answerIndex: 2,
        explanation:
          "Drinking when dehydrated, dressing warmly when cold, and sleeping when exhausted all **reduce** physiological deficits to restore homeostasis. **Skydiving** deliberately **increases** physiological arousal and adrenaline when no biological deficit exists, contradicting tension reduction.",
        difficulty: "warmup",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Hull predicts we always act to *lower* arousal/tension.",
          "Which behaviour intentionally *spikes* heart rate and adrenaline?",
        ],
        strategy: "Spot the counter-example",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q12",
        question:
          "What did **Merchant, LaTour, Ford & LaTour (2013, Study 3)** find when adult consumers each viewed one nostalgic print advertisement (for an amusement park, a food item or a television channel)?",
        options: [
          "Nostalgic adverts confused viewers and halved their intentions to buy the products",
          "Nostalgic adverts only worked when paired with a classroom token economy",
          "Non-nostalgic spreadsheets triggered stronger unconscious psychodynamic attachment than childhood memories",
          "Stronger ad-evoked nostalgia (past imagery, positive emotions) predicted more favourable attitudes towards the advert and brand, and stronger behavioural intentions",
        ],
        answerIndex: 3,
        explanation:
          "Merchant et al. (2013, Study 3) found that the more **personal nostalgia** an advert evoked (past imagery, positive emotions, physiological reactions), the more favourable viewers' **attitudes towards the advert and brand** and the stronger their **behavioural intentions**; negative emotions evoked by the advert reduced attitudes towards it.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Think about how warm memories of the past affect how viewers feel about an advert.",
          "Did nostalgia help or hinder intentions to buy the advertised product?",
        ],
        strategy: "Recall compulsory named study",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q13",
        question:
          "According to the **Yerkes-Dodson Law**, how does physiological arousal relate to task performance?",
        options: [
          "Performance follows a downward linear slope, peaking near sleep-like calm and deteriorating steadily whenever physiological arousal rises",
          "Performance follows an upward linear slope, climbing indefinitely as adrenaline and physiological arousal increase with no choking threshold",
          "Performance follows an inverted-U curve, peaking at a moderate optimal level of arousal and declining at very low or excessive arousal",
          "Performance follows a U-shaped curve, peaking at both extreme drowsiness and intense panic while collapsing during moderate calm alertness",
        ],
        answerIndex: 2,
        explanation:
          "The **Yerkes-Dodson Law** describes an **inverted-U** relationship: under-arousal causes sluggishness/boredom, moderate **optimal arousal** maximises focus and execution, and extreme over-arousal triggers anxiety and performance choking.",
        difficulty: "warmup",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Picture the shape of the Yerkes-Dodson graph.",
          "What happens if you are half-asleep vs panicking in an exam hall?",
        ],
        strategy: "Visualise the curve",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q14",
        question:
          "In **Locke & Latham's Goal-Setting Theory**, what kind of goal consistently leads to higher performance than telling someone to *'do your best'*?",
        options: [
          "Secret goals hidden from the learner so they feel zero pressure",
          "Specific, moderately challenging goals accompanied by regular feedback and commitment",
          "Effortlessly easy goals that every participant completes in thirty seconds",
          "Impossible targets set ten times beyond anyone's physical capability",
        ],
        answerIndex: 1,
        explanation:
          "Locke & Latham (1990) showed that **specific and challenging (yet attainable) goals**, supported by **timely feedback** and **goal commitment**, focus attention and sustain effort far better than vague *'do your best'* instructions or trivial goals.",
        difficulty: "warmup",
        guideRef: "goal-setting-applications",
        hints: [
          "Why does 'do your best' fail to regulate effort?",
          "Balance clarity and stretch without making the target impossible.",
        ],
        strategy: "Eliminate extremes",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q15",
        question:
          "A swimmer writes: *'Cut my 50 m freestyle time from 31.0 s to 29.8 s before the November championships.'* What does the **29.8 s** figure primarily provide inside the **SMART** framework?",
        options: [
          "Unconscious nostalgic displacement",
          "Homeostatic primary drive reduction",
          "A Measurable quantitative benchmark to track progress objectively",
          "Relatedness with spectators in the grandstand",
        ],
        answerIndex: 2,
        explanation:
          "Specifying **29.8 s** (down from 31.0 s) makes the goal **Measurable** (quantified with a stopwatch to 0.1 s), allowing the swimmer and coach to verify objectively whether progress is on track.",
        difficulty: "warmup",
        guideRef: "goal-setting-applications",
        hints: [
          "Match the exact stopwatch number (29.8 s) to one of S-M-A-R-T.",
          "Which letter requires a quantifiable metric or number?",
        ],
        strategy: "Map stem detail to SMART letter",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q16",
        question:
          "Which two components make up **Tier 4 (Esteem needs)** in **Maslow's Hierarchy of Needs**?",
        options: [
          "Internal self-respect (mastery, competence, independence) and external recognition (status, respect, appreciation from others)",
          "Physiological biological survival (food, water, sleep) and physical environmental security (shelter, predictable routines)",
          "Romantic family intimacy (close affectionate bonds) and creative peak experiences (realising full unique potential)",
          "Immediate classroom tokens (wooden chips or stars) and delayed backup privileges (extra exam credit or prizes)",
        ],
        answerIndex: 0,
        explanation:
          "Maslow divided **Tier 4 Esteem needs** into both **internal** self-respect (mastery, competence and independence) and **external** recognition (status, respect and appreciation from others). A common student trap is confusing external esteem with **Tier 3 Love & Belonging** (affection and friendship) or **Tier 5 Self-Actualisation** (peak experiences).",
        difficulty: "warmup",
        guideRef: "maslow-hierarchy",
        hints: [
          "Think about how esteem involves both how you view your own skill and how others respect your achievements.",
          "Separate mastery/respect (Tier 4) from warm friendship (Tier 3) and peak experiences (Tier 5).",
        ],
        strategy: "Split internal vs external esteem",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q17",
        question:
          "On **Deci & Ryan's self-determination continuum**, what term names the lowest extreme where a person has an utter lack of intention, perceived competence or value for acting?",
        options: [
          "Controlled external regulation",
          "Autonomous intrinsic motivation",
          "Operant positive reinforcement",
          "Amotivation",
        ],
        answerIndex: 3,
        explanation:
          "**Amotivation** sits at the far non-self-determined end of Deci & Ryan's continuum and reflects a complete absence of intention or perceived value for acting (strongly predicting quitting in Calvo et al., 2010). A common trap is selecting **controlled external regulation**, where the person still intends to act—just for prizes, punishment avoidance or guilt.",
        difficulty: "warmup",
        guideRef: "self-determination-theory",
        hints: [
          "Look for the prefix 'a-' meaning 'without' motivation.",
          "Controlled external regulation still produces action for a reward; this term means having zero intention to act.",
        ],
        strategy: "Map the SDT continuum endpoints",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q18",
        question:
          "In **Locke & Latham's (1990) Goal-Setting Theory**, alongside goal commitment and possessing the necessary skill, which essential condition must accompany a specific, challenging goal to boost performance?",
        options: [
          "Timely progress feedback allowing the learner to track distance from the target",
          "Expected cash bonuses paid immediately after every single completed worksheet",
          "Evoking warm nostalgic childhood imagery before starting each work session",
          "Eliminating all measurable deadlines so the learner feels zero time awareness",
        ],
        answerIndex: 0,
        explanation:
          "Locke & Latham (1990) established that specific, challenging goals only elevate performance when paired with **goal commitment**, **necessary skill**, and **timely feedback** so learners can detect discrepancies and adjust effort. Confusing cognitive goal feedback with behaviourist **expected cash bonuses** is a frequent exam trap that risks overjustification.",
        difficulty: "warmup",
        guideRef: "goal-setting-applications",
        hints: [
          "How does a person know whether their current effort is getting them closer to a numerical target?",
          "Recall the three moderators Locke & Latham paired with specific challenging goals: commitment, skill, and ___.",
        ],
        strategy: "Recall Locke & Latham moderators",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q19",
        question:
          "Along **Deci & Ryan's Self-Determination Theory continuum**, how is working hard solely to avoid guilt or win a trophy classified compared with studying out of pure curiosity?",
        options: [
          "As complete amotivation, because neither guilt nor trophies generate any observable goal-directed action",
          "As autonomous intrinsic motivation, because avoiding guilt happens privately inside a person's own mind",
          "As a Tier 5 humanistic growth need, because winning trophies automatically produces peak experiences",
          "As controlled regulation, because behaviour is driven by external rewards, penalties or internalised guilt rather than full personal endorsement",
        ],
        answerIndex: 3,
        explanation:
          "In SDT, acting to obtain external prizes, escape punishment, or avoid **guilt** sits under **controlled regulation** rather than autonomous intrinsic motivation. Students often fall into the trap of assuming that because guilt feels internal it must be intrinsic, yet SDT classifies guilt-driven pressure as controlled rather than genuinely self-endorsed.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Check where 'acting for rewards, punishment avoidance or guilt' sits on the SDT continuum.",
          "Being driven by guilt is pressured rather than freely endorsed—so it is not autonomous intrinsic motivation.",
        ],
        strategy: "Distinguish controlled vs autonomous quality",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m1-q20",
        question:
          "Within the **SMART** goal framework, what specific motivational barrier is primarily prevented by making a goal **Time-bound**?",
        options: [
          "Procrastination caused by leaving completion open-ended without a clear deadline or schedule",
          "Biological dehydration caused by ignoring primary hypothalamic homeostatic deficits during study",
          "Cultural ethnocentrism caused by applying individualist Western self-actualisation values globally",
          "The overjustification effect caused by handing out expected tangible vouchers for enjoyable hobbies",
        ],
        answerIndex: 0,
        explanation:
          "Anchoring a target to an explicit deadline or schedule (**Time-bound**) creates urgency and directly prevents **procrastination** (*'I'll start sometime soon'*). A common misconception is mixing up SMART letters—quantified numbers provide **Measurable** tracking, whereas exact dates and timeframes prevent open-ended delay.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Think about what happens to a goal phrased as 'get fitter sometime in the future'.",
          "Link the letter T (deadline/schedule) to the everyday habit of putting tasks off.",
        ],
        strategy: "Match SMART letter to its cognitive role",
      },
    ],
  },

  // =========================================================================
  // PAPER 2: CIE 0266 Novel Scenarios & Application
  // =========================================================================
  {
    id: "motivation-and-needs-m2",
    title: "Motivation & Needs — MCQ Paper 2 (Scenario Application)",
    questions: [
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q01",
        question:
          "Leo loves sketching comic strips every weekend for fun. His uncle starts paying him $5 per page for a month, then stops paying. Two months later, Leo never sketches at all. Which cognitive shift explains Leo's behaviour?",
        options: [
          "His innate biological drive for creative sketching reached permanent homeostatic equilibrium once he completed enough pages to satisfy it",
          "The expected cash payment shifted his attribution from internal enjoyment to external reward, producing the overjustification effect",
          "The regular financial feedback satisfied his competence and autonomy needs under SDT, making further weekend practice unnecessary",
          "Paying $5 per page raised his physiological arousal past the Yerkes-Dodson peak, permanently triggering anxiety whenever he held a pencil",
        ],
        answerIndex: 1,
        explanation:
          "Paying expected cash for a hobby Leo already loved shifted his perceived locus of causality from **intrinsic** joy to **extrinsic** payment; once the $5 stopped, his intrinsic motivation had been crowded out (**overjustification effect**).",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Check Leo's baseline: he *already* loved sketching before money entered.",
          "What happens to internal attribution when expected cash is introduced and then removed?",
        ],
        strategy: "Trace attribution shift",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q02",
        question:
          "Ms Tan wants her quiet Year 11 seminar group to volunteer answers immediately, just like in **Boniecki & Moore (2003)**. Which classroom change most closely replicates their successful Phase B procedure?",
        options: [
          "Waiting until the end of the term to email a general thank-you newsletter to the whole school",
          "Deducting 5 marks from every student whenever a silence lasts longer than three seconds",
          "Dimming the classroom lights to evoke nostalgic primary-school memories",
          "Handing an immediate token worth 1 house/credit point to the first student who raises a hand to answer each teacher question",
        ],
        answerIndex: 3,
        explanation:
          "Boniecki & Moore (2003) used **immediate positive reinforcement**: handing a wooden token (secondary reinforcer redeemable for 1 extra-credit backup point) right after a student volunteered an answer. Delayed newsletters lack immediacy, and mark deductions are punishment/response cost.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Operant token economies rely on *immediate positive reinforcement*, not punishment or delayed group emails.",
          "Match Boniecki & Moore's exact contingency for answering a directed question.",
        ],
        strategy: "Apply study procedure to stem",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q03",
        question:
          "Which teacher feedback statement is **least** likely to trigger the overjustification effect and **most** likely to nurture intrinsic motivation?",
        options: [
          "'If you finish this painting today, I will give you a $10 shopping voucher.'",
          "'You will lose break time unless you colour every corner neatly.'",
          "'Your shading technique on those clouds shows real control of light and shadow — look how much depth you created!'",
          "'Only the student who wins the cash prize was truly worth watching today.'",
        ],
        answerIndex: 2,
        explanation:
          "Specific, sincere **informational verbal praise** highlighting controllable technique and mastery satisfies **competence** without making behaviour feel externally bribed or coerced, thereby protecting and enhancing intrinsic motivation.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Distinguish controlling bribes/threats from informational mastery feedback.",
          "Which comment builds perceived competence without attaching a tangible prize?",
        ],
        strategy: "Spot informational vs controlling feedback",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q04",
        question:
          "Priya has nutritious meals, a safe home and a loving circle of close friends, yet she feels deeply insecure because her manager never acknowledges her engineering solutions and dismisses her ideas in meetings. Which tier of **Maslow's hierarchy** is directly thwarted?",
        options: [
          "Physiological needs (Tier 1)",
          "Safety needs (Tier 2)",
          "Love and belonging needs (Tier 3)",
          "Esteem needs (Tier 4)",
        ],
        answerIndex: 3,
        explanation:
          "Priya's physiological (meals), safety (safe home) and love/belonging (close friends) tiers are satisfied. Feeling unappreciated and lacking recognition/respect for competence directly thwarts **Tier 4: Esteem needs**.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Tick off Tiers 1, 2 and 3 using the clues in the stem.",
          "Recognition, respect and confidence in mastery belong to Tier 4.",
        ],
        strategy: "Tick met tiers from bottom up",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q05",
        question:
          "During a warzone blackout with scarce food and constant air-raid sirens, a poet stays up by candlelight writing verses to express her deepest human values. How would a CIE 0266 student use this case to evaluate **Maslow's Hierarchy of Needs**?",
        options: [
          "It confirms Maslow's strict bottom-up rule by showing Tier 1 physiological hunger and Tier 2 safety deficits automatically trigger Tier 5 creativity",
          "It provides a non-sequential exception showing people can pursue Tier 5 self-actualisation even when Tier 1 and Tier 2 deficiency needs are severely unmet",
          "It demonstrates that artistic poetry functions as a Tier 1 primary physiological drive controlled by hypothalamic homeostasis rather than a growth need",
          "It proves that Maslow's hierarchy suffers from androcentric bias because only men were historically studied as self-actualised artists in warzones",
        ],
        answerIndex: 1,
        explanation:
          "Maslow's strict sequential claim predicts lower survival/safety deficits block Tier 5 creativity; real-world cases of artists or activists pursuing **self-actualisation** amid hunger and danger challenge rigid bottom-up progression (consistent with Tay & Diener 2011).",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Are the poet's physiological and safety tiers satisfied?",
          "Use this mismatch to critique Maslow's strict bottom-up sequence.",
        ],
        strategy: "Apply theoretical evaluation",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q06",
        question:
          "In **Self-Determination Theory**, a student works closely in a pair with her best friend on a chemistry investigation that **both** girls freely chose from five lab options. Which statement accurately describes her **autonomy** and **relatedness**?",
        options: [
          "Low autonomy because she is not working alone, and high relatedness",
          "High autonomy because she freely endorsed and chose the task, AND high relatedness because she collaborates warmly with her friend",
          "High autonomy, but zero relatedness because science labs only measure competence",
          "Zero autonomy and zero relatedness because teachers provided five options instead of infinite options",
        ],
        answerIndex: 1,
        explanation:
          "A classic CIE mark-scheme trap is equating **autonomy** with *working alone*. In SDT, **autonomy** means **volitional choice and personal endorsement**, so collaborating warmly on a self-chosen project satisfies **both high autonomy and high relatedness** simultaneously!",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "Beware the exam trap: does autonomy mean isolation, or volitional choice?",
          "Can you feel both free in your choice AND connected to a partner?",
        ],
        strategy: "Avoid the 'autonomy = alone' trap",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q07",
        question:
          "Coach Lim notices three junior badminton players thinking of quitting. Applying **Calvo et al. (2010)** and **Self-Determination Theory**, which coaching reform will best prevent dropout?",
        options: [
          "Threatening benching for every unforced error while banning casual chat during warm-ups",
          "Paying players $2 per rally won during training then cancelling payments mid-season",
          "Involving players in choosing tactical drills, giving specific progress feedback, and running inclusive team-bonding games",
          "Posting a public ranking board shaming the bottom three players every Monday",
        ],
        answerIndex: 2,
        explanation:
          "Calvo et al. (2010) showed dropout stems from thwarted **autonomy** and **relatedness** (competence did not significantly predict persistence). Letting players co-select drills (**autonomy**), giving mastery feedback (**competence**), and building team warmth (**relatedness**) fosters autonomous persistence.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Which three SDT needs protected young athletes against quitting in Calvo et al. (2010)?",
          "Match drill choice → autonomy, progress feedback → competence, team bonding → relatedness.",
        ],
        strategy: "Map intervention to all 3 ARC needs",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q08",
        question:
          "After finishing a huge buffet dinner until her stomach feels completely full, Amira walks past a patisserie window displaying glossy chocolate éclairs and immediately buys one. Which theory **best** accounts for Amira's purchase?",
        options: [
          "Hull's Biological Drive-Reduction Theory, because severe cellular hypoglycaemia pushed her to survive",
          "Token extinction in an A-B-A reversal design",
          "Maslow's safety tier, because pastries provide physical shelter",
          "Cognitive Incentive Theory ('pull'), because the appealing sight and aroma of an external stimulus attracted behaviour despite zero biological hunger",
        ],
        answerIndex: 3,
        explanation:
          "Because Amira is physiologically sated (homeostasis already met, no biological hunger deficit), **Hull's 'push' model** cannot explain her eating. **Cognitive Incentive Theory** explains how an attractive external cue (**'pull'**) motivates behaviour in the absence of internal deprivation.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Is Amira biologically hungry after a huge buffet?",
          "Contrast internal biological 'push' with external stimulus 'pull'.",
        ],
        strategy: "Contrast push vs pull",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q09",
        question:
          "Two golfers face a tricky 3-metre putt: Golfer A is a seasoned tour professional for whom such putts are routine; Golfer B is a nervous beginner learning a brand-new grip. According to task-complexity extensions of the **Yerkes-Dodson Law**, who benefits from a **lower** arousal zone?",
        options: [
          "Golfer A, because experts fall asleep whenever spectators watch",
          "Golfer B, because complex or unfamiliar tasks peak at lower-to-moderate arousal before anxiety disrupts fine motor coordination",
          "Both golfers peak only at maximum panic-level arousal",
          "Neither golfer is affected because arousal only influences memory recall, never motor tasks",
        ],
        answerIndex: 1,
        explanation:
          "Under the Yerkes-Dodson Law, **complex, fine-motor or unmastered tasks** have a **lower optimal arousal threshold** (high arousal easily causes choking/errors), whereas simple, well-learned skills tolerate higher arousal.",
        difficulty: "challenge",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Compare optimal arousal for a novel, complex skill versus an automatic habit.",
          "High adrenaline disrupts delicate, unpractised coordination much sooner.",
        ],
        strategy: "Apply task-complexity shift on inverted-U",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q10",
        question:
          "A children's hospital charity designs two fundraising posters: Poster 1 lists hospital budget figures in a table; Poster 2 shows a sepia photograph of children riding bicycles at sunset with the caption *'Remember the summers that shaped who you are?'* Based on **Merchant et al. (2013)**, what psychological sequence will Poster 2 trigger?",
        options: [
          "Personal nostalgia → past imagery & warm positive emotion → more favourable attitude towards the advert → stronger donation (behavioural) intentions",
          "Personal nostalgia → painful grief over lost youth → defensive psychological withdrawal & avoidance → sharply reduced donation intentions",
          "Extrinsic social guilt → controlled external regulation under SDT → overjustification crowding out sympathy → lower donation intentions",
          "Rational budget scrutiny → conscious SMART goal setting → lowered emotional involvement with the imagery → strictly analytical giving",
        ],
        answerIndex: 0,
        explanation:
          "Merchant et al. (2013, Study 3) found that ad-evoked nostalgia (past imagery and positive emotions) predicted more favourable attitudes towards the advert, which in turn predicted stronger **behavioural intentions**; applied to a charity, this predicts stronger **donation intentions** for Poster 2. (Study 3 itself used adverts for an amusement park, a food item and a TV channel, not a charity.)",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Trace the pathway in Merchant et al. (2013) Study 3: nostalgia → attitude towards the advert → behavioural intentions.",
          "Nostalgia evokes warm emotion and a more favourable attitude, lifting behavioural intentions.",
        ],
        strategy: "Trace causal mediation chain",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q11",
        question:
          "Kieran writes his IGCSE Psychology goal: *'Complete 3 past-paper data-response questions every Wednesday by 6 pm for the next 6 weeks, scoring at least 85%.'* Which **SMART** element is demonstrated by checking that 3 questions per week fits sensibly alongside his school timetable and current 75% mock average?",
        options: [
          "Achievable and Realistic",
          "Amotivated and Retroactive",
          "Autonomic and Reflexive",
          "Ambiguous and Random",
        ],
        answerIndex: 0,
        explanation:
          "Stepping up from 75% to 85% via 3 questions a week alongside existing commitments ensures the target is **Achievable** (stretching yet within current capability) and **Realistic** (workable in real life).",
        difficulty: "warmup",
        guideRef: "goal-setting-applications",
        hints: [
          "Look at the 'A' and 'R' inside S-M-A-R-T.",
          "Why check his current 75% mock score and weekly timetable?",
        ],
        strategy: "Audit SMART letters",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q12",
        question:
          "A call-centre manager imposes a strict target: *'Close 40 sales calls per day by 5 pm or face disciplinary warning'*, while forbidding staff from customising scripts or chatting with colleagues. Productivity rises in Week 1, but staff turnover triples by Month 3. Which **combined** theoretical analysis best explains why?",
        options: [
          "Although the target was Specific, Measurable and Time-bound, coercion and isolation thwarted SDT autonomy and relatedness, causing controlled burnout and dropout",
          "Because the target was too vague and unmeasurable under Locke & Latham's theory, workers lacked clear feedback in Week 1 and gradually lost arousal from boredom",
          "Although script bans boosted SDT autonomy and competence, offering daily cash bonuses triggered the overjustification effect and reduced intrinsic sales enjoyment",
          "Although isolating staff satisfied Maslow's Tier 2 safety needs, failing to lower physiological hunger drives under Hull's model prevented steady call output",
        ],
        answerIndex: 0,
        explanation:
          "Externally imposed numerical quotas satisfy parts of **SMART** (S, M, T), driving short-term output, but threats and script bans crush **SDT autonomy** and **relatedness**, shifting staff into anxious controlled regulation and eventual quitting.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Why did output rise in Week 1 (Locke & Latham) yet staff quit by Month 3 (Deci & Ryan)?",
          "Check what script bans and threats do to autonomy and relatedness.",
        ],
        strategy: "Synthesise cognitive + SDT lenses",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q13",
        question:
          "In a follow-up classroom study, baseline participation in Week 1 is **15 comments per lesson**. During a token economy in Week 2 it rises to **36 comments per lesson**. What is the **percentage increase** in comments from Week 1 to Week 2?",
        options: [
          "21%",
          "41.7%",
          "140%",
          "240%",
        ],
        answerIndex: 2,
        explanation:
          "Increase = 36 − 15 = 21 comments. Percentage increase = (21 ÷ 15) × 100 = **140%**. (21% is the raw difference; 240% divides 36 by 15 without subtracting baseline first.)",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "First find the change: new value minus baseline (36 − 15).",
          "Divide the change by the *original* Week 1 baseline (15), then multiply by 100.",
        ],
        strategy: "Percentage change = (change ÷ original) × 100",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q14",
        question:
          "A youth tennis player sets the goal *'Win the national trophy in June'*, panics whenever an opponent plays brilliantly, and chokes on second serves. Why do sport psychologists recommend replacing pure **outcome goals** with **process/performance SMART goals**?",
        options: [
          "Opponents' brilliance is uncontrollable, spiking anxiety past optimal arousal; controllable process goals (like 75% first-serve placement) sustain SDT competence",
          "Process goals eliminate objective metrics and coach feedback altogether, keeping athletes permanently in a low-arousal state where performance cannot be evaluated",
          "Outcome goals like winning a trophy produce under-arousal and boredom on the Yerkes-Dodson curve, whereas vague 'do your best' prompts maximise serve focus",
          "Locke & Latham's Goal-Setting Theory showed that time-bound targets only work in office typing tasks and consistently impair fine motor coordination in sport",
        ],
        answerIndex: 0,
        explanation:
          "You cannot control how well a rival plays in a tournament (**outcome goal**), which threatens perceived control, spikes anxiety past the **Yerkes-Dodson** peak, and damages **SDT competence**. **Process/performance SMART goals** focus on self-controllable execution.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Can you control how well your opponent serves?",
          "Link controllability to both Yerkes-Dodson anxiety and SDT competence.",
        ],
        strategy: "Connect controllability to arousal & competence",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q15",
        question:
          "A multinational company transfers employees from an individualist Western office to a collectivist East Asian branch and finds that 'Employee of the Month' solo spotlight awards embarrass winners rather than motivating them. Which critique of **Maslow's hierarchy** does this illustrate?",
        options: [
          "Biological reductionism: Maslow explains workplace recognition solely through hypothalamic cellular deficits rather than conscious social aspirations",
          "Cultural bias / ethnocentrism: individualist status & solo self-actualisation are not universally prized above group harmony and collective belonging",
          "Overjustification via operant extinction: public trophies automatically abolish all belonging needs once employees earn a monthly financial salary",
          "Androcentric sampling bias: Western offices only employed male managers, proving women never experience Tier 4 esteem or Tier 5 growth motivation",
        ],
        answerIndex: 1,
        explanation:
          "Maslow's model reflects Western **individualist** assumptions (individual status and solo self-actualisation). In **collectivist** cultures (Nevis 1983), group harmony, modesty and collective belonging outweigh singling out one individual above peers.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Compare individualist spotlight recognition with collectivist group harmony.",
          "What methodological/cultural evaluation term describes assuming Western norms are universal?",
        ],
        strategy: "Apply cultural relativism",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q16",
        question:
          "A beginner guitar pupil is assigned a complex jazz solo far beyond his current chord skills and is mocked by senior club members whenever he misses a note. Which **two** needs in **Self-Determination Theory** are directly thwarted?",
        options: [
          "Autonomy and homeostatic drive reduction",
          "Physiological survival and external esteem",
          "Competence and relatedness",
          "Autonomy and primary reinforcement",
        ],
        answerIndex: 2,
        explanation:
          "Assigning a task far too difficult for a beginner prevents feeling effective at an optimal challenge (**competence** thwarted), while peer mockery destroys social warmth and belonging (**relatedness** thwarted). A common trap is picking **autonomy** automatically whenever a teacher assigns a task—always check every exact cue in the scenario stem.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Match 'far beyond current skill' to feeling capable/effective, and 'mocked by club members' to social connection.",
          "Recall ARC: Autonomy (choice), Competence (optimal challenge/mastery), Relatedness (warm community).",
        ],
        strategy: "Map stem clues to exact ARC needs",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q17",
        question:
          "A primary school launches a free hot breakfast club and strengthens anti-bullying playground supervision before inviting pupils to join an afternoon robotics invention workshop. Which two tiers of **Maslow's Hierarchy of Needs** is the school securing first?",
        options: [
          "Love & belonging (Tier 3) and self-actualisation (Tier 5)",
          "Esteem (Tier 4) and self-actualisation (Tier 5)",
          "Safety (Tier 2) and esteem (Tier 4)",
          "Physiological (Tier 1) and safety (Tier 2)",
        ],
        answerIndex: 3,
        explanation:
          "Free hot breakfasts address biological survival (**Tier 1: Physiological needs**) and anti-bullying supervision addresses physical and emotional security (**Tier 2: Safety needs**), creating a foundation before higher creative invention (**Tier 5**). Students sometimes mislabel anti-bullying policies as **Love & Belonging**, whereas freedom from fear and bullying is specifically a **Safety** need in Maslow's table.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Match 'hot breakfast' to biological survival and 'anti-bullying protection' to freedom from fear.",
          "Check Tiers 1 and 2 at the base of Maslow's pyramid.",
        ],
        strategy: "Link school policies to Maslow base tiers",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q18",
        question:
          "While hiking along a scorching ridge, Mateo loses fluids through sweat; his hypothalamus detects cellular dehydration, creating an unpleasant urge to find water, and drinking from his flask relieves the urge. In **Hull's Drive-Reduction Theory**, what is Mateo's *unpleasant urge to find water*?",
        options: [
          "A psychological drive pushing drive-reducing behaviour",
          "An objective physiological cellular need inside his tissues",
          "A secondary acquired drive learned from external incentives",
          "A nostalgic emotional trigger buffering existential anxiety",
        ],
        answerIndex: 0,
        explanation:
          "In Hull's (1943) homeostatic loop, cellular fluid loss is the **physiological need**, whereas the resulting aversive state of tension/arousal (feeling thirsty and urged to drink) is the **psychological drive**. The single biggest student trap here is equating the bodily **need** (cellular dehydration) with the felt **drive** (thirst tension).",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Separate the objective tissue fluid loss from the felt psychological state of tension.",
          "Remember Hull's sequence: Imbalance → Need (bodily) → Drive (unpleasant tension) → Behaviour.",
        ],
        strategy: "Pinpoint the exact Hull stage",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q19",
        question:
          "A Year 11 Biology student writes on her revision planner: *'Memorise all 18 enzyme key terms from Chapter 4 with 100% accuracy.'* Which single **SMART** criterion is still missing from her goal?",
        options: [
          "Specific — she has not named the exact revision task or topic",
          "Measurable — she has not included any number or accuracy score",
          "Time-bound — she has not anchored the target to any deadline or schedule",
          "Relevant — Chapter 4 enzyme terms have no link to her Biology course",
        ],
        answerIndex: 2,
        explanation:
          "Her target is **Specific** (18 Chapter 4 enzyme terms), **Measurable** (100% accuracy), **Achievable** and **Relevant**, but completely omits **Time-bound** because there is no completion date (such as *'by Sunday 5 pm'*). A classic CIE exam slip is claiming a goal lacks **Measurable** even when exact counts ('18 terms', '100%') are clearly stated.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Audit S, M, A, R, T one by one against the quote in the stem.",
          "She stated *what* (18 Chapter 4 terms) and *how much* (100%), so ask: *by when?*",
        ],
        strategy: "Run a 5-letter SMART audit",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m2-q20",
        question:
          "A novice coding student is told: *'Build literally any software project you can imagine—no examples, no starter guide, total freedom.'* Overwhelmed, she freezes and quits the club. Using **Self-Determination Theory**, why did unstructured unlimited choice backfire?",
        options: [
          "Total freedom abolished all intrinsic motivation by triggering the behaviourist overjustification effect",
          "Offering choices automatically destroys autonomy because autonomy requires teachers to dictate every task step",
          "Coding projects never satisfy SDT because computers cannot trigger physiological homeostatic drives",
          "Providing overwhelming unstructured choices to a beginner thwarted her perceived competence, causing helplessness and withdrawal",
        ],
        answerIndex: 3,
        explanation:
          "In SDT, **autonomy, competence and relatedness** must work together; dumping unbounded, unscaffolded choices onto a novice makes the task feel impossibly difficult, crushing **perceived competence** and triggering **amotivation**/withdrawal. A common trap is assuming *more choice is always better* without checking whether the learner has enough structure to feel capable.",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "She had plenty of choice (autonomy), yet felt overwhelmed and froze—which *other* ARC need was starved?",
          "Competence requires *optimal* challenge with supportive structure, not an impossible blank page.",
        ],
        strategy: "Check interaction among ARC needs",
      },
    ],
  },

  // =========================================================================
  // PAPER 3: Research Methods, Data & Critical Evaluation in Motivation
  // =========================================================================
  {
    id: "motivation-and-needs-m3",
    title: "Motivation & Needs — MCQ Paper 3 (Evaluation, Methods & Data)",
    questions: [
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q01",
        question:
          "Why is **Boniecki & Moore (2003)** classified as having **high ecological validity** compared with an artificial laboratory button-pressing task?",
        options: [
          "It randomly selected thousands of adult workers from multiple countries and industries, ensuring strong cross-cultural population generalisability",
          "It took place in a real, scheduled university psychology class studying genuine course content with natural student-instructor interaction",
          "It isolated individual students inside a soundproofed laboratory booth with standardised light cues, eliminating extraneous classroom distractions",
          "It replaced all quantitative participation tallies with unstructured biographical interviews, avoiding reductionist numerical measurement of behaviour",
        ],
        answerIndex: 1,
        explanation:
          "Boniecki & Moore (2003) conducted their A-B-A intervention inside an authentic university classroom during normal lectures (**real-world setting and mundane realism**), giving the findings strong **ecological validity** for educational settings.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Ecological validity asks whether the study setting reflects real everyday life.",
          "Where were the 63 undergraduates when they earned wooden tokens?",
        ],
        strategy: "Evaluate GRAVE validity",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q02",
        question:
          "What is a valid methodological **limitation** of **Boniecki & Moore's (2003)** single-group A-B-A design?",
        options: [
          "Without a separate simultaneous unrewarded control class, time-related variables (such as exam proximity or mid-semester topic interest) could partially covary with Phase B",
          "Because tokens were never withdrawn in a final baseline phase, the researchers could not observe whether heightened participation persisted after external rewards stopped",
          "Because participation was assessed purely through anonymous end-of-term self-report ratings rather than timed behavioural observation, response latency was never measured",
          "Because the study took place in an artificial laboratory cubicle with unfamiliar computer buttons, its mundane realism was lower than typical classroom field experiments",
        ],
        answerIndex: 0,
        explanation:
          "Although reverting to baseline in Phase A2 strongly argues that tokens caused the surge, a single-group A-B-A design across 11 class meetings lacks a **parallel control group** taught identical topics at the exact same point in the semester.",
        difficulty: "challenge",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Think about what changes naturally across the weeks of a university semester.",
          "Why might a parallel unrewarded class strengthen internal validity even further?",
        ],
        strategy: "Spot time-confounds in reversal designs",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q03",
        question:
          "In a replication of **Boniecki & Moore (2003)** (the original used a single confederate observer), two trained observers independently timed student hand-raising latency and counted participation to ensure consistency. Which type of reliability does comparing two independent observers check?",
        options: [
          "Split-half questionnaire reliability",
          "Inter-observer (inter-rater) reliability",
          "Population validity",
          "Retroactive interference",
        ],
        answerIndex: 1,
        explanation:
          "Having two or more observers independently record the same classroom behaviours using operationalised categories and checking agreement establishes **inter-observer (inter-rater) reliability**.",
        difficulty: "warmup",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Two observers watching the same lecture = comparing ratings between observers.",
          "Recall the CIE 0266 reliability term for observer consistency.",
        ],
        strategy: "Link method to reliability type",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q04",
        question:
          "Why can **Calvo et al. (2010)** NOT claim 100% definitive **cause-and-effect** proof that low autonomy *alone* caused athletes to quit football?",
        options: [
          "Because longitudinal questionnaire studies are non-experimental: third variables (such as injury, academic exam load or family relocation) were not experimentally randomised",
          "Because the researchers randomly assigned half the boys to hostile authoritarian coaches, creating severe demand characteristics that confounded next-season dropout rates",
          "Because the study used a cross-sectional snapshot on a single afternoon rather than tracking players into the next season, so actual dropout behaviour was never recorded",
          "Because the sample contained only 12 teenage players from a single local village club, making it impossible to run any statistical comparisons between persisters and dropouts",
        ],
        answerIndex: 0,
        explanation:
          "Calvo et al. (2010) used a **prospective longitudinal correlational/self-report design** rather than randomly assigning teenagers to 'bad coaches'. Uncontrolled **extraneous third variables** (injuries, school pressure) mean relationships remain predictive rather than strictly causal.",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "Did Calvo et al. manipulate an IV randomly, or measure natural perceptions via questionnaires?",
          "Non-experimental designs cannot rule out all unmeasured third variables.",
        ],
        strategy: "Distinguish longitudinal prediction vs experimental causation",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q05",
        question:
          "Which **population generalisability** critique applies directly to **Calvo et al. (2010)**?",
        options: [
          "The sample comprised 63 American university psychology undergraduates in one introductory lecture class, so findings may not generalise to youth sports or non-student adults",
          "The sample comprised solely non-student adult consumers rating nostalgic print adverts, so findings may not generalise to teenage athletes or competitive sport clubs",
          "The sample comprised a tiny biographical list of elite Western historical figures such as Lincoln and Einstein, so findings cannot generalise to everyday adolescent athletes",
          "The sample comprised 492 male Spanish adolescent footballers (aged 13–17), so findings may not generalise identically to female athletes, individual sports or other cultures",
        ],
        answerIndex: 3,
        explanation:
          "Because all 492 participants in Calvo et al. (2010) were **Spanish teenage boys playing competitive team football**, **androcentric / gender and sport-specific sample limits** mean caution is needed before generalising to girls, non-competitive exercise or individual sports.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Who were the 492 participants in Calvo et al. (2010): gender, age, country, sport?",
          "Ask who was left out of that sample.",
        ],
        strategy: "Check sample demographics (GRAVE)",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q06",
        question:
          "Self-report questionnaires in **Calvo et al. (2010)** asked teenage players to rate statements about their motivation and feelings toward their team. What validity threat can distort self-report motivation scales?",
        options: [
          "Social desirability bias — players claiming high team dedication to look loyal even if their coach might never see individual forms",
          "Practice and fatigue order effects — players becoming exhausted from repeating identical physical fitness drills across counterbalanced lab trials",
          "Inter-observer disagreement — two sideline observers misinterpreting hand-raising counts during fast-paced live classroom token lectures",
          "Perceptual constancy errors — players misjudging the physical size of football pitches from memory because of binocular retinal disparity",
        ],
        answerIndex: 0,
        explanation:
          "Whenever participants rate their own attitudes, effort or loyalty on Likert scales, **social desirability bias** (presenting oneself favourably) or acquiescence bias can reduce **internal validity**.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "What classic CIE self-report bias occurs when athletes want to look committed?",
          "Eliminate terms belonging to memory/perception/language topics.",
        ],
        strategy: "Apply self-report evaluation",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q07",
        question:
          "Why did **Merchant et al. (2013, Study 3)** deliberately recruit **non-student adult consumers** rather than relying solely on 19-year-old psychology undergraduates?",
        options: [
          "Psychology undergraduates are strictly prohibited by BPS ethical guidelines from completing Likert scales about charitable donations or personal childhood memories",
          "Adult consumers have longer life histories for nostalgic reflection and real purchasing power as the actual target audience for print adverts, improving population and mundane validity",
          "Older adult consumers experience stronger biological hunger drives under Hull's model, making them easier to motivate with food-themed charity print advertisements",
          "Recruiting adult consumers eliminated the intention-behaviour gap entirely by guaranteeing that every participant donated real cash immediately after reading the advert",
        ],
        answerIndex: 1,
        explanation:
          "Testing real adult donors/consumers rather than only young students strengthens **generalisability (population validity)** to the real consumers that adverts target, who earn incomes and hold decades of personal nostalgic memories.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Who actually buys advertised products and has decades of childhood memories?",
          "Why are non-student adult samples prized in consumer psychology?",
        ],
        strategy: "Evaluate sample representativeness",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q08",
        question:
          "In **Merchant et al. (2013, Study 3)**, one limitation of measuring **behavioural intentions** (how likely participants were to buy the product) on a rating scale right after viewing the advert is that:",
        options: [
          "Stated intentions do not always translate 1:1 into actual purchases in real life (the intention-behaviour gap)",
          "Independent-measures designs suffer from severe practice order effects between Advert 1 and Advert 2",
          "Print adverts cannot control wording across participants",
          "Quantitative Likert data cannot be summarised with a mean",
        ],
        answerIndex: 0,
        explanation:
          "Rating *how likely* you are to buy costs nothing financially, whereas a real purchase involves real cost — so self-reported **behavioural intentions** may overestimate real-world buying (**ecological / predictive validity limit**).",
        difficulty: "challenge",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Compare ticking '7 = very likely to buy' on a survey versus opening your wallet.",
          "Why didn't independent measures suffer from order effects?",
        ],
        strategy: "Critique operationalisation of DV",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q09",
        question:
          "Which major scientific criticism targets **Maslow's humanistic methodology** for defining **self-actualisation**?",
        options: [
          "Maslow extrapolated human self-actualisation exclusively from animal experiments with hungry laboratory rats in Skinner boxes, ignoring conscious human meaning and values",
          "Maslow relied strictly on invasive physiological blood-glucose and hormone assays inside darkened hospital labs, reducing self-actualisation to mechanistic cellular homeostasis",
          "Maslow hand-picked a tiny biographical sample of mostly Western figures he personally admired (such as Lincoln and Einstein), creating subjective researcher bias and low falsifiability",
          "Maslow based his hierarchy solely on large quantitative Likert surveys across 123 countries, omitting qualitative case detail about individual emotional growth and belonging",
        ],
        answerIndex: 2,
        explanation:
          "Maslow derived the traits of self-actualised people via qualitative biographical analysis of a small, subjective, mostly Western male elite — introducing **investigator bias**, **cultural/gender bias**, and **low falsifiability**.",
        difficulty: "challenge",
        guideRef: "maslow-hierarchy",
        hints: [
          "How did Maslow originally choose his examples of 'self-actualised' people?",
          "Consider subjectivity, small biographical sample and Western bias.",
        ],
        strategy: "Critique humanistic evidence base",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q10",
        question:
          "Large cross-national survey data by **Tay & Diener (2011)** across **123 countries** modified Maslow's theory by showing that:",
        options: [
          "Maslow's need categories are uniquely Western constructs that failed to correlate with life satisfaction anywhere outside North America and Western Europe",
          "Human needs are universal, but people gain psychological wellbeing from social love and mastery in parallel even before lower survival/safety needs are 100% fulfilled",
          "Maslow's strict bottom-up sequence holds rigidly across all 123 nations, with zero wellbeing benefit from friendships or respect until food and shelter are 100% secure",
          "Only extrinsic financial income and operant workplace tokens predicted life satisfaction worldwide, whereas social belonging and autonomy showed no measurable impact",
        ],
        answerIndex: 1,
        explanation:
          "Tay & Diener (2011) confirmed Maslow's list of universal needs holds globally, **but** refuted strict sequential gating: social belonging, respect and autonomy boost life satisfaction **simultaneously/in parallel** even when basic needs remain partially unmet.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Did Tay & Diener scrap Maslow's needs entirely, or challenge their strict one-at-a-time order?",
          "Think 'overlapping waves in parallel' vs 'locked staircase'.",
        ],
        strategy: "Use modern cross-cultural evidence",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q11",
        question:
          "A researcher tests **Locke & Latham's Goal-Setting Theory** by randomly assigning 40 typists to **Group 1** (*'Type at least 65 words per minute with under 3 errors in 10 minutes'*) or **Group 2** (*'Do your absolute best for 10 minutes'*). What are the **operationalised IV and DV**?",
        options: [
          "IV: Words typed per minute and error count in 10 minutes; DV: Goal condition (specific SMART target vs vague 'do your best' instruction)",
          "IV: Total sample size of 40 typists allocated to the lab; DV: Self-reported intrinsic enjoyment rated on a seven-point Likert questionnaire",
          "IV: Standardised 10-minute session length across both groups; DV: Random assignment of typists into Group 1 versus Group 2",
          "IV: Goal condition (specific SMART target vs vague 'do your best' instruction); DV: Words typed per minute and error count in 10 minutes",
        ],
        answerIndex: 3,
        explanation:
          "The manipulated **Independent Variable (IV)** is the goal instruction condition (**SMART specific target vs 'do your best'**), and the measured **Dependent Variable (DV)** is objective typing performance (**words per minute / errors in 10 minutes**).",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "IV = what the experimenter manipulates between Group 1 and Group 2.",
          "DV = the quantitative typing score measured at the end.",
        ],
        strategy: "Operationalise IV vs DV",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q12",
        question:
          "In a youth sport academy of **250 players**, **45 players** with controlling coaches drop out by season's end. What **percentage** of the academy persisted into the next season?",
        options: [
          "18%",
          "45%",
          "82%",
          "205%",
        ],
        answerIndex: 2,
        explanation:
          "Dropout count = 45, so **persisters** = 250 − 45 = **205 players**. Percentage persisting = (205 ÷ 250) × 100 = **82%**. (18% is the dropout percentage — read the stem carefully!)",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Careful: the question asks for the percentage who *persisted*, not who dropped out!",
          "Subtract 45 from 250 first, then divide by 250 and multiply by 100.",
        ],
        strategy: "Read target subgroup carefully",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q13",
        question:
          "Why is **Hull's Drive-Reduction Theory** often criticised as **biologically reductionist** when applied to complex human ambitions?",
        options: [
          "It focuses exclusively on holistic self-actualisation, personal meaning and cultural values while ignoring bodily survival needs such as hunger, thirst and homeostasis",
          "It reduces rich cognitive, cultural and value-driven human strivings (like studying medicine or campaigning for justice) down to mechanistic tissue-deficit tension loops",
          "It relies exclusively on subjective biographical case studies and unstructured dream interviews, preventing researchers from testing hypotheses under lab conditions",
          "It attributes all human behaviour strictly to conscious SMART goal-setting and verbal classroom tokens, denying that biological tissues or hormones affect motivation",
        ],
        answerIndex: 1,
        explanation:
          "Explaining human motivation purely via cellular deficits and tension-reduction reflexes (**biological reductionism**) overlooks conscious future planning (**SMART goals**), intrinsic curiosity (**SDT**) and humanistic meaning (**Maslow**).",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "What does 'biological reductionism' mean in CIE Psychology?",
          "Contrast cellular tissue deficits with conscious long-term human values.",
        ],
        strategy: "Apply reductionism vs holism debate",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q14",
        question:
          "An ethical psychologist designing a school motivation study wants to test token reinforcement **without** harming keen learners via the overjustification effect. Which safeguard is most appropriate?",
        options: [
          "Offer large expected cash prizes to the keenest readers for every chapter they finish for a month, then withdraw all rewards abruptly without debriefing to test extinction",
          "Attach token reinforcement strictly to students' favourite voluntary art hobbies while withholding verbal feedback, ensuring external rewards completely replace internal interest",
          "Display named students' weekly token rankings publicly on the classroom noticeboard and remove break-time privileges from the lowest scorers to maintain strong extrinsic pressure",
          "Apply token contingencies only to an initially low-interest routine task, pair with sincere competence praise, fade tokens gradually toward self-chosen SMART goals, and debrief fully",
        ],
        answerIndex: 3,
        explanation:
          "Protection from psychological/educational harm requires avoiding crowding out existing intrinsic passion: using tokens only on unappealing baseline habits, pairing with informational competence feedback, **gradually fading** external tokens into autonomous SMART goals, and debriefing ethically.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Remember CIE ethics: **protection from harm** means not damaging students' long-term love of learning!",
          "How do applied psychologists transition smoothly from tokens to internal self-regulation?",
        ],
        strategy: "Combine ethics with fading strategy",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q15",
        question:
          "Which statement accurately compares **psychodynamic motivation** (Merchant et al. 2013) with **cognitive goal-setting** (Locke & Latham 1990)?",
        options: [
          "Psychodynamic motivation emphasises partly unconscious emotional memories and nostalgia, whereas cognitive goal-setting emphasises conscious, explicit SMART targets and rational self-monitoring",
          "Psychodynamic motivation relies on explicit written SMART checklists and stopwatch progress tracking, whereas cognitive goal-setting explores unconscious childhood nostalgia and emotional longing",
          "Both theories are strictly biologically reductionist models claiming human action is driven solely by cellular tissue deficits and hypothalamic homeostasis with zero cognitive or emotional role",
          "Psychodynamic motivation applies only to classroom token economies with wooden chips, whereas cognitive goal-setting applies solely to clinical dream analysis and cannot be used in workplaces",
        ],
        answerIndex: 0,
        explanation:
          "Psychodynamic/nostalgic approaches (**Merchant et al. 2013**) highlight **implicit emotional longing and unconscious anxiety-buffering**, whereas **Locke & Latham's Goal-Setting Theory** focuses on **explicit, conscious target-setting (SMART)**, attention and feedback.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Contrast conscious explicit planning (Locke & Latham) with emotional/unconscious past longing (Merchant et al.).",
          "Check which theory uses SMART targets versus nostalgic charity imagery.",
        ],
        strategy: "Compare conscious vs unconscious approaches",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q16",
        question:
          "On an A-B-A classroom participation graph, how can a psychologist distinguish **simple operant extinction** (as seen in **Boniecki & Moore, 2003**) from the **overjustification effect** during Phase A2?",
        options: [
          "Extinction drives participation permanently to 100%, whereas overjustification leaves participation unchanged at Phase B levels",
          "Extinction only appears in laboratory rats pressing levers, whereas overjustification only appears in university lectures",
          "Extinction returns behaviour roughly back to original Phase A1 baseline, whereas overjustification drops behaviour noticeably below original Phase A1 baseline",
          "Extinction lowers response latency permanently to 1.5 seconds, whereas overjustification raises response latency only during Phase B",
        ],
        answerIndex: 2,
        explanation:
          "When operant tokens stop for a low-interest task, **extinction** returns responding back to the original **Phase A1 baseline** (as in Boniecki & Moore, 2003). By contrast, the **overjustification effect** erodes pre-existing intrinsic enjoyment so post-reward engagement falls **below** the original Phase A1 baseline. Confusing simple return-to-baseline extinction with overjustification is a subtle CIE evaluation trap.",
        difficulty: "challenge",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Compare Phase A2 height against Phase A1 baseline on the graph.",
          "If students still enjoy a task less than *before* tokens ever started, which effect happened?",
        ],
        strategy: "Compare Phase A2 vs Phase A1 baseline",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q17",
        question:
          "In **Nevis's (1983)** cross-cultural evaluation of **Maslow's Hierarchy of Needs** in China, how did workplace motivational priorities differ from Maslow's Western model?",
        options: [
          "Physiological survival needs like food and sleep were removed completely from the workplace hierarchy",
          "Individual solo self-actualisation sat at the base of the pyramid ahead of physical safety and shelter",
          "Extrinsic monetary tokens replaced all social belonging and emotional relationships across every tier",
          "Social belonging and contribution to the wider group took priority at the foundation and pinnacle over individualistic self-fulfilment",
        ],
        answerIndex: 3,
        explanation:
          "**Nevis (1983)** observed that in **collectivist** Chinese culture, **social belonging and societal contribution** sit at the foundation and summit of human striving rather than solo Western self-actualisation—directly demonstrating **cultural ethnocentrism** in Maslow's original pyramid. A common mistake is thinking collectivist models discard survival needs altogether rather than reorganising social vs individual priorities.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Contrast Western individualist self-fulfilment with collectivist group duty and belonging.",
          "Recall how Nevis (1983) re-ordered belonging and societal contribution in China.",
        ],
        strategy: "Cite named cross-cultural critique",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q18",
        question:
          "A supermarket chain ties cashier bonuses strictly to *items scanned per minute*. Scan speed jumps by 22%, yet cashiers stop greeting customers, crush fragile fruit, and refuse to assist elderly shoppers. Which documented limitation of rigid **SMART goal-setting** does this pattern illustrate?",
        options: [
          "Biological reductionism — cashiers prioritised cellular blood-glucose deficits over customer service",
          "Amotivation — cashiers lacked any intention to scan items once targets became specific",
          "Tunnel vision — rigid numerical quotas narrow focus exclusively onto the measured metric while neglecting unmeasured teamwork, quality or ethics",
          "The overjustification effect — cashiers were originally scanning groceries for pure unpaid intrinsic hobby joy",
        ],
        answerIndex: 2,
        explanation:
          "Locke & Latham's evaluation highlights **tunnel vision**: overly rigid, externally imposed numerical metrics lead workers to obsess over the single quantified score (*items per minute*) while sacrificing unmeasured behaviours like care, teamwork and ethical conduct. Students often mislabel any workplace bonus failure as the **overjustification effect**, forgetting that overjustification requires high initial intrinsic love for the task.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Notice that scan speed actually *rose*—so cashiers weren't amotivated, they just ignored everything *unmeasured*.",
          "Recall the exact evaluation term from the guide for narrowly chasing one measured number at the expense of ethics or teamwork.",
        ],
        strategy: "Identify goal-setting side effect",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q19",
        question:
          "Why do experimental psychologists criticise Maslow's Tier 5 concepts of **self-actualisation** and **peak experiences** as having **low falsifiability**?",
        options: [
          "Because every human achieves peak experiences identically at age 18, leaving zero individual variation to study",
          "Because Maslow restricted peak experiences strictly to quantifiable stopwatch times inside controlled laboratory experiments",
          "Because self-actualisation can only be measured through invasive blood-glucose and core-temperature recordings",
          "Because they are vaguely operationalised, deeply subjective internal states that cannot be objectively measured or disproved in controlled tests",
        ],
        answerIndex: 3,
        explanation:
          "Scientific theories require clear operational definitions that allow predictions to be tested and potentially disproved (**falsifiability**). Because **self-actualisation** and **peak experiences** are vague, personal and subjective, researchers struggle to measure them objectively. A frequent misconception is confusing *low falsifiability* with *low ecological validity*—the issue here is untestable subjective definitions, not lab artificiality.",
        difficulty: "challenge",
        guideRef: "maslow-hierarchy",
        hints: [
          "Ask how two independent observers could objectively prove someone did or did not reach 'peak fulfilment'.",
          "Link vague subjective definitions to the scientific criterion of falsifiability.",
        ],
        strategy: "Apply scientific falsifiability critique",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m3-q20",
        question:
          "In a basketball free-throw SMART intervention, a player improves from **18 out of 30** shots made at baseline to **24 out of 30** shots made after three weeks of daily practice. By how many **percentage points** did her free-throw accuracy increase?",
        options: [
          "6 percentage points",
          "18 percentage points",
          "20 percentage points",
          "33.3 percentage points",
        ],
        answerIndex: 2,
        explanation:
          "Baseline accuracy = (18 ÷ 30) × 100 = **60%**. Post-intervention accuracy = (24 ÷ 30) × 100 = **80%**. The increase is 80 − 60 = **20 percentage points**. Watch out for two classic maths traps: **6** is the raw difference in shots (not out of 100), and **33.3%** is the *relative percentage increase* (6 ÷ 18 × 100) rather than percentage points.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Convert both 18/30 and 24/30 into percentages first.",
          "Subtract the baseline percentage from the post-intervention percentage to find percentage points.",
        ],
        strategy: "Convert fractions to % before subtracting",
      },
    ],
  },

  // =========================================================================
  // PAPER 4: Reinforcement, Maslow & SDT Deep Dive
  // =========================================================================
  {
    id: "motivation-and-needs-m4",
    title: "Motivation & Needs — MCQ Paper 4 (Reinforcement, Maslow & SDT Deep Dive)",
    questions: [
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q01",
        question:
          "Why does handing a university student a wooden chip within two seconds of answering a question solve a core operant conditioning timing problem?",
        options: [
          "Because wooden chips directly satisfy biological primary drives like hunger and cellular hydration",
          "Because immediate tokens replace the need for backup reinforcers or end-of-term exam grades",
          "Because end-of-term exam grades are weeks away and too delayed to reinforce today's hand-raise, whereas a token creates an immediate contingency",
          "Because two-second delays trigger unconscious psychodynamic nostalgia linked to primary-school childhood",
        ],
        answerIndex: 2,
        explanation:
          "In operant conditioning, reinforcement works fastest when delivered immediately after the target response. End-of-term exam credit is weeks away (**timing gap**), so handing over a physical **secondary reinforcer** (wooden chip) within seconds creates an immediate contingency. Students sometimes mistakenly claim tokens are **primary reinforcers**, forgetting that wooden chips hold zero biological survival value on their own.",
        difficulty: "warmup",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Think about how long a student normally waits between raising a hand today and seeing a final exam grade.",
          "How does a physical token bridge that delay between behaviour and backup reward?",
        ],
        strategy: "Explain operant immediacy",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q02",
        question:
          "In **Boniecki & Moore (2003)**, besides doubling directed participation (~48% to ~98–100%) and cutting response latency (~4.4 s to ~1.5 s), what happened to **non-directed spontaneous student questions** during Token Phase B?",
        options: [
          "Non-directed spontaneous questions also rose during Phase B before returning toward baseline in Phase A2",
          "Non-directed spontaneous questions fell to zero because students only spoke when offered wooden tokens",
          "Non-directed spontaneous questions were banned by the instructor to protect laboratory standardisation",
          "Non-directed spontaneous questions stayed at double the baseline level throughout Phase A2 withdrawal",
        ],
        answerIndex: 0,
        explanation:
          "Boniecki & Moore (2003) recorded that **non-directed spontaneous participation** also rose alongside directed answers during Token Phase B, before reverting when tokens were removed in Phase A2. A frequent student trap is assuming token economies *silenced* all unrewarded comments—in fact, breaking the initial classroom silence temporarily energised broader discussion too.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Recall how 'Breaking the Silence' affected overall classroom talk beyond answers to the instructor's directed questions.",
          "Did spontaneous comments drop to zero, or rise alongside directed answers?",
        ],
        strategy: "Recall secondary DV in named study",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q03",
        question:
          "In **Lepper, Greene & Nisbett's (1973)** classic nursery drawing experiment, how did children given an **unexpected** award *after* drawing compare with children **promised** the exact same award *before* drawing?",
        options: [
          "Both rewarded groups stopped drawing completely during free play two weeks later",
          "Children given an unexpected award drew half as much, whereas children promised an expected award drew twice as much",
          "Neither group changed at all because nursery children are too young to experience extrinsic motivation",
          "Children given an unexpected award maintained their intrinsic drawing interest, whereas children promised an expected award drew significantly less afterward",
        ],
        answerIndex: 3,
        explanation:
          "**Lepper, Greene & Nisbett (1973)** showed that only an **expected, tangible extrinsic reward** promised beforehand triggered the **overjustification effect** (shifting attribution from internal enjoyment to winning the certificate). An **unexpected** surprise award did *not* distort why children chose to draw in the first place. A common misconception is claiming *all* external rewards destroy intrinsic motivation regardless of expectancy.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Ask whether children who did *not* know a prize was coming could attribute their drawing to chasing a prize.",
          "Expected tangible rewards trigger overjustification; unexpected rewards protect intrinsic joy.",
        ],
        strategy: "Separate expected vs unexpected rewards",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q04",
        question:
          "According to the behaviourist three-step model of a **token economy**, which action must come **first** before distributing tokens or backup rewards?",
        options: [
          "Removing all external privileges in a withdrawal baseline phase",
          "Clearly operationalising the exact target behaviours that will earn tokens",
          "Surveying learners on their childhood nostalgia proneness",
          "Asking learners to write an open-ended biography of peak experiences",
        ],
        answerIndex: 1,
        explanation:
          "Step 1 of any behaviourist token economy is **operationalising target behaviours** unambiguously (e.g. *'raising a hand to respond to a seminar question'* rather than vague *'being engaged'*), so tokens (Step 2) can be delivered reliably and traded for backup reinforcers (Step 3). Skipping operationalisation causes inconsistent reinforcement and low inter-observer reliability.",
        difficulty: "warmup",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Before handing out a star or wooden chip, everyone must know *precisely* what observable behaviour earns it.",
          "Recall Step 1 of the three-step token economy framework in the guide.",
        ],
        strategy: "Sequence the 3 token-economy steps",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q05",
        question:
          "Within **B.F. Skinner's operant conditioning**, how does **positive reinforcement** in a token economy work to shape classroom participation?",
        options: [
          "By removing an unpleasant chore each time a student stays quiet during a lecture",
          "By deducting exam points immediately whenever a student gives a wrong answer",
          "By pairing a neutral bell tone with a biological reflex until salivation occurs",
          "By adding a desirable stimulus immediately after a target behaviour to increase the future frequency of that behaviour",
        ],
        answerIndex: 3,
        explanation:
          "**Positive reinforcement** specifically means **adding** a desirable stimulus (such as a wooden token exchangeable for extra credit) immediately after a target behaviour so that behaviour occurs **more frequently** in the future. Students often confuse positive reinforcement with **negative reinforcement** (removing an aversive stimulus) or **punishment** (deducting marks to decrease behaviour).",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "In Skinner's terminology, 'positive' means *adding* a stimulus and 'reinforcement' means *increasing* behaviour.",
          "Eliminate classical conditioning (bell/salivation) and punishment (deducting marks).",
        ],
        strategy: "Decode operant terminology precisely",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q06",
        question:
          "Nadia originally downloads a language app out of sheer curiosity for Spanish idioms. After building a 200-day streak of XP gems, she stops reading grammar explanations and rushes 60-second easy reviews at 11:55 pm solely to avoid breaking her streak. Which motivational shift occurred?",
        options: [
          "A shift from Tier 1 physiological hunger to Tier 5 self-actualisation peak experiences",
          "A shift from biological drive-reduction to psychodynamic nostalgic longing",
          "A shift in locus of causality from intrinsic curiosity to extrinsic avoidance of losing an external token streak",
          "A shift from controlled external regulation to autonomous mastery-focused engagement",
        ],
        answerIndex: 2,
        explanation:
          "Gamified XP gems and streak counters act as **secondary token reinforcers**; Nadia's **locus of causality** shifted from **intrinsic** fascination with Spanish idioms to anxious **extrinsic** compliance (avoiding loss of an external badge). A tempting trap is assuming gamified points automatically deepen mastery—when protecting a streak replaces curiosity, motivation becomes externally controlled.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Compare *why* Nadia opened the app on Day 1 versus *why* she opens it at 11:55 pm on Day 200.",
          "Ask whether her reason for acting is still inside the language itself or tied to an external counter.",
        ],
        strategy: "Track locus-of-causality shift",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q07",
        question:
          "In a replication modelled on **Boniecki & Moore (2003)** (the original ran 11 class meetings), the study spanned 24 class sessions across three equal phases (**A1: 8 classes, B: 8 classes, A2: 8 classes**), with **6** instructor-posed directed questions in every class. How many directed questions were posed during **Phase B alone**?",
        options: [
          "48 directed questions",
          "63 directed questions",
          "96 directed questions",
          "144 directed questions",
        ],
        answerIndex: 0,
        explanation:
          "Phase B lasted **8 classes** with **6** directed questions per class, giving 8 × 6 = **48 directed questions**. Avoid the traps of picking **144** (total across all 24 classes in A1 + B + A2 combined), **96** (two phases combined), or **63** (the number of undergraduates in the original Boniecki & Moore sample).",
        difficulty: "challenge",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Read the question carefully: it asks for Phase B *alone*, not all 24 sessions.",
          "Multiply the number of classes in Phase B (8) by the directed questions per class (6).",
        ],
        strategy: "Check target phase before multiplying",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q08",
        question:
          "Why did **Abraham Maslow (1943)** position his Hierarchy of Needs inside the **humanistic approach** rather than behaviourism or psychoanalysis?",
        options: [
          "Because he wanted to prove humans respond identically to laboratory rats chasing food pellets in operant chambers",
          "Because he rejected rigid reward-chasing behaviourism and deterministic psychoanalysis, viewing people as holistic, conscious agents striving for personal growth",
          "Because he argued all motivation reduces strictly to cellular fluid balance and core body temperature regulation",
          "Because he proposed that early childhood unconscious conflicts permanently lock adult behaviour into neurotic defence mechanisms",
        ],
        answerIndex: 1,
        explanation:
          "Maslow's **humanistic** approach explicitly rejected both mechanistic behaviourism (humans as passive reward-chasers) and deterministic psychoanalysis, emphasising **holistic**, conscious human agency and personal growth toward **self-actualisation**. Mixing up humanistic agency with Freudian **unconscious determinism** or Hull's **biological reductionism** is a classic Paper 2 approaches confusion.",
        difficulty: "warmup",
        guideRef: "maslow-hierarchy",
        hints: [
          "What core view of human nature defines the humanistic approach?",
          "Eliminate statements describing rats/pellets (behaviourism), cellular balance (biological), and unconscious neurosis (psychodynamic).",
        ],
        strategy: "Match theory to its psychological approach",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q09",
        question:
          "According to Maslow's framework of school and workplace wellbeing, what consequence is most typical when **Tier 2 (Safety needs)** goes chronically unmet?",
        options: [
          "Chronic hypervigilance, persistent fear, and an inability to focus on higher academic or creative tasks",
          "Immediate physical exhaustion and cellular dehydration overriding basic organ homeostasis",
          "Quiet existential restlessness despite enjoying complete comfort, friends and career awards",
          "Heightened intrinsic curiosity driven by optimal Yerkes-Dodson moderate arousal",
        ],
        answerIndex: 0,
        explanation:
          "When **Tier 2 Safety needs** (anti-bullying protection, safe housing, job stability) are unmet, people experience **chronic hypervigilance, fear, and inability to focus**. Students often confuse Tier 2 consequences with **Tier 1 Physiological** outcomes (physical exhaustion/survival failure) or **Tier 5** outcomes (restlessness despite comfort).",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Think about how a bullied student or insecure worker feels day-to-day when physical/emotional security is absent.",
          "Distinguish fear/hypervigilance (Tier 2) from bodily exhaustion (Tier 1) and unfulfilled restlessness (Tier 5).",
        ],
        strategy: "Match unmet tier to psychological consequence",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q10",
        question:
          "After eating a hearty bowl of ramen, Elena completely stops thinking about food; yet after composing her first piano prelude, her enthusiasm to compose a full sonata grows even stronger. Which distinction in **Maslow's theory** does Elena demonstrate?",
        options: [
          "Primary biological drives strengthen endlessly after eating, whereas secondary drives switch off permanently once rewarded",
          "External esteem needs belong to Tier 5 growth motivation, whereas internal mastery belongs to Tier 1 survival",
          "Extrinsic tokens create lasting musical enjoyment, whereas intrinsic appetite fades through the overjustification effect",
          "Deficiency (D) needs like hunger subside once satisfied, whereas the Tier 5 growth (B) need intensifies as a person pursues creative potential",
        ],
        answerIndex: 3,
        explanation:
          "Maslow contrasted **deficiency D-needs** (Tiers 1–4, such as hunger), where motivation **subsides once deprivation is resolved**, with **Tier 5 Self-Actualisation (a growth B-need)**, where engaging in creativity or inquiry **sustains or intensifies** further striving. A common exam error is describing Tier 5 as a deficiency need that switches off once 'completed'.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Notice the opposite motivational trajectories: ramen switches desire OFF, while composing switches desire UP.",
          "Link 'switches off when full' to D-needs and 'grows stronger when engaged' to B-needs.",
        ],
        strategy: "Apply D-need vs B-need dynamics",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q11",
        question:
          "Which historical or real-world example is used in CIE 0266 to illustrate a **non-sequential exception** where people pursue **Tier 5 self-actualisation** while risking **Tier 1 or Tier 2** needs?",
        options: [
          "University undergraduates raising hands faster for wooden tokens worth one extra exam point",
          "Teenage Spanish footballers quitting competitive clubs when coaches restrict their choice and belonging",
          "Impoverished artists like Van Gogh, political hunger strikers like Mahatma Gandhi, or mountaineers risking physical safety",
          "Adult consumers rating nostalgic print adverts for an amusement park, a food item and a TV channel",
        ],
        answerIndex: 2,
        explanation:
          "Figures such as **Van Gogh** (creating transformative art amid poverty), **Mahatma Gandhi** (political hunger strikes for moral purpose), and **mountaineers** risking physical safety show people striving for **Tier 5 self-actualisation** despite unmet **Tier 1–2** survival/safety needs—challenging strict bottom-up progression. Avoid mixing these humanistic counter-examples with the compulsory studies for behaviourism, SDT, or nostalgia.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Look for examples where someone deliberately sacrifices food, comfort or physical safety for art, ethics or exploration.",
          "Eliminate the three compulsory empirical studies from other sections (Boniecki & Moore, Calvo et al., Merchant et al.).",
        ],
        strategy: "Match counter-examples to Maslow evaluation",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q12",
        question:
          "A student already enjoys loyal friendships and strong school grades, yet refreshes social media constantly craving extra 'likes' and feels hollow whenever a post receives low engagement. Why does this pose a conceptual puzzle for **Maslow's classification** of Tier 4 esteem?",
        options: [
          "Because Maslow placed social media likes at Tier 1 physiological survival alongside water and oxygen",
          "Because Maslow classified esteem as a deficiency (D) need that should subside once satisfied, yet intermittent external validation keeps craving active",
          "Because Maslow argued only collectivist societies seek peer admiration while individualists ignore social status",
          "Because Maslow defined esteem exclusively as internal personal mastery with zero external recognition component",
        ],
        answerIndex: 1,
        explanation:
          "Maslow classified **Tier 4 Esteem** as a **deficiency D-need** whose tension should fade once met; however, unpredictable external validation (such as social media likes) behaves like an intermittent operant schedule that keeps seeking behaviour active rather than switching off. Beware the trap of claiming Maslow ignored external esteem—Tier 4 explicitly includes *both* internal mastery and external recognition.",
        difficulty: "challenge",
        guideRef: "maslow-hierarchy",
        hints: [
          "Check whether Tier 4 Esteem is a D-need or a B-need in Maslow's hierarchy.",
          "If a D-need is supposed to subside once met, why doesn't chasing online likes switch off?",
        ],
        strategy: "Apply critical thinking to D-need assumptions",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q13",
        question:
          "Marcus enjoys good health, a secure permanent contract, close family friendships, and an industry award for senior architecture—yet he feels quietly restless drafting identical repetitive office blocks every day. Which tier of **Maslow's pyramid** explains his restlessness?",
        options: [
          "Physiological needs (Tier 1)",
          "Safety needs (Tier 2)",
          "Love and belonging needs (Tier 3)",
          "Self-actualisation (Tier 5)",
        ],
        answerIndex: 3,
        explanation:
          "Marcus has satisfied all four **deficiency tiers**—health (**Tier 1**), permanent contract (**Tier 2**), close friendships (**Tier 3**), and career award (**Tier 4 Esteem**)—leaving **Tier 5 Self-Actualisation** (creative fulfilment and realising unique potential) unexpressed, which produces restlessness despite external comfort. A frequent error is choosing **Esteem** even though the stem explicitly notes his industry award.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Tick off every satisfied tier in Marcus's life from bottom to top: health (1), contract (2), friends (3), award (4).",
          "Which single tier sits above Esteem and produces restlessness when comfort lacks creative meaning?",
        ],
        strategy: "Eliminate satisfied tiers systematically",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q14",
        question:
          "How does **Deci & Ryan's Self-Determination Theory** structure its three basic psychological needs compared with **Maslow's** five-tier pyramid?",
        options: [
          "Autonomy, competence and relatedness operate simultaneously in parallel like sunlight, water and soil—starving any one stunts flourishing",
          "Autonomy must be 100% completed before a learner is developmentally able to experience competence or social relatedness",
          "Relatedness replaces biological food and water as the single survival base beneath autonomous motivation",
          "Competence operates only in competitive sports, whereas autonomy and relatedness apply exclusively to adult workplaces",
        ],
        answerIndex: 0,
        explanation:
          "Unlike Maslow's sequential bottom-up ladder, **SDT** treats **autonomy, competence and relatedness** as three **simultaneous** psychological nutrients (like sunlight, water and soil for a plant): thwarting *any one* undermines intrinsic motivation even when the other two are met. Students sometimes mistakenly rank ARC into a rigid 1-2-3 staircase just like Maslow's tiers.",
        difficulty: "warmup",
        guideRef: "self-determination-theory",
        hints: [
          "Recall the plant metaphor from the guide: sunlight, water, and soil.",
          "Does a plant wait for 100% sunlight before using water, or does it need all three together?",
        ],
        strategy: "Contrast sequential vs parallel models",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q15",
        question:
          "Which classroom practice by a history teacher best builds **autonomy** inside **Self-Determination Theory** even when the national exam topics are fixed?",
        options: [
          "Issuing rigid surprise deadlines while monitoring students silently with strict seating surveillance",
          "Paying students two cash dollars for every compulsory worksheet handed in before Friday",
          "Explaining a clear rationale for the syllabus topic, welcoming student voice, and offering meaningful choice over presentation formats",
          "Assigning identical rote copying tasks to every student without explaining why the unit matters",
        ],
        answerIndex: 2,
        explanation:
          "In SDT, an **autonomy-supportive climate** does not require abolishing a syllabus—teachers support autonomy by **explaining meaningful rationales**, inviting **student voice**, and offering **meaningful choice** over how learners engage. A common misconception is assuming mandatory school exams make autonomy impossible unless students have total unregulated freedom.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Check the guide's Autonomy-Supportive vs Thwarting Climate table.",
          "Explaining *why* a task matters and giving meaningful voice fosters personal endorsement.",
        ],
        strategy: "Apply autonomy-supportive climate table",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q16",
        question:
          "A regional swimming coach keeps advanced teenage squad members repeating easy beginner kickboard drills all month while shouting vague comments like *'Come on, try harder!'* without technical tips. Which single **SDT psychological need** is most directly neglected?",
        options: [
          "Relatedness, because swimming takes place in separate pool lanes rather than a shared pitch",
          "Competence, because perceived mastery requires optimal challenge paired with specific constructive feedback",
          "Physiological homeostasis, because warm pool water disrupts hypothalamic thermoregulation",
          "Secondary drive conditioning, because no wooden extra-credit tokens were handed out poolside",
        ],
        answerIndex: 1,
        explanation:
          "SDT defines **competence** as feeling effective and increasingly skilled through **optimally challenging** tasks paired with **specific mastery feedback**. Tasks that are *far too easy* (not just tasks far too hard!) combined with vague criticism starve competence. Many students wrongly assume competence is only thwarted when tasks are impossibly hard, overlooking under-challenging boredom.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Notice the two clues: drills are *far too easy* and feedback is *vague* rather than specific.",
          "Which ARC need depends on optimal challenge plus clear, constructive mastery feedback?",
        ],
        strategy: "Spot both sides of optimal challenge",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q17",
        question:
          "Which coaching habit most directly thwarts **relatedness** in a youth netball squad according to **Self-Determination Theory**?",
        options: [
          "Showing blatant favouritism, cold rejection of quieter players, and pitting teammates against each other",
          "Explaining tactical reasons clearly while asking players to vote on warm-up drills",
          "Giving individualised footwork feedback tailored to each player's current skill level",
          "Setting a measurable target of 80% accurate chest passes during Wednesday training",
        ],
        answerIndex: 0,
        explanation:
          "**Relatedness** is the need to feel warmly connected, respected and cared for within a supportive group; **favouritism, cold rejection, and pitting teammates against each other** directly poison team belonging. Voting on drills supports **autonomy**, tailored footwork tips build **competence**, and measurable pass counts are **SMART goals**.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Relatedness is about warm social belonging, acceptance and mutual care.",
          "Which coaching behaviour actively breeds exclusion and rivalry inside the team?",
        ],
        strategy: "Identify relatedness-thwarting climate",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q18",
        question:
          "In **Calvo et al. (2010)**, what specific **methodological strength** made their 12-month prospective study more informative about adolescent dropout than a one-afternoon retrospective interview with former players?",
        options: [
          "It randomly assigned half the Spanish footballers to abusive coaches to prove pure experimental causation",
          "It tested an equal split of male and female players across ten individual and team sports worldwide",
          "It eliminated self-report questionnaires completely by measuring players' blood-glucose hormones",
          "It measured low psychological need satisfaction a full year *before* recording objective next-season persistence vs dropout, establishing temporal sequence",
        ],
        answerIndex: 3,
        explanation:
          "Tracking 492 teenage footballers **longitudinally** over 12 months established **temporal sequence**—showing unsatisfied autonomy and relatedness *preceded* quitting rather than being post-hoc excuses—while using an **objective behavioural DV** (actual persistence vs dropout). A classic exam error is claiming Calvo et al. randomly manipulated coaches; it was non-experimental.",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "Compare asking someone *after* they already quit why they left versus measuring their needs a year *before* anyone quits.",
          "Look for both temporal order (prospective longitudinal) and an objective behavioural outcome.",
        ],
        strategy: "Identify longitudinal design strength",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q19",
        question:
          "In **Calvo et al.'s (2010)** path and regression analyses of 492 Spanish male footballers, what **mediating pathway** linked unsatisfied psychological needs to quitting the sport a year later?",
        options: [
          "Unsatisfied needs triggered primary biological dehydration, forcing exhausted players off the pitch",
          "Unsatisfied needs eroded self-determined intrinsic motivation and elevated external regulation and amotivation, which directly predicted dropout",
          "Unsatisfied needs heightened nostalgic childhood memories, pulling players away toward charitable volunteering",
          "Unsatisfied needs doubled response latency to 4.4 seconds whenever coaches asked tactical questions",
        ],
        answerIndex: 1,
        explanation:
          "Calvo et al. (2010) found via path/regression analyses that thwarted **autonomy and relatedness** (competence did not significantly predict persistence) undermined **self-determined (intrinsic) motivation** and fuelled **external regulation and amotivation**, which in turn directly predicted **sport dropout** one season later. Be careful not to mix Calvo et al.'s SDT continuum pathway with Boniecki & Moore's 4.4 s latency data.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Follow the SDT diagram flow: Thwarted Needs → Quality of Motivation → Behavioural Outcome.",
          "Which motivation types rose in dropouts while intrinsic motivation fell?",
        ],
        strategy: "Trace path-analysis mediation",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m4-q20",
        question:
          "Two Year 11 classmates complete the same optional physics investigation. Mei completes it strictly because she feels intense guilt whenever she disappoints her parents; Tariq completes it because he genuinely wants to discover how pendulum length changes swing time. How does **SDT** distinguish their motivation?",
        options: [
          "Both Mei and Tariq show identical autonomous intrinsic motivation because neither receives a cash prize",
          "Mei demonstrates complete amotivation, whereas Tariq demonstrates controlled external regulation",
          "Mei demonstrates controlled regulation driven by guilt, whereas Tariq demonstrates autonomous intrinsic motivation driven by curiosity",
          "Mei demonstrates a Tier 5 growth need, whereas Tariq demonstrates a primary homeostatic survival drive",
        ],
        answerIndex: 2,
        explanation:
          "SDT focuses on the **quality** of motivation along the self-determination continuum: Mei acts under internal pressure (**guilt avoidance** = **controlled regulation**), whereas Tariq acts out of genuine curiosity and personal endorsement (**autonomous intrinsic motivation**). Students often miss that avoiding guilt still counts as *controlled* rather than *intrinsic* even when no cash prize is involved.",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "Ask whether acting solely to avoid disappointing parents feels freely chosen or internally pressured.",
          "SDT places guilt avoidance under controlled regulation, not autonomous intrinsic joy.",
        ],
        strategy: "Classify motivation quality on SDT continuum",
      },
    ],
  },

  // =========================================================================
  // PAPER 5: Biological Drives, Nostalgia & SMART Goals
  // =========================================================================
  {
    id: "motivation-and-needs-m5",
    title: "Motivation & Needs — MCQ Paper 5 (Biological Drives, Nostalgia & SMART Goals)",
    questions: [
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q01",
        question:
          "In **Clark Hull's (1943) Drive-Reduction Theory**, what biological principle describes the body's self-regulation of stable internal conditions such as core temperature (~37 °C), blood glucose and hydration?",
        options: [
          "Self-actualisation",
          "Homeostasis",
          "Amotivation",
          "Ethnocentrism",
        ],
        answerIndex: 1,
        explanation:
          "**Homeostasis** is the physiological maintenance of a stable internal bodily environment (such as ~37 °C core temperature, hydration and blood glucose); deviations from homeostasis initiate Hull's need-and-drive loop. A common student error is confusing biological **homeostasis** with humanistic **self-actualisation**, which sits at the apex of Maslow's pyramid.",
        difficulty: "warmup",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Think of the biological term meaning keeping internal bodily states steady and balanced.",
          "Remember the root 'homeo-' (similar/steady) + '-stasis' (standing stable).",
        ],
        strategy: "Recall biological core term",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q02",
        question:
          "What is the exact four-step causal loop proposed by **Hull's (1943) Biological Drive-Reduction Theory**?",
        options: [
          "External incentive pull → personal nostalgia → emotional empathy → voluntary donation",
          "Specific measurable goal → timely progress feedback → autonomous endorsement → skill mastery",
          "Immediate secondary token → hand-raising behaviour → delayed backup credit → operant extinction",
          "Homeostatic imbalance / physiological need → psychological drive tension → drive-reducing behaviour → homeostasis restored",
        ],
        answerIndex: 3,
        explanation:
          "Hull's four-step biological sequence (**I-N-D-B-R**) flows from **homeostatic imbalance / physiological need** → **unpleasant psychological drive** → **drive-reducing behaviour** → **homeostasis restored** (which reinforces the successful habit). Confusing this internal biological *push* sequence with cognitive *incentive pull* or *operant token contingencies* is a classic topic-mixing trap.",
        difficulty: "warmup",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Use the mnemonic I-N-D-B-R from the guide.",
          "Start with a bodily imbalance (need) and end with restored physiological balance (drive reduction).",
        ],
        strategy: "Apply I-N-D-B-R sequence mnemonic",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q03",
        question:
          "According to **Hull's Drive-Reduction Theory**, *how* does a **secondary (acquired) drive** such as striving for exam grades or cash develop motivating power?",
        options: [
          "Through classical or operant association with innate primary survival drives like food, shelter and comfort",
          "Through innate genetic wiring inside the hypothalamus present in every newborn infant from birth",
          "Through subjective peak experiences encountered after satisfying Maslow's Tier 4 esteem needs",
          "Through unconscious childhood nostalgia triggered by vintage family advertisements",
        ],
        answerIndex: 0,
        explanation:
          "Newborns do not innately crave banknotes or exam grades; **secondary drives** acquire motivating force through **classical or operant learning/association** with satisfying **primary biological drives** (food, shelter, warmth). Students frequently fall into the trap of labelling money a *primary drive* simply because adults need it to buy groceries in modern life.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Ask whether babies are born wanting grades or whether they *learn* their value over time.",
          "Recall how secondary drives become linked to primary survival needs in Hull's model.",
        ],
        strategy: "Explain associative learning of secondary drives",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q04",
        question:
          "Which everyday behaviour is **best** explained by **Hull's Biological Drive-Reduction Theory** rather than Incentive Theory or psychodynamic nostalgia?",
        options: [
          "Paying to ride a steep vertical rollercoaster right after a restful morning",
          "Buying a limited-edition retro comic book because it recalls happy primary-school summers",
          "Shivering in a freezing 5 °C bus shelter and zipping up a thermal winter coat to restore ~37 °C core temperature",
          "Ordering a caramel sundae after eating a three-course dinner strictly because the dessert trolley looks tempting",
        ],
        answerIndex: 2,
        explanation:
          "Putting on a thermal coat when shivering restores **core body temperature (~37 °C)**—a textbook biological **homeostatic drive-reduction** loop. Rollercoasters challenge Hull via **optimal arousal**, retro comics fit **psychodynamic nostalgia**, and eating dessert while full fits **Cognitive Incentive Theory ('pull')**.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Look for a genuine internal physiological deficit (~37 °C temperature, water, glucose, sleep) that the action removes.",
          "Eliminate thrill-seeking, nostalgic shopping, and eating while completely full.",
        ],
        strategy: "Match scenario to homeostatic push",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q05",
        question:
          "In **Cognitive Incentive Theory ('pull')**, which two cognitive factors determine how strongly an external stimulus draws goal-directed approach behaviour?",
        options: [
          "Core body temperature and hypothalamic cellular dehydration",
          "The perceived value of the external stimulus and the person's expectancy of obtaining it",
          "The number of wooden tokens earned and response latency in seconds",
          "Unconscious ego-defence mechanisms and personal nostalgia proneness",
        ],
        answerIndex: 1,
        explanation:
          "**Cognitive Incentive Theory** proposes that humans are pulled forward by an external stimulus's **perceived value** (how attractive/desirable it seems) alongside **expectancy** (how likely we believe our action will obtain it), even without biological deprivation. Mixing up cognitive *value and expectancy* with Hull's *hypothalamic deficits* blurs the push-versus-pull distinction.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Incentive Theory is a *cognitive* pull theory—what do you evaluate in your mind about an external prize?",
          "Recall the two words paired in the guide: perceived ____ and ____ of external stimuli.",
        ],
        strategy: "Recall exact Incentive Theory components",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q06",
        question:
          "During a quiet, monotonous two-hour spreadsheet checking shift in a warm dim room, a clerk grows drowsy and misses nine obvious numerical typos. Where does this clerk sit on the **Yerkes-Dodson (1908)** inverted-U curve?",
        options: [
          "On the far-left under-arousal slope, where low alertness and boredom impair performance below the optimal peak",
          "At the exact top apex of moderate optimal arousal, where alertness maximises cognitive accuracy",
          "On the far-right over-arousal slope, where acute panic and adrenaline cause motor choking",
          "Completely off the curve, because the Yerkes-Dodson Law applies only to physical athletic sprints",
        ],
        answerIndex: 0,
        explanation:
          "Performance drops at **both** ends of the **Yerkes-Dodson inverted-U**: monotony and drowsiness place the clerk on the **left (under-arousal / boredom)** slope, well below moderate optimal alertness. Many students associate Yerkes-Dodson *only* with exam panic on the right slope and forget that under-arousal also degrades accuracy.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Picture the x-axis of the Yerkes-Dodson graph running from Low Arousal (left) to High Arousal (right).",
          "Is a drowsy clerk bored (low arousal) or panicking (high arousal)?",
        ],
        strategy: "Locate both low and high arousal tails",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q07",
        question:
          "How does the **Yerkes-Dodson Law (1908)** resolve the sensation-seeking puzzle (such as bungee jumping, horror movies and curiosity exploration) that **Hull's Drive-Reduction Theory** fails to explain?",
        options: [
          "By proving sensation-seekers possess damaged hypothalami that can no longer detect hunger or thirst",
          "By showing thrill-seekers only jump out of planes to win backup cash vouchers in a token economy",
          "By demonstrating that extreme panic always produces the highest level of human task performance",
          "By proposing that organisms strive for a moderate optimal level of arousal rather than zero physiological tension",
        ],
        answerIndex: 3,
        explanation:
          "Hull assumed organisms always seek *zero* internal tension; the **Yerkes-Dodson optimal arousal** perspective explains that when arousal drops too low (boredom), humans actively seek exciting stimulation to reach their **optimal level of arousal**—not zero arousal. Avoid the misconception that optimal arousal means *maximum* panic-level arousal.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Contrast 'zero tension' (Hull) with 'just the right moderate amount of arousal' (Yerkes-Dodson).",
          "Why does a bored, well-fed person seek out a thrilling rollercoaster?",
        ],
        strategy: "Contrast zero tension vs optimal arousal",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q08",
        question:
          "Applying **Sigmund Freud's psychodynamic approach** to modern consumer psychology, what underlying emotional function does **nostalgia** serve beneath full conscious awareness?",
        options: [
          "It calculates the exact rational cost-benefit return of every charitable tax deduction",
          "It restores cellular hydration and core body temperature after intense exercise",
          "It acts as a warm longing for an idealised personal past that unconsciously buffers anxiety, loneliness and existential threat",
          "It pairs wooden classroom chips immediately with delayed extra-credit exam marks",
        ],
        answerIndex: 2,
        explanation:
          "Drawing on Freud's emphasis on unconscious wishes and ego-defence mechanisms, consumer psychologists view **nostalgia** as a bittersweet, warm longing for an idealised personal past that **unconsciously buffers anxiety, loneliness and existential threat**. Confusing psychodynamic nostalgia with *rational cost-benefit calculation* contradicts the core finding of Merchant et al. (2013).",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Think about Freud's focus on unconscious emotions and defence mechanisms soothing anxiety.",
          "How does longing for 'the good old days' protect against loneliness or stress?",
        ],
        strategy: "Link nostalgia to psychodynamic defence",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q09",
        question:
          "**Merchant, LaTour, Ford & LaTour (2013, Study 3)** used only nostalgic adverts, with no control advert. A researcher extending the study to charity appeals shows a control group a **non-nostalgic print advert for the exact same charity** rather than an advert for an unrelated retail brand. Why?",
        options: [
          "To make the control advert deliberately confusing and illegible so participants would rate empathy at zero",
          "To convert the study into a repeated-measures design where every participant evaluated two separate charities",
          "To ensure the control group experienced stronger biological hunger drives before answering the survey scales",
          "To hold the charity cause constant so higher donation intentions could be attributed cleanly to nostalgia",
        ],
        answerIndex: 3,
        explanation:
          "Using the **exact same charity** in both experimental and control adverts controls extraneous variables (such as pre-existing sympathy for that specific cause), strengthening **internal validity** so higher donation intentions can be attributed cleanly to the **nostalgia IV**. A common methods mistake is confusing holding a stimulus feature constant with using a *repeated-measures* design.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "If the nostalgic ad was for a children's hospital and the control ad was for a car wash, could you tell whether *nostalgia* caused higher donations?",
          "Identify which research-methods principle keeps extraneous cause differences constant across groups.",
        ],
        strategy: "Evaluate experimental control of IV",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q10",
        question:
          "Which exam statement commits a **classic CIE 0266 misconception** about the advertising method used in **Merchant et al. (2013, Study 3)**?",
        options: [
          "Writing that the researchers used print adverts for an amusement park, a food item and a television channel designed to evoke nostalgia",
          "Writing that the researchers flashed invisible subliminal messages below conscious perception rather than using visible nostalgic print adverts",
          "Writing that 145 non-student adults from an online consumer panel each viewed one of the adverts",
          "Writing that greater ad-evoked nostalgia predicted more favourable attitudes and behavioural intentions toward the advertised brands",
        ],
        answerIndex: 1,
        explanation:
          "A notorious CIE exam mistake is confusing **Merchant et al. (2013)** with **subliminal flashing messages**. In reality, Merchant et al. used **consciously visible nostalgic print adverts** (for an amusement park, a food item and a TV channel) that tapped partly unconscious emotional warmth and empathy—not hidden subliminal frames.",
        difficulty: "challenge",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Watch out for the word 'misconception'—three statements are accurate facts about Merchant et al. (2013), and one is a famous myth!",
          "Did Merchant et al. flash hidden invisible frames, or display normal print adverts evoking warm childhood memories?",
        ],
        strategy: "Spot the named study misconception",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q11",
        question:
          "According to **Locke & Latham (1990)**, why does telling a student to *'revise much harder and do your best'* consistently produce weaker output than a specific **SMART** revision target?",
        options: [
          "Vague wishes permit self-deception because almost any minimal effort counts as 'trying', without a concrete discrepancy detector to compare current progress against a target",
          "Vague instructions trigger excessive physiological arousal past the Yerkes-Dodson peak, causing instant test choking",
          "Specific goals eliminate the need for any task skill, commitment or regular progress feedback",
          "Telling students to 'do your best' automatically produces the overjustification effect by acting like a cash bribe",
        ],
        answerIndex: 0,
        explanation:
          "Locke & Latham showed that vague *'do your best'* intentions allow **self-deception** because almost any casual effort feels like 'trying'; a **SMART goal** acts as an immediate cognitive **discrepancy detector** comparing *'where I am today'* against an exact metric and date. Avoid the trap of claiming specific goals work *without* skill, feedback or commitment.",
        difficulty: "warmup",
        guideRef: "goal-setting-applications",
        hints: [
          "Recall the guide's 'Why it works' explanation for SMART goals.",
          "Why is it easy to fool yourself that you 'did your best' after only ten minutes of vague revision?",
        ],
        strategy: "Explain cognitive discrepancy detection",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q12",
        question:
          "Inside the **SMART** framework, how does making sure a target is **Achievable (Attainable)** directly reinforce **Self-Determination Theory**?",
        options: [
          "By guaranteeing every learner wins an unexpected cash voucher at the end of term regardless of effort",
          "By eliminating all measurable target numbers so learners never receive any constructive mastery feedback",
          "By stretching effort within current skill and resources without being impossible, preserving perceived competence",
          "By requiring learners to study in complete physical isolation without guidance from teachers or teammates",
        ],
        answerIndex: 2,
        explanation:
          "An **Achievable** SMART goal matches current capability and resources with an optimal stretch, directly protecting **SDT competence** (feeling capable and effective) rather than inducing helplessness from an impossible target. A common confusion is mixing **Achievable** (matches skill → **competence**) with **Relevant** (matches personal values → **autonomy**).",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Link 'stretching enough to spark effort without being impossible' to one of the three ARC needs.",
          "Which SDT need depends on tackling *optimally challenging* tasks?",
        ],
        strategy: "Cross-link SMART letter to SDT need",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q13",
        question:
          "When a teacher helps a learner ensure a SMART target is **Relevant / Realistic** to the learner's own values, aspirations and weekly commitments, which **SDT psychological need** is most directly supported?",
        options: [
          "Autonomy — because personally meaningful targets feel volitional and self-endorsed rather than externally imposed",
          "Primary biological drive reduction — because relevant goals lower blood glucose automatically",
          "Operant secondary reinforcement — because relevant goals act like wooden extra-credit tokens",
          "Nostalgic emotional buffering — because relevant goals recall idealised primary-school memories",
        ],
        answerIndex: 0,
        explanation:
          "Making a SMART goal **Relevant / Realistic** to a learner's personal values and real-world life fosters ownership and volitional endorsement, directly supporting **SDT autonomy**. Students occasionally misclassify *Relevant* as purely about difficulty—difficulty/skill fit belongs primarily to **Achievable** (**competence**), whereas personal value alignment fuels **autonomy**.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Read the guide's bullet for 'R — Realistic / Relevant'.",
          "When a goal genuinely matters to *your own* personal values, which ARC need is satisfied?",
        ],
        strategy: "Link Relevant criterion to autonomy",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q14",
        question:
          "A manager sets a trainee the goal: *'Resolve 35 support tickets per day with 95% customer accuracy by Friday.'* The trainee is eager and fully skilled, yet the IT system hides all daily ticket counts and error logs until the end of the quarter. Which **Locke & Latham (1990)** moderator is missing?",
        options: [
          "Goal specificity, because 35 tickets and 95% accuracy are too vague to understand",
          "Task ability, because the trainee lacks basic technical skills to resolve support tickets",
          "Time-boundedness, because no weekly deadline was attached to the target",
          "Timely feedback, because without progress data the trainee cannot detect discrepancies or adjust daily effort",
        ],
        answerIndex: 3,
        explanation:
          "Even when a SMART goal is clear, attainable, and accepted with high skill and commitment, Locke & Latham (1990) showed performance stalls without **timely feedback** (knowledge of results) so the worker can compare actual progress against the target. Always check *all* clues in the stem: skill and eagerness are explicitly present, isolating **feedback** as the missing link.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Check what the trainee *does* have (clear numbers, Friday deadline, eagerness, skill) versus what the IT system *hides*.",
          "Which Locke & Latham factor lets you monitor how close you are to 35 tickets and 95% accuracy?",
        ],
        strategy: "Diagnose missing Locke & Latham moderator",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q15",
        question:
          "Which athletic goal is a controllable **process / performance SMART goal** rather than a high-anxiety **outcome goal**?",
        options: [
          "'Beat every rival school at the regional athletics finals and bring home the gold trophy in July.'",
          "'Complete 30 basketball free throws every training afternoon for 3 weeks, raising accuracy to at least 24 out of 30.'",
          "'Finish ranked first in the entire national league regardless of how well other teams perform.'",
          "'Try my absolute hardest at basketball whenever I happen to feel inspired this season.'",
        ],
        answerIndex: 1,
        explanation:
          "Practising 30 free throws daily for 3 weeks aiming for 24/30 is fully **self-controllable** and satisfies all five **SMART** criteria (**process/performance goal**). Winning trophies or ranking first are **outcome goals** dependent on rivals' performance (spiking Yerkes-Dodson anxiety), while *'try my hardest whenever inspired'* is a vague *'do your best'* wish.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Eliminate any target that depends on defeating rivals (outcome goal) or lacks numbers/deadlines (vague wish).",
          "Look for an exact, controllable skill execution metric paired with a timeframe.",
        ],
        strategy: "Distinguish process vs outcome vs vague goals",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q16",
        question:
          "A rookie air-traffic control trainee is still learning basic radar symbols on Day 1. Drawing on **Locke & Latham's** research into complex unfamiliar skills, why might imposing an aggressive numerical *performance* target immediately backfire?",
        options: [
          "Because numerical performance quotas only improve simple physical athletics and never work for complex cognitive workplace tasks",
          "Because specific measurable targets drop physiological arousal down into drowsy boredom on the left side of the Yerkes-Dodson curve",
          "Because aggressive performance pressure overloads attention and causes errors before basic strategies are learned, favouring a learning goal first",
          "Because novice trainees automatically develop the behaviourist overjustification effect whenever radar screens display timed feedback",
        ],
        answerIndex: 2,
        explanation:
          "When tackling a **brand-new, complex cognitive skill** (such as air-traffic control or statistics), Locke & Latham noted that aggressive *performance* targets overload attention and degrade accuracy before core methods are learned—so setting **learning-strategy goals** first protects mastery and competence. Avoid the trap of claiming SMART goals *never* work in cognitive workplaces; timing and goal type matter.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Think about the difference between chasing a rapid output score on Day 1 versus mastering *how* to read the radar accurately first.",
          "Recall the guide's 'Think Deeper' insight on brand-new complex tasks like air-traffic control.",
        ],
        strategy: "Distinguish learning-strategy vs performance goals",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q17",
        question:
          "An engineering plant suffers chronic lateness, unsafe machinery shifts, strict micromanagement and vague annual appraisals. Which **multi-theory workplace redesign** aligns best with **Maslow, SDT and Locke & Latham**?",
        options: [
          "Introduce surprise cash fines for lateness while keeping unsafe shift hours unchanged",
          "Display inspiring self-actualisation posters above broken machines while telling workers to 'do their best'",
          "Isolate every engineer in a soundproof cubicle and impose an unnegotiable daily quota with no feedback",
          "Secure safe working hours and baseline welfare first (Maslow), grant task autonomy and team relatedness (SDT), and co-set participatory SMART milestones",
        ],
        answerIndex: 3,
        explanation:
          "Effective applied psychology integrates theories in logical order: satisfy **Maslow's physiological/safety baseline** first (safe hours, welfare), build an **SDT** climate (task autonomy and team relatedness instead of micromanagement), and replace vague annual reviews with **participatory SMART milestones**. Hanging self-actualisation posters over unsafe working conditions ignores Maslow's lower-tier priority.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Check the Workplace row of the guide's Domain Redesign table.",
          "Address safety baseline first, then autonomy/relatedness, then co-authored SMART goals.",
        ],
        strategy: "Integrate Maslow + SDT + SMART in workplace",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q18",
        question:
          "A school currently pays pupils $3 cash for every novel finished and nags them vaguely to *'revise harder'*. Which evidence-based **education redesign** fixes both motivational flaws?",
        options: [
          "Use mastery praise and co-authored SMART revision sprints, reserving tokens strictly for dull routine drills",
          "Double the cash payment to $6 per novel so pupils attribute all reading even more strongly to money",
          "Remove all revision schedules and deadlines completely so students only study when biological hunger strikes",
          "Replace mastery praise with public leaderboards shaming the lowest-scoring readers every Monday morning",
        ],
        answerIndex: 0,
        explanation:
          "Paying expected cash for novels risks the **overjustification effect** among keen readers, while *'revise harder'* is a weak vague prompt. Replacing both with **informational mastery praise**, **co-authored SMART revision sprints**, and reserving **token economies** (Boniecki & Moore) for genuinely dull routine drills reflects the guide's exact evidence-based education model.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Recall the Education row of the guide's Domain Redesign table.",
          "Protect intrinsic reading joy with verbal mastery praise, replace vague nagging with SMART sprints, and save tokens for dull drills.",
        ],
        strategy: "Apply evidence-based education redesign",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q19",
        question:
          "As part of her measurable SMART revision plan, Priya aims to lift her weekly flashcard quiz score from **16 out of 25** to **22 out of 25** within four weeks. By how many **percentage points** is Priya aiming to improve?",
        options: [
          "6 percentage points",
          "18 percentage points",
          "24 percentage points",
          "37.5 percentage points",
        ],
        answerIndex: 2,
        explanation:
          "Current percentage = (16 ÷ 25) × 100 = **64%**. Target percentage = (22 ÷ 25) × 100 = **88%**. Improvement = 88 − 64 = **24 percentage points**. Be careful not to pick **6** (the raw mark difference out of 25) or **37.5%** (the relative percentage rise, 6 ÷ 16 × 100).",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Multiply both scores out of 25 by 4 to convert them into percentages.",
          "Subtract the starting percentage (64%) from the target percentage (88%).",
        ],
        strategy: "Scale denominator 25 to 100 first",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m5-q20",
        question:
          "Sonia has strong maths ability and receives clear weekly feedback on a well-written SMART target (*'Complete 30 mechanics problems every Saturday by noon for 5 weeks'*), yet she keeps skipping sessions because her parents forced the engineering plan onto her against her wishes. Which **Locke & Latham (1990)** condition is missing?",
        options: [
          "Measurability — 30 mechanics problems lacks any quantifiable number",
          "Goal commitment — specific challenging targets fail to sustain effort when the learner does not personally accept or endorse them",
          "Homeostatic drive — mechanics homework cannot lower core body temperature",
          "Task ability — Sonia does not possess the mathematical skills needed to solve the problems",
        ],
        answerIndex: 1,
        explanation:
          "Locke & Latham (1990) emphasised that even a crystal-clear SMART goal with high skill and regular feedback fails without **goal commitment**—and externally coerced targets thwart **SDT autonomy**, destroying personal commitment. Careful reading eliminates **task ability** and **measurability**, since the stem explicitly states she has strong ability and exact counts.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Notice that skill, feedback, numbers, and deadlines are ALL already present in Sonia's case.",
          "Why does a target forced on someone by parents fail to energise Saturday mornings?",
        ],
        strategy: "Isolate goal commitment from skill & feedback",
      },
    ],
  },

  // =========================================================================
  // PAPER 6: Synthesis, Research Methods & Exam Traps
  // =========================================================================
  {
    id: "motivation-and-needs-m6",
    title: "Motivation & Needs — MCQ Paper 6 (Synthesis, Research Methods & Exam Traps)",
    questions: [
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q01",
        question:
          "In a university seminar token replication modelled on **Boniecki & Moore (2003)**, students answered **40%** of instructor questions during Baseline Phase A1 and **90%** during Token Phase B. What was the **relative percentage increase** in participation rate from Phase A1 to Phase B?",
        options: [
          "50%",
          "55.6%",
          "225%",
          "125%",
        ],
        answerIndex: 3,
        explanation:
          "Participation rose by 90 − 40 = **50 percentage points**. Dividing that increase by the original Phase A1 baseline (**40%**) gives (50 ÷ 40) × 100 = **125% relative increase**. Watch out for classic numerical traps: **50%** is the raw percentage-point difference, **55.6%** divides by the new Phase B figure (50 ÷ 90), and **225%** divides 90 by 40 without subtracting baseline first.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "First find the percentage-point rise: Phase B (90) minus Phase A1 (40) = 50.",
          "Divide that rise (50) by the original Phase A1 baseline (40), then multiply by 100.",
        ],
        strategy: "Distinguish percentage points vs relative % increase",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q02",
        question:
          "Which statement accurately identifies **one similarity** and **one difference** between **Maslow's Hierarchy of Needs (1943)** and **Hull's Biological Drive-Reduction Theory (1943)**?",
        options: [
          "Both theories focus exclusively on unconscious childhood nostalgia, but Hull adds five sequential tiers including creative self-actualisation",
          "Both theories acknowledge basic biological survival needs such as hunger and thirst, but Maslow incorporates higher social, esteem and creative growth tiers that Hull omits",
          "Both theories deny that physical survival matters for behaviour, but Maslow relies on animal Skinner-box experiments while Hull uses human biographies",
          "Both theories define motivation solely through classroom token economies, but Hull uses wooden chips while Maslow uses verbal praise",
        ],
        answerIndex: 1,
        explanation:
          "Both **Maslow (1943)** and **Hull (1943)** recognise fundamental biological survival needs (food, water, homeostasis), yet Hull stops at mechanistic tension-reduction while Maslow extends upwards through **safety, love & belonging, esteem, and self-actualisation**. Confusing which theorist is **biologically reductionist** (Hull) versus **holistic humanistic** (Maslow) is a frequent essay comparison error.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Check what sits at Maslow's Tier 1 alongside Hull's primary survival drives.",
          "Now contrast Hull's purely biological focus with Maslow's upper humanistic tiers.",
        ],
        strategy: "Compare biological vs humanistic scope",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q03",
        question:
          "In a mock exam, a candidate writes: *'Calvo et al. (2010) suffers from low ecological validity because the teenage footballers were tested in an artificial laboratory.'* Why will the examiner mark this critique **incorrect**?",
        options: [
          "Because Calvo et al. only studied adult non-student consumers viewing nostalgic print adverts",
          "Because ecological validity refers strictly to whether two observers agree when timing hand-raises",
          "Because Calvo et al. tracked real adolescent athletes across genuine competitive youth football leagues over a full season, giving high ecological relevance",
          "Because laboratory studies automatically possess higher ecological validity than field research in competitive sports",
        ],
        answerIndex: 2,
        explanation:
          "Evaluating **Calvo et al. (2010)** as an artificial lab study is a classic CIE exam mistake: the 492 teenage players competed in **real Spanish youth football leagues** across an authentic 12-month season, giving **high mundane and ecological relevance**. Valid limits to cite instead are **androcentric/sport-specific sample bias** and **social desirability** in self-report questionnaires.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Recall the 'Exam Mistakes' warning about Calvo et al. (2010) in the guide.",
          "Were the 492 footballers playing in an artificial lab, or in real competitive youth leagues over a season?",
        ],
        strategy: "Avoid the false 'low ecological validity' critique",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q04",
        question:
          "In an experiment extending **Merchant et al. (2013, Study 3)**, adult consumers are **randomly assigned** to view either a nostalgic charity print advert or a non-nostalgic control advert. Which methodological threat in an independent-measures experiment does random assignment specifically minimise?",
        options: [
          "Participant variables — reducing the risk that more generous or nostalgia-prone adults cluster unequally into one advert group",
          "Practice and fatigue order effects — preventing participants from growing tired when viewing both charity adverts back-to-back",
          "Inter-observer disagreement — ensuring two sideline researchers count hand-raises identically in a university lecture",
          "The intention-behaviour gap — guaranteeing that every survey respondent immediately mails real cash to the charity",
        ],
        answerIndex: 0,
        explanation:
          "Because independent-measures designs place different people into each condition, **participant variables** (pre-existing differences in wealth, empathy or nostalgia proneness) could confound results; **random assignment** spreads these traits evenly across both advert groups. Note that **order effects** occur in *repeated-measures* designs, not independent-measures experiments.",
        difficulty: "challenge",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Independent measures avoids order effects, so what *is* its main confounding threat?",
          "Why flip a virtual coin to decide who sees the nostalgic advert vs the control advert?",
        ],
        strategy: "Link random assignment to participant variables",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q05",
        question:
          "A head of year compares **classroom token economies** (**Boniecki & Moore, 2003**) with **co-authored SMART goals** (**Locke & Latham, 1990**) for Year 11 revision. Which evidence-based synthesis is most accurate?",
        options: [
          "Token economies permanently transform intrinsic joy even after removal, whereas SMART goals fail completely in academic revision",
          "SMART goals work only when teachers dictate impossible quotas without feedback, whereas tokens require no backup reinforcers",
          "Token economies rapidly jump-start unappealing routine drills but fade upon withdrawal, whereas co-authored SMART goals with feedback sustain longer-term self-regulation",
          "Both token economies and SMART goals rely solely on unconscious childhood nostalgia to energise teenage exam revision",
        ],
        answerIndex: 2,
        explanation:
          "Behaviourist **token economies** excel at rapidly initiating unappealing or low-baseline tasks (as in Boniecki & Moore's token phase) but revert when withdrawn (Phase A2), whereas participatory **SMART goals** paired with feedback and SDT autonomy cultivate durable **self-regulation**. Claiming tokens create *permanent* intrinsic change ignores Phase A2 reversal.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Compare onset speed and long-term persistence after withdrawal across both frameworks.",
          "Recall how the guide advises pairing tokens (for dull routine drills) with co-authored SMART revision sprints.",
        ],
        strategy: "Synthesise behaviourist vs cognitive tools",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q06",
        question:
          "A school launches a cash-for-reading scheme paying $1 per chapter. Keen Year 7 readers averaged **10 chapters** per week before the scheme, **14 chapters** per week during the scheme, and **6 chapters** per week after funding ended. What is the **percentage decrease below original baseline**, and which effect occurred?",
        options: [
          "4% decrease below baseline — operant positive reinforcement",
          "40% decrease below baseline — biological drive reduction",
          "57.1% decrease below baseline — homeostatic extinction",
          "40% decrease below baseline — the overjustification effect",
        ],
        answerIndex: 3,
        explanation:
          "Compare post-scheme reading (**6 chapters**) against the **original pre-scheme baseline** (**10 chapters**): drop = 10 − 6 = 4 chapters; percentage decrease = (4 ÷ 10) × 100 = **40%**. Because keen readers fell *below* baseline after an expected cash prize ended, this is the **overjustification effect**. Dividing 8 ÷ 14 = 57.1% wrongly compares post-scheme to the temporary Phase B peak instead of original baseline.",
        difficulty: "challenge",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Compare the *after-funding* rate (6) to the *original before-scheme baseline* (10), not to the peak (14).",
          "Calculate (10 − 6) ÷ 10 × 100 and identify the effect when expected cash lowers pre-existing love of reading.",
        ],
        strategy: "Compare post-withdrawal to original baseline",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q07",
        question:
          "Why does **Tay & Diener's (2011)** global survey of **60,865** people across **123 countries** align more closely with **Self-Determination Theory's** structure than with a rigid bottom-up version of **Maslow's pyramid**?",
        options: [
          "Because Tay & Diener proved that biological food and shelter do not exist outside Western Europe",
          "Because Tay & Diener found that while needs are universal, psychological needs like love and mastery enhance wellbeing in parallel even when basic needs are incomplete",
          "Because Tay & Diener tested only 492 Spanish male adolescent football players over one competitive season",
          "Because Tay & Diener concluded that monetary tokens are the sole determinant of human life satisfaction worldwide",
        ],
        answerIndex: 1,
        explanation:
          "Tay & Diener (2011) supported Maslow's claim that human needs are universal, **but** showed they operate **in parallel** rather than strict bottom-up lockstep—mirroring **SDT's** model where autonomy, competence and relatedness contribute simultaneously to wellbeing. Do not confuse Tay & Diener's 123-nation survey with Calvo et al.'s 492 Spanish footballers.",
        difficulty: "challenge",
        guideRef: "maslow-hierarchy",
        hints: [
          "Focus on the structural finding of Tay & Diener (2011): lockstep staircase vs parallel operation.",
          "Connect 'operating in parallel' to how Deci & Ryan view autonomy, competence and relatedness.",
        ],
        strategy: "Bridge empirical evidence across theories",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q08",
        question:
          "Comparing the **dependent variable (DV)** recorded in **Calvo et al. (2010)** against the DV recorded in **Merchant et al. (2013, Study 3)**, what key methodological advantage did Calvo et al.'s DV possess?",
        options: [
          "Calvo et al. measured objective real-world behaviour (whether athletes actually stayed or quit a year later), whereas Merchant et al. measured self-reported behavioural (purchase) intentions",
          "Calvo et al. measured objective stopwatch hand-raising latency in seconds, whereas Merchant et al. measured biological hydration",
          "Calvo et al. eliminated all questionnaires completely, whereas Merchant et al. tracked donors' real bank transfers over twelve months",
          "Calvo et al. manipulated an independent variable randomly, whereas Merchant et al. used an unstandardised biographical case study",
        ],
        answerIndex: 0,
        explanation:
          "A key methodological contrast across compulsory CIE studies: **Calvo et al. (2010)** recorded an **objective real-world behavioural DV** (actual persistence vs dropout at next-season registration), avoiding the **intention-behaviour gap** that limits **Merchant et al.'s (2013)** self-reported **behavioural intention** ratings. Watch out for describing Calvo et al. as an experiment: neither study randomly allocated participants to a manipulated control condition.",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "Ask which study measured *what people actually did* versus *what people said they intended to do*.",
          "Remember the 'intention-behaviour gap' limitation attached to Merchant et al. (2013).",
        ],
        strategy: "Compare operationalised DVs across core studies",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q09",
        question:
          "In **Merchant, LaTour, Ford & LaTour (2013, Study 3)**, besides more favourable attitudes towards the advert, what other outcome did stronger ad-evoked nostalgia predict?",
        options: [
          "Intentions to enroll in an introductory university psychology lecture",
          "More favourable attitudes towards the brand and stronger behavioural (purchase) intentions",
          "Intentions to start extreme skydiving and thrill-seeking sports",
          "Intentions to collect extra-credit wooden classroom tokens",
        ],
        answerIndex: 1,
        explanation:
          "Merchant et al. (2013, Study 3) reported that stronger ad-evoked nostalgia predicted more favourable attitudes towards the advert, which in turn predicted more favourable **attitudes towards the brand** and stronger **behavioural intentions** (likelihood of buying). Knowing both prosocial outcomes strengthens AO1 study detail on Paper 2.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Recall the outcome measures participants completed after viewing their one advert.",
          "Check the exact wording in the guide under Merchant et al. (2013) Findings.",
        ],
        strategy: "Recall full DV findings of core study",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q10",
        question:
          "A rugby coach stops screaming *'We MUST beat Northwood on Saturday!'* and instead lets each player choose a personal training target such as *'Land 18 out of 20 accurate line-out throws by Thursday's session.'* Which **two** theories does this coaching redesign integrate?",
        options: [
          "Hull's Biological Drive-Reduction Theory and Freud's psychodynamic nostalgia",
          "Skinner's classroom token economy and Maslow's Tier 1 physiological survival",
          "Deci & Ryan's Self-Determination Theory and Locke & Latham's controllable process SMART goal-setting",
          "The overjustification effect and Nevis's collectivist workplace hierarchy",
        ],
        answerIndex: 2,
        explanation:
          "Letting players choose their own focus builds **SDT autonomy** and attainable **competence**, while replacing an uncontrollable *'beat Northwood'* outcome obsession with *'18/20 accurate throws by Thursday'* applies **Locke & Latham's controllable process SMART goals**. Mixing up SDT coaching with Hull's biological homeostasis or classroom token chips misses the exact cognitive-humanistic synthesis.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Identify the two shifts: player choice (autonomy) + specific, measurable, controllable skill target with a Thursday deadline.",
          "Match those two principles to their exact CIE 0266 theorists.",
        ],
        strategy: "Identify integrated psychological theories",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q11",
        question:
          "Which revision note contains a **known CIE misconception** about extrinsic rewards and intrinsic motivation?",
        options: [
          "Tokens are secondary reinforcers that gain motivating value by being exchangeable for backup reinforcers.",
          "Unexpected rewards and sincere competence-focused verbal praise maintain or boost intrinsic motivation.",
          "In Boniecki & Moore (2003), participation doubled in Phase B but dropped back to baseline in Phase A2.",
          "Extrinsic rewards always destroy intrinsic motivation in every situation through the overjustification effect.",
        ],
        answerIndex: 3,
        explanation:
          "Writing that extrinsic rewards **always** destroy intrinsic motivation is a classic exam misconception: overjustification occurs specifically when **expected, tangible** rewards are given for an **already intrinsically enjoyed** task. **Unexpected rewards**, **sincere competence-focused verbal praise**, and **tokens for dull routine tasks** do not crowd out existing passion.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Watch for absolute words like 'always' and 'in every situation'!",
          "Recall the boundary conditions for the overjustification effect from the guide's Misconceptions list.",
        ],
        strategy: "Spot absolutist misconception traps",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q12",
        question:
          "An international NGO builds clean-water wells and safe clinics in a drought-hit town before opening evening adult creative-arts workshops. Which **strength** of **Maslow's Hierarchy of Needs** does this real-world policy demonstrate?",
        options: [
          "Holistic practical utility — prioritising essential survival and physical safety welfare before demanding higher creative self-actualisation",
          "High laboratory falsifiability — proving peak experiences can be measured objectively using water-well flow meters",
          "Complete freedom from cultural bias — proving solo Western self-actualisation sits identically at the apex of every nation",
          "Strict behaviourist efficiency — showing clean water functions as a learned secondary token reinforcer",
        ],
        answerIndex: 0,
        explanation:
          "A major strength of **Maslow's Hierarchy** is its **holistic, practical utility**: recognising whole-person welfare has directly shaped real-world policies (school breakfast clubs, pastoral safeguarding, humanitarian aid) that secure **Tier 1 physiological** and **Tier 2 safety** foundations before expecting higher creative engagement. Note that clean water is a **primary** survival need, never a learned secondary token.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Ask which positive evaluative point in the guide links Maslow to breakfast clubs, safeguarding and welfare.",
          "Eliminate claims praising Maslow for high falsifiability or zero cultural bias—those are Maslow's *limitations*!",
        ],
        strategy: "Separate strengths from limitations of Maslow",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q13",
        question:
          "A student writes in an essay: *'Calvo et al. (2010) proved authoritarian coaching makes teenagers quit because the experimenters ordered half the coaches to be controlling for a year.'* What specific **methodological error** has the student made?",
        options: [
          "Confusing the sample size — Calvo et al. actually tested 63 university students rather than 492 teenagers",
          "Misstating the design — Calvo et al. used a non-experimental longitudinal questionnaire measuring natural perceptions, never ethically forcing coaches to cause dropout",
          "Misstating the timeframe — Calvo et al. actually tracked players over 11 class meetings in an A-B-A reversal rather than one year",
          "Confusing the motivation theory — Calvo et al. actually tested Hull's biological drive-reduction rather than Self-Determination Theory",
        ],
        answerIndex: 1,
        explanation:
          "A top CIE misconception is describing **Calvo et al. (2010)** as a manipulated experiment: ethically and practically, researchers did **not** force coaches to mistreat players—they used a **non-experimental prospective longitudinal questionnaire** tracking natural autonomy, competence and relatedness perceptions over one year. Watch out for mixing up 63 undergrads / 11 class meetings (Boniecki & Moore) with Calvo et al.'s 492 teenage footballers / 1 year.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Check the guide's Misconceptions list for Calvo et al. (2010).",
          "Would it be ethical to order coaches to bully teenagers for a year to see who quits?",
        ],
        strategy: "Correct design misconceptions on core studies",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q14",
        question:
          "In **Merchant, LaTour, Ford & LaTour (2013, Study 3)**, how did the **negative emotions** (such as sadness) evoked by some nostalgic adverts relate to viewers' attitudes towards the advert?",
        options: [
          "Negative emotions had no measurable link with any attitude or intention measure",
          "Negative emotions made viewers focus on rational price comparisons, raising purchase intentions",
          "Negative emotions only affected undergraduate students and had zero effect on non-student adults",
          "Negative emotions evoked by the advert reduced attitudes towards it, whereas past imagery and positive emotions improved them",
        ],
        answerIndex: 3,
        explanation:
          "Merchant et al. (2013, Study 3) found that past imagery, positive emotions and physiological reactions evoked by the advert predicted more favourable attitudes towards it, whereas **negative emotions** (such as sadness) **reduced** attitudes towards the advert. Assuming nostalgic ads only ever produce warm feelings overlooks this bittersweet side.",
        difficulty: "challenge",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Nostalgia is bittersweet: adverts can evoke sadness as well as warmth.",
          "Recall the direction of the link between negative emotions and attitude towards the advert in Merchant et al. (2013).",
        ],
        strategy: "Identify individual-difference moderator",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q15",
        question:
          "A school tests whether **co-authored SMART revision goals** outperform vague *'do your best'* prompts by putting the entire top-set Year 11 class into the SMART condition and the foundation-set class into the *'do your best'* condition. Which methodological flaw severely weakens **internal validity**?",
        options: [
          "Confounding participant variables due to lack of random allocation — pre-existing ability differences between sets could explain higher SMART scores",
          "Order effects due to repeated testing — students became fatigued from completing both goal conditions on the same morning",
          "Low ecological validity — Year 11 students revising for mock exams is far too artificial compared with laboratory button-pressing",
          "Social desirability bias — stopwatch timing of written mock exam scores relies solely on subjective biographical interviews",
        ],
        answerIndex: 0,
        explanation:
          "Assigning the top-set class strictly to the SMART condition and the foundation-set class to the control condition introduces a massive **participant-variable confound** (baseline academic ability differs systematically from the start), destroying **internal validity**. Random allocation or matched pairs across sets is essential so any exam score difference reflects the **goal IV** rather than prior attainment.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Compare the starting academic level of the two groups before the SMART intervention even begins!",
          "If the top-set class scores higher at the end, can you prove it was the SMART goal rather than prior ability?",
        ],
        strategy: "Spot confounding participant variables",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q16",
        question:
          "In a Year 8 pastoral behaviour scheme, pupils receive **1 gold star sticker** every time they bring complete lab equipment and can exchange **5 gold stars** on Friday for **10 minutes of extra break-time football**. In operant terminology, how are the stickers and the extra football classified?",
        options: [
          "Gold stars are primary biological drives; extra football is an innate homeostatic reflex",
          "Gold stars are backup reinforcers; extra football is a secondary token reinforcer",
          "Gold stars are secondary reinforcers; extra football is the backup reinforcer",
          "Gold stars are growth B-needs; extra football is an autonomous SMART goal",
        ],
        answerIndex: 2,
        explanation:
          "In a token economy, the immediate tokens handed out (**gold star stickers**) have no inherent biological value and are **secondary reinforcers**, whereas the valued privilege they are later cashed in for (**10 minutes of extra football**) is the **backup reinforcer**. Reversing secondary and backup reinforcers is one of the commonest behaviourist terminology slips.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Which item is the immediate symbolic token, and which item is the actual valued privilege traded for at the end?",
          "Tokens = secondary reinforcers; exchanged prizes/privileges = backup reinforcers.",
        ],
        strategy: "Pair token vs backup reinforcer accurately",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q17",
        question:
          "During a timed CIE Paper 2 essay, a student draws Maslow's five tiers from bottom to top as: *Physiological → Safety → Esteem → Love & Belonging → Self-Actualisation*. What exact mistake will lose marks?",
        options: [
          "Omitting Physiological survival from the base of the pyramid",
          "Reversing Tier 3 and Tier 4 — Maslow places Love & Belonging below Esteem, not above it",
          "Classifying Self-Actualisation at the apex instead of at Tier 2",
          "Including five tiers instead of Deci & Ryan's three basic psychological needs",
        ],
        answerIndex: 1,
        explanation:
          "Swapping **Love & Belonging (Tier 3)** and **Esteem (Tier 4)** is listed in the guide as one of the commonest CIE exam mistakes: Maslow places **social belonging (Tier 3)** *before* status and **esteem (Tier 4)**. Use the mnemonic **Please Stop Leaving Every Saturday** (*Physiological → Safety → Love & Belonging → Esteem → Self-Actualisation*) to lock in the order.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Recite 'Please Stop Leaving Every Saturday' and compare each letter with the student's list.",
          "Check the middle two tiers: does Leaving (Love & Belonging) come before or after Every (Esteem)?",
        ],
        strategy: "Audit Maslow tier order with mnemonic",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q18",
        question:
          "In a one-year longitudinal youth swimming study modelled on **Calvo et al. (2010)**, out of **400** adolescent swimmers, **312** persisted into the next season and **88** dropped out. What is the ratio of **persisters : dropouts** in its simplest whole-number form?",
        options: [
          "39 : 11",
          "11 : 39",
          "78 : 22",
          "39 : 50",
        ],
        answerIndex: 0,
        explanation:
          "Start with persisters : dropouts = **312 : 88**. Divide both parts by their highest common factor (**8**): 312 ÷ 8 = **39** and 88 ÷ 8 = **11**, giving **39 : 11** (which cannot be simplified further since 11 is prime and does not divide 39). Watch out for **11 : 39** (wrong order), **78 : 22** (not fully simplified—still divisible by 2), and **39 : 50** (comparing persisters to total 400).",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Keep the exact order requested: persisters (312) first, then dropouts (88).",
          "Divide both 312 and 88 by 2 repeatedly (or straight by 8) until no common factor remains.",
        ],
        strategy: "Simplify ratio by highest common factor",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q19",
        question:
          "Which evaluative comparison accurately contrasts **Hull's Biological Drive-Reduction Theory** with **psychodynamic nostalgic motivation** (**Merchant et al., 2013**) on **scientific falsifiability**?",
        options: [
          "Psychodynamic unconscious motives can be weighed directly in blood assays, whereas Hull's hydration deficits are purely subjective",
          "Both theories rely exclusively on unverifiable biographical diaries, giving both approaches identically low scientific falsifiability",
          "Neither theory generates any testable predictions about eating, drinking, emotional engagement or charitable consumer behaviour",
          "Hull's physiological deficits (hydration, blood glucose) are objectively falsifiable, whereas psychodynamic unconscious motives are hard to falsify directly",
        ],
        answerIndex: 3,
        explanation:
          "In CIE 0266 evaluation debates, **Hull's biological model** scores highly on **objective measurement and falsifiability** (cellular dehydration, blood glucose, temperature and drinking time are directly quantifiable), whereas **psychodynamic** constructs such as unconscious wishes and anxiety buffering remain **hard to falsify directly**—even when experimental effects like Merchant et al.'s advert responses are measurable.",
        difficulty: "challenge",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Compare how easily a scientist can directly measure blood glucose/hydration versus an 'unconscious wish'.",
          "Recall the guide's comparative table row for 'Struggles to Explain / Evaluate' under Psychodynamic/Nostalgia.",
        ],
        strategy: "Compare scientific falsifiability across approaches",
      },
      {
        kind: "mcq",
        id: "motivation-and-needs-m6-q20",
        question:
          "On a CIE 0266 Paper 2 application question about *Aisha*, a stressed violin student whose teacher dictates every concerto and criticises mistakes publicly, a candidate writes textbook-perfect definitions of **SDT** and **SMART goals** without ever mentioning Aisha, her violin or her teacher. Why is this answer typically capped at around half marks?",
        options: [
          "Because CIE Paper 2 forbids mentioning psychological theorists' surnames such as Deci, Ryan, Locke or Latham",
          "Because textbook definitions of SDT and SMART goals are only valid in Paper 1 laboratory experiments",
          "Because CIE Paper 2 application questions require explicit contextual linkage to the named character and scenario details rather than generic definitions alone",
          "Because Aisha's violin stress can only be explained using Hull's cellular dehydration loop rather than SDT",
        ],
        answerIndex: 2,
        explanation:
          "A top CIE 0266 Paper 2 exam rule is **explicit stem linkage**: writing purely generic definitions without connecting concepts directly to the named character's cues (e.g. Aisha's teacher dictating concertos → thwarted **autonomy**; public criticism → thwarted **competence**) caps an answer at roughly half marks.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Check the guide's 'Exam Mistakes' list on CIE Paper 2 application questions.",
          "What essential bridge turns a generic AO1 definition into full AO2 application marks?",
        ],
        strategy: "Link AO1 theory explicitly to AO2 stem",
      },
    ],
  },
];
