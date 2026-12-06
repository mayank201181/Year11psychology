# Storyboard — Control Group, Episode 3: "Somebody Call Somebody!"
**Topic 3: Prosocial Behaviour (CIE 0266 Year 11 IGCSE Psychology · Paper 1)**

8 scenes (`00_cold` through `07_quiz`), set in Room P2 (Psychology Lab, Singapore) with mockumentary confessionals and spotlight stage charts. Every visual primitive comes strictly from `engine/lib.js`, `engine/kit.js`, `engine/sitcom.js`, and `engine/psy.js`. Keep top-left (`x < 560, y < 100`) clear for the chapter tag.

---

## 00_cold: Somebody Call Somebody! (Cold open, `card: False`)
Room P2 establishing shot, bespoke spilled-flashcard & kettle-steam graphic, Dr Kerr audit with `BYSTANDER BLUNDER!` stamp, three character confessionals, and `CONTROL GROUP` Episode 3 title card.
- `open`: Room P2 wide shot with slow camera push-in; location pill (`Room P2 · Singapore · CIE 0266 Psychology`).
- `tara1`: Tara drops 80 flashcards while steam puffs from the kettle; bespoke animated Room P2 Spill & Spectator Board shows 5 calm silhouettes watching with `?` bubbles while Tara yells "Somebody help!" and boasts 3 draft myths.
- `kerr1`: Dr Kerr steps in deadpan beside shocked Tara; `DR KERR AUDIT` card exposes the 3 myths as `BYSTANDER BLUNDER!` red stamp slams down with screen shake (`d.shake`).
- `hippo1`: Hippo confessional — cognitive gates, perspective-taking, and empathy circuits card.
- `stat1`: Stat confessional — roadmap card naming Darley & Latané, Piliavin, Levine, Hamilton, Rushton, Batson, Bandura, Hoffman, and Prot et al.
- `ethics1`: Ethics confessional — clipboard alarm over covert subway trials (zero consent, withdrawal, debrief) and lab deception.
- `title`: Full-screen `psyTitle(d.bg, 'Episode 3: Somebody Call Somebody!')` with all 5 cast lined up below.

## 01_bystander: Bystander Apathy & 5-Step Model
Room P2 & Spotlight Stage. **Showpieces:** (1) Animated Bystander Crowd Diffusion Curve & Bar Chart (`85% → 62% → 31%` with latency badges and `100 ÷ n` share); (2) Animated Latané & Darley (1970) 5-Step Cognitive Decision Flowchart (`N-I-R-K-I`) with red drop-out traps.
- `def`: `psyCompare` contrasting **Prosocial Behaviour** (umbrella, any motive) vs **Altruism** (purely unselfish, personal cost, zero expected reward).
- `effect`: Room P2 card introducing **bystander apathy / bystander effect** and the 1964 Kitty Genovese case sparking Latané & Darley's research.
- `study`: Named Core Study card for **Darley & Latané (1968)** Intercom Seizure Experiment (72 NYU students, independent measures, soundproof cubicles, IV perceived group size, DVs % reporting & latency).
- `curve`: **Showpiece 1** — Animated Bystander Diffusion Curve + bars (`2-person 85% / 52 s / 100%`, `3-person 62% / 93 s / 50%`, `6-person 31% / 166 s / 20%`), animated `85% − 31% = 54 pp` callout and non-helper sweaty-palms note.
- `steps1`: **Showpiece 2** — Animated 5-Step Decision Model (`1. Notice`, `2. Interpret`, `3. Responsibility`, `4. Competence`, `5. Implement`) lighting up Gates 1–3 with red drop-outs (**Distraction**, **Pluralistic Ignorance** + smoke study `75% vs 10%`, **Diffusion of Responsibility**).
- `steps2`: Same flowchart advances to Gates 4–5 (**Skill Deficit**, **Audience Inhibition**) and reveals the `N-I-R-K-I` mnemonic banner.
- `point`: Real-world intervention card ("Point & Assign" + Singapore SCDF `myResponder` app within 400 m + AED).
- `eval`: Ethics confessional `psyCompare` — Strengths (high internal validity, standardised tapes isolating diffusion) vs Limitations (low ecological validity, student sample, deception & distress mitigated by debriefing).

