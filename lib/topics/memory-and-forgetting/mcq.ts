import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "memory-and-forgetting-m1",
    title: "MCQ Paper 1: Core Models & Named Studies",
    questions: [
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q01",
        question:
          "According to **Atkinson & Shiffrin's (1968) Multi-Store Model**, what cognitive process transfers information from the **Sensory Register** into **Short-Term Memory**?",
        options: [
          "Selective attention to the sensory input",
          "Prolonged maintenance rehearsal",
          "Deep semantic elaboration",
          "Cue-dependent retrieval",
        ],
        answerIndex: 0,
        explanation:
          "Paying **attention** selects raw sensory data from the Sensory Register into STM; unattended traces decay in under two seconds. **Maintenance rehearsal** holds items in STM and transfers them to LTM, not from the Sensory Register to STM.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: ["Think about what you must do first to notice one sound in a noisy hall before you can even rehearse it."],
        strategy: "Trace arrows in the Multi-Store Model",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q02",
        question:
          "Which row accurately states the **dominant coding**, **capacity**, and **duration** of **Short-Term Memory (STM)** in the Multi-Store Model?",
        options: [
          "Semantic coding · Unlimited capacity · Up to a lifetime",
          "Acoustic coding · 7 ± 2 items · 18–30 seconds",
          "Modality-specific coding · Huge capacity · Less than 2 seconds",
          "Visual coding · 3–4 chunks · 90 minutes",
        ],
        answerIndex: 1,
        explanation:
          "STM encodes predominantly **acoustically** (Conrad, 1964), holds **7 ± 2 items/chunks** (Miller, 1956), and lasts **18–30 seconds** without rehearsal (Peterson & Peterson, 1959). Semantic coding, unlimited capacity, and lifetime duration describe **LTM**.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: ["Recall Miller's magic number and Peterson & Peterson's trigram retention window."],
        strategy: "Compare stores across coding, capacity, duration",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q03",
        question:
          "In **Murdock's (1962)** serial position study, why were words near the **end** of a 20-word list recalled at a high rate during immediate free recall?",
        options: [
          "They had received the most rehearsals and were consolidated into Long-Term Memory",
          "They were more emotionally vivid than words placed in the middle of the list",
          "They were still held in Short-Term Memory at the moment recall began",
          "They triggered cultural schemas that reconstructed the list backwards",
        ],
        answerIndex: 2,
        explanation:
          "The **recency effect** occurs because the last few words have not yet been displaced from **STM** when immediate recall starts. Extra rehearsal into **LTM** explains the **primacy effect** at the start of the list, not the end.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Separate the two ends of Murdock's U-shaped curve: primacy (start) vs recency (end).",
          "Which temporary store still holds the final 5–7 items right when the list stops?",
        ],
        strategy: "Link primacy to LTM and recency to STM",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q04",
        question:
          "Which component of **Baddeley & Hitch's Working Memory Model** acts as an attentional supervisor with limited processing capacity and is **modality-free**?",
        options: [
          "Phonological loop",
          "Visuo-spatial sketchpad",
          "Articulatory control process",
          "Central executive",
        ],
        answerIndex: 3,
        explanation:
          "The **central executive** directs attention, switches tasks, and coordinates the slave systems across any sensory code (**modality-free**). The phonological loop is purely acoustic/verbal and the visuo-spatial sketchpad is visual/spatial.",
        difficulty: "warmup",
        guideRef: "working-memory-levels",
        hints: ["Which component is the 'boss' sitting at the top of the Working Memory diagram?"],
        strategy: "Match component to coding and role",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q05",
        question:
          "In **Craik & Tulving (1975)**, which orienting question produced the **highest** proportion of words correctly identified on the unexpected recognition test?",
        options: [
          "Asking whether the target word fitted meaningfully into a given sentence",
          "Asking whether the target word was printed in capital or lowercase letters",
          "Asking whether the target word rhymed with another spoken word",
          "Asking how many consonant letters appeared inside the target word",
        ],
        answerIndex: 0,
        explanation:
          "Sentence-fit questions required **deep semantic processing** of meaning, producing roughly **81%** recognition on 'Yes' trials, compared with ~48% for **phonemic** rhyme questions and ~15% for **structural** capital-letter questions.",
        difficulty: "warmup",
        guideRef: "working-memory-levels",
        hints: ["Rank Craik & Tulving's three levels from shallowest (appearance) to deepest (meaning)."],
        strategy: "Rank Structural < Phonemic < Semantic",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q06",
        question:
          "Why did **Baddeley (2000)** add the **episodic buffer** to the original 1974 Working Memory Model?",
        options: [
          "To store automatic motor skills such as riding a bicycle without conscious effort",
          "To integrate visual, spatial, and verbal information with Long-Term Memory into unified episodes",
          "To hold raw iconic images for half a second before selective attention occurs",
          "To push anxiety-provoking memories out of conscious awareness",
        ],
        answerIndex: 1,
        explanation:
          "The original 1974 model could not explain how separate verbal (PL) and visual (VSS) streams combine with **LTM** into bound scenes or chunks; the modality-free **episodic buffer** (~4 chunks) solves this binding problem. Motor skills belong to procedural LTM in the cerebellum.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Notice that the phonological loop only handles sound and the sketchpad only handles visuals.",
          "What bridges those separate streams together and connects Working Memory to LTM?",
        ],
        strategy: "Identify theoretical gaps solved by model updates",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q07",
        question:
          "In **Bartlett's (1932)** *The War of the Ghosts* study, British participants frequently recalled Native American **'canoes'** as **'boats'** and **'hunting seals'** as **'fishing'**. Which reconstructive process does this illustrate?",
        options: [
          "Trace decay",
          "Articulatory suppression",
          "Assimilation to cultural schemas",
          "Proactive interference from phonology",
        ],
        answerIndex: 2,
        explanation:
          "**Assimilation** alters unfamiliar details so they match the participant's existing **cultural schemas** (Edwardian British norms). Trace decay refers to passive fading over time rather than systematic cultural substitution.",
        difficulty: "warmup",
        guideRef: "reconstructive-schemas",
        hints: ["Which schema distortion makes unfamiliar foreign details fit your own culture?"],
        strategy: "Match War of the Ghosts examples to Bartlett's terms",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q08",
        question:
          "What does **levelling** mean in **Bartlett's Theory of Reconstructive Memory**?",
        options: [
          "Exaggerating one dramatic detail so it dominates the entire story",
          "Keeping word-for-word accuracy across every serial reproduction",
          "Repeating a word aloud until its acoustic trace transfers to LTM",
          "Omitting unfamiliar or seemingly irrelevant details so recalls grow shorter",
        ],
        answerIndex: 3,
        explanation:
          "**Levelling** is the progressive **omission** of unfamiliar, supernatural, or puzzling details (reducing *War of the Ghosts* from ~330 words to ~180 words). Exaggerating familiar salient details is **sharpening**.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Contrast *levelling* (flattening/cutting down) with *sharpening* (highlighting/exaggerating).",
          "What happened to the total word count of Bartlett's folk tale over repeated recalls?",
        ],
        strategy: "Contrast paired definitions",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q09",
        question:
          "Why can **displacement** explain forgetting from **Short-Term Memory** but **not** from **Long-Term Memory**?",
        options: [
          "STM has a strict capacity limit of about 7 ± 2 items, whereas LTM capacity is potentially unlimited",
          "STM encodes information semantically, whereas LTM encodes information acoustically",
          "Displacement only affects traumatic memories stored inside the unconscious mind",
          "LTM traces disappear completely after 18 to 30 seconds without vocal rehearsal",
        ],
        answerIndex: 0,
        explanation:
          "Displacement happens when a **fixed-capacity store** (STM: 7 ± 2 slots) is full, so incoming items push older items out. Because **LTM** has potentially **unlimited capacity**, it never 'fills up', so LTM forgetting requires interference or retrieval failure instead.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Think about a tray that holds only 7 cups versus an infinite warehouse.",
          "Which memory store has a strict 7 ± 2 slot limit?",
        ],
        strategy: "Connect forgetting mechanism to store capacity",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q10",
        question:
          "**Godden & Baddeley (1975)** found that scuba divers recalled roughly **40% more words** when they learned and recalled both on dry land (or both 20 feet underwater) than when learning and recall environments differed. Which explanation of forgetting does this support?",
        options: [
          "Motivated forgetting via ego repression",
          "Context-dependent retrieval failure",
          "State-dependent physiological forgetting",
          "Displacement from the sensory register",
        ],
        answerIndex: 1,
        explanation:
          "Dry land vs underwater is an **external physical environment** cue, so mismatched settings cause **context-dependent retrieval failure** (Tulving's encoding specificity). **State-dependent** forgetting refers to *internal* mood, drug, or arousal states rather than external location.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Was the manipulated cue outside the diver's body (beach vs underwater) or an internal mood/drug state?",
          "External environment = context; internal body/mood = state.",
        ],
        strategy: "Distinguish external context from internal state",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q11",
        question:
          "Which statement accurately defines **retroactive interference**?",
        options: [
          "Previously learned information disrupts the encoding and recall of newly learned information",
          "Memories formed before a head injury are permanently erased while new memories form normally",
          "Newly learned information disrupts the recall of older, previously stored information",
          "Painful childhood memories are unconsciously blocked from entering conscious awareness",
        ],
        answerIndex: 2,
        explanation:
          "In **retroactive interference** (*retro* = acting backwards), **new** learning interferes with recalling **old** memories. When **old** learning disrupts **new** recall, that is **proactive interference**; memory loss from physical brain trauma is **retrograde amnesia**, not cognitive interference.",
        difficulty: "warmup",
        guideRef: "explanations-forgetting",
        hints: ["Remember: Proactive = Old blocks new; Retroactive = New blocks old."],
        strategy: "Use mnemonic P.O.R.N.",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q12",
        question:
          "Which brain structure is primarily responsible for **consolidating new declarative (episodic and semantic) memories** from Short-Term Memory into Long-Term Memory?",
        options: [
          "Cerebellum",
          "Occipital visual cortex",
          "Pineal gland",
          "Hippocampus",
        ],
        answerIndex: 3,
        explanation:
          "The **hippocampus** (in the medial temporal lobe) consolidates new conscious episodic and semantic LTMs, as demonstrated when its surgical removal in H.M. caused severe anterograde amnesia. The **cerebellum** coordinates procedural motor skills, and the pineal gland secretes melatonin.",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: ["Which medial temporal structure was surgically removed in patient H.M.?"],
        strategy: "Match brain structure to memory type",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q13",
        question:
          "In **Milner et al.'s (1968)** case study of patient **H.M.**, what did H.M.'s steady improvement across three days on the **mirror-drawing star task** demonstrate?",
        options: [
          "Procedural motor memory relies on brain regions outside the hippocampus that remained intact",
          "His hippocampus had regenerated enough tissue to consolidate new episodic memories",
          "Short-Term Memory has an unlimited duration even when distraction occurs",
          "Retrograde amnesia destroys automatic motor skills more severely than factual knowledge",
        ],
        answerIndex: 0,
        explanation:
          "H.M. improved steadily in motor accuracy (intact **procedural LTM** via his undamaged **cerebellum and basal ganglia**) despite having zero conscious **episodic recall** of ever seeing the mirror-drawing apparatus before.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "H.M. could not consciously remember doing the task yesterday, yet his hand made fewer errors each day.",
          "What type of LTM handles motor skills, and does it depend on the hippocampus?",
        ],
        strategy: "Use clinical dissociations as evidence",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q14",
        question:
          "A cyclist suffers a concussion and can form new memories of hospital visitors today, but cannot remember the two weeks leading up to the crash. Which condition does the cyclist show?",
        options: [
          "Anterograde amnesia",
          "Retrograde amnesia",
          "Proactive interference",
          "Articulatory suppression",
        ],
        answerIndex: 1,
        explanation:
          "Losing memories formed **before** brain trauma while retaining the ability to form new post-injury memories is **retrograde amnesia** (*retro* = backwards before injury). **Anterograde amnesia** is the inability to form *new* LTMs after the injury.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Draw a timeline with the concussion in the middle.",
          "Are the missing memories from BEFORE the crash (retro-) or AFTER the crash (antero-)?",
        ],
        strategy: "Anchor amnesia to injury timeline",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q15",
        question:
          "Which methodological criticism applies most directly to **Milner et al.'s (1968)** research on patient **H.M.**?",
        options: [
          "Participants knew they would be tested on word meaning, creating demand characteristics",
          "Using undergraduate psychology students meant the researchers lacked informed consent",
          "Findings came from a single severe epilepsy patient, limiting generalisability to healthy brains",
          "There were no objective quantitative tasks used to measure his cognitive abilities",
        ],
        answerIndex: 2,
        explanation:
          "Because H.M. was a **single unique case (`n = 1`)** whose brain had suffered years of severe epileptic seizures prior to surgery, his neural organisation may have been atypical, limiting **population generalisability**. Milner *did* use many objective quantitative tests (IQ, digit span, mirror-drawing errors).",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Consider the sample size (`n = 1`) and H.M.'s medical condition before surgery.",
          "Why might one epilepsy patient's brain not represent the wider general population?",
        ],
        strategy: "Link case-study sample characteristics to generalisability",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q16",
        question:
          "Within the **Sensory Register** of Atkinson & Shiffrin's Multi-Store Model, which pairing accurately distinguishes **iconic** and **echoic** memory?",
        options: [
          "Iconic stores acoustic sounds for 18–30 seconds; echoic stores visual images for 5 minutes",
          "Iconic stores semantic meaning for a lifetime; echoic stores motor skills for 2 seconds",
          "Iconic stores visual images for roughly 2 seconds; echoic stores acoustic sounds for 0.5 seconds",
          "Iconic stores visual images for roughly 0.5 seconds; echoic stores acoustic sounds for roughly 2 seconds",
        ],
        answerIndex: 3,
        explanation:
          "In the **Sensory Register**, **iconic memory** holds raw visual images for roughly **0.5 seconds**, while **echoic memory** holds raw acoustic sounds for roughly **2 seconds** (both lasting only a few seconds at most). Students often swap the two durations or confuse sensory duration with STM's **18–30 second** window.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: ["Link *icon* to sight (briefest flash) and *echo* to sound (lingers slightly longer)."],
        strategy: "Match sensory sub-stores to modality and duration",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q17",
        question:
          "According to **Baddeley & Hitch's Working Memory Model**, why do people immediately recall more short monosyllabic words (*cat, bus, pen*) than long polysyllabic words (*university, hippopotamus*)?",
        options: [
          "Long words are encoded visually in the visuo-spatial sketchpad, which holds only three objects",
          "The articulatory loop holds roughly 2 seconds of spoken speech rather than a fixed number of words",
          "Short words bypass the central executive and enter Long-Term Memory without rehearsal",
          "Polysyllabic words trigger proactive interference from semantic schemas before encoding begins",
        ],
        answerIndex: 1,
        explanation:
          "The **word-length effect** occurs because the **phonological loop** has a **time-based capacity** of roughly **2 seconds** of spoken speech, so more short words fit inside a 2-second rehearsal cycle than long words. A common trap is thinking STM capacity is strictly a fixed item count (`7 ± 2`) regardless of spoken duration.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Time yourself saying five short words versus five long words aloud.",
          "How is the capacity of Baddeley's phonological loop measured: by fixed item count or spoken seconds?",
        ],
        strategy: "Connect word-length effect to 2-second loop limit",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q18",
        question:
          "In **Bartlett's (1932)** *The War of the Ghosts* investigation, what is the exact difference between **serial reproduction** and **repeated reproduction**?",
        options: [
          "Serial passes written recalls along a chain of different people; repeated tests the same person over multiple delays",
          "Serial tests the same person over several years; repeated passes oral recalls along a chain of different people",
          "Serial measures word-list recall in 90 seconds; repeated measures unexpected word recognition out of 180 words",
          "Serial asks participants to draw office layouts; repeated asks eyewitnesses to estimate car collision speeds",
        ],
        answerIndex: 0,
        explanation:
          "In **serial reproduction**, Participant 1's recall is given to Participant 2, whose recall passes to Participant 3 (like *Telephone*), whereas in **repeated reproduction**, the **same individual** recalls the story repeatedly after 15 minutes, weeks, months, and years. Students frequently reverse these two labels.",
        difficulty: "warmup",
        guideRef: "reconstructive-schemas",
        hints: ["Think of a *series* (a chain of people in sequence) versus one person *repeating* recall over time."],
        strategy: "Contrast Bartlett's two testing methods",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q19",
        question:
          "Using **Tulving & Pearlstone's (1966)** distinction between **availability** and **accessibility**, which pair of forgetting explanations argues that the memory trace still exists in Long-Term Memory but cannot currently be reached?",
        options: [
          "Trace decay and Short-Term Memory displacement",
          "Short-Term Memory displacement and retroactive interference",
          "Trace decay and articulatory suppression",
          "Cue-dependent retrieval failure and Freudian repression",
        ],
        answerIndex: 3,
        explanation:
          "Both **cue-dependent retrieval failure** (missing context/state cues) and **motivated forgetting (repression)** treat LTM forgetting as an **accessibility problem** — the trace remains stored (*available*) in LTM but is blocked from conscious recall. By contrast, **trace decay** and **displacement** claim the trace has physically vanished (**availability problem**).",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "If a trace is still stored in LTM, what happens when the right cue or therapy restores access?",
          "Eliminate any theory claiming the trace fades away or gets pushed out of STM.",
        ],
        strategy: "Classify forgetting theories by availability vs accessibility",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m1-q20",
        question:
          "Which specific type of **retrieval** occurs when a participant selects 60 previously studied target words from a printed sheet containing 180 words in total?",
        options: [
          "Unprompted free recall",
          "Cued recall using semantic hints",
          "Recognition among distractors",
          "Serial reproduction across intervals",
        ],
        answerIndex: 2,
        explanation:
          "**Recognition** means identifying previously encountered target items when they are presented alongside unfamiliar distractors (the exact retrieval test used by **Craik & Tulving, 1975**). A common error is calling this **free recall**, which requires generating items from memory with zero prompts or choices.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: ["Compare generating words from a blank page with spotting previously seen words on a list."],
        strategy: "Distinguish free recall, cued recall, and recognition",
      },
    ],
  },
  {
    id: "memory-and-forgetting-m2",
    title: "MCQ Paper 2: Everyday Scenarios & Application",
    questions: [
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q01",
        question:
          "Priya memorises a 12-digit Wi-Fi code `1 9 6 5 2 0 2 7 0 2 6 6` by grouping it into Singapore's independence year (`1965`), exam year (`2027`), and syllabus code (`0266`). Which memory strategy is Priya using?",
        options: [
          "Serial reproduction",
          "Articulatory suppression",
          "State-dependent cueing",
          "Chunking into meaningful units",
        ],
        answerIndex: 3,
        explanation:
          "**Chunking** (Miller, 1956) groups 12 separate digits into **3 meaningful chunks**, fitting easily inside STM's **7 ± 2 chunk** capacity with help from existing LTM knowledge. Articulatory suppression blocks rehearsal rather than aiding it.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: ["How do you pack 12 digits into fewer than 7 STM slots?"],
        strategy: "Identify STM capacity strategies",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q02",
        question:
          "In a replication of **Murdock (1962)**, a teacher adds a **30-second backwards-counting task** (counting backwards in threes from 497) immediately after reading out a 20-word list, before students write down what they recall. Which change to the serial position curve is predicted by the **Multi-Store Model**?",
        options: [
          "The recency effect disappears, while the primacy effect remains high",
          "The primacy effect disappears, while the recency effect doubles in size",
          "Middle-list words become the best-recalled part of the entire list",
          "Both primacy and recency rise to 100% because counting boosts acoustic coding",
        ],
        answerIndex: 0,
        explanation:
          "Counting backwards for 30 seconds prevents rehearsal and **displaces/decays** the final words out of **STM** (whose duration is 18–30 s), abolishing the **recency effect** (Glanzer & Cunitz, 1966). The **primacy effect** survives because early words were already transferred into **LTM**.",
        difficulty: "challenge",
        guideRef: "processes-and-msm",
        hints: [
          "How long does unrehearsed STM last (18–30 s), and what does counting backwards prevent?",
          "Are the early words (already in LTM) or the final words (still in STM) wiped out by a 30-second verbal distractor?",
        ],
        strategy: "Predict experimental manipulations from model rules",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q03",
        question:
          "Conrad (1964) presented consonant strings visually on a screen for immediate STM recall and found participants frequently confused `B` with `V` or `P` (similar-sounding letters) rather than `E` with `F` (similar-looking letters). What does this prove about **STM**?",
        options: [
          "STM has an unlimited duration when letters are presented silently",
          "STM relies predominantly on acoustic coding even for visual input",
          "STM encodes letters primarily according to their semantic dictionary definition",
          "STM cannot hold consonant letters unless they form rhyming poetry",
        ],
        answerIndex: 1,
        explanation:
          "Making **acoustic substitution errors** (`B` → `V`) on visually presented letters shows participants converted visual symbols into **acoustic code** inside STM (via sub-vocal rehearsal). Semantic confusion errors are characteristic of **LTM** (Baddeley, 1966), not STM.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Notice what `B`, `V`, and `P` have in common: how they look or how they sound?",
          "What kind of error reveals how a memory store encodes information?",
        ],
        strategy: "Infer coding type from confusion errors",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q04",
        question:
          "Lucas tries to mentally rotate a 3D Tetris block to check where it fits while simultaneously memorising a spoken shopping list read aloud by his sister. According to **Baddeley & Hitch's Working Memory Model**, why does Lucas perform **both** tasks relatively well?",
        options: [
          "Both tasks bypass the central executive and run directly inside the sensory register",
          "Both tasks use deep semantic encoding in the hippocampus rather than working memory",
          "Mental rotation uses the visuo-spatial sketchpad while spoken words use the phonological loop",
          "The articulatory control process converts 3D shapes into unlimited acoustic chunks",
        ],
        answerIndex: 2,
        explanation:
          "3D mental rotation uses the **visuo-spatial sketchpad** whereas spoken shopping items use the **phonological loop**. Because these two slave systems have **independent capacities**, dual-task interference is minimal.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Assign each of Lucas's two tasks to its exact Working Memory slave system.",
          "Do those two tasks share one slave system or use two separate ones?",
        ],
        strategy: "Map dual tasks to Working Memory slave systems",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q05",
        question:
          "Hannah repeats the word *'the, the, the'* out loud continuously while reading a printed list of 8 vocabulary words silently. Her immediate recall drops sharply. Which specific sub-component of Working Memory was blocked?",
        options: [
          "Inner scribe of the visuo-spatial sketchpad",
          "Visual cache of the visuo-spatial sketchpad",
          "Long-term procedural store in the cerebellum",
          "Articulatory control process of the phonological loop",
        ],
        answerIndex: 3,
        explanation:
          "Repeating an irrelevant sound (*articulatory suppression*) occupies the **articulatory control process** (*inner voice*), preventing Hannah from sub-vocally rehearsing or converting printed words into phonological code. Visual sub-components handle shapes and spatial movement, not speech rehearsal.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "Which Working Memory sub-system acts as your 'inner voice' to convert written words into speech sounds?",
          "Look inside the phonological loop: phonological store (inner ear) vs articulatory control process (inner voice).",
        ],
        strategy: "Pinpoint sub-components within slave systems",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q06",
        question:
          "Four Year 11 students spend 25 minutes studying 30 Psychology terms. Based on **Craik & Tulving (1975)**, which student will recognise and recall the **most** terms next week?",
        options: [
          "Zara, who links each term to a real-life example from her own family and explains why it differs from a contrasting concept",
          "Jin-Ho, who counts how many vowels appear in each bold heading and writes the totals neatly in the margin",
          "Chloe, who whispers each term five times to find an English word that rhymes with it",
          "Dev, who traces over every printed heading with three different neon highlighters",
        ],
        answerIndex: 0,
        explanation:
          "Zara engages in **deep semantic and self-referent elaboration** (processing meaning and distinctions), which Craik & Tulving showed creates the strongest memory trace. Tracing fonts and counting vowels are **shallow structural** tasks, and rhyming is intermediate **phonemic** processing.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Classify each student's revision method as structural, phonemic, or semantic.",
          "Which student processes the *meaning* of the terms most deeply?",
        ],
        strategy: "Apply Levels of Processing to study habits",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q07",
        question:
          "Two witnesses watch a cyclist slip on wet leaves outside a bank. Neither sees anyone run away, yet a week later one witness sincerely reports: *'A masked man ran out of the bank doors right before the bike crashed!'* Knowing the witness is **not** lying deliberately, how does **Bartlett's** theory explain this false detail?",
        options: [
          "Retroactive displacement from the witness's sensory echoic store",
          "Schema-driven confabulation triggered by an association between banks and robberies",
          "Anterograde amnesia caused by emotional activation of the cerebellum",
          "Phonemic encoding of the sound of wet leaves on the pavement",
        ],
        answerIndex: 1,
        explanation:
          "Seeing an incident outside a **bank** activated the witness's pre-existing **bank-robbery schema**, leading to **confabulation** — unconsciously inventing a plausible masked suspect to fill gaps in a fragmented memory without any intent to deceive.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Why did the location ('outside a bank') trigger a 'masked man' memory?",
          "Which Bartlett term describes unconsciously inventing plausible details to fill memory gaps?",
        ],
        strategy: "Spot schema triggers in eyewitness scenarios",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q08",
        question:
          "At the start of Year 11, Ethan moves from Classroom 3B to Classroom 4D, yet for the first two weeks of term he keeps accidentally walking to **Classroom 3B** and writing **'10B'** instead of **'11B'** at the top of his worksheets. Which type of forgetting is Ethan experiencing?",
        options: [
          "Retroactive interference",
          "Context-dependent amnesia",
          "Proactive interference",
          "Motivated repression",
        ],
        answerIndex: 2,
        explanation:
          "Ethan's well-practised **old** habits/memories (Classroom 3B, class 10B) are intruding forward to disrupt recall of his **new** Year 11 room and class code — classic **proactive interference** (**P**roactive = **O**ld disrupts new). Retroactive interference would be forgetting his old Year 10 room because of the new one.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Ask: which memory failed — the OLD Year 10 room or the NEW Year 11 room?",
          "When OLD memories disrupt NEW recall, is that proactive or retroactive?",
        ],
        strategy: "Underline which memory failed (old vs new)",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q09",
        question:
          "Sofia studies Malay vocabulary in Term 1 and German vocabulary in Term 2. At the end of Term 2, she sits a test on her **Term 1 Malay** words and scores much worse than classmates who studied **Art** instead of German in Term 2. What explains Sofia's lower Malay score?",
        options: [
          "Proactive interference because Malay disrupted her German test",
          "Displacement from Short-Term Memory because STM holds only 7 words",
          "Anterograde amnesia caused by learning two subjects in one year",
          "Retroactive interference because new similar vocabulary disrupted older Malay traces",
        ],
        answerIndex: 3,
        explanation:
          "Sofia is being tested on her **old** Term 1 Malay words, and learning **new** similar foreign vocabulary (German in Term 2) worked backwards to disrupt them — **retroactive interference**. Classmates taking Art experienced less interference because visual art is **dissimilar** to foreign vocabulary.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Check which subject Sofia is being tested on: Term 1 Malay (old) or Term 2 German (new)?",
          "Why did German interfere with Malay much more than Art did?",
        ],
        strategy: "Check test target + similarity of intervening task",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q10",
        question:
          "Tariq memorises key speech points while feeling **drowsy on hay-fever antihistamine tablets**. The next day, tablet-free and wide awake, he forgets half his lines — yet when taking the same antihistamine the following afternoon, the lines come flooding back! Which mechanism best explains this?",
        options: [
          "State-dependent retrieval failure",
          "Context-dependent retrieval failure",
          "Structural levels-of-processing decay",
          "Bartlett's cultural assimilation",
        ],
        answerIndex: 0,
        explanation:
          "Drowsiness vs alertness caused by antihistamine medication is an **internal physiological state** (Carter & Cassaday, 1998). When Tariq's internal state at recall mismatched encoding, cues were missing (**state-dependent retrieval failure**); restoring the state restored access.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Did Tariq's external room change, or did his internal bodily state change?",
          "Match internal drug/mood/arousal states to the right cue-dependent term.",
        ],
        strategy: "Distinguish internal state from external context",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q11",
        question:
          "After surviving a terrifying childhood house fire, 17-year-old Maya has **no conscious recollection** of the night of the fire despite having **no physical head injury**, though fire alarms still trigger sudden unexplained panic in her. How would **Freud's psychodynamic theory** explain Maya's memory loss?",
        options: [
          "Trace decay in her echoic sensory register after 18 seconds",
          "Motivated forgetting in which ego defence repression keeps trauma unconscious",
          "Displacement of childhood memories once Short-Term Memory reached nine chunks",
          "Cerebellar damage preventing procedural motor consolidation",
        ],
        answerIndex: 1,
        explanation:
          "With no brain injury, **motivated forgetting (repression)** proposes that the ego **unconsciously** pushes overwhelming, anxiety-provoking trauma out of conscious awareness into the unconscious mind, where it can still trigger emotional anxiety responses.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Notice two clues: extreme psychological trauma and zero physical head injury.",
          "Which psychodynamic defence mechanism unconsciously blocks threatening memories?",
        ],
        strategy: "Spot trauma without brain injury → repression",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q12",
        question:
          "A viral infection selectively damages Mr Tan's **bilateral hippocampi**, leaving his prefrontal cortex and cerebellum unharmed. Which everyday behaviour would Mr Tan **still be able to perform** normally?",
        options: [
          "Remembering the name of a new nurse introduced to him thirty minutes ago",
          "Recalling where he parked a rental car at a shopping mall two hours ago",
          "Learning over a week of practice to juggle three beanbags more smoothly",
          "Consolidating new vocabulary definitions for next month's quiz",
        ],
        answerIndex: 2,
        explanation:
          "Juggling is a **procedural motor skill** coordinated by Mr Tan's intact **cerebellum and basal ganglia** (just like H.M.'s mirror-drawing). Remembering a new nurse's name, a car's location after two hours, or new quiz definitions all require **hippocampal declarative consolidation**.",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Recall patient H.M.: what could he still learn despite bilateral hippocampal loss?",
          "Separate declarative facts/events (hippocampus) from motor skills (cerebellum).",
        ],
        strategy: "Separate declarative vs procedural tasks",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q13",
        question:
          "Which brain structure explains why emotionally shocking memories (such as witnessing an accident) are typically consolidated more vividly than mundane memories (such as Tuesday's lunch)?",
        options: [
          "Phonological store",
          "Cerebellar cortex",
          "Suprachiasmatic nucleus",
          "Amygdala",
        ],
        answerIndex: 3,
        explanation:
          "The **amygdala** processes fear and emotional arousal, signalling the neighbouring **hippocampus** via stress hormones/norepinephrine to consolidate emotionally significant events more strongly than neutral ones.",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: ["Which almond-shaped limbic structure tags memories with emotional significance?"],
        strategy: "Link emotion + memory consolidation to amygdala",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q14",
        question:
          "Why does patient **K.F.** (Shallice & Warrington, 1970) — who could recall only **1–2 spoken digits** after a motorcycle crash yet recalled **visual images and faces** normally in STM — challenge **Atkinson & Shiffrin's Multi-Store Model**?",
        options: [
          "MSM treats Short-Term Memory as one unitary store, so brain damage should impair all STM tasks equally",
          "MSM claims Short-Term Memory only stores semantic meanings rather than acoustic digits",
          "MSM predicts that head injuries always destroy Long-Term Memory before Short-Term Memory",
          "MSM states that visual information skips Short-Term Memory and enters the cerebellum directly",
        ],
        answerIndex: 0,
        explanation:
          "If STM were a **single unitary store** as MSM claims, damaging STM would impair both verbal and visual short-term recall together. K.F.'s selective verbal deficit (damaged phonological loop, intact visuo-spatial sketchpad) supports **Baddeley & Hitch's multi-component Working Memory Model** instead.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "How many STM boxes does the Multi-Store Model draw versus the Working Memory Model?",
          "If there were only ONE STM box, could verbal STM break while visual STM worked perfectly?",
        ],
        strategy: "Use neuropsychological dissociations to evaluate models",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q15",
        question:
          "Police officers interviewing an eyewitness ask her to first picture the rain, streetlamps, and smell of wet asphalt at the scene, and how nervous she felt at the time, before recounting what she saw. Which psychological principle underpins this instruction?",
        options: [
          "Preventing displacement from her 7-item sensory register",
          "Reinstating context-dependent and state-dependent retrieval cues",
          "Inducing retroactive interference to overwrite false schemas",
          "Using articulatory suppression to clear her phonological loop",
        ],
        answerIndex: 1,
        explanation:
          "Mentally recreating the external scene (rain, streetlamps = **context**) and internal feelings (nervousness = **state**) reinstates cues encoded alongside the target memory (**Tulving's encoding specificity**), making stored LTM details accessible again.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Rain and streetlamps are external environmental cues; feeling nervous is an internal state cue.",
          "Which theory says matching encoding cues unlocks inaccessible LTM traces?",
        ],
        strategy: "Connect Cognitive Interview steps to cue-dependent theory",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q16",
        question:
          "At a 50-year school reunion, Mrs Ong cannot freely recall the names of most classmates from 1976, yet she accurately identifies nearly all of their faces and names when shown yearbook portraits mixed with strangers. What does this illustrate about **Long-Term Memory**?",
        options: [
          "LTM lasts only 18–30 seconds unless classmates rehearse names acoustically every week",
          "LTM has a strict 7 ± 2 person limit, so earlier classmates were permanently displaced",
          "LTM duration can span a lifetime, and recognition succeeds when free recall lacks cues",
          "LTM encodes school memories strictly as motor skills stored inside the cerebellum",
        ],
        answerIndex: 2,
        explanation:
          "Consistent with **Bahrick et al. (1975)**, LTM duration can last **up to a lifetime**, and traces that fail **free recall** often remain **available** and are readily unlocked by **recognition** cues (yearbook faces). A frequent mistake is assuming inability to recall freely proves the trace permanently decayed.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Which classic study tested yearbook recall across decades to measure LTM duration?",
          "Why did seeing photos succeed where blank-page recall failed?",
        ],
        strategy: "Link lifetime LTM duration to recognition cues",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q17",
        question:
          "While rehearsing a stage performance, Nadia memorises the crimson-and-gold patterns on her teammates' costumes while simultaneously planning the diagonal movement paths across the stage. Which two sub-components of the **visuo-spatial sketchpad** process these aspects respectively?",
        options: [
          "Visual cache for costume form and colour; inner scribe for spatial locations and movement paths",
          "Inner scribe for costume form and colour; visual cache for spatial locations and movement paths",
          "Phonological store for costume colours; articulatory control process for stage movement paths",
          "Episodic buffer for costume patterns; central executive for passive visual storage of colours",
        ],
        answerIndex: 0,
        explanation:
          "Inside Baddeley's **visuo-spatial sketchpad**, the **visual cache** stores static visual properties (**form and colour**), whereas the **inner scribe** handles **spatial locations and movement trajectories**. Students often flip the visual cache and inner scribe or confuse them with the phonological loop's sub-systems.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Think of a *cache* holding a still snapshot (colour/shape) versus a *scribe* tracing paths across space.",
          "Both tasks are visual/spatial, so stay inside the visuo-spatial sketchpad.",
        ],
        strategy: "Match sub-tasks to visual cache vs inner scribe",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q18",
        question:
          "After a minor car collision outside a school gate, a student journalist asks Group 1 how fast the van was going when it *'contacted'* the bollard, and asks Group 2 how fast it was going when it *'smashed'* into the bollard. Based on **Loftus & Palmer (1974)**, what outcome is expected?",
        options: [
          "Group 1 will estimate higher speeds because neutral verbs trigger stronger semantic elaboration",
          "Both groups will estimate identical speeds because eyewitness LTM operates like a video recording",
          "Group 2 will forget the entire crash due to Freudian repression triggered by emotional wording",
          "Group 2 will estimate higher speeds and be more likely to falsely recall broken glass via schema reconstruction",
        ],
        answerIndex: 3,
        explanation:
          "In **Loftus & Palmer (1974)**, the severe verb *'smashed'* raised mean speed estimates from **31.8 mph** (*'contacted'*) to **40.8 mph** and (compared with *'hit'*) roughly doubled false recall of broken glass because the post-event verb activated a **severe-crash schema**, leading to **confabulation**. Thinking memory replays like a video recording is the exact misconception Bartlett and Loftus refuted.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "How did changing the verb from *'contacted'* to *'smashed'* alter both speed estimates and broken-glass reports?",
          "Which theory explains why a dramatic verb reshapes an incomplete memory trace?",
        ],
        strategy: "Apply Loftus & Palmer (1974) to leading-question scenarios",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q19",
        question:
          "After forgetting his lines during a school drama showcase, Ryan consciously decides to stop thinking about the embarrassing moment by focusing deliberately on his chemistry homework. Why is Ryan's reaction **not** an example of **Freudian repression**?",
        options: [
          "Repression only affects Short-Term Memory traces lasting under 30 seconds",
          "Repression requires physical damage to the medial temporal lobe and amygdala",
          "Deliberate conscious avoidance is suppression, whereas Freudian repression operates unconsciously",
          "Freudian repression only occurs when two similar vocabulary lists compete in LTM",
        ],
        answerIndex: 2,
        explanation:
          "Choosing deliberately not to dwell on an awkward memory is **suppression** (conscious avoidance). **Freudian repression** is an **unconscious** ego defence mechanism that automatically pushes overwhelming trauma out of awareness. Treating repression as a conscious choice is a classic CIE 0266 exam mistake.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Notice the word *consciously* in Ryan's behaviour.",
          "Contrast conscious **suppression** with unconscious **repression**.",
        ],
        strategy: "Distinguish conscious suppression from unconscious repression",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m2-q20",
        question:
          "After a stroke selectively damages Mr Lim's **prefrontal cortex**, he remembers his childhood clearly and still cycles smoothly, yet struggles to coordinate two kitchen tasks at once, gets easily distracted, and frequently mixes up whether he saw a news item on TV or heard it from his neighbour. Which memory functions are primarily impaired?",
        options: [
          "Procedural motor conditioning and cerebellar balance coordination",
          "Working memory's central executive attention and strategic source retrieval",
          "Iconic sensory persistence and sub-second retinal afterimages",
          "Hippocampal consolidation of childhood memories from before age ten",
        ],
        answerIndex: 1,
        explanation:
          "The **prefrontal cortex (PFC)** powers **Working Memory's central executive** (dual-task coordination, inhibiting distractions), strategic retrieval, and **source memory** — so PFC damage causes disorganised dual-tasking and source confusion/confabulation. Intact cycling shows his **cerebellum** is undamaged, and intact childhood memories reflect preserved **neocortical** storage.",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Match each symptom (poor dual-tasking, distractibility, source confusion) to the exact cortical region damaged.",
          "Which Working Memory component lives in the prefrontal cortex?",
        ],
        strategy: "Link PFC lesions to central executive and source memory",
      },
    ],
  },
  {
    id: "memory-and-forgetting-m3",
    title: "MCQ Paper 3: Data, Research Methods & Evaluation",
    questions: [
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q01",
        question:
          "In a laboratory test of **Levels of Processing**, 40 students each view 15 structural words, 15 phonemic words, and 15 semantic words (presented in counterbalanced order). Which **experimental design** has the researcher used?",
        options: [
          "Independent measures design",
          "Matched pairs design",
          "Repeated measures design",
          "Naturalistic covert observation",
        ],
        answerIndex: 2,
        explanation:
          "Every single student experiences **all three levels of the Independent Variable** (structural, phonemic, semantic), with **counterbalancing** controlling order effects — the hallmark of a **repeated measures design** (as used in Craik & Tulving, 1975).",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Does each participant complete just one condition or all three conditions?",
          "Why was counterbalancing needed?",
        ],
        strategy: "Check whether participants experience one or all IV levels",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q02",
        question:
          "In a replication of **Craik & Tulving (1975)**, participants correctly recognise **4 out of 20** structurally encoded words and **17 out of 20** semantically encoded words. By how many **percentage points** did semantic recognition exceed structural recognition?",
        options: [
          "13 percentage points",
          "20 percentage points",
          "85 percentage points",
          "65 percentage points",
        ],
        answerIndex: 3,
        explanation:
          "Structural recognition = `(4 ÷ 20) × 100 = 20%`. Semantic recognition = `(17 ÷ 20) × 100 = 85%`. Difference = `85% − 20% = 65` percentage points. Notice `13` is the raw word difference (`17 − 4`), not the percentage difference!",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Convert both raw scores out of 20 into percentages first (`× 5`).",
          "Subtract the structural percentage from the semantic percentage.",
        ],
        strategy: "Convert raw counts to percentages before subtracting",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q03",
        question:
          "Why is **Murdock's (1962)** word-list study praised for **high internal validity** yet criticised for **low mundane realism**?",
        options: [
          "Strict timing controls isolate serial position as the cause of recall differences, but memorising unrelated words rarely reflects everyday memory tasks",
          "It was conducted secretly at a bus stop, giving realistic behaviour but zero control over background noise",
          "Only one brain-damaged participant was tested, preventing statistical comparison across positions",
          "Participants wrote essays in their own words without any quantitative recall scoring",
        ],
        answerIndex: 0,
        explanation:
          "Controlled pacing (1–2 s per word) and standardised lists rule out extraneous variables (**high internal validity**), whereas lists of disconnected English words are artificial compared to real-life conversations and events (**low mundane realism / ecological validity**).",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Internal validity = control over variables; mundane realism = how much the task resembles everyday life.",
          "How realistic is memorising 30 random words at a metronome pace?",
        ],
        strategy: "Trade off lab control against mundane realism",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q04",
        question:
          "**Morris, Bransford & Franks (1977)** found that when the final memory test asked *'Did any word on the study list rhyme with EAGLE?'*, participants who originally did **phonemic (rhyme)** encoding actually scored **higher** than those who did **semantic** encoding! What challenge does this pose to **Craik & Tulving (1975)**?",
        options: [
          "It proves semantic processing erases acoustic traces from the cerebellum",
          "It shows retention depends on matching encoding style to the retrieval test, not depth alone",
          "It demonstrates that structural capital-letter processing is always the deepest level",
          "It confirms that Short-Term Memory holds unlimited phonemic items for a lifetime",
        ],
        answerIndex: 1,
        explanation:
          "**Transfer-appropriate processing** (Morris et al., 1977) shows that 'deep' semantic processing is not universally superior on *every* test: memory is best when the **type of processing at encoding matches the demands of the retrieval cue**.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "In Craik & Tulving's standard recognition test, semantic won; on a rhyme test, rhyme encoding won.",
          "What mattered here: depth alone, or the *match* between encoding and test?",
        ],
        strategy: "Use counter-studies to evaluate universal claims",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q05",
        question:
          "Compare **Bartlett's (1932)** *War of the Ghosts* study with **Murdock's (1962)** serial position study. Which evaluation comparison is **accurate**?",
        options: [
          "Bartlett used stricter laboratory timing and double-blind scoring than Murdock",
          "Murdock relied on qualitative folk-tale summaries, whereas Bartlett calculated exact percentage curves",
          "Bartlett achieved higher ecological validity with meaningful stories, whereas Murdock achieved higher standardisation and replicability",
          "Both studies used brain-lesion case studies of amnesia patients rather than university students",
        ],
        answerIndex: 2,
        explanation:
          "Bartlett's naturalistic folk-tale prose mirrors how people retell real stories (**higher ecological validity**), but his loose instructions and irregular recall intervals lowered control compared with Murdock's tightly timed, replicable laboratory word lists.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Compare prose folk tales recalled over months (Bartlett) with timed word lists recalled in 90 s (Murdock).",
          "Which study wins on naturalism, and which wins on strict lab standardisation?",
        ],
        strategy: "Contrast studies on validity vs control",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q06",
        question:
          "Why did **Craik & Tulving (1975)** use an **incidental learning** design (not warning participants in advance that their memory for the words would be tested)?",
        options: [
          "To deceive participants into feeling anxiety so repression could be measured",
          "To ensure all words were forgotten through trace decay before the test began",
          "To damage the central executive so only the visuo-spatial sketchpad operated",
          "To prevent participants from deliberately rehearsing shallowly encoded words into LTM",
        ],
        answerIndex: 3,
        explanation:
          "If participants knew a memory test was coming (**intentional learning**), they would actively rehearse *every* word semantically regardless of whether the question asked about capital letters! Keeping the recognition test unexpected ensured only the **orienting question** controlled processing depth.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "Imagine you knew you would be graded on remembering a word after answering 'Is it in CAPITALS?' — what would you secretly do?",
          "How does an unexpected test keep the Independent Variable pure?",
        ],
        strategy: "Explain methodological controls against confounding rehearsal",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q07",
        question:
          "**Jenkins & Dallenbach (1924)** taught participants lists of nonsense syllables and tested recall after 1, 2, 4, or 8 hours spent either **asleep** or **awake doing normal daily tasks**. Across every time interval, sleeping participants recalled **significantly more** than waking participants. Which explanation of forgetting does this **challenge**, and which does it **support**?",
        options: [
          "Challenges pure trace decay (equal time passed) and supports retroactive interference from waking activity",
          "Challenges retroactive interference and supports displacement from sensory memory",
          "Challenges state-dependent retrieval and proves sleep destroys hippocampal neurons",
          "Challenges Bartlett's schemas and proves Short-Term Memory lasts eight hours",
        ],
        answerIndex: 0,
        explanation:
          "Both groups waited the **exact same number of hours** (1–8 h). Pure **trace decay** predicts identical forgetting over identical time, yet waking participants forgot far more because new waking experiences caused **retroactive interference** (while sleep protected consolidation).",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "Notice that 8 hours asleep and 8 hours awake involve the *exact same passage of time*.",
          "If time alone isn't causing the extra forgetting while awake, what waking events are interfering backwards?",
        ],
        strategy: "Hold time constant to separate decay from interference",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q08",
        question:
          "Why is **Freud's theory of motivated forgetting (repression)** considered much harder to test scientifically than **interference theory**?",
        options: [
          "Interference theory relies solely on qualitative clinical interviews, whereas Freud's repression theory can only be tested with nonsense trigrams",
          "Trauma cannot ethically be induced in a lab, and unconscious repression cannot easily be falsified or distinguished from ordinary forgetting",
          "Repression only disrupts acoustic Short-Term Memory traces for 18–30 seconds, making it too brief to measure with standardised recall scales",
          "Interference occurs exclusively in semantic Long-Term Memory during sleep, whereas Freud claimed repression operates only as a conscious strategy",
        ],
        answerIndex: 1,
        explanation:
          "Ethical guidelines (**protection from psychological harm**) forbid experimentally inducing severe trauma, and because repression is defined as **unconscious**, if someone denies a trauma or simply forgot normally, the theory is virtually **unfalsifiable**.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Think about both ethics (protection from harm) and scientific falsifiability.",
          "Can you prove in a lab whether a forgotten childhood event was unconsciously repressed versus never encoded?",
        ],
        strategy: "Evaluate psychodynamic theories on ethics and falsifiability",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q09",
        question:
          "In a classroom experiment on **proactive interference**, Group 1 learns **List 1 (15 fruits)** then **List 2 (15 other fruits)**, while Group 2 rests during List 1 and only learns **List 2 (15 other fruits)**. Both groups are tested on **List 2**. Which result supports proactive interference?",
        options: [
          "Group 1 recalls significantly more words from List 2 than Group 2",
          "Both groups recall 0 words from List 2 because fruits are encoded structurally",
          "Group 1 recalls significantly fewer words from List 2 than Group 2",
          "Group 2 recalls List 1 accurately despite never having seen it",
        ],
        answerIndex: 2,
        explanation:
          "Group 1 has prior similar learning (**old List 1 fruits**) that competes forward to disrupt recall of **new List 2 fruits**, so Group 1 recalls **fewer** List 2 words than the control Group 2 (who had no prior fruit list to interfere).",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Compare Group 1 (learned Old List 1 → New List 2) against Control Group 2 (Rest → New List 2).",
          "Does prior similar learning help or hinder Group 1 on List 2?",
        ],
        strategy: "Trace experimental vs control group designs in interference",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q10",
        question:
          "In **Milner et al.'s (1968)** study of **H.M.**, researchers combined IQ scales, experimental memory tasks, clinical interviews, behavioural observations, and later MRI scans. What is the methodological term and main advantage of combining multiple data sources like this?",
        options: [
          "Opportunity sampling, which guarantees zero researcher bias across every hospital",
          "Counterbalancing, which turns a case study into an independent-measures field experiment",
          "Deception, which prevents epilepsy symptoms from acting as an extraneous variable",
          "Triangulation, which increases the validity and credibility of conclusions in a case study",
        ],
        answerIndex: 3,
        explanation:
          "**Methodological triangulation** cross-checks qualitative clinical observations against objective quantitative tasks and physical neuroimaging (Corkin et al., 1997 MRI), boosting **validity and reliability** even within an `n = 1` case study.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "What term describes cross-verifying findings using quantitative tests + qualitative interviews + brain scans?",
          "Why does cross-checking multiple methods strengthen a single case study?",
        ],
        strategy: "Use 'triangulation' when evaluating rich case studies",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q11",
        question:
          "Why was a **natural/clinical case study** the **only ethical way** for Scoville and Milner to investigate the effect of bilateral hippocampal removal on human memory?",
        options: [
          "Deliberately removing brain tissue from healthy volunteers solely to test memory would severely breach protection from harm",
          "Healthy volunteers have no hippocampus until they reach old age",
          "Ethical guidelines forbid asking healthy participants to recall lists of more than seven words",
          "Case studies never require confidentiality or anonymised initials like H.M.",
        ],
        answerIndex: 0,
        explanation:
          "Neurosurgery was performed as a last-resort medical treatment for H.M.'s life-disrupting epilepsy, **not** as an experimental manipulation; deliberately lesioning human brains for research violates **protection from physical and psychological harm**. (Note too that using initials **'H.M.'** protected his **confidentiality** during his lifetime!)",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: ["Could a psychologist ever randomly assign healthy people to have their hippocampus removed?"],
        strategy: "Link brain-damage case studies to ethical guidelines",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q12",
        question:
          "A researcher tests **state-dependent forgetting** by giving 32 adults caffeinated coffee or decaf coffee during encoding and recall. Across four equal groups (`Caff–Caff`, `Decaf–Decaf`, `Caff–Decaf`, `Decaf–Caff`), mean recall out of 25 words is **19, 18, 12, and 11** respectively. What is the **mean recall** across the two **matched-state** groups combined?",
        options: [
          "11.5 words",
          "18.5 words",
          "15.0 words",
          "37.0 words",
        ],
        answerIndex: 1,
        explanation:
          "The two **matched-state** groups are `Caff–Caff` (19) and `Decaf–Decaf` (18). Their combined mean is `(19 + 18) ÷ 2 = 37 ÷ 2 = 18.5` words (compared with `(12 + 11) ÷ 2 = 11.5` words for mismatched states).",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Identify the two groups whose encoding state matched their recall state (`Caff–Caff` and `Decaf–Decaf`).",
          "Add their two means (`19 + 18`) and divide by `2`.",
        ],
        strategy: "Select relevant cells in a 2×2 table before averaging",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q13",
        question:
          "Which operationalised **Dependent Variable (DV)** would earn full credit in a CIE 0266 experimental hypothesis testing **Bartlett's levelling effect**?",
        options: [
          "How good participants' memory schemas are overall",
          "Whether participants enjoy Native American stories or British stories",
          "The number of story words omitted compared with the 330-word original text after 7 days",
          "Whether the story is printed in Arial or Times New Roman font",
        ],
        answerIndex: 2,
        explanation:
          "CIE 0266 operationalisation requires a **precise, observable, quantifiable measurement**: counting the **exact number of words/idea units omitted** relative to the 330-word original after 7 days directly measures **levelling**. 'How good schemas are' is unmeasured and vague.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Operationalising a DV means stating the exact numerical score or measurement recorded.",
          "How do you measure 'levelling' (shortening/omission) quantitatively?",
        ],
        strategy: "Operationalise DVs with exact units and counts",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q14",
        question:
          "Patient **H.M.** retained clear memories of childhood holidays from age 10, lost memories from roughly age 16–27 (just before his surgery at 27), and could form zero new episodic memories after age 27. What does his **preserved age-10 memory** prove about **Long-Term Memory storage**?",
        options: [
          "Childhood memories stay permanently inside Short-Term Memory through rehearsal",
          "All episodic memories are stored exclusively inside the cerebellum after age ten",
          "The hippocampus is only needed to retrieve old memories, never to encode new ones",
          "Once fully consolidated over years, remote declarative memories are stored across the neocortex independently of the hippocampus",
        ],
        answerIndex: 3,
        explanation:
          "If the hippocampus were the permanent storage site for all episodic memories, removing it at age 27 would have wiped out H.M.'s childhood too! Instead, the hippocampus acts as a **temporary consolidation bridge**, gradually transferring declarative traces to distributed **neocortical** storage.",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Ask: if H.M. had almost no hippocampus left, where must his age-10 childhood memories have been living?",
          "Why were memories from just before surgery lost while much older childhood memories survived?",
        ],
        strategy: "Distinguish hippocampal consolidation from cortical permanent storage",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q15",
        question:
          "Which key critique highlights a **circularity problem** in **Craik & Lockhart's (1972) Levels of Processing** framework?",
        options: [
          "There is no independent objective measure of 'depth' — researchers often infer a task was 'deep' simply because participants remembered it better",
          "It treats Short-Term Memory as a single passive store with fixed rehearsal loops, ignoring the central executive and separate slave systems",
          "It assumes all memories are reconstructed through cultural folk-tale schemas, so researchers cannot score factual word lists objectively in labs",
          "It relies solely on single-case studies of epilepsy patients with hippocampal damage, preventing generalisation to healthy adult memory encoding",
        ],
        answerIndex: 0,
        explanation:
          "Critics (e.g. Baddeley, 1978; Eysenck, 1978) noted that **processing time** failed as an independent measure of depth (complex structural tasks can take longer than simple semantic ones yet still be poorly remembered), leaving 'depth' perilously circular: *Why is it remembered well? Deep processing. How do we know it was deep? It was remembered well!*",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "What does 'circular explanation' mean in science?",
          "How can you measure how 'deep' encoding was *without* just looking at the final recall score?",
        ],
        strategy: "Spot circularity in cognitive explanations",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q16",
        question:
          "In one of **Murdock's (1962)** laboratory conditions, participants listened to a **20-word list** presented at a standardised rate of **2 seconds per word**, immediately followed by **90 seconds** of free recall. What was the total duration of a single trial from the start of Word 1 to the end of free recall?",
        options: [
          "110 seconds",
          "130 seconds",
          "180 seconds",
          "150 seconds",
        ],
        answerIndex: 1,
        explanation:
          "Presentation of 20 words at 2 seconds each takes `20 × 2 = 40` seconds, plus `90` seconds of immediate free recall = `40 + 90 = 130` seconds. A common arithmetic error is adding `20 + 90 = 110` seconds (forgetting the 2-second-per-word presentation rate!).",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Calculate the word-presentation phase first: `20 words × 2 seconds per word`.",
          "Add the `90`-second free-recall period to your presentation total.",
        ],
        strategy: "Multiply rate × items before adding recall time",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q17",
        question:
          "Which theoretical criticism is most commonly directed at the **Central Executive** in **Baddeley & Hitch's Working Memory Model**?",
        options: [
          "It relies exclusively on acoustic coding and cannot process visual or spatial instructions",
          "It predicts that two simultaneous tasks using different modalities must always fail completely",
          "It assumes all short-term items transfer automatically into LTM via passive maintenance rehearsal",
          "It is vaguely specified and hard to measure directly, acting like an unexplained 'homunculus inside the head'",
        ],
        answerIndex: 3,
        explanation:
          "Critics argue that the **Central Executive** is **under-specified** and difficult to test directly — serving as a convenient label (*'a homunculus inside the head'*) whenever attentional control needs explaining. Unlike the phonological loop, the central executive is **modality-free**, not acoustic-only.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Why is the 'attentional boss' harder to pin down in an experiment than the phonological loop or sketchpad?",
          "Recall the classic Latin nickname critics give to an unexplained little controller inside the mind.",
        ],
        strategy: "Evaluate cognitive models for theoretical precision",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q18",
        question:
          "In **Bartlett's (1932)** *The War of the Ghosts* study, why did analysing participants' written recalls **qualitatively without blind inter-rater scoring** weaken the study's **internal validity**?",
        options: [
          "Bartlett knew his own schema hypothesis and may have subjectively interpreted recall changes to fit it, risking investigator bias",
          "Qualitative analysis forced participants to memorise meaningless consonant trigrams instead of realistic folk stories",
          "Without blind scoring, participants could not read the story twice at their normal reading speed during encoding",
          "Qualitative prose analysis prevented Bartlett from testing the same British participant across multiple retention delays",
        ],
        answerIndex: 0,
        explanation:
          "Because Bartlett personally scored the open-ended prose reproductions without blind independent raters, his expectations about cultural schemas could unconsciously colour which changes he labelled as assimilation or rationalisation (**investigator bias**), lowering **internal validity**. By contrast, using naturalistic stories actually *boosted* ecological validity.",
        difficulty: "challenge",
        guideRef: "reconstructive-schemas",
        hints: [
          "Who scored the stories, and did he already know what his theory predicted?",
          "Link subjective non-blind scoring to a specific research-methods bias.",
        ],
        strategy: "Connect non-blind qualitative coding to investigator bias",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q19",
        question:
          "In a replication of **McGeoch & McDonald (1931)**, four groups learn **List A (10 adjectives)**, then learn a different intervening **List B**, before recalling **List A**. Mean List A recall is **1.2** (synonyms), **2.8** (antonyms), **4.5** (unrelated adjectives), and **5.7** (3-digit numbers). What conclusion does this trend support?",
        options: [
          "Proactive interference is strongest when intervening tasks use dissimilar numerical material",
          "Trace decay increases linearly over time regardless of what participants study during the delay",
          "Retroactive interference intensifies as the semantic similarity between competing lists increases",
          "Short-Term Memory displacement erases all ten adjectives whenever numbers appear in List B",
        ],
        answerIndex: 2,
        explanation:
          "Participants are tested on **older List A** after learning **newer List B** (**retroactive interference**), and recall drops lowest (**1.2/10**) when List B consists of **synonyms** (highest semantic similarity) compared with dissimilar 3-digit numbers (**5.7/10**). A frequent error is labelling this *proactive* interference — always check that the **older** list is being tested!",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Check which list is being recalled at the end — the older List A — and which intervening condition caused the worst score.",
          "What changes systematically from synonyms → antonyms → unrelated words → 3-digit numbers?",
        ],
        strategy: "Read directional trends across similarity conditions",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m3-q20",
        question:
          "Beyond the `n = 1` sample size and pre-existing severe epilepsy, what **anatomical factor** in **Scoville & Milner's (1957) / Milner et al.'s (1968)** surgery on **H.M.** limits claiming that every deficit came **exclusively** from the hippocampus?",
        options: [
          "The neurosurgeon accidentally removed H.M.'s entire cerebellum alongside his occipital visual cortex",
          "The 8 cm bilateral medial temporal resection also removed parts of his amygdala and surrounding tissue",
          "No structural MRI or post-mortem examination was ever conducted to inspect H.M.'s brain lesions",
          "H.M. had surgery on only one hemisphere, leaving his other hippocampus completely untouched",
        ],
        answerIndex: 1,
        explanation:
          "H.M.'s experimental **bilateral medial temporal lobectomy** removed roughly **8 cm** of tissue including two-thirds of both **hippocampi** **and parts of the amygdala** plus adjacent cortex, so researchers could not isolate pure hippocampal damage in H.M. alone. (Structural MRI and post-mortem histology *were* later conducted to map this exact lesion!)",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Recall exactly what ~8 cm of tissue was removed in H.M.'s 1953 bilateral medial temporal lobectomy.",
          "Did the surgical lesion stop cleanly at the boundary of the hippocampus, or include neighbouring limbic regions?",
        ],
        strategy: "Check lesion specificity when evaluating clinical cases",
      },
    ],
  },
  {
    id: "memory-and-forgetting-m4",
    title: "MCQ Paper 4: Multi-Store, Working Memory & Processing",
    questions: [
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q01",
        question:
          "During a revision workshop, Maya converts her teacher's spoken explanation into a meaningful mental summary, retains that summary over three weeks, and accesses it during Friday's exam. Which sequence names these **three stages of memory** in exact order?",
        options: [
          "Storage → Encoding → Retrieval",
          "Encoding → Storage → Retrieval",
          "Retrieval → Storage → Encoding",
          "Encoding → Retrieval → Storage",
        ],
        answerIndex: 1,
        explanation:
          "Memory operates in three sequential stages: **encoding** (converting raw sensory input into a storable representation), **storage** (holding the representation over time), and **retrieval** (recovering stored traces for use). Students sometimes place storage before encoding, forgetting that raw input must be coded before it can be stored.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: ["Follow the timeline: first convert input, then keep it over three weeks, finally pull it out in the exam."],
        strategy: "Order the three core memory processes chronologically",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q02",
        question:
          "In **Murdock's (1962)** U-shaped serial position curve, why did words in the **middle** of the list show the lowest recall (~20–30%)?",
        options: [
          "Middle words were presented faster than early and late words to induce trace decay",
          "Participants unconsciously repressed middle words because they sounded acoustically unpleasant",
          "Middle words bypassed Short-Term Memory and were lost permanently from the sensory register",
          "STM was already full so middle words lacked rehearsal for LTM and were displaced by later words",
        ],
        answerIndex: 3,
        explanation:
          "The **middle asymptote (~20–30%)** happens for two combined reasons in the Multi-Store Model: by the time middle words arrive, **STM (`7 ± 2` slots)** is already full — so they receive too little **maintenance rehearsal** to enter **LTM** (unlike primacy words) — and subsequent incoming words **displace** them from STM (unlike recency words). Presentation speed was held strictly constant across the entire list!",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Compare middle words against *both* ends of the curve: why didn't they enter LTM, and why aren't they still in STM?",
          "Remember that Murdock kept word presentation speed strictly standardised at 1 or 2 seconds per word.",
        ],
        strategy: "Explain middle-list failure using both STM overflow and lack of LTM transfer",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q03",
        question:
          "**Baddeley (1966)** asked participants to recall word lists that were either **acoustically similar** (*man, cap, can, map*) or **semantically similar** (*big, huge, large, broad*) immediately (STM) or after a 20-minute delay (LTM). Which pattern supports the **Multi-Store Model's** coding distinction?",
        options: [
          "Acoustic similarity impaired immediate STM recall, whereas semantic similarity impaired delayed LTM recall",
          "Semantic similarity impaired immediate STM recall, whereas acoustic similarity impaired delayed LTM recall",
          "Both acoustic and semantic similarity equally disrupted immediate recall and delayed recall",
          "Neither similarity condition affected recall because both STM and LTM rely strictly on visual coding",
        ],
        answerIndex: 0,
        explanation:
          "**Baddeley (1966)** showed that because **STM** relies predominantly on **acoustic** coding, similar-sounding words caused confusion immediately; after a 20-minute delay (**LTM**), confusion shifted to **semantically similar** words (*big / huge*), proving LTM encodes primarily by **meaning**. Reversing acoustic (STM) and semantic (LTM) is one of the most common exam slips.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Match dominant coding to each store: STM = sound (acoustic), LTM = meaning (semantic).",
          "Confusion errors appear when items share the dominant code of the store currently being tested.",
        ],
        strategy: "Use confusion-error patterns to identify store coding",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q04",
        question:
          "People handle everyday banknotes and see their school crest hundreds of times, yet most draw its details inaccurately from memory. What limitation of **Atkinson & Shiffrin's (1968) Multi-Store Model** does this highlight?",
        options: [
          "The Sensory Register cannot encode visual colour or geometric shapes accurately",
          "Long-Term Memory capacity is too small to store more than seven everyday objects",
          "Passive repetition alone does not guarantee LTM transfer; MSM underplays deep semantic elaboration",
          "Attention moves visual information straight from the Sensory Register into procedural cerebellar memory",
        ],
        answerIndex: 2,
        explanation:
          "Atkinson & Shiffrin's MSM implies that sheer **maintenance rehearsal** (repeated exposure/repetition) transfers traces into LTM. Failing to remember a frequently seen banknote demonstrates that without active **semantic/elaborative processing** (**Craik & Lockhart, 1972**), passive repetition produces weak LTM traces.",
        difficulty: "challenge",
        guideRef: "processes-and-msm",
        hints: [
          "If repeating or seeing something hundreds of times always built strong LTM, everyone could draw a banknote perfectly.",
          "Which process does MSM overstate compared with Levels of Processing?",
        ],
        strategy: "Use everyday counter-examples to critique MSM rehearsal",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q05",
        question:
          "In **Peterson & Peterson's (1959)** classic experiment measuring STM **duration**, why did participants have to **count backwards in threes** from a 3-digit number immediately after hearing a consonant trigram (e.g. `K B R`)?",
        options: [
          "To convert visual letters into deep semantic sentences inside Long-Term Memory",
          "To prevent maintenance rehearsal so the unrefreshed duration of STM could be isolated",
          "To increase the capacity of Short-Term Memory beyond Miller's 7 ± 2 chunk limit",
          "To induce proactive interference from cultural schemas stored before the study",
        ],
        answerIndex: 1,
        explanation:
          "Counting backwards in threes occupied verbal attention and **prevented maintenance rehearsal**, allowing **Peterson & Peterson (1959)** to measure pure unrehearsed STM **duration** (**18–30 seconds** before traces decayed). Without blocking rehearsal, participants could keep a 3-letter trigram alive indefinitely!",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "What would a participant naturally do during an empty 18-second wait to remember `K B R`?",
          "Why must researchers block that habit to measure STM's true unrefreshed duration?",
        ],
        strategy: "Identify the control purpose of distractor tasks",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q06",
        question:
          "Noah hears his coach shout a 6-digit gate code and immediately echoes the digits silently in his head so he does not forget them before reaching the keypad. Inside the **phonological loop**, which sub-component holds the spoken digits initially, and which refreshes them?",
        options: [
          "Phonological store (inner ear) holds the speech sounds for 1–2 s; articulatory control process (inner voice) refreshes them",
          "Articulatory control process (inner voice) holds raw sounds passively; phonological store (inner ear) converts them to pictures",
          "Visual cache holds the spoken digits for 1–2 s; inner scribe rehearses their acoustic rhythm silently",
          "Central executive stores the 6 digits acoustically; episodic buffer prevents echoic decay for 30 seconds",
        ],
        answerIndex: 0,
        explanation:
          "Inside Baddeley's **phonological loop**, spoken speech enters the **phonological store** (*inner ear*, lasting 1–2 s), and the **articulatory control process** (*inner voice*) refreshes those acoustic traces via **sub-vocal rehearsal**. Students commonly swap the *inner ear* (passive sound store) and *inner voice* (active rehearsal loop).",
        difficulty: "warmup",
        guideRef: "working-memory-levels",
        hints: ["Match *hearing* the spoken code to the 'inner ear' and *silently repeating* it to the 'inner voice'."],
        strategy: "Separate phonological store from articulatory control process",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q07",
        question:
          "In **Baddeley & Hitch's Working Memory Model**, how is the storage capacity of the **phonological loop** defined?",
        options: [
          "Strictly 7 ± 2 unrelated words regardless of syllable length",
          "Potentially unlimited words provided they are read silently",
          "Exactly 3 to 4 visual objects and spatial movement routes",
          "Approximately 2 seconds' worth of spoken speech sounds",
        ],
        answerIndex: 3,
        explanation:
          "The **phonological loop** holds roughly **2 seconds** of spoken words (the span of sub-vocal articulation), explaining the **word-length effect**. By contrast, `7 ± 2` chunks is Miller's MSM STM rule, and `3–4 objects` is the capacity of the **visuo-spatial sketchpad**.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Recall why people remember more short 1-syllable words than long 5-syllable words.",
          "Is phonological loop capacity measured in objects, fixed chunks, or spoken seconds?",
        ],
        strategy: "Match exact capacity figures to each WMM component",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q08",
        question:
          "Which capacity estimate accurately describes the **visuo-spatial sketchpad** in **Baddeley's Working Memory Model**?",
        options: [
          "7 ± 2 acoustic items lasting 18 to 30 seconds",
          "Roughly 2 seconds of sub-vocally spoken speech",
          "Approximately 3 to 4 visual objects at one time",
          "Potentially unlimited visual images across a lifetime",
        ],
        answerIndex: 2,
        explanation:
          "The **visuo-spatial sketchpad** (comprising the visual cache and inner scribe) has a very limited visual-spatial capacity of approximately **3–4 objects**. Students often confuse this with the **phonological loop** (~2 s of speech) or Miller's general MSM capacity (`7 ± 2`).",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "The visuo-spatial sketchpad holds fewer items than Miller's `7 ± 2`.",
          "Check the Working Memory summary table: ~3–4 objects vs ~2 seconds of speech.",
        ],
        strategy: "Recall exact capacity limits across WMM slave systems",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q09",
        question:
          "A trainee pilot tries to track a moving radar blip on a cockpit screen while simultaneously picturing a mental 3D map of the runway layout from memory; her accuracy drops sharply on both tasks. Why does **Baddeley & Hitch's Working Memory Model** predict this breakdown?",
        options: [
          "Both tasks are processed in the phonological loop, causing severe articulatory suppression",
          "Tracking radar images requires the hippocampus, leaving no space in the cerebellum for navigation",
          "Radar tracking uses the sensory register while runway mapping stays inside semantic LTM",
          "Both tasks require visual and spatial processing, overloading the single limited visuo-spatial sketchpad",
        ],
        answerIndex: 3,
        explanation:
          "Tracking a moving blip on screen and imagining a 3D runway layout are **both visual-spatial tasks**, so they compete for the limited capacity (~3–4 objects) of the **visuo-spatial sketchpad**, causing **dual-task interference**. Dual-tasking only stays smooth when two tasks use *different* slave systems (one visual + one verbal).",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "Assign each of the pilot's two tasks to a Working Memory slave system.",
          "What happens whenever two concurrent tasks demand the *same* slave system?",
        ],
        strategy: "Predict interference when two tasks share the VSS",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q10",
        question:
          "In **Craik & Tulving (1975)**, why did target words receiving a **'Yes'** answer to a semantic sentence question (about **81%** recognition, versus about 49% for 'No') outperform target words receiving a **'No'** answer at the same semantic level?",
        options: [
          "'Yes' words were flashed on the tachistoscope for 2 full seconds instead of 200 milliseconds",
          "'Yes' target words integrated richly and meaningfully into the sentence context, creating a more elaborate trace",
          "Participants were warned in advance that 'Yes' words would appear on the final recognition sheet",
          "'No' words triggered Freudian repression that unconsciously blocked access to the phonological loop",
        ],
        answerIndex: 1,
        explanation:
          "When a target word fitted the sentence (**'Yes'**), it formed a **rich, integrated semantic association** with the context (e.g. *'The girl placed the **watch** on the table'*), producing about **81%** recognition (versus about 49% for 'No' words). Exposure duration remained strictly **200 ms** and the test stayed unexpected for every trial.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Compare mentally picturing *'The girl placed the watch on the table'* (Yes) versus *'The girl placed the cloud on the table'* (No).",
          "Which creates a richer, more cohesive elaborative link?",
        ],
        strategy: "Explain the congruity ('Yes' > 'No') effect in Craik & Tulving",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q11",
        question:
          "In **Craik & Tulving's (1975)** unexpected recognition test, participants had to identify the **60 target words** they had previously viewed from a test list of **180 words** in total. How many **unseen distractor words** were included in the recognition test?",
        options: [
          "60 distractor words",
          "90 distractor words",
          "120 distractor words",
          "240 distractor words",
        ],
        answerIndex: 2,
        explanation:
          "Out of **180 total words** on the recognition sheet, **60** were previously seen target words, leaving `180 − 60 = 120` unseen **distractor (foil) words** (a 2:1 ratio of distractors to targets). A quick slip is answering `60` (assuming half were targets) or `240` (adding instead of subtracting).",
        difficulty: "warmup",
        guideRef: "working-memory-levels",
        hints: ["Subtract the `60` previously seen target words from the `180` total words on the sheet."],
        strategy: "Subtract target items from total test items",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q12",
        question:
          "How does **Craik & Lockhart's (1972) Levels of Processing** approach fundamentally differ from **Atkinson & Shiffrin's (1968) Multi-Store Model**?",
        options: [
          "Levels of Processing explains memory durability by encoding depth along a continuum rather than separate structural storage boxes",
          "Levels of Processing argues that Short-Term Memory has four separate slave systems overseen by a central executive",
          "Levels of Processing claims memories are permanently stored inside the hippocampus rather than the neocortex",
          "Levels of Processing states that repeating a word aloud without understanding its meaning builds the strongest memory trace",
        ],
        answerIndex: 0,
        explanation:
          "Whereas **MSM** is a **structural** model of separate boxes (SR → STM → LTM) linked by rote **maintenance rehearsal**, **Levels of Processing** proposes a **processing continuum** where trace durability is a by-product of **depth of encoding** (structural → phonemic → semantic elaboration). Multi-component slave systems belong to **Working Memory**, not Levels of Processing.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "Contrast a *structural boxes* approach (MSM) with a *depth of processing* continuum (LoP).",
          "Be careful not to confuse Levels of Processing with Baddeley & Hitch's Working Memory Model.",
        ],
        strategy: "Contrast structural models vs processing models",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q13",
        question:
          "In **Brewer & Treyens (1981)**, roughly **30%** of participants who waited briefly inside a bookless office later falsely recalled seeing **books** on the shelves. Which **Bartlett** distortion best accounts for adding these non-existent books?",
        options: [
          "Levelling unfamiliar features out of the room",
          "Confabulation driven by a pre-existing office schema",
          "Retroactive interference from reading *The War of the Ghosts*",
          "Displacement from the iconic sensory register after 0.5 seconds",
        ],
        answerIndex: 1,
        explanation:
          "Because participants' pre-existing **'office schema'** strongly predicted that offices contain books, they unconsciously **confabulated** (invented) books to fill gaps in their fragmented memory of the room — without intending to lie. **Levelling** removes details rather than adding plausible new ones.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Were the books omitted (shortening the memory) or unconsciously *added* to match expectations?",
          "Name Bartlett's exact term for honestly inventing schema-consistent gap-fillers.",
        ],
        strategy: "Distinguish adding (confabulation) from omitting (levelling)",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q14",
        question:
          "From an evolutionary and cognitive standpoint, why do **schemas** remain highly **adaptive** despite causing occasional false-memory errors?",
        options: [
          "Schemas permanently lock every sensory pixel into the hippocampus with zero loss of detail",
          "Schemas eliminate proactive and retroactive interference across all Long-Term Memory stores",
          "Schemas guarantee that eyewitnesses always report crime scenes with 100% photographic accuracy",
          "Storing compressed gist plus schemas enables fast comprehension and prediction without overwhelming neural storage",
        ],
        answerIndex: 3,
        explanation:
          "Recording every raw sensory detail of waking life would overwhelm neural storage and slow real-time decisions. Storing **compressed fragments** rebuilt via **schemas** lets the brain interpret familiar scenes rapidly and automatically — the trade-off is occasional reconstructive distortion (such as confabulation in eyewitnesses).",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Ask: what would happen to processing speed and storage if the brain recorded every single pixel like a raw video file?",
          "Weigh cognitive efficiency against occasional inaccuracy.",
        ],
        strategy: "Identify the cognitive trade-off of schema processing",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q15",
        question:
          "Which Short-Term Memory forgetting mechanism was specifically demonstrated by **Waugh & Norman's (1965)** probe-digit study?",
        options: [
          "Displacement, because forgetting depended on the number of new digits arriving after the target",
          "State-dependent retrieval failure, because participants forgot digits when their mood changed",
          "Motivated repression, because certain digits triggered unconscious ego anxiety",
          "Schema assimilation, because unfamiliar digits were converted into British cultural symbols",
        ],
        answerIndex: 0,
        explanation:
          "**Waugh & Norman (1965)** presented 16-digit lists at fast or slow speeds and showed that forgetting depended on how many **intervening digits** followed the target — proving **displacement** from limited-capacity STM (`7 ± 2` slots) rather than mere elapsed time alone.",
        difficulty: "warmup",
        guideRef: "explanations-forgetting",
        hints: ["Think about what pushes older digits out of a full 7 ± 2 STM buffer when new digits stream in."],
        strategy: "Match named studies to forgetting mechanisms",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q16",
        question:
          "Applying **interference theory** and **McGeoch & McDonald (1931)**, which evening revision schedule will minimise **retroactive interference**?",
        options: [
          "Revising Spanish irregular verbs followed immediately by Italian irregular verbs",
          "Revising Psychology memory models followed immediately by synonyms for memory terms",
          "Revising French vocabulary followed immediately by dissimilar Physics circuit calculations",
          "Revising two different chapters of German grammar back-to-back without any break",
        ],
        answerIndex: 2,
        explanation:
          "**Interference** peaks when two consecutive sets of material are **semantically similar** (**McGeoch & McDonald, 1931**). Pairing **dissimilar** subjects (French vocabulary + Physics circuit calculations) reduces competing LTM associations far better than studying two closely related languages back-to-back.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Remember what made retroactive interference worst in McGeoch & McDonald (1931): high similarity!",
          "Choose the subject pairing with the lowest overlap in meaning and vocabulary.",
        ],
        strategy: "Apply the similarity rule of interference to study design",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q17",
        question:
          "You walk downstairs to the kitchen, completely forget why you went there, walk back upstairs to your desk, and instantly remember you wanted a glass of water. How does **Tulving's Encoding Specificity Principle** explain this sudden recovery?",
        options: [
          "The trace was available in LTM all along; returning to your desk restored matching external context cues for retrieval",
          "Walking upstairs gave your hippocampus extra oxygen, rebuilding a trace that had permanently decayed",
          "Leaving the kitchen removed displacement from your 7 ± 2 Long-Term Memory buffer",
          "Returning to your desk triggered Freudian suppression to unlock a traumatic unconscious memory",
        ],
        answerIndex: 0,
        explanation:
          "Under **Tulving's Encoding Specificity Principle**, memories are retrieved most effectively when **cues present at encoding** (your desk environment) are reinstated at retrieval. Instant recall back at your desk proves the trace was **available** in LTM rather than permanently decayed, and merely **inaccessible** in the kitchen (**context-dependent retrieval**).",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "If the memory had physically decayed away, could walking back into your bedroom restore it instantly?",
          "Identify what matched between the moment you had the thought and the moment you walked back to your desk.",
        ],
        strategy: "Apply Encoding Specificity to everyday doorway forgetting",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q18",
        question:
          "Which pairing accurately gives one **episodic (declarative)** memory and one **procedural (implicit)** memory?",
        options: [
          "Knowing Paris is the capital of France (episodic); remembering your 16th birthday dinner (procedural)",
          "Riding a bicycle without wobbling (episodic); recalling the definition of the hippocampus (procedural)",
          "Tying your shoelaces automatically (episodic); mirror-drawing a star smoothly (procedural)",
          "Remembering your first day of Year 11 (episodic); riding a bicycle smoothly without conscious rules (procedural)",
        ],
        answerIndex: 3,
        explanation:
          "**Episodic memory** stores personally experienced life events tied to a time and place (first day of Year 11, consolidated via the **hippocampus**), whereas **procedural memory** stores implicit motor skills (riding a bicycle, stored via the **cerebellum and basal ganglia**). Capital-city facts like Paris are **semantic** declarative memory, not episodic.",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: ["Match *episode* = personal life event, *semantic* = general fact, and *procedure* = motor skill."],
        strategy: "Classify LTM examples into episodic, semantic, and procedural",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q19",
        question:
          "In 1953, why did neurosurgeon William Scoville perform an experimental **bilateral medial temporal lobectomy** on 27-year-old **Henry Molaison (H.M.)**?",
        options: [
          "To test Atkinson & Shiffrin's Multi-Store Model experimentally in a clinical hospital",
          "As a medical intervention to relieve severe, incapacitating epileptic seizures",
          "To cure H.M.'s pre-existing childhood retrograde amnesia after a cycling crash",
          "To remove a benign tumour compressing his cerebellum and prefrontal cortex",
        ],
        answerIndex: 1,
        explanation:
          "H.M.'s surgery was a last-resort **clinical treatment** aimed at stopping his severe, life-disrupting **epileptic seizures** — it was never performed as a psychology experiment! This is also why studying H.M. as a natural/clinical case study was ethical, whereas deliberately lesioning a healthy participant would breach **protection from harm**.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Remember that psychologists would never remove healthy brain tissue just to run a memory study.",
          "Which neurological condition caused H.M.'s incapacitating blackouts before age 27?",
        ],
        strategy: "Recall clinical background of compulsory case study H.M.",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m4-q20",
        question:
          "In cognitive neuropsychology, why is a **dissociation** (where brain injury destroys Ability X while leaving Ability Y completely normal — such as H.M. losing declarative LTM while keeping procedural LTM) regarded as gold-standard evidence?",
        options: [
          "It guarantees that a single clinical case study has high population generalisability across all healthy adults",
          "It proves that every cognitive task uses the exact same single unitary storage area of the brain",
          "It provides biological proof that Ability X and Ability Y rely on separate underlying neural systems",
          "It eliminates the need for standardised quantitative testing or neuroimaging verification",
        ],
        answerIndex: 2,
        explanation:
          "If a single unified system handled both X and Y, damaging that region would impair both together; seeing X destroyed while Y stays intact demonstrates biologically that **X and Y rely on independent neural systems**. A common misconception is thinking a strong dissociation automatically fixes the `n = 1` generalisability limit — it still requires corroborating cases and neuroimaging.",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Think: if two abilities depended on the *same* single brain box, what would happen to both when that box is damaged?",
          "Distinguish theoretical evidence for separate systems from sample generalisability.",
        ],
        strategy: "Explain neuropsychological dissociation logic",
      },
    ],
  },
  {
    id: "memory-and-forgetting-m5",
    title: "MCQ Paper 5: Schemas, Forgetting & Eyewitness Cases",
    questions: [
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q01",
        question:
          "In **Bartlett's (1932)** *The War of the Ghosts* study, what typically happened to unfamiliar supernatural details — such as ghosts fighting and *'something black came out of his mouth'* — across repeated recalls?",
        options: [
          "Participants recalled the exact wording verbatim because unusual details are immune to decay",
          "Participants exaggerated the ghosts into the main theme using semantic elaboration",
          "Participants either omitted them (levelling) or rationalised them into ordinary physical wounds (assimilation)",
          "Participants transferred them into procedural motor memory after fifteen minutes",
        ],
        answerIndex: 2,
        explanation:
          "Because supernatural events clashed with Edwardian British cultural schemas, participants typically dropped them (**levelling**) or transformed them into familiar battle injuries (**assimilation / rationalisation**). Students often guess that bizarre details are always remembered word-for-word, which contradicts Bartlett's actual findings.",
        difficulty: "warmup",
        guideRef: "reconstructive-schemas",
        hints: ["Ask how British students made an unfamiliar ghost story feel shorter and more logical."],
        strategy: "Recall War of the Ghosts supernatural findings",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q02",
        question:
          "Which sample and encoding procedure accurately describe **Bartlett's (1932)** *The War of the Ghosts* study?",
        options: [
          "20 British university participants read a Native American folk tale twice at their normal reading speed",
          "103 psychology students listened to 10–40 unrelated words at 1–2 seconds per word for 90-second free recall",
          "24 university students viewed 60 words flashed for 200 ms each on a tachistoscope with Yes/No questions",
          "A single clinical epilepsy patient completed longitudinal mirror-drawing and digit-span tests over 50 years",
        ],
        answerIndex: 0,
        explanation:
          "**Bartlett (1932)** tested **20 British university participants** who read the Native American folk tale **twice** at their normal speed before serial or repeated reproduction. The distractors describe the exact samples and procedures of **Murdock (1962)**, **Craik & Tulving (1975)**, and **Milner et al. (1968)** — a classic exam mix-up!",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Separate the four compulsory named studies by their sample sizes (`20`, `103`, `24`, `1`).",
          "How many times did Bartlett's participants read the folk tale?",
        ],
        strategy: "Keep compulsory study samples and procedures distinct",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q03",
        question:
          "In **Loftus & Palmer's (1974)** car-crash eyewitness experiment, changing the verb in the speed question from *'contacted'* to *'smashed'* raised mean speed estimates from **31.8 mph** to **40.8 mph**. By how many **miles per hour** did the leading verb increase mean speed estimates?",
        options: [
          "7.0 mph",
          "11.0 mph",
          "8.2 mph",
          "9.0 mph",
        ],
        answerIndex: 3,
        explanation:
          "Difference = `40.8 − 31.8 = 9.0` mph (while also doubling false recall of broken glass via reconstructive schema integration). Be careful with decimal subtraction: `.8 − .8 = 0` and `40 − 31 = 9` (a quick rush error gives `8.2` or `11.0`).",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Notice that both speed means end in `.8`.",
          "Subtract `31.8` from `40.8` carefully.",
        ],
        strategy: "Check decimal alignment when calculating study differences",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q04",
        question:
          "Two bystanders witness a quick bag-snatching outside a train station and chat excitedly with each other for ten minutes before police arrive. Using **reconstructive memory**, why can conferring make their accounts **agree more closely** while becoming **less accurate**?",
        options: [
          "Talking aloud causes articulatory suppression that erases every trace from Long-Term Memory",
          "Post-event suggestions and shared crime schemas merge into fragmented traces via confabulation and assimilation",
          "Discussing the event moves memories from the neocortex backwards into the 0.5-second iconic sensory register",
          "Conferring induces retrograde amnesia so neither witness can recall anything from before the robbery",
        ],
        answerIndex: 1,
        explanation:
          "Because memory is **reconstructive**, hearing another witness's guesses supplies **post-event information** that blends seamlessly with shared crime **schemas**, causing honest **confabulation** and **assimilation**. Both witnesses can therefore become mutually *more confident* and aligned on the *exact same false details*!",
        difficulty: "challenge",
        guideRef: "reconstructive-schemas",
        hints: [
          "Remember that witnesses store fragments and rebuild details using schemas plus post-event cues.",
          "Can two witnesses both genuinely believe an invented detail after discussing it together?",
        ],
        strategy: "Apply reconstructive schemas to co-witness discussion",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q05",
        question:
          "A student reads a medieval chronicle mentioning *'wooden trenchers of venison'* and a brief warning shout before a tournament. Two weeks later she recalls *'ceramic plates of beef steak'* and elaborates extensively on the *'deafening battle cry that echoed across the arena'*. Which pair of **Bartlett's** distortions is illustrated?",
        options: [
          "Levelling (plates of beef) and trace decay (battle cry)",
          "Confabulation (plates of beef) and displacement (battle cry)",
          "Assimilation (plates of beef) and sharpening (battle cry)",
          "Sharpening (plates of beef) and levelling (battle cry)",
        ],
        answerIndex: 2,
        explanation:
          "Turning unfamiliar *'wooden trenchers of venison'* into modern *'ceramic plates of beef steak'* is **assimilation** (adapting details to fit familiar cultural schemas), whereas exaggerating and elaborating the dramatic shout is **sharpening**. Students frequently confuse **sharpening** (exaggerating an existing detail) with **levelling** (dropping details altogether).",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Replacing an unfamiliar old object with a familiar modern equivalent matches which distortion?",
          "Exaggerating one dramatic detail so it stands out prominently matches which distortion?",
        ],
        strategy: "Distinguish assimilation from sharpening in prose recalls",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q06",
        question:
          "According to **trace decay theory**, what causes an unrehearsed memory in the Sensory Register or Short-Term Memory to disappear?",
        options: [
          "Competing semantically similar lists stored later in Long-Term Memory overwrite it",
          "External context cues present during encoding are absent at the time of retrieval",
          "An unconscious ego defence pushes the trace down to prevent emotional anxiety",
          "The physical neurochemical trace (engram) fades spontaneously simply as time passes without rehearsal",
        ],
        answerIndex: 3,
        explanation:
          "**Trace decay** explains forgetting as the spontaneous fading of the physical/neurochemical memory trace (**engram**) purely through the **passage of time** without rehearsal (e.g. **Peterson & Peterson, 1959**). Competing similar memories describe **interference**, and missing cues describe **retrieval failure**.",
        difficulty: "warmup",
        guideRef: "explanations-forgetting",
        hints: ["Focus on the key word *decay* — what happens to an unrefreshed physical trace (engram) purely over time?"],
        strategy: "Anchor trace decay to time and engram fading",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q07",
        question:
          "Why did **Baddeley & Hitch's (1977)** field study of amateur rugby players recalling the names of opposing teams played earlier in the season challenge **trace decay** in Long-Term Memory?",
        options: [
          "Forgetting depended on how many intervening games were played, not on how many weeks had elapsed",
          "Players recalled teams from six months earlier with 100% accuracy regardless of injury or games played",
          "Injured players who missed matches forgot earlier teams faster than players who competed every week",
          "Players only remembered opponents when tested on the exact same muddy rugby pitch where they played",
        ],
        answerIndex: 0,
        explanation:
          "Injuries naturally separated **time elapsed** from **number of intervening games**: players recalled a match from the *same number of weeks ago* much better if they played **few** games afterwards than if they played **many** similar matches — proving **retroactive interference**, not pure time-based **trace decay**, drove LTM forgetting!",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "What two variables normally rise together over a sports season that injuries split apart?",
          "Did elapsed weeks or intervening matches predict how badly players forgot earlier teams?",
        ],
        strategy: "Separate elapsed time (decay) from intervening events (RI)",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q08",
        question:
          "Which classic study provided experimental evidence for **state-dependent retrieval failure** by testing participants who learned and recalled words while either drowsy (on antihistamines) or alert?",
        options: [
          "Godden & Baddeley (1975)",
          "Carter & Cassaday (1998)",
          "McGeoch & McDonald (1931)",
          "Waugh & Norman (1965)",
        ],
        answerIndex: 1,
        explanation:
          "**Carter & Cassaday (1998)** showed that recall was significantly higher when participants' **internal physiological state** (antihistamine drowsiness vs normal alertness) matched between encoding and testing (**state-dependent forgetting**). A common trap is picking **Godden & Baddeley (1975)**, whose scuba divers tested **external context** (land vs underwater), not internal state!",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Distinguish external environment (divers on land/water) from internal drug state (antihistamines).",
          "Which late-1990s study tested antihistamine drowsiness?",
        ],
        strategy: "Match researcher names to context vs state studies",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q09",
        question:
          "On Monday Ben gets a new locker code `48-12-30` to replace his old Year 10 code `19-07-55`. On Tuesday he accidentally dials `19-07-55` on his new locker; by Friday, after using `48-12-30` all week, he tries to tell his sister his old Year 10 code and cannot remember `19-07-55`. Which sequence of interference occurred from Tuesday to Friday?",
        options: [
          "Proactive interference on Tuesday, followed by retroactive interference on Friday",
          "Retroactive interference on Tuesday, followed by proactive interference on Friday",
          "Proactive interference on both Tuesday and Friday because both codes contain six digits",
          "STM displacement on Tuesday, followed by context-dependent decay on Friday",
        ],
        answerIndex: 0,
        explanation:
          "On Tuesday, his **old** code (`19-07-55`) disrupted recall of his **new** code (`48-12-30`) — **proactive interference** (**P**roactive = **O**ld blocks new). By Friday, his **new** code (`48-12-30`) worked backwards to block recall of his **old** code (`19-07-55`) — **retroactive interference** (**R**etroactive = **N**ew blocks old).",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "Check *which* code failed on Tuesday (new code) versus *which* code failed on Friday (old code).",
          "Apply 'Proactive = Old blocks new; Retroactive = New blocks old' separately to Tuesday and to Friday.",
        ],
        strategy: "Trace interference direction separately at each test point",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q10",
        question:
          "In **Williams (1994)**, a proportion of adults with documented childhood hospital trauma records did not report the traumatic event years later. Why does this clinical finding still fall short of conclusively proving **Freudian repression**?",
        options: [
          "Hospital records only measure acoustic Short-Term Memory and cannot track Long-Term Memory events",
          "Freud's theory predicts that traumatic events are always remembered more vividly than neutral events",
          "Unreported trauma could stem from ordinary encoding failure, childhood amnesia, or reluctance to disclose rather than unconscious repression",
          "Williams (1994) used laboratory word lists with 200 ms exposure times, giving the study low ecological validity",
        ],
        answerIndex: 2,
        explanation:
          "Even when hospital records confirm an event occurred, simply **not reporting** it years later cannot prove an active **unconscious ego defence (repression)** was responsible — ordinary **childhood amnesia**, weak encoding, retrieval failure, or embarrassment/unwillingness to discuss trauma with an interviewer are equally plausible, illustrating repression's **low falsifiability**.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "List alternative, non-Freudian reasons why an adult might not report a documented early childhood injury.",
          "Connect this ambiguity to the scientific limitation of *low falsifiability*.",
        ],
        strategy: "Identify alternative explanations when evaluating repression",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q11",
        question:
          "In a replication of **Godden & Baddeley (1975)**, scuba divers learn **40 words** on dry land. Divers tested on **dry land** recall a mean of **20 words**, whereas divers tested **underwater** recall a mean of **12 words**. What **percentage drop** in recall occurred when context was mismatched?",
        options: [
          "20% drop",
          "40% drop",
          "60% drop",
          "8% drop",
        ],
        answerIndex: 1,
        explanation:
          "Recall dropped by `20 − 12 = 8` words relative to the matched baseline of `20` words: `(8 ÷ 20) × 100 = 40%` drop (matching Godden & Baddeley's ~40% context-dependency finding!). Common traps are dividing `8` by the list total `40` (`20%`) or giving the raw word drop (`8`) instead of the percentage drop.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Find the drop in words first: `20 − 12 = 8` words.",
          "Divide the drop (`8`) by the matched-context baseline (`20`), then multiply by `100`.",
        ],
        strategy: "Divide change by the baseline condition for percentage drop",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q12",
        question:
          "Both **displacement** and **retroactive interference** involve newer information impairing recall of older information. What is the **crucial theoretical difference** between them?",
        options: [
          "Displacement happens only in unlimited Long-Term Memory, whereas retroactive interference happens only in the Sensory Register",
          "Displacement affects only emotionally traumatic events, whereas retroactive interference affects only motor skills",
          "Displacement can be cured by matching external rooms, whereas retroactive interference vanishes after 2 seconds",
          "Displacement occurs strictly in limited-capacity STM (7 ± 2 slots), whereas retroactive interference operates in unlimited LTM and peaks with high similarity",
        ],
        answerIndex: 3,
        explanation:
          "**Displacement** occurs exclusively inside fixed-slot **STM (`7 ± 2` chunks)**, where any new incoming items push older unrehearsed items out regardless of meaning. **Retroactive interference** operates in unlimited **LTM** and depends strongly on **semantic similarity** between the competing memories (**McGeoch & McDonald, 1931**).",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "Check *which memory store* each mechanism applies to (limited STM vs unlimited LTM).",
          "Does similarity of meaning matter more in displacement or in retroactive interference?",
        ],
        strategy: "Contrast overlapping forgetting mechanisms by store and similarity",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q13",
        question:
          "Which procedural detail accurately reflects **Murdock's (1962)** laboratory investigation of the serial position effect?",
        options: [
          "Lists of 60 target words flashed for 200 ms each followed by a 180-word recognition sheet",
          "A single 330-word Native American story recalled after 15 minutes, weeks, months, and years",
          "Lists of 10 to 40 unrelated English words presented at 1 or 2 seconds per word, followed by 90 seconds of free recall",
          "Lists of 3-letter consonant trigrams followed immediately by 18 seconds of counting backwards in threes",
        ],
        answerIndex: 2,
        explanation:
          "**Murdock (1962)** presented **103 psychology students** with word lists ranging from **10 to 40 unrelated common English words** at **1 or 2 seconds per word**, followed immediately by **90 seconds** of free recall in any order. Mixing up Murdock's procedure with **Craik & Tulving (1975)** or **Peterson & Peterson (1959)** loses easy AO1 marks.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Recall Murdock's list lengths (10–40 words), presentation pacing, and immediate recall window.",
          "Eliminate the procedures belonging to Craik & Tulving, Bartlett, and Peterson & Peterson.",
        ],
        strategy: "Memorise exact procedural parameters of compulsory studies",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q14",
        question:
          "Across **Murdock's (1962)** U-shaped serial position curve, which approximate recall rates match the **primacy**, **middle asymptote**, and **recency** regions respectively?",
        options: [
          "Primacy ~70%+ · Middle ~20–30% · Recency ~80%+",
          "Primacy ~20–30% · Middle ~80%+ · Recency ~70%+",
          "Primacy ~15% · Middle ~48% · Recency ~81%",
          "Primacy ~96% · Middle ~90% · Recency ~15%",
        ],
        answerIndex: 0,
        explanation:
          "Murdock's classic U-curve shows high recall at the start (**primacy ~70%+**, rehearsed into LTM), a deep trough in the middle (**~20–30%**, STM full and later displaced), and even higher recall at the very end (**recency ~80%+**, still sitting in STM). Watch out for the **15% / 48% / 81%** distractor — those exact figures belong to **Craik & Tulving (1975)**!",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Visualise a U-shape: high on the left, low in the middle, highest on the far right.",
          "Do not confuse Murdock's U-curve percentages with Craik & Tulving's 15% / 48% / 81% staircase!",
        ],
        strategy: "Match exact benchmark percentages to the right study",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q15",
        question:
          "During a noisy school chess tournament, Kai ignores spectators whispering nearby, shifts strategy from defence to attack, and directs his mental imagery to plan three moves ahead. Which component of **Working Memory** coordinates these attentional controls?",
        options: [
          "Phonological store",
          "Visual cache",
          "Articulatory control process",
          "Central executive",
        ],
        answerIndex: 3,
        explanation:
          "Directing focus, **inhibiting distractions** (ignoring whispers), **switching tasks/strategies**, and **allocating work** to slave systems (the sketchpad for chess moves) are the core supervisory roles of the **Central Executive**. Students sometimes pick the **visual cache** because chess is visual, overlooking that the question asks about *inhibiting distractions and switching strategies*.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Focus on the three actions: ignoring distractions, switching strategy, and allocating tasks.",
          "Which Working Memory component acts as the attentional supervisor with minimal storage of its own?",
        ],
        strategy: "Spot executive control verbs (inhibit, switch, allocate)",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q16",
        question:
          "When Lena reads a **silent printed** list of 8 vocabulary terms, why does listening to a loud lyrical pop song nearby still severely disrupt her immediate recall?",
        options: [
          "The visual cache converts song lyrics into colour blocks that overwrite printed letters",
          "The articulatory control process converts printed text into speech code, clashing with spoken lyrics in the phonological loop",
          "Printed words bypass Working Memory entirely and decay in the echoic sensory register after 0.5 seconds",
          "Pop music damages the hippocampus temporarily, inducing mild anterograde declarative amnesia",
        ],
        answerIndex: 1,
        explanation:
          "Even though printed words enter visually, the **articulatory control process** (*inner voice*) converts written text into **acoustic/speech code** so it can be held in the **phonological loop**; spoken song lyrics enter the same **phonological store**, causing severe **dual-task verbal interference**. A common misconception is assuming silent reading stays purely inside the visuo-spatial sketchpad.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "How does silent written text enter the phonological loop in Baddeley's model?",
          "Once written words are converted into inner speech, what clashes with them?",
        ],
        strategy: "Trace written-text conversion through the articulatory loop",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q17",
        question:
          "Besides consolidating new declarative (episodic and semantic) memories into neocortical LTM, which additional cognitive function is strongly localised to the **hippocampus**?",
        options: [
          "Procedural motor conditioning such as mirror-drawing",
          "Emotional fear conditioning and threat tagging",
          "Sub-vocal acoustic rehearsal of spoken speech",
          "Spatial navigation and mental mapping of environments",
        ],
        answerIndex: 3,
        explanation:
          "The **hippocampus** (medial temporal lobe) supports both **declarative LTM consolidation** and **spatial navigation**. By contrast, procedural motor skills rely on the **cerebellum/basal ganglia**, fear conditioning relies on the **amygdala**, and sub-vocal rehearsal belongs to the **phonological loop**.",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: ["Check the brain-structure table for the second role listed alongside declarative consolidation in the hippocampus."],
        strategy: "Recall dual functions of the hippocampus",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q18",
        question:
          "A patient suffers rare selective bilateral damage to the **amygdala**, while her hippocampus, cerebellum, and prefrontal cortex remain intact. How will her memory performance most noticeably differ from healthy adults?",
        options: [
          "She will lose all ability to ride a bicycle or learn smooth mirror-drawing coordination",
          "She will be completely unable to consolidate any neutral episodic facts from today",
          "She will lose emotional fear conditioning and no longer remember emotional events better than neutral ones",
          "She will suffer total retrograde amnesia erasing every childhood memory from before age ten",
        ],
        answerIndex: 2,
        explanation:
          "The **amygdala** attaches **emotional significance** and **fear conditioning** to memories and boosts hippocampal consolidation of emotional events. When the amygdala is selectively damaged, the patient loses fear conditioning and the normal **memory boost for emotional over neutral events**, while neutral hippocampal consolidation and cerebellar motor skills remain intact.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Recall what the amygdala adds on top of ordinary hippocampal memory consolidation.",
          "Eliminate deficits belonging to the hippocampus (neutral facts) or cerebellum (cycling).",
        ],
        strategy: "Predict lesion symptoms from exact brain-structure function",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q19",
        question:
          "Why is **retrograde amnesia** following hippocampal injury typically **temporally graded** — wiping out the months or years immediately preceding injury while sparing distant childhood memories?",
        options: [
          "Recent pre-injury traces were still undergoing hippocampal consolidation, whereas distant childhood memories were already stored in the neocortex",
          "Childhood memories are stored as procedural motor skills inside the cerebellum, whereas recent memories stay in the Sensory Register",
          "Trauma triggers retroactive displacement that removes only the newest seven items stored in Long-Term Memory",
          "The amygdala protects all events occurring before age twelve from any form of neurological injury",
        ],
        answerIndex: 0,
        explanation:
          "**Consolidation** into distributed **neocortical LTM** unfolds gradually over time. Thus, when the hippocampus is damaged (as in **H.M.**, who lost roughly the **1–2 years** before surgery; later testing suggested up to ~11 years), recently acquired pre-injury memories not yet fully transferred to the neocortex are lost, while older consolidated childhood traces survive.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Remember: the hippocampus *consolidates* memories gradually into the neocortex rather than holding them forever.",
          "Which memories have already finished transferring into the neocortex — last year's or age-8 childhood memories?",
        ],
        strategy: "Use gradual cortical consolidation to explain temporal grading",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m5-q20",
        question:
          "Following his 1953 bilateral hippocampal surgery, patient **H.M.'s IQ score rose from 104 to 118** as his severe seizures declined (**Milner et al., 1968**). Why was this finding theoretically vital?",
        options: [
          "It proved that removing the hippocampus permanently increases general intellectual reasoning in all healthy adults",
          "It demonstrated that H.M.'s profound anterograde amnesia was a specific memory consolidation deficit rather than general intellectual decline",
          "It confirmed that standard IQ tests measure procedural cerebellar learning rather than semantic reasoning",
          "It showed that H.M. had regained the ability to consolidate new episodic memories during cognitive interviews",
        ],
        answerIndex: 1,
        explanation:
          "If H.M.'s IQ had plummeted after surgery, critics could argue his forgetting merely reflected widespread dementia or general intellectual impairment. His **above-average IQ (118)** alongside intact undistracted STM proved his deficit was a **selective hippocampal declarative consolidation failure**, not global cognitive loss.",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "What confounding explanation for poor memory test scores did H.M.'s preserved IQ (`104 → 118`) rule out?",
          "Did removing the hippocampus cause global intellectual loss, or a *specific* memory impairment?",
        ],
        strategy: "Explain why control measures (IQ) strengthen clinical dissociations",
      },
    ],
  },
  {
    id: "memory-and-forgetting-m6",
    title: "MCQ Paper 6: Neuropsychology, Research Design & Exam Synthesis",
    questions: [
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q01",
        question:
          "A teacher tests the same Psychology definitions in three formats: an open essay with no prompts (**free recall**), fill-in-the-blank sentences with first-letter hints (**cued recall**), and a 4-choice quiz (**recognition**). Why do students typically score highest on the **recognition** format?",
        options: [
          "Recognition displays the exact target alongside distractors, providing the strongest retrieval cues to access LTM traces",
          "Recognition relies exclusively on the Sensory Register, avoiding any need to access Long-Term Memory",
          "Recognition converts shallow structural memory traces into cerebellar procedural habits during the quiz",
          "Recognition bypasses retrieval altogether because multiple-choice answers stay inside 2-second echoic memory",
        ],
        answerIndex: 0,
        explanation:
          "Among the three retrieval modes (**free recall**, **cued recall**, **recognition**), **recognition** supplies the actual target item among distractors, offering maximal retrieval cues to unlock stored LTM traces that might be *available* yet temporarily *inaccessible* during unprompted free recall.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Compare how many retrieval cues you receive in an empty essay box versus a printed 4-option list.",
          "Connect retrieval strength to **accessibility** of stored LTM traces.",
        ],
        strategy: "Rank retrieval formats by cue support",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q02",
        question:
          "In **Murdock's (1962)** serial position experiments, some word lists were presented at **2 seconds per word** instead of **1 second per word**. According to **Atkinson & Shiffrin's Multi-Store Model**, how should slowing presentation speed affect the serial position curve during immediate free recall?",
        options: [
          "The recency effect disappears completely while middle words rise to 95% accuracy",
          "Both primacy and recency drop sharply because slower reading triggers rapid trace decay in LTM",
          "The primacy effect strengthens because early words receive extra rehearsal into LTM, while recency stays similar",
          "The primacy effect vanishes while the recency effect expands to hold all 20 words in STM",
        ],
        answerIndex: 2,
        explanation:
          "Doubling the time per word gives early items extra **maintenance rehearsal** before STM fills up, boosting transfer into **LTM** and elevating the **primacy effect**. Meanwhile, **recency** depends on STM's fixed `7 ± 2` slot capacity at immediate recall, so slowing presentation leaves the recency peak largely unchanged (later confirmed by **Glanzer & Cunitz, 1966**).",
        difficulty: "challenge",
        guideRef: "processes-and-msm",
        hints: [
          "Which part of the U-curve depends on how much rehearsal time early words get for transfer into LTM?",
          "Does slowing down presentation expand STM's `7 ± 2` item limit for the final words?",
        ],
        strategy: "Predict how presentation speed shifts primacy vs recency",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q03",
        question:
          "Both **Murdock (1962)** (**103 psychology students**) and **Craik & Tulving (1975)** (**24 university students**) recruited undergraduate volunteers. What methodological limitation does this shared sampling choice introduce?",
        options: [
          "Low internal validity because undergraduate students cannot follow standardised timing instructions",
          "Limited population generalisability because young educated students experienced in verbal memorisation may not represent all age groups",
          "Breach of ethical protection from harm because listening to English word lists causes severe emotional trauma",
          "Low reliability because university laboratories cannot record objective quantitative recall scores",
        ],
        answerIndex: 1,
        explanation:
          "University student samples are typically young, academically trained, and practised at verbal memorisation, limiting **population generalisability** to children, older adults, or non-student populations. A classic CIE 0266 exam mistake is claiming laboratory word-list studies are *'unethical'* — mundane word lists pose no psychological harm!",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Focus on *who* was in both samples (young psychology/university undergraduates).",
          "Beware the common trap of calling ordinary word-list experiments unethical.",
        ],
        strategy: "Evaluate student samples using population generalisability",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q04",
        question:
          "Elena memorises `'hippocampus = declarative consolidation'` by chanting the phrase aloud ten times without picturing anything; Marcus memorises it by imagining patient H.M. riding a hippo across a bridge carrying a diary of episodic events. Which pair of processes distinguishes Elena's strategy from Marcus's strategy?",
        options: [
          "Structural processing (Elena) versus phonemic rhyme processing (Marcus)",
          "Elaborative rehearsal (Elena) versus passive maintenance rehearsal (Marcus)",
          "Schema levelling (Elena) versus cue-dependent suppression (Marcus)",
          "Maintenance rehearsal (Elena) versus semantic elaborative rehearsal (Marcus)",
        ],
        answerIndex: 3,
        explanation:
          "Chanting a definition mechanically relies on **maintenance rehearsal** (repeating acoustic traces in STM, **Atkinson & Shiffrin, 1968**), whereas weaving the concept into meaningful associations and patient H.M.'s diary uses **deep semantic elaborative rehearsal** (**Craik & Lockhart, 1972**), producing far stronger LTM retention.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Match rote repetition to MSM's rehearsal loop and meaning-rich connections to Levels of Processing.",
          "Check the exact order: Elena first, Marcus second.",
        ],
        strategy: "Contrast maintenance rehearsal with elaborative rehearsal",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q05",
        question:
          "Which coding type and approximate capacity accurately describe the **episodic buffer** added in **Baddeley (2000)**?",
        options: [
          "Modality-free coding with a capacity of approximately 4 chunks",
          "Strictly acoustic coding with a capacity of approximately 2 seconds of speech",
          "Strictly visual-spatial coding with a capacity of approximately 3 to 4 objects",
          "Semantic-only coding with potentially unlimited capacity lasting a lifetime",
        ],
        answerIndex: 0,
        explanation:
          "Baddeley's (2000) **episodic buffer** is **modality-free** (integrating visual, spatial, and verbal streams with LTM into unified, time-ordered episodes) and holds roughly **4 chunks**. Students often confuse its capacity with the **phonological loop** (~2 s speech) or **LTM** (unlimited).",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Can a buffer that combines sight, sound, space, and LTM be restricted to just one sensory modality?",
          "Recall the chunk limit listed for the episodic buffer (~4 chunks).",
        ],
        strategy: "Pair WMM components with their exact coding and capacity",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q06",
        question:
          "A researcher tests the **Working Memory Model** by asking participants to trace a moving dot on a tablet (scored out of 50 accuracy points) either **alone**, while **repeating spoken numbers**, or while **identifying flashed geometric shapes**. Which option correctly states the **IV**, **DV**, and **predicted worst condition**?",
        options: [
          "IV = accuracy out of 50; DV = secondary task type; worst condition = repeating spoken numbers",
          "IV = secondary task type; DV = accuracy out of 50; worst condition = repeating spoken numbers",
          "IV = secondary task type; DV = accuracy out of 50; worst condition = identifying flashed geometric shapes",
          "IV = tracing speed alone; DV = number of spoken digits; worst condition = tracing the dot alone",
        ],
        answerIndex: 2,
        explanation:
          "The researcher manipulates the **type of concurrent secondary task (IV)** and measures **tracking accuracy out of 50 (DV)**. Because tracing a moving dot AND identifying flashed geometric shapes are **both visual-spatial tasks**, they compete inside the **visuo-spatial sketchpad**, causing the sharpest accuracy drop — whereas repeating spoken numbers uses the separate **phonological loop**.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "Remember: IV = what the researcher manipulates across conditions; DV = the numerical score measured.",
          "Which secondary task shares the **visuo-spatial sketchpad** with tracking a moving dot?",
        ],
        strategy: "Identify IV, DV, and same-modality interference in WMM designs",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q07",
        question:
          "In **Craik & Tulving's (1975)** experiment, why was each of the 60 target words flashed on a tachistoscope for only **200 milliseconds** rather than displayed on screen for 5 seconds?",
        options: [
          "To make the procedure feel like a realistic everyday classroom reading activity for university students",
          "To force all words straight into the cerebellum before the hippocampus could consolidate them",
          "To induce severe eye strain so participants would unconsciously repress shallow structural words",
          "To standardise exposure and stop participants elaborating shallow-condition words during extra time",
        ],
        answerIndex: 3,
        explanation:
          "Controlling exposure strictly at **200 ms** on a tachistoscope prevented participants from inspecting shallowly cued words (e.g. font-case trials) for extra seconds and spontaneously processing their meaning — protecting **internal validity** by isolating the orienting question as the true cause of recognition differences.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "What might a participant start thinking about if a capital-letter word stayed on screen for 5 full seconds?",
          "Link tight laboratory timing control to **internal validity**.",
        ],
        strategy: "Link tachistoscope exposure controls to internal validity",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q08",
        question:
          "In **Bartlett's (1932)** *The War of the Ghosts* findings, written reproductions shrank through **levelling** from roughly **330 words** to **180 words**. Approximately what **percentage** of the original story's word count was omitted?",
        options: [
          "55%",
          "45%",
          "30%",
          "18%",
        ],
        answerIndex: 1,
        explanation:
          "Words omitted = `330 − 180 = 150` words. Percentage omitted = `(150 ÷ 330) × 100 = 45.45%` ≈ **45%**. A classic exam slip is calculating `(180 ÷ 330) × 100 ≈ 55%`, which is the percentage **retained** rather than the percentage **omitted**!",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "First find how many words were **omitted**: `330 − 180 = 150` words.",
          "Divide omitted words (`150`) by the original length (`330`), then multiply by `100`.",
        ],
        strategy: "Distinguish percentage omitted from percentage retained",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q09",
        question:
          "Why was selecting an unfamiliar **Native American folk tale** (*The War of the Ghosts*) rather than a familiar British story crucial to **Bartlett's (1932)** aim?",
        options: [
          "It ensured every British student already knew the plot so nobody made retrieval errors",
          "It allowed Bartlett to calculate exact 18–30 second Short-Term Memory decay rates",
          "The cultural mismatch exposed how existing British schemas actively transformed and omitted unfamiliar details",
          "It guaranteed strict laboratory standardisation and eliminated qualitative investigator bias",
        ],
        answerIndex: 2,
        explanation:
          "If Bartlett had given British participants a familiar English story, their existing schemas would already match the text and distortions would be hard to spot. Choosing a **culturally unfamiliar** Native American tale with canoes, seal-hunting, and ghosts made schema-driven **assimilation** and **levelling** unmistakably visible.",
        difficulty: "challenge",
        guideRef: "reconstructive-schemas",
        hints: [
          "Think: what happens when a story *already* matches your cultural expectations versus when it *clashes* with them?",
          "Why did British participants change *canoes* to *boats* specifically?",
        ],
        strategy: "Explain stimulus selection in classic psychology studies",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q10",
        question:
          "How do findings from **Bartlett (1932)** and **Loftus & Palmer (1974)** directly guide modern police **Cognitive Interviews** with eyewitnesses?",
        options: [
          "Officers avoid leading verbs, encourage free recall in the witness's own words, and treat confident details cautiously",
          "Officers tell witnesses dramatic crash verbs like 'smashed' to sharpen fragmented schema recall",
          "Officers ask groups of witnesses to discuss the crime together first so levelling removes irrelevant details",
          "Officers test witnesses only on nonsense syllables because meaningful narratives cannot be remembered",
        ],
        answerIndex: 0,
        explanation:
          "Because schemas and leading post-event cues can induce honest **confabulation** and **assimilation**, modern police **Cognitive Interviews** avoid suggestive phrasing (such as *'smashed'*), let witnesses give uninterrupted free recall without co-witness contamination, and recognise that high witness confidence does **not** guarantee accuracy.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "What interviewing habits contaminate reconstructive eyewitness memory according to Loftus & Palmer?",
          "Select the practice that protects free recall from post-event schema distortion.",
        ],
        strategy: "Translate reconstructive research into forensic best practice",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q11",
        question:
          "While crossing a busy bus interchange, Maya's eyes momentarily register dozens of licence plate numbers that vanish in less than half a second because she never focuses on any of them. Which **memory store** and **loss mechanism** explain this?",
        options: [
          "Short-Term Memory losing items via proactive interference from earlier journeys",
          "Long-Term Memory losing items via context-dependent retrieval failure",
          "Working Memory losing items via articulatory suppression in the phonological loop",
          "Sensory Register (iconic store) losing unattended visual traces via rapid trace decay",
        ],
        answerIndex: 3,
        explanation:
          "Raw visual impressions last roughly **0.5 seconds** inside the **iconic Sensory Register**; without **selective attention** to move them into STM, unattended sensory traces vanish immediately through **trace decay**. Students sometimes mislabel this as STM displacement, forgetting that items never paid attention to never even enter STM.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Notice two clues: lasting under **0.5 seconds** and Maya **never focuses attention** on the plates.",
          "Which store holds raw unattended visual input before STM?",
        ],
        strategy: "Match sub-second unattended loss to Sensory Register decay",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q12",
        question:
          "How does **Baddeley & Hitch's (1977)** field study of rugby players recalling earlier opponents strengthen **interference theory** compared with **McGeoch & McDonald's (1931)** laboratory word-list experiment?",
        options: [
          "It removed all extraneous variables by locking rugby players inside soundproof booths with 200 ms flashes",
          "It confirmed retroactive interference operates on meaningful real-world memories, boosting ecological validity and mundane realism",
          "It proved that forgetting in real sport is caused strictly by Short-Term Memory displacement after 18 seconds",
          "It replaced quantitative recall counts with Freudian dream analysis to measure unconscious repression",
        ],
        answerIndex: 1,
        explanation:
          "Classic laboratory interference studies like **McGeoch & McDonald (1931)** enjoy high experimental control but can be criticised for artificial word lists (**low mundane realism**). Showing the exact same **retroactive interference** pattern in real amateur rugby players recalling real matches adds **ecological validity** to interference theory!",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Compare memorising synonym lists in a lab against remembering real teams you played during a rugby season.",
          "Which type of validity increases when lab findings are replicated in everyday life?",
        ],
        strategy: "Pair controlled lab studies with field replications in evaluation",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q13",
        question:
          "A psychologist designs an independent-measures experiment testing **proactive interference** on recall of **List B** (15 capital cities). Group 1 learns **List A** (15 other capital cities) first, then learns **List B**. What should **Control Group 2** do before learning and being tested on **List B**?",
        options: [
          "Rest or do an unrelated non-verbal filler task with no prior List A, then learn and be tested on List B under identical timing",
          "Learn List B first and then learn List A afterwards, before being tested on List A",
          "Learn two extra lists of capital cities before List B so their proactive interference is doubled",
          "Skip learning List B altogether and complete a surprise recognition test on List A instead",
        ],
        answerIndex: 0,
        explanation:
          "To isolate **proactive interference** (**old** List A disrupting **new** List B), Control Group 2 must learn and be tested on **List B** under identical timing **without** prior similar List A learning (spending that interval resting or doing an unrelated filler). Learning List A *after* List B and testing List A would instead create a **retroactive interference** design!",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "Keep the target test identical for both groups (both must learn and be tested on **List B**).",
          "What single factor must be absent in Control Group 2 so we know old List A caused Group 1's drop?",
        ],
        strategy: "Design clean control baselines for PI vs RI experiments",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q14",
        question:
          "In a 2×2 revision experiment, students study in either a **Quiet Library** or a **Noisy Café**, while feeling either **Calm** or **Jittery from caffeine**. Recall is highest when testing matches **both** the study location and caffeine level. Which two retrieval-cue mechanisms are matched simultaneously?",
        options: [
          "Trace decay cues (library/café) and displacement cues (calm/jittery)",
          "State-dependent cues (library/café) and context-dependent cues (calm/jittery)",
          "Context-dependent cues (library/café) and state-dependent cues (calm/jittery)",
          "Proactive interference cues (library/café) and retroactive interference cues (calm/jittery)",
        ],
        answerIndex: 2,
        explanation:
          "The external physical environment (**Quiet Library vs Noisy Café**) supplies **context-dependent** cues (**Godden & Baddeley, 1975**), whereas internal physiological arousal (**Calm vs Jittery from caffeine**) supplies **state-dependent** cues (**Carter & Cassaday, 1998**). Watch out for the reversed order — *external = context*, *internal = state*!",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Sort the two factors into *outside the body* (context) versus *inside the body* (state).",
          "Check which order the options assign to `(library/café)` and `(calm/jittery)`.",
        ],
        strategy: "Separate external context cues from internal state cues",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q15",
        question:
          "A patient sustains focal neurological damage to the **cerebellum and basal ganglia**, while his hippocampus and neocortex remain completely healthy. Which memory deficit is most likely?",
        options: [
          "Severe anterograde amnesia preventing him from remembering yesterday's news or new friends' names",
          "Impaired procedural motor skill learning and coordination, while conscious factual and episodic recall stays intact",
          "Total loss of emotional fear conditioning and inability to feel anxiety during frightening events",
          "Inability to rehearse spoken phone numbers inside the phonological loop for more than half a second",
        ],
        answerIndex: 1,
        explanation:
          "The **cerebellum and basal ganglia** store **procedural / implicit motor skills** (such as cycling, piano fingering, and mirror-drawing) and motor conditioning. With an intact **hippocampus**, conscious declarative recall of facts and daily events stays normal — the exact mirror-image dissociation of patient **H.M.**!",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: ["Match the cerebellum and basal ganglia to *procedural* motor skills rather than declarative facts."],
        strategy: "Predict selective deficits from brain localisation table",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q16",
        question:
          "Decades after **Milner et al.'s (1968)** behavioural testing of **H.M.**, researchers added structural **MRI scans** and **post-mortem brain histology**. What key methodological benefit did these brain-imaging methods provide?",
        options: [
          "They increased the sample size from `n = 1` to 103 healthy psychology undergraduates",
          "They eliminated the need for informed consent or confidentiality initials during H.M.'s lifetime",
          "They cured H.M.'s anterograde declarative amnesia by regenerating hippocampal neurons",
          "They objectively mapped the exact physical boundaries of his medial temporal lesion, strengthening triangulation",
        ],
        answerIndex: 3,
        explanation:
          "Before neuroimaging, researchers relied mainly on surgeon Scoville's 1953 sketches; later **structural MRI** and **post-mortem histology** objectively verified the exact extent of H.M.'s bilateral hippocampal and amygdalar tissue removal, strengthening **methodological triangulation** and neuroanatomical validity.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "How did researchers originally know which parts of H.M.'s brain had been removed in 1953?",
          "Link objective brain scans + cognitive test scores to **triangulation**.",
        ],
        strategy: "Connect neuroimaging follow-ups to validity and triangulation",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q17",
        question:
          "Why did studying **patient H.M.** longitudinally for more than **50 years** create a subtle risk of **researcher bias**, even though standardised quantitative tests were administered?",
        options: [
          "H.M. deliberately memorised all test answers overnight and deceived the psychologists during clinical interviews",
          "Close long-term familiarity with one famous patient could subtly colour researchers' qualitative interpretations",
          "Testing one participant repeatedly for 50 years breaches protection from harm by triggering severe seizures",
          "Longitudinal case studies forbid psychologists from recording objective digit-span, mirror-drawing, or IQ scores",
        ],
        answerIndex: 1,
        explanation:
          "Over five decades of close interaction with a single celebrated patient, researchers' deep familiarity and theoretical expectations could subtly influence qualitative observations and interpretations (**researcher bias**). Remember that H.M.'s anterograde amnesia prevented him from memorising test answers overnight!",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Could H.M. secretly memorise test answers overnight given his profound anterograde amnesia?",
          "Think about how working closely with one unique patient for decades affects *researcher objectivity*.",
        ],
        strategy: "Identify researcher bias in longitudinal clinical case studies",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q18",
        question:
          "Patients in early-stage Alzheimer's disease often suffer **hippocampal** degeneration that disrupts recall of recent conversations, yet many can still play familiar piano melodies or knit smoothly during rehabilitation. Which neuropsychological dissociation explains this?",
        options: [
          "Impaired hippocampal declarative LTM consolidation alongside preserved cerebellar and basal ganglia procedural memory",
          "Impaired cerebellar procedural coordination alongside enhanced hippocampal episodic consolidation",
          "Impaired sensory echoic decay alongside unlimited acoustic Short-Term Memory capacity",
          "Impaired prefrontal central executive control alongside complete loss of childhood neocortical schemas",
        ],
        answerIndex: 0,
        explanation:
          "Just like **patient H.M.**, early hippocampal damage selectively disrupts **declarative (episodic/semantic)** consolidation of recent events, while motor skills such as playing piano or knitting remain preserved because **procedural LTM** depends on the undamaged **cerebellum and basal ganglia**.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Compare recent conversations (episodic declarative) with playing piano/knitting (procedural motor).",
          "Which brain structure is damaged early in Alzheimer's, and which motor-memory region stays intact?",
        ],
        strategy: "Transfer H.M.'s dissociation to real-world dementia care",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q19",
        question:
          "Patient **H.M.** had intact undistracted **STM** (digit span) alongside severely damaged **declarative LTM**, whereas patient **K.F.** (**Shallice & Warrington, 1970**) had severely damaged **verbal STM** (1–2 digits) alongside intact **LTM** and visual STM. What does combining H.M. and K.F. establish?",
        options: [
          "A single-store model showing all human memories depend strictly on one unified cortical box",
          "Proof that motorcycle accidents and epilepsy surgeries produce identical bilateral hippocampal lesions",
          "Evidence that Long-Term Memory can only be formed after at least 30 seconds of acoustic maintenance rehearsal",
          "A double dissociation proving STM and LTM rely on independent neural systems, and STM splits into verbal and visual subsystems",
        ],
        answerIndex: 3,
        explanation:
          "Pairing **H.M.** (intact STM, impaired declarative LTM) with **K.F.** (impaired verbal STM, intact LTM and visual STM) forms a **double dissociation**: each system can break independently while the other functions normally, proving **STM ≠ LTM** and refuting MSM's claim that STM is one single unitary box!",
        difficulty: "challenge",
        guideRef: "brain-and-amnesia",
        hints: [
          "Notice the exact crossover: H.M. = STM intact / LTM broken; K.F. = verbal STM broken / LTM & visual STM intact.",
          "What neuropsychological term names two opposite clinical patterns that prove independent brain systems?",
        ],
        strategy: "Combine clinical cases (H.M. + K.F.) into a double dissociation",
      },
      {
        kind: "mcq",
        id: "memory-and-forgetting-m6-q20",
        question:
          "Match these four everyday observations in exact order: (1) immediately recalling the last 4 digits of a spoken passcode, (2) struggling to read notes while listening to lyrical music, (3) falsely recalling broken glass after hearing *'smashed'*, and (4) learning to juggle despite hippocampal damage.",
        options: [
          "(1) Reconstructive schema · (2) Cerebellum · (3) Multi-Store recency · (4) Phonological loop",
          "(1) Phonological loop · (2) Multi-Store recency · (3) Cerebellum · (4) Reconstructive schema",
          "(1) Multi-Store recency · (2) Phonological loop · (3) Reconstructive confabulation · (4) Cerebellum procedural memory",
          "(1) Multi-Store primacy · (2) Visuo-spatial sketchpad · (3) State-dependent cues · (4) Amygdala fear conditioning",
        ],
        answerIndex: 2,
        explanation:
          "(1) Recalling the **final 4 digits** immediately reflects **STM recency** (**Multi-Store Model**); (2) reading notes + lyrical music clash in the **phonological loop** (**Working Memory Model**); (3) adding non-existent broken glass after *'smashed'* is **reconstructive confabulation** (**Bartlett / Loftus & Palmer**); (4) juggling despite hippocampal damage relies on **cerebellar procedural memory**.",
        difficulty: "challenge",
        guideRef: "processes-and-msm",
        hints: [
          "Solve item (1) first: immediate recall of the *last* few spoken digits = recency (not primacy!).",
          "Check item (2) next: reading + song lyrics are both verbal, so they clash in the phonological loop.",
        ],
        strategy: "Map synoptic scenarios systematically across all four topic areas",
      },
    ],
  },
];
