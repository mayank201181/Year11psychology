# Storyboard — Episode 2: Snooze Control (Topic 2: Sleep & Dreams)

**Show:** Control Group (Claude-inspired Sitcom · Year 11 IGCSE Psychology · CIE 0266 Paper 1)  
**Setting:** Room P2, Singapore + Spotlight Stage + Character Confessionals  
**Cast:** Tara (`tara`), Dr Kerr (`dr_kerr`), Hippo (`hippo`), Stat (`stat`), Ethics (`ethics`), Narrator (`narr`)  
**Kit:** `engine/lib.js`, `engine/kit.js`, `engine/sitcom.js`, `engine/psy.js`

---

## cold: Snooze Control (card: False)
Room P2 opening establishes Tara's sleep-deprivation myths, Dr Kerr stamps **SLEEP MYTH!**, cast confessionals frame the intervention, then the **CONTROL GROUP — Episode 2: Snooze Control** title card.

- `open`: Wide push-in on Room P2 (`psyRoom`) with pill `Room P2 · Singapore · CIE 0266 Psychology`.
- `tara1`: Tara (smug → drowsy/shock) beside bespoke **Tara's Sleep-Myth Dashboard** (`7:30 pm Iced Coffee`, `11:45 pm Laptop in Bed`, `"Circadian 90-min?"`, `"REM Sleepwalker?"`) whose myth tiles flash red.
- `kerr1`: Dr Kerr deadpan + Tara shocked; **DR KERR AUDIT** card listing the three myths + dramatic animated **`SLEEP MYTH!`** stamp (`psyStamp`) + camera shake.
- `hippo1`: Hippo confessional explaining sleep is active cycling — EEG stages, memory consolidation, and dream theories (**Freud** vs **Activation-Synthesis**).
- `stat1`: Stat confessional calling out the core evidence roster: **Dement & Kleitman**, **Siffre**, **Oswald vs Meddis**, plus compulsory studies **Robinson (2018)**, **Williams (1992)**, and **Iorio (2020)**.
- `ethics1`: Ethics confessional enforcing **protection from harm** (no 264-hour Room P2 deprivation!) — we analyse clinical and neuroimaging studies.
- `title`: **Showpiece:** Full `psyTitle` card for **CONTROL GROUP — Episode 2: Snooze Control** with all five cast puppets lined along the lower edge.

---

## stages: Stages of Sleep, EEG & Ultradian Cycles
Stage-spotlight neurophysiology showcase alternating between Room P2, live EEG monitor, and animated 8-hour hypnogram.

- `psg`: Room P2 (`dr_kerr`) + `psySteps` card introducing **Polysomnography (PSG)**: **EEG** (frequency in Hz & amplitude), **EOG** (eye movements), and **EMG** (chin muscle tone).
- `nrem12`: **Showpiece 1 — Live Animated EEG / EOG / EMG Polysomnography Monitor** on `stage` (`hippo`): waves live-animate **Beta (13–30 Hz)** → **Alpha (8–12 Hz)** → **NREM 1 Theta (4–7 Hz, ~5%)** → **NREM 2 Theta + 12–14 Hz Sleep Spindles & K-complexes (~45–50%)** with **B.A.T.D.** highlight badges.
- `nrem3`: Same monitor zooms focus onto towering slow **NREM 3 Delta waves (0.5–4 Hz, ~20–25%)**, illuminating `Frequency ↓ · Amplitude ↑`, Growth Hormone surge, sleep inertia, and sleepwalking tag.
- `rem`: Same monitor flips to **REM Paradoxical Sleep (~20–25%)**: fast waking-like EEG + animated darting EOG eyes + flatlined red EMG chin **muscle atonia** lock icon.
- `hypno`: **Showpiece 2 — Animated 8-Hour Ultradian Hypnogram** (`stage`, `hippo`) tracing five **~90-minute** cycles (`N1 → N2 → N3 → N2 → REM`) progressively from 0h → 8h: deep green **SWS** shrinks after Hour 4 while glowing pink **REM** bars lengthen from ~10 min to 30–60 min.
- `calc`: Stat confessional + `psySteps` worked calculation: `7.5 h = 450 min ÷ 90 = 5 ultradian cycles`; `22% × 450 = 99 min REM`; bonus check `25% × 480 = 120 min SWS`.
- `dkproc`: Room P2 (`tara`) + `NAMED STUDY` card for **Dement & Kleitman (1957)** (**9 adults**, 5 intensive, EEG/EOG awakenings).
- `dkres`: Bespoke animated **Dement & Kleitman Recall Bar Chart** (`stage`, `tara`): pink **REM ~79–80%** bar towers over slate **NREM ~7–9%** bar + duration-correlation callout.
- `dkeval`: Stat confessional + `psyCompare` Strengths (objective EEG/EOG, high internal validity) vs Limitations (lab electrodes, unfamiliar setting, **first-night effect** lowering ecological validity).