## 02_costreward: Cost-Reward, Piliavin & Levine
Spotlight Stage & Confessionals. **Showpieces:** (1) Animated Piliavin (1981) 2×2 Arousal–Cost–Reward Matrix; (2) Animated Piliavin et al. (1969) Subway Cane vs Drunk Bar Chart & Latency Race (`95% in 5 s` vs `50% in 109 s`); (3) Animated Levine et al. (2005) Football Shirt Helping Shift (`30% → 70%`).
- `arousal`: Egoistic arousal-reduction card explaining unpleasant physiological arousal and both cost axes (**Costs of Helping** vs **Costs of Not Helping**).
- `matrix`: **Showpiece 1** — Animated 2×2 Arousal–Cost–Reward Matrix highlighting all four outcomes (**Direct Intervention**, **Indirect Help / Cognitive Reinterpretation**, **Norm / Mood Dependent**, **Leave / Ignore**).
- `subway`: Named Field Experiment card for **Piliavin, Rodin & Piliavin (1969)** (~4,450 NYC express subway commuters, 103 trials, 70 s collapse, 65 cane vs 38 drunk trials, race & model timing IVs).
- `subres`: **Showpiece 2** — Animated Subway Results panel with growing percentage bars (`62/65 = 95%` cane vs `19/38 = 50%` drunk; `81/103` total), animated latency timers (`5 s` vs `109 s`), `ZERO DIFFUSION` badge, and `90% male` / drunk-only race note.
- `subeth`: Ethics confessional `psyCompare` — Strengths (high ecological validity, zero demand characteristics) vs 3 Ethical Breaches (no informed consent, trapped on moving express train = no withdrawal, no debriefing).
- `time`: `psySteps` card showing **Darley & Batson (1973)** Good Samaritan time-pressure drop (`63%` unhurried → `45%` moderate → `10%` late).
- `cities`: Bespoke horizontal bar comparison of **Levine et al. (2001)** 23-city helping: high `simpatía` cities (Rio ~93%, San José ~91%, Lilongwe ~86%) vs high-GDP cities (KL ~40%, NYC ~45%, Singapore ~48%).
- `fans1`: Compulsory Study card for **Levine, Prosser, Evans & Reicher (2005)** Manchester United fans + injured jogger in Man Utd, Liverpool, or plain shirt.
- `fans2`: **Showpiece 3** — Animated Study 1 vs Study 2 grouped bar chart: Study 1 (`92%` Man Utd vs `30%` Liverpool vs `33%` plain) morphing/revealing Study 2 inclusive `'football fan'` prime (`Liverpool 30% → 70%`, `Plain 22%`).

