import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Theories, Mechanisms & Applied Scenarios (10 Qs)
  // =========================================================================
  {
    id: "motivation-and-needs-p3",
    title: "Written Paper 3: Theories, Mechanisms & Applied Scenarios",
    questions: [
      {
        kind: "written",
        id: "motivation-and-needs-p3-q01",
        question:
          "Explain how a **classroom token economy** uses **secondary reinforcers** and **backup reinforcers** to bridge the timing gap in operant conditioning, giving **one** concrete classroom example. [3 marks]",
        marks: 3,
        modelAnswer:
          "In a classroom token economy, tokens such as wooden chips or star stickers act as secondary reinforcers that have no biological survival value on their own, while valued rewards like extra exam credit or privileges serve as backup reinforcers when exchanged later. Because end-of-term grades are weeks away and too delayed to shape behaviour effectively, handing over a token within seconds creates an immediate positive reinforcement contingency. For example, a lecturer hands a wooden chip straight to the first student who raises a hand to answer a seminar question, redeemable later for 1 extra exam point.",
        markScheme: [
          {
            point: "Defines tokens as secondary reinforcers (no inherent biological value) exchanged later for valued backup reinforcers",
            keywords: ["no biological", "inherent", "exchanged", "extra exam credit", "privileges", "prizes"],
          },
          {
            point: "Explains bridging the timing gap via immediate positive reinforcement (delayed grades vs immediate token delivery)",
            keywords: ["weeks away", "delayed", "immediate", "seconds", "positive reinforcement", "contingency"],
          },
          {
            point: "Gives one concrete classroom example naming both an operationalised behaviour/token and its backup reward",
            keywords: ["wooden chip", "star", "raises a hand", "seminar", "redeemable", "1 extra", "house point"],
          },
        ],
        commonError: "Calling wooden tokens 'primary reinforcers' or omitting why immediate delivery solves the problem of delayed exam grades.",
        difficulty: "warmup",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Define what tokens and backup rewards each represent in Skinner's operant conditioning, then explain why an exam grade weeks later is too slow to reinforce today's hand-raise.",
        ],
        strategy: "Define roles → Explain timing gap → Give classroom example",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q02",
        question:
          "Ms Patel runs an after-school chess club where pupils already love playing. Compare the likely motivational impact of **two** strategies she is considering: **(a)** promising a $5 voucher for every game completed, versus **(b)** offering sincere, specific **verbal praise** for tactical effort alongside occasional unexpected certificates. [4 marks]",
        marks: 4,
        modelAnswer:
          "Because Ms Patel's pupils already possess high intrinsic motivation for chess, promising an expected $5 voucher per game risks triggering the overjustification effect (Lepper, Greene & Nisbett, 1973; Deci, 1971). The tangible external prize shifts their perceived locus of causality from personal enjoyment to earning vouchers, crowding out intrinsic interest so they play less once vouchers stop. By contrast, sincere verbal praise targeting controllable tactical effort acts as informational competence feedback rather than a controlling bribe. Likewise, unexpected certificates do not distort why pupils chose to play, so both protect and strengthen long-term intrinsic enjoyment of chess.",
        markScheme: [
          {
            point: "Identifies high baseline intrinsic interest and predicts the overjustification effect for the expected $5 voucher",
            keywords: ["intrinsic", "overjustification", "over-justification", "lepper", "deci"],
          },
          {
            point: "Explains external attribution shift / crowding out of interest once vouchers end",
            keywords: ["locus of causality", "attribution", "crowding out", "crowd out", "play less", "external"],
          },
          {
            point: "Explains sincere effort-focused verbal praise as informational feedback supporting competence",
            keywords: ["informational", "competence", "mastery", "controllable", "non-controlling"],
          },
          {
            point: "Explains why unexpected certificates avoid attribution distortion and maintain/enhance intrinsic drive",
            keywords: ["unexpected", "do not distort", "protect", "enhance", "strengthen", "maintain"],
          },
        ],
        commonError: "Claiming all extrinsic rewards destroy intrinsic motivation without distinguishing expected tangible vouchers from informational praise and unexpected awards.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Check the club's baseline: Ms Patel's pupils *already* love chess—what happens when expected tangible vouchers enter?",
          "Contrast external attribution crowding out passion against informational competence praise and unexpected rewards.",
        ],
        strategy: "Compare expected tangible vs informational/unexpected",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q03",
        question:
          "Distinguish between **deficiency (D) needs** and the **growth / being (B) need** in **Maslow's Hierarchy of Needs**, naming **two** examples of D-needs and explaining how motivation changes once each category is satisfied or engaged. [3 marks]",
        marks: 3,
        modelAnswer:
          "In Maslow's pyramid, Tiers 1 to 4 are deficiency (D) needs—such as physiological needs (food, water, sleep) and safety needs (shelter, security)—which stem from deprivation. Once a D-need is satisfied, internal tension subsides and motivation to keep seeking more switches off, just as eating a full meal ends hunger. Conversely, Tier 5 self-actualisation is a growth or being (B) need that does not arise from a lack; engaging in personal potential such as composing music or mentoring sustains and intensifies motivation to keep growing.",
        markScheme: [
          {
            point: "Names Tiers 1–4 as D-needs with two accurate tier examples (physiological, safety, love & belonging, or esteem)",
            keywords: ["physiological", "safety", "belonging", "esteem", "tiers 1"],
          },
          {
            point: "Explains D-needs arise from deprivation and subside/switch off once satisfied",
            keywords: ["deprivation", "subsides", "subside", "switches off", "fades", "decreases", "ends hunger"],
          },
          {
            point: "Identifies Tier 5 self-actualisation as the B-need that sustains or intensifies motivation as a person grows",
            keywords: ["self-actualisation", "self actualisation", "self-actualization", "intensifies", "sustains", "strengthens", "potential"],
          },
        ],
        commonError: "Treating Tier 5 self-actualisation as a deficiency need that switches off once 'finished', or misclassifying esteem as a growth need.",
        difficulty: "warmup",
        guideRef: "maslow-hierarchy",
        hints: [
          "State which tiers belong to D-needs versus B-needs, then compare what happens to hunger after eating versus curiosity while creating art.",
        ],
        strategy: "Name tiers + Contrast motivational direction",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q04",
        question:
          "A secondary school notices that Year 10 students living in unstable housing who face frequent corridor bullying rarely engage with voluntary science-fair inventions, even though lab materials are free. Using **Maslow's Hierarchy of Needs**, explain **why** these students struggle to engage and propose **two** practical school interventions targeting specific lower tiers. [4 marks]",
        marks: 4,
        modelAnswer:
          "Unstable housing and corridor bullying directly threaten Maslow's Tier 2 safety needs (physical security, predictability and freedom from fear), and poverty can also disrupt Tier 1 physiological needs like sleep and nutrition. When lower deficiency needs remain unmet, students experience chronic hypervigilance, fear or exhaustion that overrides attention, blocking upward motivation toward Tier 5 self-actualisation through creative science-fair inventions. First, the school can introduce a free breakfast club and quiet hydration breaks to secure Tier 1 physiological needs. Second, staff can enforce strict anti-bullying corridor supervision and safe pastoral mentoring spaces to satisfy Tier 2 safety needs.",
        markScheme: [
          {
            point: "Links unstable housing and bullying explicitly to thwarted Tier 2 safety needs (and/or Tier 1 physiological disruption)",
            keywords: ["tier 2", "safety", "security", "freedom from fear", "tier 1", "physiological"],
          },
          {
            point: "Explains mechanism: chronic hypervigilance/fear/exhaustion from unmet deficiency needs blocks Tier 5 self-actualisation (science inventions)",
            keywords: ["hypervigilance", "fear", "exhaustion", "deficiency", "self-actualisation", "self actualisation", "self-actualization", "blocks"],
          },
          {
            point: "Proposes first practical school intervention clearly matched to Tier 1 physiological (e.g. breakfast club, water breaks)",
            keywords: ["breakfast", "food", "water", "nutrition", "sleep", "rest"],
          },
          {
            point: "Proposes second practical school intervention clearly matched to Tier 2 safety (e.g. anti-bullying supervision, pastoral safeguarding)",
            keywords: ["anti-bullying", "supervision", "safeguarding", "pastoral", "safe space", "routine"],
          },
        ],
        commonError: "Proposing study posters or science prizes without first linking bullying/housing directly to Tier 1–2 deficiency needs and pastoral safety interventions.",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Map corridor bullying and unstable housing to Tier 2 Safety, and link creative science inventions to Tier 5 Self-Actualisation.",
          "Include two concrete pastoral school policies (such as breakfast clubs and anti-bullying safeguarding) labelled with their exact tiers.",
        ],
        strategy: "Diagnose unmet lower tiers → Match 2 pastoral fixes",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q05",
        question:
          "Explain how **Deci & Ryan's Self-Determination Theory** organises motivation along a **continuum** from **amotivation** to **autonomous intrinsic motivation**, and clarify why **autonomy** does **not** mean working alone. [4 marks]",
        marks: 4,
        modelAnswer:
          "Rather than treating motivation as a rigid on/off binary, Deci and Ryan focus on the quality of motivation along a self-determination continuum. At the lowest extreme sits amotivation, where a person feels zero intention, competence or value for acting; in the middle sits controlled regulation, where someone acts solely for external rewards, punishment avoidance or guilt; and at the highest end sits autonomous intrinsic motivation, driven by full personal endorsement and inherent enjoyment. Crucially, autonomy in SDT means experiencing volitional choice and personal ownership over your actions rather than isolation. Therefore, a student can collaborate warmly in a group—enjoying high relatedness—while still experiencing high autonomy if they freely endorse the shared team goal.",
        markScheme: [
          {
            point: "Defines amotivation at the lowest end (absence of intention, perceived competence or value)",
            keywords: ["absence", "zero intention", "no intention", "lack of intention", "lowest"],
          },
          {
            point: "Defines controlled regulation in the middle (external rewards, avoiding punishment or guilt)",
            keywords: ["controlled", "external reward", "punishment", "guilt", "pressured"],
          },
          {
            point: "Defines autonomous/intrinsic motivation at the top end (full personal endorsement, enjoyment, curiosity)",
            keywords: ["endorsement", "enjoyment", "curiosity", "inherent", "self-determined"],
          },
          {
            point: "Clarifies autonomy = volitional choice/ownership (not isolation), compatible with high team relatedness",
            keywords: ["volitional", "choice", "ownership", "collaborate", "team", "relatedness", "shared"],
          },
        ],
        commonError: "Describing guilt-driven behaviour as intrinsic motivation or claiming a student working in a group automatically has low autonomy.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Describe all three regions along the SDT continuum: amotivation → controlled regulation → autonomous/intrinsic.",
          "Explicitly define autonomy as *volitional choice and personal endorsement*, then show how it coexists with teamwork (relatedness).",
        ],
        strategy: "Walk the 3 continuum stages + Refute isolation myth",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q06",
        question:
          "Devon joins a school coding club excited to build games, but the mentor hands out advanced worksheets far beyond beginners, forbids pupils from picking their own game themes, and ignores questions from quieter members. Using all **three** basic psychological needs in **Self-Determination Theory**, diagnose Devon's declining engagement and predict his likely outcome. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, assigning advanced worksheets far beyond beginners prevents Devon from tackling an optimal challenge and feeling effective, thwarting his need for competence. Second, forbidding pupils from picking their own game themes removes volitional voice and ownership, crushing his need for autonomy. Third, ignoring quieter members' questions creates cold social rejection, starving his need for relatedness. Because SDT views all three needs as simultaneous psychological nutrients, thwarting them shifts Devon away from intrinsic excitement toward controlled compliance or amotivation, making club dropout highly likely (mirroring Calvo et al., 2010).",
        markScheme: [
          {
            point: "Links overly difficult beginner worksheets to thwarted competence (lack of optimal challenge/effectiveness)",
            keywords: ["competence", "optimal challenge", "effective", "capable", "skill"],
          },
          {
            point: "Links forbidding personal game themes to thwarted autonomy (lack of choice/volition)",
            keywords: ["autonomy", "choice", "volition", "ownership", "voice"],
          },
          {
            point: "Links ignoring quieter members' questions to thwarted relatedness (cold rejection/lack of warmth)",
            keywords: ["relatedness", "rejection", "belonging", "warmth", "connected", "ignored"],
          },
          {
            point: "Predicts shift toward amotivation/erosion of intrinsic drive leading to club dropout (citing Calvo et al. if apt)",
            keywords: ["amotivation", "dropout", "drop out", "quit", "withdraw", "calvo"],
          },
        ],
        commonError: "Naming autonomy, competence and relatedness generically without tying each one to Devon's exact worksheet, theme-ban and ignored-question cues.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Match every single clue from the stem to its exact ARC need: hard worksheets → ?, banned themes → ?, ignored questions → ?.",
          "Finish by predicting what happens to Devon's motivation quality (amotivation) and attendance (dropout).",
        ],
        strategy: "Link all 3 stem cues to ARC → Predict outcome",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q07",
        question:
          "Trace all **four** steps of **Clark Hull's (1943) homeostatic Drive-Reduction cycle** using the example of a marathon runner sweating heavily in warm weather, explicitly distinguishing the runner's **need** from his **drive**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Step 1 (Homeostatic imbalance and physiological need): heavy sweating drains body fluid, creating an objective physiological tissue deficit—cellular dehydration detected by the hypothalamus. Step 2 (Psychological drive): this biological deficit generates an aversive internal state of psychological tension and arousal—feeling intensely thirsty—which is distinct from the physical dehydration itself. Step 3 (Drive-reducing behaviour): the unpleasant thirst pushes the runner to grab and drink water at an aid station. Step 4 (Homeostasis restored / drive reduction): hydration balance returns to normal, thirst tension subsides, and drinking behaviour is reinforced.",
        markScheme: [
          {
            point: "Step 1: Identifies biological need as objective physiological deficit (cellular dehydration detected by hypothalamus)",
            keywords: ["cellular", "dehydration", "physiological deficit", "tissue", "hypothalamus", "fluid loss"],
          },
          {
            point: "Step 2: Distinguishes drive as unpleasant psychological tension/arousal state (feeling thirsty)",
            keywords: ["unpleasant", "tension", "arousal", "thirst", "thirsty", "psychological"],
          },
          {
            point: "Step 3: Describes goal-directed drive-reducing behaviour (finding and drinking water)",
            keywords: ["drink", "drinking", "water", "aid station"],
          },
          {
            point: "Step 4: Explains restoration of homeostasis, drop in drive tension, and habit reinforcement",
            keywords: ["restored", "balance", "subsides", "drops", "reduces", "reinforced", "habit"],
          },
        ],
        commonError: "Using 'need' and 'drive' interchangeably as synonyms instead of separating the physical cellular deficit (need) from the felt psychological tension (drive).",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Use the I-N-D-B-R mnemonic to hit all four sequential stages applied to the sweating marathon runner.",
          "Make the distinction crystal clear: bodily cellular water loss = physiological need; aversive felt urge of thirst = psychological drive.",
        ],
        strategy: "Step through I-N-D-B-R with Need ≠ Drive",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q08",
        question:
          "Explain **two** everyday human behaviours that **Hull's Drive-Reduction Theory** struggles to account for, naming which alternative theory (**Cognitive Incentive Theory** or **Yerkes-Dodson optimal arousal**) better explains each behaviour. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, Hull's theory cannot explain sensation-seeking activities such as skydiving, bungee jumping or riding rollercoasters, because well-fed, safe people deliberately increase rather than reduce physiological arousal and tension. The Yerkes-Dodson optimal arousal model accounts for this better by showing humans strive for a moderate optimal level of arousal rather than zero tension, seeking thrills to escape boredom. Second, Hull cannot explain why a fully sated person buys freshly baked bakery bread or eats dessert when blood glucose is already balanced. Cognitive Incentive Theory ('pull') resolves this by showing how the perceived value and appealing aroma of an external stimulus pull approach behaviour even with zero biological deficit.",
        markScheme: [
          {
            point: "Behaviour 1: Identifies thrill-seeking/sensation-seeking (e.g. skydiving, bungee jumping, rollercoasters) that increases tension despite no deficit",
            keywords: ["skydiving", "bungee", "rollercoaster", "thrill", "sensation", "increases", "tension"],
          },
          {
            point: "Links Behaviour 1 to Yerkes-Dodson optimal arousal (seeking moderate optimal arousal rather than zero arousal)",
            keywords: ["yerkes", "optimal arousal", "moderate", "zero arousal", "boredom"],
          },
          {
            point: "Behaviour 2: Identifies eating/buying appealing food when already full/sated (zero biological glucose deficit)",
            keywords: ["full", "sated", "dessert", "bakery", "bread", "cake", "no hunger", "zero biological"],
          },
          {
            point: "Links Behaviour 2 to Cognitive Incentive Theory ('pull' of perceived external stimulus value/expectancy)",
            keywords: ["incentive", "pull", "external", "aroma", "perceived value", "expectancy"],
          },
        ],
        commonError: "Listing two examples of the same flaw (e.g. skydiving AND bungee jumping) without contrasting optimal arousal with external incentive pull.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Pick one behaviour that deliberately *raises* adrenaline/tension (like skydiving) and one behaviour driven by an attractive external cue while *already full* (like smelling bakery bread).",
          "Pair each counter-example directly with its matching alternative theory (Yerkes-Dodson vs Incentive Theory).",
        ],
        strategy: "2 distinct counter-examples → 2 matched theories",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q09",
        question:
          "Explain why **Locke & Latham's (1990) Goal-Setting Theory** predicts that specific, challenging goals outperform vague *'do your best'* instructions, and explain **two** moderating conditions necessary for those goals to succeed. [4 marks]",
        marks: 4,
        modelAnswer:
          "Vague 'do your best' wishes allow self-deception because almost any low level of effort can be rationalised as trying, whereas specific challenging goals act as a clear cognitive discrepancy detector showing the exact gap between current performance and the target. This focuses attention, energises higher effort, and sustains persistence. However, two essential moderators must be present. First, timely progress feedback is required so the learner can monitor performance against the numerical target and adjust strategy. Second, genuine goal commitment (alongside possessing the necessary skill) is essential because externally forced targets that a person does not personally accept fail to mobilise sustained effort.",
        markScheme: [
          {
            point: "Explains why vague 'do your best' fails (ambiguity/self-deception where minimal effort feels like trying)",
            keywords: ["self-deception", "ambiguity", "ambiguous", "minimal effort", "rationalise", "any effort"],
          },
          {
            point: "Explains cognitive mechanism of specific challenging goals (discrepancy detector focusing attention, effort and persistence)",
            keywords: ["discrepancy", "attention", "effort", "persistence", "gap"],
          },
          {
            point: "Explains Moderator 1: timely feedback (monitoring progress to adjust effort/strategy)",
            keywords: ["feedback", "monitor", "progress", "adjust"],
          },
          {
            point: "Explains Moderator 2: goal commitment OR necessary skill/ability (explaining why absence causes failure)",
            keywords: ["commitment", "accept", "endorse", "skill", "ability", "capable"],
          },
        ],
        commonError: "Simply listing the five SMART letters without explaining *why* vague goals fail or naming Locke & Latham's moderators (feedback, commitment, skill).",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Explain *how* specific goals regulate attention, effort and persistence by acting as a discrepancy detector rather than allowing self-deception.",
          "Name and explain two of Locke & Latham's three moderators: timely feedback, goal commitment, and necessary skill.",
        ],
        strategy: "Mechanism (why SMART beats vague) + 2 Moderators",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p3-q10",
        question:
          "Hannah, a Year 11 sprinter with a 200 m personal best of **27.4 seconds**, tells her coach: *'I just want to win gold at next month's regional finals by training harder.'* Explain **why** focusing solely on winning gold risks choking under the **Yerkes-Dodson Law**, identify **two** missing **SMART** criteria, and write a complete controllable **process/performance SMART goal** for Hannah. [5 marks]",
        marks: 5,
        modelAnswer:
          "Focusing purely on winning gold is an outcome goal that depends heavily on how fast rival sprinters perform—factors outside Hannah's control. This perceived loss of control spikes anxiety past the optimal moderate peak on the Yerkes-Dodson inverted-U curve, causing over-arousal and somatic choking during the race. Her current phrase 'training harder' misses Specific (no exact drill or sprinting technique stated) and Measurable (no target stopwatch time or repetition count), while 'next month' is imprecise for Time-bound. A controllable process/performance SMART goal for Hannah is: 'Lower my 200 m sprint time from 27.4 s to 26.9 s by completing three timed bend-running sessions per week with my coach for the next 6 weeks ahead of the regional finals.'",
        markScheme: [
          {
            point: "Classifies winning gold as an uncontrollable outcome goal dependent on opponents' performance",
            keywords: ["outcome goal", "opponents", "rivals", "uncontrollable", "outside"],
          },
          {
            point: "Links uncontrollability to over-arousal/anxiety past the Yerkes-Dodson inverted-U peak causing choking",
            keywords: ["inverted-u", "inverted u", "over-arousal", "anxiety", "peak", "optimal"],
          },
          {
            point: "Diagnoses two missing SMART criteria accurately (e.g. Specific drill/behaviour AND Measurable time/count)",
            keywords: ["specific", "measurable", "no exact", "no target", "stopwatch", "metric"],
          },
          {
            point: "Writes an upgraded controllable process/performance goal naming an exact 200 m training action and realistic quantified metric (e.g. 26.9 s / 27.0 s from 27.4 s)",
            keywords: ["26.", "27.0", "27.1", "27.2", "bend", "starts", "sessions", "sprint"],
          },
          {
            point: "Includes an explicit Time-bound schedule/deadline realistic alongside Hannah's regional finals",
            keywords: ["per week", "weeks", "by", "finals", "weekly", "month"],
          },
        ],
        commonError: "Rewriting Hannah's goal with an unrealistic time (like 21.0 s) or leaving out either a concrete weekly process action or an explicit deadline.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Explain why winning gold is an *outcome goal* outside Hannah's control, then connect uncontrollability to the right-hand panic slope of the Yerkes-Dodson inverted-U.",
          "Check 'training harder' against S-M-A-R-T to pinpoint two missing letters.",
          "Write a single realistic 200 m goal cutting ~0.3–0.5 s from 27.4 s with an exact weekly training action and clear deadline.",
        ],
        strategy: "Outcome→Yerkes-Dodson + Diagnose 2 letters + Full SMART rewrite",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Core Studies, Research Design & Critical Evaluation (10 Qs)
  // =========================================================================
  {
    id: "motivation-and-needs-p4",
    title: "Written Paper 4: Core Studies, Research Design & Critical Evaluation",
    questions: [
      {
        kind: "written",
        id: "motivation-and-needs-p4-q01",
        question:
          "Describe the **sample**, **A-B-A procedure**, and **quantitative results** of **Boniecki & Moore's (2003)** classroom token-economy study. [4 marks]",
        marks: 4,
        modelAnswer:
          "Boniecki and Moore (2003) studied 63 undergraduate students enrolled in an introductory university psychology course across 24 class sessions (8 weeks) using a single-group A-B-A reversal field design. Each session featured 6 instructor-posed directed questions while observers measured percentage of questions answered and hand-raising response latency: Phase A1 (8 classes) had no rewards; Phase B (8 classes) awarded a wooden token worth 1 point of extra exam credit to the first student who raised a hand and answered; Phase A2 (8 classes) removed tokens. During Phase B, directed participation more than doubled from roughly 48% to 98–100% (with spontaneous questions also rising), and mean response latency dropped sharply from about 4.4 seconds to 1.5 seconds. Once tokens ceased in Phase A2, both participation and latency returned to baseline levels.",
        markScheme: [
          {
            point: "States accurate sample & duration (63 psychology undergraduates across 24 classes / 8 weeks)",
            keywords: ["63", "undergraduate", "24", "8 weeks", "introductory"],
          },
          {
            point: "Outlines all three A-B-A phases (A1 baseline, B wooden token for 1 extra exam credit on 6 questions/class, A2 withdrawal)",
            keywords: ["a1", "phase b", "a2", "wooden", "extra", "credit", "6"],
          },
          {
            point: "Reports quantitative Phase B surge (directed answers ~48% to ~98–100% / doubled AND latency ~4.4 s to ~1.5 s)",
            keywords: ["48%", "98", "100%", "doubled", "4.4", "1.5", "latency"],
          },
          {
            point: "Reports Phase A2 withdrawal finding (participation and latency reverted back to baseline)",
            keywords: ["baseline", "reverted", "returned", "dropped back", "ceased"],
          },
        ],
        commonError: "Writing vaguely that 'students participated more with rewards' without citing 63 undergrads, wooden +1 credit tokens, ~48%→98–100%, ~4.4 s→1.5 s, and Phase A2 reversal.",
        difficulty: "core",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Include exact figures: `63` undergraduates, `24` sessions (`8` per phase), `6` directed questions per class, wooden token = `+1` exam credit.",
          "Report BOTH quantitative DVs (participation % AND response latency in seconds) across Phase B and Phase A2.",
        ],
        strategy: "Sample → A1/B/A2 Procedure → Exact % & Latency → Reversal",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q02",
        question:
          "In Phase A2 of a university lecture token study, hand-raising returns to its exact original Phase A1 baseline; yet in a primary-school drawing study, drawing time drops *far below* original baseline once certificates stop. Explain the psychological difference between these **two** post-withdrawal patterns, naming the exact process behind each. [4 marks]",
        marks: 4,
        modelAnswer:
          "When university lecture participation returns merely to its original low baseline after tokens stop (as in Boniecki & Moore, 2003), the pattern reflects simple operant extinction. Because baseline intrinsic enthusiasm for volunteering was already low, tokens temporarily reinforced hand-raising during Phase B and behaviour simply reverted once external positive reinforcement ended. By contrast, when keen young artists draw far *below* their pre-reward baseline after expected certificates end (as in Lepper, Greene & Nisbett, 1973), the pattern demonstrates the overjustification effect. Here, the expected tangible reward shifted children's attribution from internal love of drawing to external prize-seeking, crowding out their pre-existing intrinsic motivation.",
        markScheme: [
          {
            point: "Names simple operant extinction for returning to original Phase A1 baseline",
            keywords: ["extinction", "operant"],
          },
          {
            point: "Explains extinction context: low initial baseline intrinsic interest meant behaviour merely stopped receiving external tokens (Boniecki & Moore)",
            keywords: ["low", "boniecki", "positive reinforcement", "reverted", "temporary"],
          },
          {
            point: "Names the overjustification effect for falling below original pre-reward baseline",
            keywords: ["overjustification", "over-justification"],
          },
          {
            point: "Explains overjustification mechanism: high initial intrinsic love crowded out by external attribution shift (Lepper et al.)",
            keywords: ["high", "intrinsic", "attribution", "crowding", "crowded", "lepper", "expected"],
          },
        ],
        commonError: "Calling both post-reward drops 'the overjustification effect' without distinguishing return-to-baseline extinction from below-baseline intrinsic erosion.",
        difficulty: "challenge",
        guideRef: "intrinsic-extrinsic-reinforcement",
        hints: [
          "Compare the starting intrinsic interest in both settings: reluctant lecture students vs enthusiastic young drawers.",
          "Name *operant extinction* for returning *to* baseline and *overjustification effect* for plunging *below* baseline.",
        ],
        strategy: "Contrast baseline level + exact post-withdrawal mechanism",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q03",
        question:
          "Evaluate **Maslow's Hierarchy of Needs** by explaining **one real-world strength** of its holistic approach and **one cultural critique** referencing **Nevis (1983)** or individualist versus collectivist values. [4 marks]",
        marks: 4,
        modelAnswer:
          "One major strength of Maslow's model is its holistic practical utility in education and workplaces. By recognising whole-person welfare rather than treating people merely as reward-chasing mechanisms, Maslow directly inspired school breakfast clubs, pastoral safeguarding and employee safety policies that meet physiological and security baselines before demanding academic or creative excellence. However, a key limitation is cultural ethnocentrism (Western individualism bias). Placing solo individual self-actualisation at the summit reflects Western individualist norms, whereas Nevis (1983) showed that in collectivist societies such as China, social belonging and contribution to the wider community sit at the foundation and pinnacle instead.",
        markScheme: [
          {
            point: "States holistic/practical utility strength (recognising whole-person welfare beyond mechanistic rewards)",
            keywords: ["practical", "whole-person", "welfare", "holistic", "wellbeing"],
          },
          {
            point: "Supports strength with concrete real-world applications (school breakfast clubs, pastoral safeguarding, employee safety)",
            keywords: ["breakfast", "safeguarding", "pastoral", "employee", "physiological", "safety"],
          },
          {
            point: "Identifies cultural bias / ethnocentrism (Western individualist assumption of solo self-actualisation at apex)",
            keywords: ["ethnocentrism", "ethnocentric", "cultural bias", "western", "individualist", "individualism"],
          },
          {
            point: "Contrasts with collectivist societies (Nevis, 1983 / China prioritising social belonging and group contribution)",
            keywords: ["collectivist", "collectivism", "nevis", "china", "chinese", "belonging", "societal", "community"],
          },
        ],
        commonError: "Naming 'cultural bias' in one sentence without contrasting Western solo self-actualisation against collectivist belonging and societal duty (Nevis, 1983).",
        difficulty: "core",
        guideRef: "maslow-hierarchy",
        hints: [
          "Strength: connect holistic wellbeing to concrete school/workplace welfare policies (breakfast clubs, safeguarding).",
          "Limitation: explain ethnocentrism by contrasting Western individualist self-actualisation with Nevis (1983) in collectivist China.",
        ],
        strategy: "1 Developed Strength + 1 Developed Cultural Critique",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q04",
        question:
          "Explain how **Tay & Diener's (2011)** cross-national evidence AND Maslow's own **biographical methodology** together reveal both the **value** and the **scientific limitations** of **Maslow's Hierarchy of Needs**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Tay and Diener (2011) surveyed 60,865 participants across 123 countries and confirmed that Maslow identified genuinely universal human needs linked to wellbeing worldwide, demonstrating the broad conceptual value of his categories. However, their data refuted Maslow's strict bottom-up sequence by showing needs operate in parallel—people still gain wellbeing from love and mastery even while basic survival needs are insecure. Meanwhile, Maslow originally defined Tier 5 self-actualisation through subjective biographical analyses of a tiny, hand-picked Western elite (such as Lincoln and Einstein). This introduces investigator and cultural bias, while vague concepts like peak experiences remain difficult to operationalise and falsify scientifically.",
        markScheme: [
          {
            point: "Cites Tay & Diener (2011) scope (60,865 participants / 123 countries) confirming universal human needs exist",
            keywords: ["60,865", "60865", "123", "universal", "wellbeing", "global"],
          },
          {
            point: "Explains Tay & Diener's key challenge: needs operate in parallel rather than strict bottom-up lockstep",
            keywords: ["parallel", "simultaneously", "lockstep", "sequence", "insecure", "love and mastery"],
          },
          {
            point: "Critiques Maslow's small, subjective Western biographical sample (e.g. Lincoln/Einstein) introducing investigator bias",
            keywords: ["small", "tiny", "hand-picked", "western", "lincoln", "einstein", "investigator bias", "subjective"],
          },
          {
            point: "Links vague operationalisation of self-actualisation/peak experiences to low scientific falsifiability",
            keywords: ["operationalis", "falsif", "peak experiences", "untestable", "vague"],
          },
        ],
        commonError: "Claiming Tay & Diener (2011) completely disproved Maslow's needs—they actually confirmed universal needs *exist* while refuting strict bottom-up ordering.",
        difficulty: "challenge",
        guideRef: "maslow-hierarchy",
        hints: [
          "Show BOTH halves of Tay & Diener (2011): universal needs confirmed (value) vs operating in parallel not rigid lockstep (limit).",
          "Evaluate Maslow's biographical method using investigator bias, small Western elite sample, and low falsifiability of peak experiences.",
        ],
        strategy: "Nuanced Tay & Diener + Methodological critique",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q05",
        question:
          "Evaluate **Calvo et al.'s (2010)** longitudinal investigation of adolescent football persistence by explaining **one methodological strength** of its prospective design and **one limitation** concerning either causality or population generalisability. [4 marks]",
        marks: 4,
        modelAnswer:
          "One major methodological strength is that tracking 492 adolescent footballers prospectively over 12 months established clear temporal sequence—proving low autonomy and relatedness preceded quitting rather than merely being retrospective excuses—while actual next-season persistence versus dropout provided an objective, ecologically relevant behavioural DV in real youth leagues. However, one key limitation is restricted population generalisability: because all 492 participants were Spanish teenage boys aged 13–17 playing one competitive team sport (football), findings may not generalise identically to female athletes, individual sports or other cultural settings. Alternatively, because the study was non-experimental, uncontrolled third variables like injuries or exam stress prevent 100% causal certainty.",
        markScheme: [
          {
            point: "Identifies strength: 12-month prospective tracking establishing temporal sequence (low needs preceded quitting) OR objective real-world behavioural dropout DV",
            keywords: ["temporal", "preceded", "objective", "behavioural", "real", "ecological", "12 month", "one year"],
          },
          {
            point: "Justifies strength with study details (492 footballers tracked to next season rather than artificial lab or retrospective excuses)",
            keywords: ["492", "next season", "retrospective", "leagues", "excuses", "actually"],
          },
          {
            point: "Identifies valid limitation: sample generalisability (Spanish male 13–17 team footballers) OR non-experimental inability to prove sole causation",
            keywords: ["spanish", "male", "boys", "13", "non-experimental", "third variable", "correlational"],
          },
          {
            point: "Explains impact: limits generalising to female athletes/individual sports/other cultures OR unmeasured confounds (injury/exam pressure) limit causal proof",
            keywords: ["female", "girls", "individual", "generalis", "injury", "exam", "causal"],
          },
        ],
        commonError: "Claiming Calvo et al. had 'low ecological validity in a lab' or claiming researchers experimentally forced coaches to cause dropout.",
        difficulty: "core",
        guideRef: "self-determination-theory",
        hints: [
          "Strength: highlight temporal sequence (needs measured a full year *before* quitting) and real-world objective behavioural dropout.",
          "Limitation: develop either androcentric/sport-specific sample bias (Spanish boys, team football) OR non-experimental third variables.",
        ],
        strategy: "Developed Prospective Strength + Developed Limit",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q06",
        question:
          "A school badminton club wants to test whether an **autonomy-supportive coaching programme** reduces one-year dropout compared with standard controlling coaching. Design a **field experiment** to test this: state a clear directional **hypothesis**, operationalise the **IV** and **DV**, name **one extraneous variable** to control, and explain **one ethical safeguard**. [5 marks]",
        marks: 5,
        modelAnswer:
          "Directional hypothesis: Youth badminton players randomly allocated to an autonomy-supportive coaching programme will show a significantly lower percentage dropout rate after 12 months than players allocated to standard coaching. Operationalised IV: coaching climate—Group 1 coaches explain drill rationales, offer meaningful choice over practice drills, and give mastery feedback (autonomy-supportive), whereas Group 2 continues standard coach-directed routines without choice. Operationalised DV: objective club registration status 12 months later (percentage of players no longer attending versus still registered). Extraneous variable control: match both groups for baseline badminton ability and age, and hold weekly training hours and court facilities identical. Ethical safeguard: obtain informed consent from players and parents/guardians, guarantee the right to withdraw at any time, and offer the autonomy-supportive coaching workshops to Group 2 after the study to protect against educational/sporting harm.",
        markScheme: [
          {
            point: "States a clear directional hypothesis predicting lower dropout (or higher persistence) in the autonomy-supportive group",
            keywords: ["lower", "fewer", "higher persistence", "significantly", "12 month", "one year"],
          },
          {
            point: "Operationalises IV clearly contrasting concrete autonomy-supportive coaching practices vs standard/controlling condition",
            keywords: ["choice", "rationale", "mastery", "group 1", "group 2", "standard", "independent variable"],
          },
          {
            point: "Operationalises DV quantitatively as objective registration/attendance persistence vs dropout at 12 months",
            keywords: ["registration", "attendance", "percentage", "still registered", "status", "dependent variable"],
          },
          {
            point: "Names and controls a concrete extraneous variable (e.g. baseline skill/age matching, identical training hours or facilities)",
            keywords: ["baseline", "ability", "age", "training hours", "facilities", "identical", "match", "random"],
          },
          {
            point: "Explains a valid BPS/CIE ethical safeguard (informed consent/parental consent, right to withdraw, debriefing, protection from harm)",
            keywords: ["consent", "parent", "withdraw", "debrief", "harm", "confidential"],
          },
        ],
        commonError: "Proposing an unethical condition where coaches actively abuse or humiliate teenagers instead of comparing autonomy-supportive enhancement against standard coaching.",
        difficulty: "challenge",
        guideRef: "self-determination-theory",
        hints: [
          "Make sure your directional hypothesis names both conditions and the exact direction of the measurable outcome.",
          "Operationalise the IV using real SDT behaviours (explaining rationales, drill choices) and the DV using objective 12-month registration status.",
          "Remember under-16s need parental/guardian informed consent plus protection from psychological harm.",
        ],
        strategy: "Hypothesis → Operationalised IV/DV → Control → Ethics",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q07",
        question:
          "Evaluate **Merchant, LaTour, Ford & LaTour's (2013, Study 3)** experiment on nostalgic charity print advertising by explaining **one methodological strength** and **one limitation**. [4 marks]",
        marks: 4,
        modelAnswer:
          "One major methodological strength is high experimental control alongside realistic population validity: the researchers randomly assigned ~200+ non-student adult US consumers in an independent-measures experiment to view either a nostalgic or non-nostalgic print advert for the exact same charity, minimising participant variables and order effects while studying adults who actually have disposable income and decades of childhood memories. However, a key limitation is the intention-behaviour gap: Merchant et al. measured self-reported donation intentions immediately after viewing the advert rather than real money donated. Because ticking a high rating costs nothing financially, stated intentions may overestimate real-world charitable giving (reducing predictive validity).",
        markScheme: [
          {
            point: "Names a valid methodological strength (random assignment controlling participant variables, same-charity control, independent-measures avoiding order effects, OR non-student adult consumer sample)",
            keywords: ["random", "non-student", "adult", "same charity", "independent-measures", "independent measures", "order effects", "200"],
          },
          {
            point: "Explains why this strength improves internal or population validity (disposable income/life memories OR isolating nostalgia cleanly)",
            keywords: ["internal validity", "population", "disposable income", "generalis", "participant variables", "isolat"],
          },
          {
            point: "Names a valid limitation (measuring donation intentions rather than actual cash given / intention-behaviour gap OR difficulty falsifying unconscious psychodynamic motives)",
            keywords: ["intention", "actual", "real money", "real cash", "gap", "falsif", "unconscious"],
          },
          {
            point: "Explains evaluative impact (ticking a scale is free so real giving may be overstated / lower predictive or ecological validity)",
            keywords: ["costs nothing", "overestimate", "predictive", "wallet", "financial", "observe directly"],
          },
        ],
        commonError: "Claiming independent measures caused order effects (order effects occur in repeated measures) or misremembering the sample as teenagers instead of adult US consumers.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Strength: highlight either the non-student adult US consumer sample (~200+) or tight experimental controls (random assignment + same charity control).",
          "Limitation: explain the gap between rating *donation intentions* on a scale versus actually opening one's wallet.",
        ],
        strategy: "1 Developed Strength (Design/Sample) + 1 Developed DV Limit",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q08",
        question:
          "A charity's fundraising team debates whether to publish a **statistical budget fact-sheet** or a **warm childhood-memory nostalgic advert** for its winter appeal. Using **Merchant et al. (2013, Study 3)** and the **psychodynamic approach**, explain **why** the nostalgic advert is predicted to generate stronger fundraising responses and identify **one** group of viewers for whom it may be less effective. [4 marks]",
        marks: 4,
        modelAnswer:
          "From a psychodynamic perspective, human spending is strongly shaped by partly unconscious emotional bonds and anxiety-buffering memories rather than cold rational calculation alone. In Merchant et al. (2013, Study 3), charity print adverts evoking personal childhood nostalgia elicited warm positive emotions and buffered negative thoughts compared with non-nostalgic control adverts. This heightened emotional engagement and empathy with the charity's cause, producing significantly stronger intentions both to donate money and to volunteer—outperforming purely statistical budget sheets. However, Merchant et al. noted that buffering negative thoughts worked most powerfully when viewers scored high in nostalgia proneness; therefore, viewers with low nostalgia proneness—or individuals whose personal childhood memories are painful rather than warm—may respond far less positively.",
        markScheme: [
          {
            point: "Links nostalgic appeal to psychodynamic unconscious emotion / anxiety buffering beyond cold rational calculation",
            keywords: ["unconscious", "anxiety", "emotional", "rational", "cost-benefit", "buffering"],
          },
          {
            point: "Traces Merchant et al.'s mediation pathway: warm childhood memories & reduced negative thoughts → higher empathy/emotional engagement",
            keywords: ["warm", "negative thoughts", "empathy", "engagement", "memories"],
          },
          {
            point: "States Merchant et al.'s fundraising outcomes: significantly stronger intentions to donate money and/or volunteer",
            keywords: ["donate", "donation", "volunteer", "stronger", "higher"],
          },
          {
            point: "Identifies a valid less-responsive viewer group (low nostalgia proneness OR painful/unhappy childhood memories)",
            keywords: ["low nostalgia", "proneness", "painful", "unhappy", "traumatic", "negative childhood"],
          },
        ],
        commonError: "Describing Merchant et al. as flashing hidden subliminal text or forgetting to name a specific subgroup where nostalgia proneness/memories weaken the effect.",
        difficulty: "core",
        guideRef: "drive-incentive-psychodynamic",
        hints: [
          "Trace the exact causal chain from Merchant et al. (2013): warm past memories → reduced negative thoughts → empathy → money + volunteer intentions.",
          "Think about individual differences: what if a viewer has *low nostalgia proneness* or unhappy childhood memories?",
        ],
        strategy: "Psychodynamic mechanism → Merchant chain → Individual-difference limit",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q09",
        question:
          "Critically evaluate **Locke & Latham's cognitive Goal-Setting Theory (SMART goals)** in workplace settings by explaining **one strength** and **one limitation**. [4 marks]",
        marks: 4,
        modelAnswer:
          "One major strength of Locke and Latham's Goal-Setting Theory is its high empirical replicability and practical operationalisation across hundreds of workplace and sport studies. Translating abstract wishes into Specific, Measurable, Achievable, Realistic and Time-bound targets removes ambiguity, empowers conscious self-regulation, and gives managers objective criteria for constructive feedback. However, an important limitation is that overly rigid, externally imposed numerical quotas (such as aggressive call-centre sales targets) can trigger tunnel vision—leading employees to fixate solely on measured metrics while neglecting unmeasured teamwork or ethical standards—and thwart SDT autonomy, causing high anxiety and burnout when set unrealistically high.",
        markScheme: [
          {
            point: "Identifies valid strength: strong empirical replicability across hundreds of studies OR clear operationalisation empowering self-regulation/feedback",
            keywords: ["replicab", "hundreds", "operationalis", "self-regulation", "objective", "ambiguity"],
          },
          {
            point: "Explains workplace benefit (converts vague wishes into measurable progress tracking and constructive feedback)",
            keywords: ["feedback", "track", "progress", "vague", "measurable", "performance"],
          },
          {
            point: "Identifies valid limitation: tunnel vision (ignoring unmeasured teamwork/ethics) OR thwarting autonomy / panic when externally imposed or unrealistic",
            keywords: ["tunnel vision", "ethics", "teamwork", "autonomy", "quota", "burnout", "panic"],
          },
          {
            point: "Explains real workplace consequence (e.g. call-centre coercion driving staff turnover or corners cut on unmeasured quality)",
            keywords: ["call-centre", "call centre", "sales", "turnover", "unmeasured", "externally imposed", "unrealistic"],
          },
        ],
        commonError: "Evaluating SMART goals solely by saying 'it takes time to write goals' instead of citing empirical replicability, tunnel vision, or autonomy thwarting.",
        difficulty: "core",
        guideRef: "goal-setting-applications",
        hints: [
          "Strength: cite replicability across hundreds of workplace studies plus objective operationalisation and self-regulation.",
          "Limitation: develop *tunnel vision* (ignoring unmeasured teamwork/ethics) or *autonomy thwarting* under rigid externally imposed quotas.",
        ],
        strategy: "Developed Empirical Strength + Developed Workplace Limit",
      },
      {
        kind: "written",
        id: "motivation-and-needs-p4-q10",
        question:
          "A software company faces severe junior-developer burnout after introducing rigid externally imposed daily coding quotas, mandatory late overtime without meal breaks, and an individual 'Coder of the Month' leaderboard that bred team rivalry. Design an **integrated three-theory workplace redesign** drawing on **Maslow's Hierarchy of Needs**, **Self-Determination Theory**, and **Locke & Latham's SMART Goal-Setting**, justifying each recommendation clearly. [6 marks]",
        marks: 6,
        modelAnswer:
          "First, applying Maslow's Hierarchy of Needs, management must immediately abolish mandatory overtime without meal breaks and guarantee healthy rest and predictable working hours. Securing Tier 1 physiological needs (nutrition, sleep) and Tier 2 safety needs (sustainable workload stability) removes physical exhaustion and chronic stress before demanding creative coding excellence. Second, applying Deci and Ryan's Self-Determination Theory, the company should abolish the divisive solo 'Coder of the Month' leaderboard that pits teammates against each other and replace it with collaborative code-review squads to rebuild relatedness. Alongside this, allowing developers meaningful voice over how they solve sprints supports autonomy, while replacing harsh quota criticism with specific mastery feedback nurtures competence—preventing amotivation and staff dropout. Third, applying Locke and Latham's Goal-Setting Theory, management should replace externally imposed daily quotas (which cause tunnel vision and burnout) with participatory, co-authored SMART sprint milestones—for example, reducing critical bug rates from 12% to under 5% across two-week team sprints reviewed with constructive weekly feedback—combining objective measurable tracking with genuine goal commitment.",
        markScheme: [
          {
            point: "Maslow redesign: eliminates skipped meal breaks/excessive overtime to protect Tier 1 physiological and/or Tier 2 safety baselines",
            keywords: ["physiological", "safety", "meal", "rest", "sleep", "hours", "tier 1", "tier 2"],
          },
          {
            point: "Maslow justification: explains unmet lower deficiency needs (exhaustion/stress) block higher creative coding/esteem",
            keywords: ["deficiency", "exhaustion", "creative", "self-actualisation", "self actualisation", "base", "priority"],
          },
          {
            point: "SDT redesign: removes divisive solo leaderboard/rivalry to rebuild relatedness AND grants sprint voice/choice (autonomy) + mastery feedback (competence)",
            keywords: ["relatedness", "autonomy", "competence", "collaborative", "voice", "choice", "mastery"],
          },
          {
            point: "SDT justification: explains satisfying ARC shifts developers from controlled compliance/amotivation toward autonomous persistence",
            keywords: ["amotivation", "controlled", "autonomous", "intrinsic", "persistence", "burnout", "dropout"],
          },
          {
            point: "SMART redesign: replaces rigid imposed quotas with a concrete co-authored SMART sprint target containing measurable metric + timeframe",
            keywords: ["co-authored", "participatory", "measurable", "sprint", "two-week", "weekly", "5%", "bug"],
          },
          {
            point: "SMART justification: explains why participatory targets + regular feedback prevent tunnel vision and build goal commitment",
            keywords: ["feedback", "commitment", "tunnel vision", "discrepancy", "self-regulation"],
          },
        ],
        commonError: "Listing generic definitions of Maslow, SDT and SMART without tying each fix explicitly to meal-break overtime, the divisive solo leaderboard, and rigid daily coding quotas.",
        difficulty: "challenge",
        guideRef: "goal-setting-applications",
        hints: [
          "Tackle all three company problems systematically: skipped-meal overtime (Maslow Tiers 1–2), divisive 'Coder of the Month' rivalry (SDT relatedness + autonomy/competence), and imposed daily quotas (participatory SMART milestones).",
          "For every single theory, give BOTH a concrete software-team reform AND the exact psychological justification.",
          "Include an explicit measurable metric and timeframe inside your co-authored SMART software milestone plus a feedback loop.",
        ],
        strategy: "3 Theories × (Concrete Stem Redesign + Justification)",
      },
    ],
  },
];