---

## circadian: Circadian Rhythms, the SCN & Melatonin
Animated neural pathway from Retina to Hypothalamic SCN to Pineal Melatonin + Siffre's drifting cave clock.

- `circa`: Room P2 (`dr_kerr`) + `psyCompare` contrasting **Circadian (~24 h sleep-wake & core temp)** vs **Ultradian (<24 h, ~90 min stages)** with hook **Circa-Day vs Ultra-Many**.
- `scn`: **Showpiece 1 — Animated Retina → Hypothalamic SCN → Pineal Gland Pathway + 24-Hour Melatonin Curve** (`stage`, `hippo`): highlights **Endogenous Pacemaker** (SCN ~20,000 neurons above optic chiasm) vs **Exogenous Zeitgebers** (light, meals, alarms).
- `melat`: Same diagram animates **R → S → P → M (Retina Sees Pitch Midnight)** transitioning from Daylight (SCN inhibits pineal) to Darkness (melatonin surges 2:00–4:00 am), then draws the red dashed **Blue-Light Delay** curve!
- `siffre`: **Showpiece 2 — Siffre (1962, 1972) Cave Isolation Dual-Clock Dial** (`stage`, `tara`): Earth's 24.0 h clock vs Siffre's 24.5–25 h free-running clock ticking out of phase in pitch darkness.
- `drift`: Stat confessional + `psySteps` cave maths: `28 cycles × 24.5 h = 686 h`; `686 ÷ 24 ≈ 28.6 surface days` (+ 25 h × 12 cycles = 12 h drift!).
- `ralph`: Stat confessional + `psyCard` for **Ralph et al. (1990)**: **20-hour** mutant hamster SCN transplanted into **24-hour** hosts shifts cycles to **20 h** (proves genetic master clock; animal generalisability limit).
- `jetlag`: `stage` (`tara`) + bespoke **Eastward vs Westward Jet Lag Comparator**: London → Singapore (**Eastward = Phase Advance**, harder to compress 24.5 h clock) vs Westward (**Phase Delay**, easier to lengthen).
- `shift`: Ethics confessional + `psyCard` covering **Night-Shift Work** (artificial 3 am light vs dawn sleep cuts 1–3 h sleep & raises errors) and adolescent **1–2 h melatonin phase delay**.

---

## theories: Restoration vs Evolutionary Theories
Dual-track biological repair engine, 7-Tesla fMRI neuroimaging study, predator-prey animal bar chart, and unihemispheric dolphin sleep.