## 03_evolution: Kin Selection & Twin Studies
Spotlight Stage & Confessionals. **Showpieces:** (1) Animated Hamilton Relatedness Ladder (`1.0 → 0.5 → 0.25 → 0.125 → 0.0`) + live `r × B > C` Swimmer Calculator; (2) Animated Rushton (2004) Variance Bar (`42% / 23% / 35%`) & Rushton et al. (1986) MZ vs DZ Twin Correlations (`0.53 vs 0.25`, `0.54 vs 0.20`).
- `darwin`: Room P2 card framing Darwin's alarm-call puzzle (prairie dog risking hawk attack to save 4 full siblings → `4 × 0.5 = 2.0` shared gene copies).
- `kin`: **Showpiece 1** — Animated Hamilton's Rule (`r × B > C`) panel showing halving relatedness bars and worked swimmer calculation (`C = 0.30, B = 1.00`: full sibling `0.50 > 0.30` ✓ vs 1 first cousin `0.125 < 0.30` ✗; 3 cousins `0.375 > 0.30` ✓).
- `kinev`: Supporting kin-evidence card (**Burnstein et al., 1994** house fire in US/Japan; **Madsen et al., 2007** painful wall-sit squat in UK & South Africa).
- `recip`: **Reciprocal Altruism (Trivers, 1971)** + cheater detection + neurobiology (**oxytocin** trust/bonding, **dopamine** "helper's high") steps card.
- `rush04`: Compulsory Study card for **Rushton (2004)** (**322 adult twin pairs**: 174 MZ, 148 DZ; 22-item Social Responsibility Questionnaire).
- `rushbars`: **Showpiece 2** — Split animated panel: Left stacked bar for **Rushton (2004)** (`42% Genetic`, `23% Shared Family`, `35% Unique Non-Shared`); Right grouped bar chart for **Rushton et al. (1986)** (573 pairs: Altruism `0.53 MZ vs 0.25 DZ`, Empathy `0.54 MZ vs 0.20 DZ` → ~50% genetic).
- `bioeval`: Ethics confessional `psyCompare` — Strengths (cross-cultural kinship universals, twin & neurochemical data) vs Limitations (biological reductionism, self-report social desirability bias, equal environments assumption).

## 04_empathy: Empathy-Altruism & Social Learning
Spotlight Stage & Room P2. **Showpieces:** (1) Animated Batson (1981) Dual-Pathway & 'Elaine' 2×2 Easy vs Difficult Escape Bar Chart (`91% vs 18%`, `82% vs 64%`); (2) Animated Bandura (1977) A-R-M-M Mediational Stepper.
- `batson`: `psyCompare` contrasting **Empathic Concern** (other-focused → true altruism) vs **Personal Distress** (self-focused anxiety → egoistic escape).
- `elaine`: Named Study card for **Batson et al. (1981)** 'Elaine' shock experiment (High vs Low Empathy × Easy Escape after Trial 2 vs Difficult Escape watching Trials 3–10).
- `elres`: **Showpiece 1** — Animated 'Elaine' 2×2 grouped bar chart showing Low Empathy plummeting `64% → 18%` (`−46 pp` egoistic flight) while High Empathy stays high `82% → 91%` (`+9 pp`; `73 pp` gap in Easy Escape).
- `cialdini`: Counter-argument card — **Cialdini et al. (1987) Negative-State Relief Model** (helping repairs sadness / "warm glow").
- `bandura`: **Showpiece 2** — Animated **Bandura (1977) Social Learning Theory** `A-R-M-M` stepper (`Attention → Retention → Motor Reproduction → Motivation`).
- `models`: Evidence card contrasting **modelling** (**Bryan & Test, 1967** flat tyre ~65% boost & Salvation Army kettle), **direct reinforcement** (**Moss & Page, 1972**), and **vicarious reinforcement** (**Rushton & Teachman, 1978** 'Bobby' tokens).
- `norms`: `psyCompare` contrasting **Norm of Reciprocity (Gouldner, 1960)** vs **Norm of Social Responsibility (Berkowitz, 1972)**.
- `empeval`: Stat confessional `psyCompare` — weighing Empathy-Altruism vs Social Learning Theory on CIE 0266 evaluation.

