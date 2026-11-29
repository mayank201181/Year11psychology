import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "sleep-and-dreams-p3",
    title: "Written Paper 3: Core Concepts, Sleep Biology & Compulsory Studies",
    questions: [
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q01",
        question:
          "Describe the **three** physiological measures combined in **polysomnography (PSG)** and state what each measure records during a laboratory sleep study. [3 marks]",
        marks: 3,
        modelAnswer:
          "Polysomnography combines three objective sensors. First, the EEG (electroencephalogram) uses scalp electrodes to record brainwave frequency in hertz (Hz) and amplitude (voltage). Second, the EOG (electrooculogram) uses sensors beside the eyelids to track slow rolling or rapid darting eye movements. Third, the EMG (electromyogram) uses electrodes under the chin to measure skeletal muscle tone and detect REM muscle atonia.",
        markScheme: [
          {
            point: "Identifies EEG (electroencephalogram) recording scalp brainwave frequency (Hz) and/or amplitude",
            keywords: ["eeg", "electroencephalogram", "brainwave", "frequency", "amplitude"],
          },
          {
            point: "Identifies EOG (electrooculogram) tracking eye movements beside the eyelids",
            keywords: ["eog", "electrooculogram", "eye movement", "eyelid"],
          },
          {
            point: "Identifies EMG (electromyogram) under the chin recording skeletal muscle tone / atonia",
            keywords: ["emg", "electromyogram", "muscle tone", "chin", "atonia"],
          },
        ],
        commonError:
          "Listing the three acronyms (EEG, EOG, EMG) without stating the specific physiological signal each sensor measures, or swapping EOG (eyes) with EMG (muscle tone).",
        difficulty: "warmup",
        guideRef: "sleep-stages-eeg",
        hints: [
          "Recall the three PSG acronyms: EEG (brainwaves), EOG (eyes), and EMG (chin muscle tone) — state both the name and what each records.",
        ],
        strategy: "Pair each PSG acronym with its exact physiological target (EEG = brain, EOG = eyes, EMG = muscle)",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q02",
        question:
          "Outline the key EEG and physiological features of **NREM Stage 1** and **NREM Stage 2**, explaining how a sleep technician distinguishes them on a polysomnogram. [4 marks]",
        marks: 4,
        modelAnswer:
          "NREM Stage 1 (~5% of adult sleep) is a light transition where alpha waves give way to slower theta waves (4–7 Hz), accompanied by slow rolling eye movements, slowing heart rate and breathing, and occasional hypnic jerks while the sleeper remains easily woken. NREM Stage 2 accounts for the largest share of sleep (~45–50%) and is distinguished on the EEG by brief 12–14 Hz bursts called sleep spindles alongside sharp K-complexes superimposed on theta waves. Physiologically, core body temperature drops in Stage 2 while sleep spindles gate external noise and aid memory consolidation.",
        markScheme: [
          {
            point: "Identifies NREM Stage 1 EEG: theta waves (4–7 Hz) replacing alpha waves (~5% of sleep)",
            keywords: ["theta", "4–7", "4-7", "alpha", "5%"],
          },
          {
            point: "States Stage 1 physiological/behavioural feature: slow rolling eye movements, hypnic jerks, or easily woken",
            keywords: ["rolling", "hypnic jerk", "easily woken", "heart rate"],
          },
          {
            point: "Identifies Stage 2 distinguishing EEG hallmarks: sleep spindles (12–14 Hz) and K-complexes (~45–50% of sleep)",
            keywords: ["spindle", "k-complex", "12–14", "12-14", "45–50", "45-50"],
          },
          {
            point: "States Stage 2 physiological/functional feature: core body temperature drops, spindles block external noise, or aid memory consolidation",
            keywords: ["temperature", "noise", "consolidat"],
          },
        ],
        commonError:
          "Claiming NREM Stage 2 is dominated by delta waves (delta waves define Stage 3 SWS) or forgetting sleep spindles and K-complexes as the specific diagnostic markers separating Stage 2 from Stage 1.",
        difficulty: "core",
        guideRef: "sleep-stages-eeg",
        hints: [
          "For Stage 1 (~5%), pair theta waves (4–7 Hz) with rolling eye movements and hypnic jerks.",
          "For Stage 2 (~45–50%), name the two unique EEG signatures (sleep spindles + K-complexes) and what spindles do.",
        ],
        strategy: "Contrast Stage 1 (plain theta + hypnic jerks) against Stage 2 (spindles + K-complexes + noise gating)",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q03",
        question:
          "Describe **Michel Siffre's (1962, 1972)** cave isolation case studies and explain what his findings reveal about **both** endogenous pacemakers and exogenous zeitgebers. [4 marks]",
        marks: 4,
        modelAnswer:
          "Michel Siffre lived underground inside dark caves for months completely deprived of clocks, daylight, and social schedules, logging his sleeping and waking times by phoning a surface team. Despite total isolation from external time cues, his sleep-wake cycle did not become chaotic — instead it persisted steadily as a free-running circadian rhythm of roughly 24.5 to 25 hours. First, maintaining a regular near-daily rhythm without sunlight proves humans possess an internal endogenous pacemaker (the hypothalamic SCN). Second, the gradual drift past 24.0 hours demonstrates that external exogenous zeitgebers (chiefly daylight) are necessary to entrain our internal clock to Earth's exact 24-hour day.",
        markScheme: [
          {
            point: "Describes cave isolation procedure: months underground with zero clocks, daylight, or external time cues",
            keywords: ["underground", "dark", "clocks", "daylight", "without"],
          },
          {
            point: "States core finding: sleep-wake cycle persisted steadily at a free-running period of ~24.5–25 hours",
            keywords: ["24.5", "25", "free-running", "free running", "persisted"],
          },
          {
            point: "Links regular persistence to proving an internal endogenous pacemaker (SCN) exists",
            keywords: ["internal", "scn", "regular", "built-in", "master clock"],
          },
          {
            point: "Links drifting beyond 24.0 hours to proving external exogenous zeitgebers (light) are needed to entrain/reset the clock to 24 hours",
            keywords: ["entrain", "reset", "24.0", "24-hour", "drift"],
          },
        ],
        commonError:
          "Claiming Siffre maintained an exact 24.0-hour schedule underground, or concluding only that an internal clock exists while forgetting what the ~24.5–25h drift proves about exogenous zeitgebers.",
        difficulty: "core",
        guideRef: "circadian-rhythms-scn",
        hints: [
          "Describe Siffre's cave conditions (no clocks/daylight) and exact free-running cycle length (~24.5–25 hours).",
          "Split your conclusion cleanly into TWO points: persistence → internal pacemaker; drifting past 24h → need for external light entrainment.",
        ],
        strategy: "Extract dual proof from Siffre: regular cycle = endogenous SCN; ~24.5–25h drift = exogenous entrainment needed",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q04",
        question:
          "Explain why flying rapidly **eastward** (e.g. London to Singapore) typically causes more severe **jet lag** than flying **westward** across the same number of time zones. [4 marks]",
        marks: 4,
        modelAnswer:
          "Crossing multiple time zones leaves the internal hypothalamic SCN and pineal melatonin rhythm desynchronised (out of phase) with local daylight zeitgebers, causing insomnia, daytime fatigue, and poor concentration. Flying eastward shortens the traveller's day and forces a phase advance (going to sleep hours earlier than the SCN expects), whereas flying westward lengthens the day (a phase delay). Because the human endogenous SCN clock naturally free-runs slightly longer than 24 hours (~24.5 hours, as shown by Siffre), it extends easily to accommodate a westward phase delay, whereas compressing it earlier during an eastward phase advance fights peak circadian alertness and takes longer to entrain.",
        markScheme: [
          {
            point: "Explains jet lag mechanism: endogenous SCN/melatonin clock becomes out of phase (desynchronised) with local daylight zeitgebers",
            keywords: ["desynchronis", "out of phase", "zeitgeber", "melatonin", "scn"],
          },
          {
            point: "Defines eastward travel as shortening the day / forcing a phase advance (vs westward phase delay lengthening the day)",
            keywords: ["phase advance", "shortens", "phase delay", "lengthens"],
          },
          {
            point: "Cites human endogenous free-running period being naturally > 24 hours (~24.5 hours)",
            keywords: ["24.5", "longer than 24", "siffre", "free-runs", "free runs"],
          },
          {
            point: "Explains why lengthening westward is biologically easier than compressing/advancing earlier eastward (slower recovery / fighting alertness)",
            keywords: ["compress", "easier", "longer to", "alertness", "extends"],
          },
        ],
        commonError:
          "Saying simply that eastward flights are physically longer or tiring, without naming phase advance vs phase delay and linking them to the ~24.5-hour endogenous SCN period.",
        difficulty: "core",
        guideRef: "circadian-rhythms-scn",
        hints: [
          "Use exact directional terms: eastward = shortening the day (**phase advance**); westward = lengthening the day (**phase delay**).",
          "Connect that asymmetry to Siffre's ~24.5-hour endogenous clock (easier to stretch than to compress!).",
        ],
        strategy: "Link eastward phase advance vs westward phase delay to the >24h free-running SCN clock",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q05",
        question:
          "Describe the aim, sample, procedure, and key findings of **Robinson, Erath, Kana & El-Sheikh's (2018)** neuroimaging study, and explain how it supports **Restoration Theory**. [5 marks]",
        marks: 5,
        modelAnswer:
          "Robinson et al. (2018) aimed to investigate how a single night of restricted sleep alters resting-state neurophysiological brain network efficiency in teenagers. They tested 18 healthy adolescents (9 males and 9 females, aged 13–15 years) in a counterbalanced within-subjects crossover experiment. Each participant underwent ultra-high-field 7-Tesla fMRI scans one week apart following an 8-hour normal sleep night and following an acute restricted-sleep night. After the normal 8-hour night, adolescents displayed significantly higher global and local functional efficiency in the bilateral amygdala, whereas just one restricted night disrupted fronto-limbic connectivity linking the prefrontal cortex and amygdala. This supports Oswald's Restoration Theory by providing objective neuroimaging proof that adequate nightly sleep restores neural efficiency in emotional-regulation circuits, while even single-night loss degrades brain function.",
        markScheme: [
          {
            point: "States aim: investigate how one night of restricted sleep alters resting-state brain network efficiency in adolescents",
            keywords: ["single night", "restricted", "network efficiency", "resting-state", "resting state"],
          },
          {
            point: "States exact sample details: 18 healthy adolescents (9 males, 9 females), aged 13–15 years",
            keywords: ["18", "13–15", "13-15", "9 males", "9 females"],
          },
          {
            point: "Describes procedure: counterbalanced within-subjects crossover scanned via 7-Tesla fMRI one week apart (8-hour normal vs restricted sleep)",
            keywords: ["7-tesla", "7t", "crossover", "counterbalanced", "one week", "8-hour"],
          },
          {
            point: "States key findings: normal 8h sleep yielded higher global/local bilateral amygdala efficiency; restricted night disrupted fronto-limbic (prefrontal–amygdala) connectivity",
            keywords: ["amygdala", "fronto-limbic", "frontolimbic", "prefrontal", "bilateral"],
          },
          {
            point: "Links to Restoration Theory: objective brain-scan evidence that nightly sleep restores emotional-regulation neural circuitry",
            keywords: ["emotional regulation", "emotional-regulation", "objective", "degrades", "restores"],
          },
        ],
        commonError:
          "Writing vaguely that 'sleep-deprived teens felt grumpy in a sleep lab' without specifying the 18 adolescents (13–15 yrs), 7-Tesla fMRI crossover design, bilateral amygdala efficiency, and fronto-limbic disruption.",
        difficulty: "core",
        guideRef: "theories-of-sleep",
        hints: [
          "Hit all 5 marks systematically: (1) Aim, (2) Sample (`N = 18`, 9M/9F, 13–15 yrs), (3) 7T fMRI crossover procedure.",
          "(4) Exact findings (bilateral amygdala global/local efficiency + fronto-limbic connectivity), (5) Direct link to Restoration Theory.",
        ],
        strategy: "Use the 5-part CIE named-study structure: Aim → Sample → Procedure → Findings → Theory link",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q06",
        question:
          "Evaluate **Meddis's (1975) Evolutionary Theory of Sleep** by explaining **one strength** (using comparative animal research) and **one limitation**. [4 marks]",
        marks: 4,
        modelAnswer:
          "A major strength of Meddis's Evolutionary Theory is strong supporting evidence from comparative cross-species data (Allison & Cicchetti, 1976): species sleeping safely in burrows, caves, or as apex predators (such as little brown bats sleeping ~19–20 hours and lions ~14–16 hours) sleep far longer than exposed open-grassland grazing prey (such as giraffes and horses sleeping only ~2–3 hours), showing natural selection shapes sleep duration around predation danger and energy conservation. However, a key limitation is that evolutionary immobility alone cannot explain why dangerous unconsciousness persists when quiet wakefulness would keep animals alert — for example, bottlenose dolphins evolved complex unihemispheric Slow-Wave Sleep (sleeping one hemisphere at a time while swimming to breathe) rather than abandoning sleep, proving sleep serves an essential biological brain-restoration need.",
        markScheme: [
          {
            point: "Identifies strength via Allison & Cicchetti (1976) comparative mammal data",
            keywords: ["allison", "cicchetti", "comparative", "cross-species", "species"],
          },
          {
            point: "Gives accurate predator/safe vs exposed-prey contrast (lions ~15h / brown bats ~19h vs giraffes/horses ~2–3h) linked to survival",
            keywords: ["giraffe", "horse", "lion", "bat", "prey", "predator"],
          },
          {
            point: "Identifies sharp limitation: deep sleep reduces predator responsiveness OR dolphin unihemispheric SWS (OR captive vs wild sloth ecological validity)",
            keywords: ["dolphin", "unihemispheric", "unresponsive", "less responsive", "captive", "sloth"],
          },
          {
            point: "Explains why this undermines pure Evolutionary Theory (proves vital biological/brain restoration need or lowers ecological validity)",
            keywords: ["brain-restoration", "brain restoration", "essential", "drowning", "quiet wakefulness", "ecological validity"],
          },
        ],
        commonError:
          "Getting the predator–prey pattern backward by claiming vulnerable prey like giraffes sleep MORE hours to hide from lions, when Allison & Cicchetti showed exposed grazing prey sleep FAR LESS (~2–3 hours).",
        difficulty: "core",
        guideRef: "theories-of-sleep",
        hints: [
          "Strength: Cite Allison & Cicchetti (1976) and contrast safe predators/cave bats (~15–20h) against exposed savannah prey (~2–3h).",
          "Limitation: Use dolphin unihemispheric SWS (or dangerous unresponsiveness compared with alert immobility) to prove sleep is biologically indispensable.",
        ],
        strategy: "Pair Allison & Cicchetti (strength) with dolphin unihemispheric SWS (decisive limitation)",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q07",
        question:
          "Distinguish between **sleep-onset insomnia** and **sleep-maintenance insomnia**, and distinguish between **primary** and **secondary (comorbid)** insomnia, giving **one example cause** for each pair. [4 marks]",
        marks: 4,
        modelAnswer:
          "Sleep-onset insomnia is persistent difficulty falling asleep initially at the start of the night (often taking more than 30–45 minutes), commonly caused by exam anxiety (cognitive hyperarousal), evening caffeine, or pre-bed blue-light melatonin suppression. By contrast, sleep-maintenance insomnia is difficulty staying asleep — waking repeatedly through the night or waking far too early unable to return to sleep — linked to causes such as chronic pain, alcohol rebound, sleep apnoea, or depression. Regarding underlying origin, primary insomnia develops independently without another disorder (for instance, learned classical conditioning pairing one's bed with frustration), whereas secondary (comorbid) insomnia results directly from an underlying medical illness, psychiatric disorder, chronic pain, or shift work.",
        markScheme: [
          {
            point: "Defines sleep-onset insomnia accurately (trouble falling asleep initially, >30–45 min) with a valid cause (hyperarousal, caffeine, blue light)",
            keywords: ["falling asleep", "30–45", "30-45", "hyperarousal", "caffeine", "blue light", "blue-light"],
          },
          {
            point: "Defines sleep-maintenance insomnia accurately (repeated night awakenings or waking too early) with a valid cause (pain, alcohol, depression, apnoea)",
            keywords: ["staying asleep", "waking repeatedly", "early", "alcohol", "apnoea", "depression"],
          },
          {
            point: "Defines primary insomnia accurately (arises independently) with an example (learned classical conditioning / bed frustration)",
            keywords: ["independently", "on its own", "classical conditioning", "frustration"],
          },
          {
            point: "Defines secondary (comorbid) insomnia accurately (stems from another medical, psychiatric, pain, or shift-work condition)",
            keywords: ["underlying", "medical", "psychiatric", "chronic pain", "shift work"],
          },
        ],
        commonError:
          "Defining onset vs maintenance correctly while leaving out concrete causes, or confusing 'primary vs secondary' with 'short-term vs chronic' insomnia.",
        difficulty: "warmup",
        guideRef: "sleep-disorders-hygiene",
        hints: [
          "Split your answer into two crisp contrasts: Timing (falling asleep vs staying asleep) and Cause (standalone vs caused by another medical/psychiatric issue), adding one concrete example for each.",
        ],
        strategy: "Organise insomnia on two axes: Timing (onset vs maintenance) + Origin (primary vs secondary)",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q08",
        question:
          "Explain **three** characteristic physiological or behavioural features of **sleepwalking (somnambulism)** that identify it as an **NREM Stage 3** parasomnia. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, episodes occur during deep NREM Stage 3 Slow-Wave Sleep (high-amplitude delta waves) in the first third of the night, when skeletal muscle tone remains active rather than paralysed by REM atonia. Second, partial neural arousal activates motor regions while prefrontal conscious awareness stays in delta sleep, so the sleeper shows blank glassy eyes, slow responsiveness, and routine motor habits such as opening cupboards or dressing. Third, if woken they experience heavy disorientation (sleep inertia), and the next morning they have complete amnesia for the entire episode with no vivid narrative dream recall.",
        markScheme: [
          {
            point: "States timing/physiology: occurs in the first third of the night during delta Slow-Wave Sleep with active skeletal muscle tone",
            keywords: ["first third", "delta", "slow-wave", "sws", "muscle tone"],
          },
          {
            point: "Describes partial-arousal behaviour: glassy/blank eyes, slow responsiveness, routine motor habits (opening cupboards/dressing) while prefrontal awareness stays asleep",
            keywords: ["glassy", "blank", "routine", "cupboard", "prefrontal", "incomplete arousal", "partial arousal"],
          },
          {
            point: "States aftermath: heavy disorientation if woken (sleep inertia) and complete morning amnesia",
            keywords: ["amnesia", "disorient", "sleep inertia", "remember nothing", "no memory"],
          },
        ],
        commonError:
          "Describing sleepwalkers as vividly enacting complex dreams or walking near dawn — both describe REM phenomena rather than early-night NREM Stage 3 somnambulism.",
        difficulty: "core",
        guideRef: "sleep-disorders-hygiene",
        hints: [
          "Feature 1: When in the night does it strike and what EEG waves are present?",
          "Feature 2 & 3: How does the sleepwalker look/behave during the walk, and what do they remember the next morning?",
        ],
        strategy: "Check the 3 NREM-3 somnambulism markers: first-third delta timing, glassy routine habits, morning amnesia",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q09",
        question:
          "Describe the aim, sample, procedure, and key findings of **Williams, Merritt, Rittenhouse & Hobson's (1992)** study, and explain how the results support **Activation-Synthesis Theory**. [5 marks]",
        marks: 5,
        modelAnswer:
          "Williams et al. (1992) aimed to test Activation-Synthesis Theory's prediction that REM dreams are significantly more bizarre than spontaneous waking fantasies. Their sample comprised 12 adult Harvard Extension biopsychology students (2 males and 10 females, aged 23–45 years). Across an academic term, participants kept naturalistic home logs recording remembered night-time dreams and spontaneous daytime waking fantasies; researchers compiled 120 reports (60 dream and 60 waking-fantasy pairs), which blind independent judges scored using Hobson's standardised two-stage bizarreness scale measuring discontinuities in time/place/action, incongruities, and uncertainties. Results showed bizarreness was twice as prevalent in dream reports as in waking-fantasy reports from the same participants, with greater spatial/temporal remoteness and character shifts. This supports Hobson & McCarley's Activation-Synthesis Theory because it indicates dream bizarreness arises from state-dependent chaotic REM neural activation from the brainstem pons rather than ordinary waking imagination.",
        markScheme: [
          {
            point: "States aim: test whether dreams are significantly more bizarre than spontaneous waking fantasies",
            keywords: ["bizarre", "bizarreness", "waking fantas", "predict"],
          },
          {
            point: "States exact sample: 12 adult Harvard Extension biopsychology students (2 males, 10 females, aged 23–45)",
            keywords: ["12", "harvard", "biopsychology", "23–45", "23-45", "10 females"],
          },
          {
            point: "Describes procedure: home logs of 120 reports (60 dream / 60 fantasy pairs) scored by blind independent judges on discontinuities, incongruities, and uncertainties",
            keywords: ["120", "60", "blind", "discontinuit", "incongru", "uncertaint"],
          },
          {
            point: "States key finding: bizarreness was twice (2×) as prevalent in dream reports with greater spatial/temporal remoteness or character shifts",
            keywords: ["twice", "2×", "2x", "double", "remoteness", "character shift"],
          },
          {
            point: "Explains link to Activation-Synthesis: supports state-dependent chaotic REM brainstem/pons neural activation rather than everyday imagination",
            keywords: ["chaotic", "state-dependent", "pons", "brainstem", "imagination", "rem"],
          },
        ],
        commonError:
          "Confusing Williams et al. (1992) with a sleep-laboratory EEG study (it used naturalistic home logs!) or omitting the blind judges and the 2× bizarreness ratio.",
        difficulty: "core",
        guideRef: "dream-theories",
        hints: [
          "Cover all 5 marks: Aim, Sample (`12` Harvard Extension biopsychology students, 2M/10F, 23–45 yrs), and Procedure (`120` reports = `60` pairs, blind judges, 3 bizarreness categories).",
          "State the quantitative result (**twice as prevalent** in dreams) and explain why state-dependent chaotic REM activation supports Hobson & McCarley.",
        ],
        strategy: "Use the 5-part CIE named-study blueprint for Williams et al. (1992)",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p3-q10",
        question:
          "Explain how **Freud's (1900)** four **dreamwork** mechanisms — **condensation**, **displacement**, **symbolism**, and **secondary elaboration** — transform hidden unconscious wishes into the recalled dream storyline. [4 marks]",
        marks: 4,
        modelAnswer:
          "In Freud's theory, dreamwork disguises taboo latent content into safe manifest content to protect sleep across four processes. First, condensation compresses multiple unconscious ideas, wishes, or people into a single composite dream figure. Second, displacement shifts intense emotional charge away from the true threatening target onto a neutral, trivial dream detail. Third, symbolism converts abstract repressed impulses or conflicts into concrete visual objects. Fourth, secondary elaboration operates upon waking to weave disjointed dream fragments into a tidy, coherent narrative.",
        markScheme: [
          {
            point: "Defines condensation accurately: compressing/merging multiple unconscious ideas or people into one single dream figure",
            keywords: ["compress", "merg", "multiple", "single", "composite"],
          },
          {
            point: "Defines displacement accurately: shifting strong emotion from a taboo target onto a neutral/trivial detail",
            keywords: ["shift", "redirect", "emotion", "neutral", "trivial"],
          },
          {
            point: "Defines symbolism accurately: turning abstract repressed impulses into concrete visual objects",
            keywords: ["abstract", "concrete", "visual object", "object"],
          },
          {
            point: "Defines secondary elaboration accurately: weaving disjointed dream images into a tidy/coherent narrative upon waking",
            keywords: ["disjointed", "tidy", "coherent", "upon waking", "on waking"],
          },
        ],
        commonError:
          "Mixing up condensation (merging several ideas/people into one image) with displacement (redirecting emotional energy onto a safe substitute), or omitting that secondary elaboration happens upon waking.",
        difficulty: "core",
        guideRef: "dream-theories",
        hints: [
          "Write one crisp sentence per mechanism: merge multiple ideas (condensation), shift emotion onto a neutral detail (displacement).",
          "Then define abstract impulse → concrete object (symbolism) and waking narrative tidying (secondary elaboration).",
        ],
        strategy: "Map one distinctive verb to each dreamwork mechanism: compress · shift · concretise · tidy",
      },
    ],
  },
  {
    id: "sleep-and-dreams-p4",
    title: "Written Paper 4: Applied Scenarios, Critical Evaluation & Research Methods",
    questions: [
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q01",
        question:
          "Describe **Dement & Kleitman's (1957)** classic laboratory study of dreaming and evaluate it using **one strength** and **one limitation**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Dement & Kleitman (1957) monitored 9 adults (5 studied intensively across multiple nights) using laboratory EEG and EOG electrodes, waking them repeatedly during REM and NREM sleep to report dreams. Participants recalled vivid dreams ~79–80% of the time when woken from REM versus only ~7–9% from NREM, and REM duration correlated strongly with estimated dream narrative length. A major strength is high objectivity and internal validity because quantitative EEG/EOG recordings objectively confirmed sleep stage rather than relying on subjective guesswork. A key limitation is low ecological validity ('first-night effect') from sleeping wired to scalp electrodes in an unfamiliar laboratory, alongside limited generalisability from a tiny sample of 9 adults.",
        markScheme: [
          {
            point: "Describes method accurately: 9 adults (5 intensive) monitored with lab EEG/EOG and woken during REM vs NREM",
            keywords: ["9 adults", "eeg", "eog", "woken", "rem"],
          },
          {
            point: "States key findings: ~79–80% REM dream recall vs ~7–9% NREM recall (and/or REM duration correlated with narrative length)",
            keywords: ["79", "80%", "7–9", "7-9", "duration", "correlat"],
          },
          {
            point: "Explains valid strength: high objectivity / internal validity from quantitative physiological EEG/EOG measurement",
            keywords: ["objective", "objectivity", "internal validity", "quantitative"],
          },
          {
            point: "Explains valid limitation: low ecological validity ('first-night effect' of scalp electrodes in lab) OR tiny sample (N = 9) limiting generalisability",
            keywords: ["ecological validity", "first-night", "first night", "unfamiliar", "generalis"],
          },
        ],
        commonError:
          "Remembering the 80% vs 7% recall gap while forgetting to name the objective EEG/EOG strength or the laboratory 'first-night effect' ecological validity limitation.",
        difficulty: "core",
        guideRef: "sleep-stages-eeg",
        hints: [
          "Description (2 marks): 9 adults with EEG/EOG woken in REM vs NREM → ~79–80% vs ~7–9% recall + duration correlation.",
          "Evaluation (2 marks): Contrast high physiological objectivity/internal validity against the 'first-night effect' and tiny sample.",
        ],
        strategy: "Pair Dement & Kleitman's quantitative percentages with objectivity vs first-night ecological validity",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q02",
        question:
          "Explain how the balance of **NREM Stage 3 (SWS)** and **REM sleep** shifts across an `8`-hour adult hypnogram, and discuss **one practical consequence** of routinely waking `2` hours early on school mornings. [4 marks]",
        marks: 4,
        modelAnswer:
          "Across an 8-hour night, adults complete roughly 4 to 6 ultradian cycles lasting ~90 minutes each, but the stage proportions shift markedly from start to finish. During the early cycles (Hours 1–4), sleep is rich in deep NREM Stage 3 Slow-Wave Sleep while REM episodes remain brief (~10 minutes). During the later cycles (Hours 5–8 before waking), Slow-Wave Sleep drops to almost zero while REM bouts lengthen progressively up to 30–60 minutes. Consequently, routinely cutting off the final 2 hours of sleep on school mornings strips away a disproportionately large share of nightly REM sleep, impairing neurotransmitter replenishment (Oswald), emotional regulation, and procedural/emotional memory consolidation.",
        markScheme: [
          {
            point: "Identifies ~90-minute ultradian architecture repeating 4–6 times across an 8-hour night",
            keywords: ["90", "ultradian", "4 to 6", "4–6", "4-6"],
          },
          {
            point: "Describes early-night cycles (Hours 1–4): abundant NREM Stage 3 (SWS) paired with short REM bouts (~10 min)",
            keywords: ["hours 1", "early", "first half", "10 min", "rich in"],
          },
          {
            point: "Describes late-night cycles (Hours 5–8): minimal SWS paired with progressively longer REM episodes (30–60 min)",
            keywords: ["hours 5", "later", "30–60", "30-60", "lengthen", "longer rem"],
          },
          {
            point: "Explains practical consequence: cutting the final 2 hours disproportionately robs REM sleep, harming neurotransmitter recovery, emotional regulation, or memory consolidation",
            keywords: ["disproportionate", "neurotransmitter", "emotional", "consolidat", "robs", "strips"],
          },
        ],
        commonError:
          "Assuming every 90-minute cycle contains identical amounts of SWS and REM, which misses why losing the final 2 hours specifically devastates REM sleep.",
        difficulty: "challenge",
        guideRef: "sleep-stages-eeg",
        hints: [
          "Trace the hypnogram left-to-right: Hours 1–4 (SWS-heavy, short ~10 min REM) → Hours 5–8 (minimal SWS, long 30–60 min REM).",
          "Connect losing Hours 7–8 specifically to REM loss and what Oswald says REM restores!",
        ],
        strategy: "Connect hypnogram asymmetry directly to real-world consequences of early alarms",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q03",
        question:
          "Outline **Ralph et al.'s (1990)** mutant hamster study and evaluate its usefulness for explaining human circadian rhythms using **one strength** and **one limitation**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Ralph et al. (1990) bred mutant hamsters possessing a genetically shorter 20-hour circadian cycle and transplanted their hypothalamic SCN cells into normal 24-hour host hamsters whose own SCN had been lesioned. Immediately after the transplant, the host hamsters shifted permanently to the donor's 20-hour sleep-wake cycle. A key strength is high internal validity and direct causal proof: isolating and transplanting only SCN tissue proves the SCN is the genetic endogenous master pacemaker — an experiment impossible to run ethically on humans. However, a key limitation is extrapolation/generalisability from rodents to humans (human sleep-wake cycles are strongly shaped by complex conscious social schedules, work shifts, and artificial lighting), alongside serious ethical harm from invasive brain surgery on animals.",
        markScheme: [
          {
            point: "Describes procedure: transplanted SCN cells from mutant 20-hour hamsters into normal 24-hour host hamsters",
            keywords: ["transplant", "20-hour", "20 hour", "24-hour", "24 hour", "scn"],
          },
          {
            point: "States outcome: host hamsters immediately adopted the 20-hour circadian cycle",
            keywords: ["shifted", "adopted", "host", "20-hour", "20 hour"],
          },
          {
            point: "Explains strength: high internal validity / direct causal proof that the SCN is the genetic master pacemaker",
            keywords: ["internal validity", "causal", "genetic", "master pacemaker", "proves"],
          },
          {
            point: "Explains limitation: animal extrapolation limits (human social schedules differ from hamsters) OR ethical harm of invasive brain surgery",
            keywords: ["generalis", "extrapolat", "social", "ethical", "invasive", "surgery"],
          },
        ],
        commonError:
          "Forgetting the exact 20-hour vs 24-hour shift or writing 'hamsters are small' instead of naming extrapolation/generalisability to human social schedules and surgical ethical harm.",
        difficulty: "core",
        guideRef: "circadian-rhythms-scn",
        hints: [
          "Outline (2 marks): 20-hour mutant hamster SCN transplanted into 24-hour hosts → hosts shifted to 20 hours.",
          "Evaluate (2 marks): Causal internal validity (strength) vs rodent-to-human generalisability / surgical ethics (limitation).",
        ],
        strategy: "Balance causal precision of animal SCN transplants against extrapolation & ethical costs",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q04",
        question:
          "A secondary school is considering shifting its morning start time from `7:30 am` to `8:30 am` after observing widespread teenage drowsiness in Period 1. Using **adolescent circadian biology** and the **SCN–melatonin pathway**, explain why a later start time can improve students' sleep and school performance. [4 marks]",
        marks: 4,
        modelAnswer:
          "During puberty, the adolescent hypothalamic SCN undergoes a natural biological phase delay that shifts pineal melatonin secretion roughly 1–2 hours later in the evening, making teenagers physiologically alert late at night and still releasing melatonin at 6:00 am. A 7:30 am school start forces early alarms right in the middle of peak late-morning REM bouts while melatonin remains elevated, causing chronic sleep restriction and grogginess. Shifting start times to 8:30 am aligns morning waking with natural daylight hitting the retina (allowing the SCN to inhibit pineal melatonin cleanly) and preserves the longest final-cycle REM episodes. Research on later school starts shows teenagers gain longer REM sleep, fewer absences, improved attention, and higher academic grades.",
        markScheme: [
          {
            point: "Identifies pubertal circadian phase delay: adolescent SCN shifts pineal melatonin release ~1–2 hours later",
            keywords: ["puberty", "phase delay", "1–2", "1-2", "later"],
          },
          {
            point: "Explains mismatch at 7:30 am: early alarms wake teens while melatonin is still elevated / truncating late-morning REM sleep",
            keywords: ["rem", "elevated", "mismatch", "early alarm", "truncat"],
          },
          {
            point: "Traces morning SCN–melatonin alignment at 8:30 am: daylight hits retina → SCN inhibits pineal melatonin naturally for waking alertness",
            keywords: ["retina", "inhibit", "pineal", "daylight", "alertness"],
          },
          {
            point: "States concrete educational/sleep benefits: longer REM sleep, fewer absences, better attention, or higher grades",
            keywords: ["grades", "absences", "attention", "longer rem", "performance"],
          },
        ],
        commonError:
          "Arguing only that 'teenagers like staying up late on phones' without explaining the biological pubertal SCN phase delay and late-morning REM preservation.",
        difficulty: "challenge",
        guideRef: "circadian-rhythms-scn",
        hints: [
          "Start with puberty's biological shift: the adolescent SCN pushes pineal melatonin ~1–2 hours later ('phase delay').",
          "Connect the extra morning hour (7:30 → 8:30 am) to falling morning melatonin, preserved late-night REM bouts, and school outcomes.",
        ],
        strategy: "Bridge pubertal SCN phase delay + melatonin inhibition + hypnogram REM gain",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q05",
        question:
          "Evaluate **Robinson, Erath, Kana & El-Sheikh's (2018)** 7-Tesla fMRI study of adolescent sleep restriction by explaining **two methodological strengths** and **two methodological limitations**. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, a major strength is high scientific objectivity: ultra-high-field 7-Tesla fMRI directly quantified bilateral amygdala and fronto-limbic functional efficiency, avoiding subjective self-report or social desirability bias. Second, using a counterbalanced within-subjects crossover design (with a gender-balanced 9 males / 9 females sample) controlled individual participant variables and order effects across the normal and restricted nights. However, a key limitation is low population generalisability because the sample was tiny (N = 18) and restricted to healthy teenagers aged 13–15 years, so findings may not apply identically to younger children, adults, or clinical insomnia groups. Fourth, scanning resting-state brain networks inside an artificial, noisy MRI scanner lowers ecological validity and only tested a single acute restricted night rather than chronic long-term sleep deprivation.",
        markScheme: [
          {
            point: "Explains Strength 1: high scientific objectivity from 7-Tesla fMRI avoiding subjective self-report bias",
            keywords: ["objective", "objectivity", "self-report", "quantif"],
          },
          {
            point: "Explains Strength 2: repeated-measures crossover controls participant variables AND/OR counterbalancing controls order effects (or 9M/9F gender balance)",
            keywords: ["participant variable", "order effect", "counterbalanc", "within-subjects", "repeated"],
          },
          {
            point: "Explains Limitation 1: small sample (N = 18) and narrow healthy 13–15 age band limit population generalisability",
            keywords: ["small sample", "18", "generalis", "narrow", "13–15", "13-15"],
          },
          {
            point: "Explains Limitation 2: artificial/noisy MRI scanner lowers ecological validity (or only examines single acute night rather than chronic deprivation)",
            keywords: ["ecological validity", "artificial", "scanner", "noisy", "chronic"],
          },
        ],
        commonError:
          "Listing bare labels like 'small sample' or 'objective' without explaining *why* each methodological feature strengthens internal validity or limits generalisability/ecological validity.",
        difficulty: "challenge",
        guideRef: "theories-of-sleep",
        hints: [
          "Strengths: (1) 7T fMRI objectivity vs self-report; (2) counterbalanced crossover controlling participant variables & order effects.",
          "Limitations: (1) tiny `N = 18` sample aged 13–15 limiting generalisability; (2) artificial MRI scanner lowering ecological validity.",
        ],
        strategy: "Use PEEL for every evaluation point: Name methodological feature → Explain its exact impact on validity/generalisability",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q06",
        question:
          "Evaluate **Oswald's (1966, 1980) Restoration Theory of Sleep**, using **two pieces of supporting empirical evidence** and **two criticisms**. [6 marks]",
        marks: 6,
        modelAnswer:
          "Oswald's Restoration Theory proposes that Slow-Wave Sleep repairs body tissues via pituitary Growth Hormone and protein synthesis while REM sleep restores brain neurotransmitters and plasticity. One strong piece of supporting evidence is developmental REM decline: premature and newborn infants undergoing explosive brain wiring spend ~50–75% of sleep in REM compared with ~20–25% in adults, matching REM's brain-growth role. A second strong piece of evidence is Robinson et al.'s (2018) 7-Tesla fMRI crossover study of 18 adolescents (alongside Shapiro et al.'s 1981 92 km ultra-marathon SWS surge and Randy Gardner's SWS/REM rebound), showing objectively that even one restricted night degrades bilateral amygdala efficiency and fronto-limbic emotional connectivity. However, a key criticism is that moderate everyday exercise typically fails to elevate SWS because quiet waking rest relaxes body muscles without unconsciousness — leading Horne (1988) to argue only 'core sleep' (SWS + part of REM) is required primarily for cerebral recovery rather than physical muscles. A second criticism is that extreme deprivation studies suffer from serious confounds and sampling limits: Rechtschaffen et al.'s (1983) disk-over-water rats died partly from extreme physiological stress rather than pure lack of repair, while Randy Gardner was an n = 1 case study showing no permanent physical damage.",
        markScheme: [
          {
            point: "Outlines Oswald's core distinction accurately: SWS for physical/GH repair vs REM for brain/neurotransmitter repair",
            keywords: ["growth hormone", "protein synthesis", "neurotransmitter", "physical", "brain"],
          },
          {
            point: "Provides Supporting Evidence 1 accurately (infant 50–75% REM, Shapiro 92 km marathon SWS surge, Randy Gardner SWS/REM rebound, or Robinson 2018)",
            keywords: ["infant", "newborn", "50", "shapiro", "marathon", "gardner", "rebound"],
          },
          {
            point: "Provides Supporting Evidence 2 accurately (a second distinct study/fact such as Robinson et al. 2018 7T fMRI amygdala/fronto-limbic findings)",
            keywords: ["robinson", "amygdala", "fronto-limbic", "7-tesla", "7t", "rebound", "shapiro"],
          },
          {
            point: "Explains Criticism 1: moderate exercise rarely raises SWS / quiet waking rest relaxes muscles without sleep",
            keywords: ["moderate", "quiet", "muscle", "unconsciousness"],
          },
          {
            point: "Links Criticism 1 to Horne's (1988) core sleep refinement (mainly cerebral recovery) OR notes failure to explain cross-species sleep variation",
            keywords: ["horne", "core sleep", "cerebral", "species", "giraffe"],
          },
          {
            point: "Explains Criticism 2: deprivation studies confounded by severe stress (Rechtschaffen rats) and/or n = 1 case study limits with no permanent harm (Gardner)",
            keywords: ["rechtschaffen", "stress", "confound", "case study", "n = 1", "permanent"],
          },
        ],
        commonError:
          "Describing Oswald's theory at length while giving only one piece of evidence or criticizing deprivation studies solely on ethics without naming stress confounding and Horne's cerebral-recovery critique.",
        difficulty: "challenge",
        guideRef: "theories-of-sleep",
        hints: [
          "Open cleanly with SWS (GH/body) vs REM (neurotransmitters/brain).",
          "Support with TWO named findings (e.g., infant ~50–75% REM + Robinson et al. 2018 7T fMRI or Shapiro marathon runners).",
          "Critique with TWO distinct points: (1) moderate exercise/quiet rest + Horne's cerebral core-sleep refinement; (2) Rechtschaffen stress confound / Gardner `n = 1`.",
        ],
        strategy: "Structure 6-mark theory essays as: Core claim → 2 Supports → 2 Criticisms (each with named studies)",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q07",
        question:
          "Sixty-year-old Mr Gomez falls asleep easily at `10:00 pm` after drinking two glasses of wine, yet wakes repeatedly at `2:30 am` and `4:15 am` unable to return to sleep and feels exhausted at work. Identify his **type of insomnia**, explain the **biological effect of his evening wine**, and recommend **two** mechanism-linked sleep-hygiene changes. [4 marks]",
        marks: 4,
        modelAnswer:
          "Mr Gomez is experiencing sleep-maintenance insomnia (possibly secondary/comorbid to alcohol use and age-related changes), characterised by repeated mid-night awakenings and daytime fatigue despite falling asleep easily initially. Although his evening wine initially acts as a sedative hastening sleep onset, metabolising alcohol a few hours later triggers rebound arousal that suppresses and fragments REM sleep, directly provoking his 2:30 am and 4:15 am awakenings. First, he should stop drinking alcohol in the hours before bed to eliminate second-half REM fragmentation and rebound awakenings. Second, he should apply stimulus control (leaving bed for dim quiet reading if awake for more than 20 minutes) — and keep a cool (~18 °C), dark, quiet bedroom — to break classical conditioning between his bed and nocturnal frustration while supporting natural core temperature drop.",
        markScheme: [
          {
            point: "Identifies sleep-maintenance insomnia accurately (repeated mid-night awakenings + daytime dysfunction)",
            keywords: ["sleep-maintenance", "maintenance insomnia", "staying asleep"],
          },
          {
            point: "Explains wine's biological effect: initial sedation followed by metabolic rebound that fragments REM sleep and triggers night awakenings",
            keywords: ["fragment", "rem", "rebound", "metabolis", "sedative"],
          },
          {
            point: "Recommends cutting pre-bed alcohol linked directly to preventing REM fragmentation / rebound awakenings",
            keywords: ["stop", "avoid", "cut", "eliminat", "second-half"],
          },
          {
            point: "Recommends a second concrete sleep-hygiene rule (stimulus control, cool ~18 °C dark room, or fixed wake time) linked explicitly to its mechanism (classical conditioning, core temperature drop, or SCN entrainment)",
            keywords: ["stimulus control", "conditioning", "18", "temperature", "scn", "entrain"],
          },
        ],
        commonError:
          "Misdiagnosing Mr Gomez with sleep-onset insomnia (he falls asleep easily at 10:00 pm!) or telling him to 'relax' without linking each hygiene recommendation to a biological/psychological mechanism.",
        difficulty: "core",
        guideRef: "sleep-disorders-hygiene",
        hints: [
          "Check when his sleep fails: falling asleep at 10:00 pm is fine, so is this *onset* or *maintenance* insomnia?",
          "Explain alcohol's second-half REM fragmentation rebound, then pair TWO concrete hygiene steps with their exact mechanisms.",
        ],
        strategy: "Diagnose subtype from symptom timing first, then tie every hygiene tip to 'BECAUSE [mechanism]'",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q08",
        question:
          "Design a **correlational study** to investigate the relationship between **daily caffeine intake** and **sleep-onset latency** in Year 11 students. Specify:\n1. How you will **operationalise** both co-variables.\n2. One **sampling method** you could use and **one limitation** of it.\n3. Why a strong positive correlation still cannot prove caffeine **causes** insomnia. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, daily caffeine intake can be operationalised as total milligrams (mg) of caffeine consumed per 24 hours logged in a standardised 7-day beverage diary (converting tea, coffee, cola, and energy drinks into mg), while sleep-onset latency is operationalised as the mean number of minutes taken from lights-out to sleep onset each night. Second, researchers could recruit Year 11 participants using opportunity sampling (approaching available students in school registration classes) or volunteer sampling via school posters; a key limitation is sampling bias because students from one school or self-selected volunteers may not represent all teenagers, lowering population generalisability. Third, correlation cannot establish causation because no Independent Variable is manipulated: an uncontrolled third variable (such as exam anxiety) could drive both high caffeine intake and long sleep latency, or reverse/bidirectional causation could occur if already-sleep-deprived students drink more caffeine to stay awake.",
        markScheme: [
          {
            point: "Operationalises daily caffeine intake quantitatively (e.g., total mg per day via beverage diary/log)",
            keywords: ["mg", "milligram", "diary", "log", "per day", "24"],
          },
          {
            point: "Operationalises sleep-onset latency quantitatively (mean minutes from lights-out to falling asleep)",
            keywords: ["minutes", "lights-out", "lights out", "mean", "actigraph"],
          },
          {
            point: "Names a valid sampling method (opportunity, volunteer, random, or stratified) and explains a relevant limitation (bias / generalisability / time)",
            keywords: ["opportunity", "volunteer", "random", "stratified", "bias", "generalis"],
          },
          {
            point: "Explains why correlation ≠ causation: no manipulated IV + third variable (e.g. exam stress) or reverse/bidirectional causation",
            keywords: ["third variable", "bidirectional", "reverse", "manipulat", "stress", "anxiety"],
          },
        ],
        commonError:
          "Using experimental language ('Independent Variable', 'Dependent Variable', 'allocate into groups') when the question explicitly asks for a **correlational study** with two measured **co-variables**!",
        difficulty: "challenge",
        guideRef: "sleep-disorders-hygiene",
        hints: [
          "Remember: correlations have TWO measured **co-variables** (operationalised with exact units like `mg/day` and `minutes`), NOT a manipulated IV!",
          "Name a sampling method + its specific weakness, then explain third variables (e.g., stress) and bidirectional causation.",
        ],
        strategy: "In correlational designs: operationalise both co-variables with units + explain third/bidirectional variables",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q09",
        question:
          "Evaluate **Williams, Merritt, Rittenhouse & Hobson's (1992)** study of dream bizarreness by explaining **two methodological strengths** and **two methodological limitations**. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, a key strength is high inter-rater reliability and reduced researcher bias: blind independent judges unaware of whether transcripts were dreams or fantasies scored all 120 reports using Hobson's standardised two-stage bizarreness scale. Second, collecting logs at home across an academic term provided high naturalistic/ecological validity (and pairing dreams with waking fantasies from the exact same individuals controlled for personal imagination differences). However, a major limitation is poor generalisability and potential demand characteristics: the sample was tiny (N = 12), predominantly female (10 females, 2 males), and made up of Harvard biopsychology students familiar with dream theories. Fourth, relying on retrospective waking self-report diaries without objective EEG verification leaves reports vulnerable to rapid forgetting, distortion, and uncertainty over whether every logged dream occurred strictly during REM sleep.",
        markScheme: [
          {
            point: "Explains Strength 1: blind independent judges + standardised scale boost inter-rater reliability and reduce researcher bias",
            keywords: ["blind", "inter-rater", "reliability", "researcher bias", "standardised"],
          },
          {
            point: "Explains Strength 2: home logs provide high naturalistic/ecological validity (or within-subjects pairing controls individual creativity)",
            keywords: ["ecological validity", "naturalistic", "home", "within-subjects", "same"],
          },
          {
            point: "Explains Limitation 1: tiny biased sample (N = 12, 10F/2M Harvard biopsychology students) limits generalisability and risks demand characteristics",
            keywords: ["12", "female", "generalis", "demand characteristics", "biopsychology"],
          },
          {
            point: "Explains Limitation 2: retrospective self-report recall/forgetting distortion AND/OR lack of EEG confirming REM stage",
            keywords: ["retrospective", "self-report", "forget", "eeg", "distortion"],
          },
        ],
        commonError:
          "Saying 'the sample was small' without citing `N = 12` (10 females, 2 males, Harvard biopsychology students) and overlooking the lack of objective EEG confirmation in home logs.",
        difficulty: "challenge",
        guideRef: "dream-theories",
        hints: [
          "Strengths: (1) blind independent scoring on a standardised scale (inter-rater reliability); (2) naturalistic home logs + paired same-person control.",
          "Limitations: (1) tiny `N = 12` mostly female biopsychology sample (generalisability + demand characteristics); (2) retrospective self-report & no EEG.",
        ],
        strategy: "Weigh Williams et al.'s blind scoring & home validity against tiny biopsychology sample & self-report limits",
      },
      {
        kind: "written",
        id: "sleep-and-dreams-p4-q10",
        question:
          "Before a championship swimming final, Liam dreams that he dives into a pool filled with melting clock faces while his coach turns into an angry shark, and he cannot kick his legs. Contrast how **Freud's Psychoanalytic Theory**, **Hobson & McCarley's Activation-Synthesis Theory**, and the **Continuity Hypothesis (Iorio et al., 2020)** would each explain Liam's dream. [6 marks]",
        marks: 6,
        modelAnswer:
          "Under Freud's Psychoanalytic Theory, the pool, melting clocks, shark-coach, and paralysed legs form the recalled manifest content disguising a repressed unconscious latent wish or conflict (such as an unconscious desire to escape competitive pressure or hidden hostility toward authority). Dreamwork mechanisms — condensation fusing his coach with a shark, symbolism turning time pressure into melting clocks, and displacement — mask the wish so his ego is not shocked awake. By contrast, Hobson & McCarley's Activation-Synthesis Theory rejects hidden wishes: during REM sleep, cholinergic neurons in Liam's brainstem pons fire largely random PGO waves upward to his visual occipital cortex and limbic emotional centres while REM muscle atonia paralyses his real leg muscles. His forebrain cortex then synthesises that chaotic neural bombardment, swimming memories, and missing leg-movement feedback into a bizarre 'cannot kick while fleeing a shark' narrative. Finally, the Continuity Hypothesis supported by Iorio et al. (2020) views Liam's dream neither as a disguised pleasurable wish nor purely random brainstem noise: instead, the vivid negative emotions (anxiety, helplessness) and racing/coach imagery directly mirror his genuine waking championship stress, helping process real-world emotional concerns.",
        markScheme: [
          {
            point: "Freud — identifies pool/shark/clocks as manifest content concealing a hidden repressed latent wish/conflict",
            keywords: ["manifest", "latent", "repressed", "unconscious"],
          },
          {
            point: "Freud — applies dreamwork (condensation merging coach + shark, symbolism of clocks, or displacement) to protect sleep",
            keywords: ["dreamwork", "condensation", "symbolism", "displacement", "protect sleep"],
          },
          {
            point: "Hobson & McCarley — explains Activation via random REM brainstem pons firing / PGO waves and links frozen legs to REM muscle atonia",
            keywords: ["pons", "brainstem", "pgo", "atonia", "random"],
          },
          {
            point: "Hobson & McCarley — explains Synthesis via forebrain/cerebral cortex stitching chaotic signals + memories + no leg feedback into a best-fit story",
            keywords: ["forebrain", "cortex", "synthes", "feedback", "best-fit"],
          },
          {
            point: "Continuity (Iorio et al., 2020) — explains dream directly mirrors real waking championship anxiety/pressure rather than disguised wishes or pure noise",
            keywords: ["waking", "mirror", "reflect", "stress", "pressure", "direct"],
          },
          {
            point: "Continuity (Iorio et al., 2020) — notes heightened negative emotions (fear/anxiety/helplessness) serving emotional processing of real distress",
            keywords: ["negative emotion", "emotional processing", "helplessness", "anxiety", "distress"],
          },
        ],
        commonError:
          "Giving generic textbook summaries of the three dream theories without explicitly applying them to Liam's specific dream elements (melting clocks, coach-shark, paralysed legs, and pre-final anxiety).",
        difficulty: "challenge",
        guideRef: "dream-theories",
        hints: [
          "Freud (2 marks): Label manifest vs latent content and apply dreamwork (e.g., condensation = coach + shark; symbolism = melting clocks).",
          "Hobson & McCarley (2 marks): Random REM pons activation + muscle atonia explaining why he cannot kick, synthesised by the forebrain cortex.",
          "Iorio et al. Continuity (2 marks): Direct, meaningful emotional reflection of waking race pressure rather than random noise or disguised pleasurable wishes.",
        ],
        strategy: "Anchor all three perspectives directly onto details from Liam's scenario for full AO2 application marks",
      },
    ],
  },
];