- `oswald`: **Showpiece 1 — Oswald (1966, 1980) Dual-Track Restoration Engine** (`stage`, `dr_kerr`): animated split panel **NREM SWS → BODY** (Growth Hormone, protein synthesis, mitosis, immunity) vs **REM → BRAIN** (neurotransmitters, synaptic plasticity, memory).
- `oswev`: Same visual + lower evidence strip highlighting Newborn **50% of 16 h = 8 h** vs Adult **25% of 8 h = 2 h** (**4× more REM**), **Randy Gardner (264 h = 11 days)** SWS/REM rebound, and **Shapiro (1981)** 92 km ultra-marathon SWS surge.
- `robproc`: Room P2 (`dr_kerr`) + `COMPULSORY STUDY` card for **Robinson, Erath, Kana & El-Sheikh (2018)**: `N = 18` adolescents (**9M, 9F, aged 13–15**), counterbalanced crossover, **7-Tesla fMRI** after 8 h vs 1 restricted night.
- `robres`: **Showpiece 2 — Animated 7T fMRI Fronto-Limbic Connectivity Graphic** (`stage`, `tara`): Normal 8 h sleep lights up glowing **bilateral amygdala** & intact **prefrontal–amygdala** links; 1 Restricted Night dims efficiency and breaks links!
- `robeval`: Stat confessional + `psyCompare` evaluating **Robinson (2018)** (objective 7T fMRI & repeated measures vs small `N = 18`, artificial scanner) + Restoration critiques (**Rechtschaffen 1983** stress confound; quiet rest).
- `meddis`: Room P2 (`dr_kerr`) + `psyCard` introducing **Meddis (1975) Evolutionary / Ecological Theory**: **Energy Conservation** + **Predator Avoidance** (immobility in safe shelter).
- `allison`: **Showpiece 3 — Allison & Cicchetti (1976) Cross-Species Sleep Bar Chart** (`stage`, `stat`): animated bars — **Brown Bat 19.9 h**, **Lion 15.0 h**, **Human 8.0 h**, **Giraffe 1.9 h** (exposed prey sleep far less!).
- `dolphin`: `stage` (`hippo`) + bespoke **Bottlenose Dolphin Unihemispheric SWS Graphic**: left hemisphere pulsing delta waves (asleep) while right hemisphere stays awake steering to breathe!
- `horne`: Room P2 (`dr_kerr`) + `psyCompare` **Horne (1988) Synoptic Integration**: **Core Sleep** (SWS + part of REM = cerebral restoration) + **Optional Sleep** (lighter NREM = evolutionary conservation).

---

## disorders: Insomnia, Sleepwalking & Sleep Hygiene
Night-timeline diagnostic board + 5-pillar sleep hygiene mechanism checklist applied to Jayden (age 16).

- `insom1`: Room P2 (`dr_kerr`) + `psyCard` distinguishing **Dyssomnias** (amount/quality/timing) vs **Parasomnias** (intrusive behaviours) and defining **Insomnia** (daytime dysfunction; chronic `≥ 3 nights/wk` for `≥ 3 months`).
- `insom2`: **Showpiece 1 — 8-Hour Sleep Disorders Night Timeline** (`stage`, `tara`): illuminates **Sleep-Onset Insomnia (Hours 0–1.5, >30–45 min)** and **Sleep-Maintenance Insomnia (Hours 2–6)** + **Primary vs Secondary** tags.
- `walk1`: Same Night Timeline highlights **Sleepwalking / Somnambulism (First 1/3 night · NREM Stage 3 Delta SWS)** and slams red stamp **`NEVER IN REM!`** (muscle atonia paralyses limbs; morning amnesia).
- `walk2`: Ethics confessional + `psySteps` for sleepwalking facts & causes: gently guide back (no heart attack; **sleep inertia**), children **~10–15%** vs adults **~1–4%**, **~5× MZ vs DZ twin concordance** (~45% 1 parent, ~60% both), triggered by **sleep deprivation (SWS rebound)**, stress, fever.
- `hyg1`: Room P2 (`dr_kerr`) + `CASE STEM` card for **Jayden (age 16)**: 7:30 pm iced coffee, laptop on bed till 11:45 pm, awake till 1:30 am, Sunday 11:30 am lie-in.
- `hyg2`: **Showpiece 2 — 5 Pillars of Sleep Hygiene Mechanism Dashboard** (`stage`, `hippo`) lighting up Pillars 1–3 (**Fixed wake time → SCN**, **No screens 60–90 min → Pineal melatonin**, **No caffeine 6+ h / alcohol → Adenosine & REM**).
- `hyg3`: Same dashboard (`stage`, `tara`) lighting up Pillars 4–5 (**Cool ~18 °C dark room → Core temp drop**, **Stimulus control / CBT-I: bed = sleep only → Breaks classical conditioning**).

---

## dreams: Dream Theories & Named Dream Studies
Freud iceberg vs Hobson & McCarley brainstem-to-cortex circuit, Williams 2× bizarreness chart, Solms challenge, and Iorio 796-participant COVID-19 lockdown study.