## 05_socialise: Parenting & Prosocial Media
Room P2, Spotlight Stage & Confessionals. **Showpieces:** (1) Animated Hoffman (2000) Inductive Discipline vs Power Assertion & Love Withdrawal 3-Column Comparison; (2) Animated Prot et al. (2014) 3-Wave Longitudinal Mediation Flow (`Wave 1 Games → Wave 2 Empathy → Wave 3 Helping`, `3,034 Singapore youths`).
- `warmth`: Room P2 card explaining **Eisenberg et al. (2006)** parental warmth & secure attachment → emotional self-regulation → empathic concern instead of personal distress.
- `hoffman`: **Showpiece 1** — Animated 3-column parenting panel (canteen tripped-tray scenario): **Inductive Discipline** (perspective-taking → internalised empathy ✓) vs **Power Assertion** (threats → external compliance only when watched ✗) vs **Love Withdrawal** (cold silence → high anxiety ✗).
- `practice`: Preach & Practise card (**Clary & Miller, 1986**; **Rosenhan, 1970**) + **Whiting & Whiting (1975)** Six Cultures bars (`Kenya 100%`, `Mexico 73%`, `Philippines 63%` vs `US Orchard Town ~8%`).
- `glm`: **General Learning Model (Buckley & Anderson)** card — cooperative games, *Sesame Street*, prosocial lyrics (**Greitemeyer, 2009**), combining observational scripts + active operant reinforcement.
- `prot1`: Named Core Study card for **Prot et al. (2014) Study 1** — **2,202 youths across 7 countries** (Australia, China, Croatia, Germany, Japan, Romania, USA); prosocial media → trait empathy → helping universally.
- `prot2`: **Showpiece 2** — Animated **Prot et al. (2014) Study 2** 3-Wave Longitudinal Mediation Diagram (**3,034 Singaporean youths, 2 years**): animated glowing pulses flowing `Wave 1 Prosocial Games` → `Wave 2 Trait Empathy (Mediator)` → `Wave 3 Prosocial Helping`, with baseline-control badge.
- `proteval`: Stat confessional `psyCompare` — Refutes pure reverse causation / selection effect + cross-cultural validity vs non-experimental self-report limitation.
- `realworld`: Ethics confessional real-world application card — school restorative circles (Hoffman), cooperative games (Prot et al.), and active bystander training.

## 06_recap: Save yourself some marks (`short: "★"`)
Room P2 memory hooks + 6 rapid confessional CIE 0266 Examiner Traps.
- `intro`: Banner introducing 4 memory hooks and 6 CIE 0266 examiner traps.
- `hooks`: Four stacked emerald/purple/sky/gold hook cards popping in rhythm: `N-I-R-K-I`, `Cane 95 in 5 · Drunk 50 in 109`, `A-R-M-M`, and `Halve Each Step: 1 → 0.5 → 0.25 → 0.125`.
- `t1`–`t6`: Six confessional `TRAP 1`–`TRAP 6` cards exposing the highest-frequency misconceptions (Prosocial ≠ Altruism; Step 2 vs Step 3; Piliavin refuted diffusion + egoistic both-costs check; Piliavin's 3 ethical breaches + Rushton ≠ 100% genetic; Batson distress vs concern + direct vs vicarious reinforcement; Prot et al. ≠ lab experiment + empathy mediator + AO2 stem linking).

## 07_quiz: Quick-fire quiz (`short: "?"`)
Uses `psyQuizScene` with 5 rapid IGCSE questions (`pause: 4.0` think ring), outro card hidden cleanly before `sting1`, plus bespoke sitcom callback stinger panel!
- `intro`: Quiz title + Tara welcomes learners.
- `q1`–`a5`: 5 rapid CIE 0266 questions covering Darley & Latané (Step 3 diffusion / 20%), Piliavin (95% vs 50% / zero diffusion), Hamilton (`r = 0.50` vs `0.125`), Batson (`91%` empathic concern vs `18%` personal distress), and Prot et al. + Hoffman (`trait empathy` mediator + `inductive reasoning`).
- `outro`: Dr Kerr directs learners to Practise (Quick check, flashcards, AI-marked exam questions).
- `sting1`–`sting2`: Outro card hides; bespoke **POINT & ASSIGN AWARD** panel pops in as Tara's folders wobble again — she points straight at Hippo ("Pink orb — pick up the Piliavin cards!") breaking diffusion, and Ethics demands Hippo's informed consent to lift cardboard!