- `freud1`: **Showpiece 1 — Freud (1900) Wish-Fulfilment Iceberg vs Hobson & McCarley Brainstem Diagram** (`stage`, `dr_kerr`): left panel animates Freud's **"the royal road to the unconscious"** — **Latent Content** (Locked wish) rising through **Dreamwork** into **Manifest Content** (Movie on screen).
- `freud2`: `stage` (`hippo`) + `psySteps` of the 4 dreamwork tools (**Condensation**, **Displacement**, **Symbolism**, **Secondary Elaboration**) + red evaluation footer (**unfalsifiable**, "resistance", Dora/Wolf Man researcher bias, fails on trauma nightmares).
- `hobson1`: Back to Showpiece 1 (`stage`, `dr_kerr`): right panel illuminates **Hobson & McCarley (1977)** — **1. Pons Activation** (random REM **PGO waves** shooting upward + muscle atonia) → **2. Forebrain Cortex Synthesis** (weaves best-fit story).
- `mei`: `stage` (`tara`) + `psyCompare` applying BOTH theories to **Mei's spaghetti violin bow & frozen legs dream** (Freud: manifest symbol of latent escape wish vs Hobson & McCarley: pons activation + REM muscle atonia synthesised with violin memories).
- `solms`: Stat confessional + `psyCard` evaluating **Activation-Synthesis**: testable via EEG/PET vs **biologically reductionist** — **Solms (2000)** showed **pons lesions still dreamed**, whereas **ventromedial forebrain lesions abolished dreaming** despite intact REM!
- `wilproc`: Room P2 (`dr_kerr`) + `COMPULSORY STUDY` card for **Williams, Merritt, Rittenhouse & Hobson (1992)**: **12 Harvard Extension students** (**2M, 10F, aged 23–45**), **120 reports** (**60 dream / 60 waking-fantasy pairs**), blind-scored for discontinuities, incongruities, uncertainties.
- `wilres`: **Showpiece 2 — Williams et al. (1992) Animated Bizarreness Ratio Chart** (`stage`, `stat`): **Dreams (2×)** bar doubles **Waking Fantasies (1×)** + Strengths (blind inter-rater reliability, home validity) vs Limits (tiny `N = 12` mostly female sample, retrospective recall).
- `iorproc`: Room P2 (`ethics`) + `COMPULSORY STUDY` card for **Iorio, Sommantico & Parrello (2020)**: **796 Italian adults/students** in Spring 2020 **COVID-19 lockdown**, **online self-report + Most Recent Dream**, quantitative + qualitative cluster analysis.
- `iorres`: **Showpiece 3 — Iorio et al. (2020) Lockdown Dream Themes & Continuity Panel** (`stage`, `ethics`): four glowing theme chips (**Trapped Spaces**, **Contagion/Illness**, **Separation**, **Mourning**) + higher recall/vividness/negative emotion in women & COVID-exposed + Evaluation strip (large `N = 796`, mixed methods, high ecological validity vs self-report & female Italian student bias).

---

## recap: Save yourself some marks (short: ★)
Room P2 memory hooks + 6 rapid-fire confessional CIE 0266 Examiner Traps (`psyCard`).

- `intro`: Room P2 (`dr_kerr`) + banner card.
- `hooks`: Room P2 (`hippo`) + 4 stacked colour-coded mnemonic cards (**B.A.T.D.**, **Circa-Day vs Ultra-Many**, **R → S → P → M**, **M = Movie / L = Locked + Pons / Cortex**).
- `t1`..`t6`: Rotating confessionals (`hippo`, `dr_kerr`, `tara`, `stat`, `hippo`, `ethics`) each with a `TRAP N` card contrasting ✗ wrong vs ✓ CIE 0266 full-mark answer.

---

## quiz: Quick-fire quiz (short: ?)
Uses `psyQuizScene` with 5 IGCSE questions (`pause: 4.0`), outro to Practise, and custom callback stinger panel hiding the outro before `sting1`!

- `intro`, `q1`/`a1`..`q5`/`a5`, `outro`: Managed by `psyQuizScene`.
- `sting1` & `sting2`: Outro hides cleanly; custom **PINEAL SLEEP HYGIENE AWARD (`5 / 5 · 0 Midnight Laptops!`)** panel pops in with Hippo's SWS-rebound sleepwalking quip!

---

## Scene Production Split
- Group A (Opening + Neurophysiology): `00_cold.js`, `01_stages.js`, `02_circadian.js`
- Group B (Theories + Disorders): `03_theories.js`, `04_disorders.js`
- Group C (Dreams + Recap + Quiz): `05_dreams.js`, `06_recap.js`, `07_quiz.js`
