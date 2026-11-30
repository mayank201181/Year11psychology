import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "memory-and-forgetting-p3",
    title: "Written Paper 3: Models, Schemas & Applied Scenarios",
    questions: [
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q01",
        question:
          "Outline the roles of **encoding** and **retrieval** in human memory, giving **one** specific example or type of each. [2 marks]",
        marks: 2,
        modelAnswer:
          "Encoding converts raw sensory input into a mental representation that the brain can store — for example, acoustic coding by sound or semantic coding by meaning. Retrieval recovers stored traces for conscious use — for example, through unprompted free recall, cued recall with a hint, or recognition among distractors.",
        markScheme: [
          {
            point: "Defines encoding (converting sensory input into a storable representation) with a valid type (visual/acoustic/semantic/tactile)",
            keywords: ["convert", "representation", "acoustic", "semantic", "visual", "tactile"],
          },
          {
            point: "Defines retrieval (recovering/accessing stored traces) with a valid type (free recall/cued recall/recognition)",
            keywords: ["recover", "access", "free recall", "cued recall", "recognition"],
          },
        ],
        commonError: "Confusing storage (holding information over time across capacity and duration) with encoding or forgetting to include one specific type of each.",
        difficulty: "warmup",
        guideRef: "processes-and-msm",
        hints: [
          "Explain what happens at the input stage (coding formats like acoustic/semantic) and at the output stage (free recall, cued recall, or recognition).",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q02",
        question:
          "Describe the **procedure** and **key findings** of **Murdock's (1962)** serial position study. [4 marks]",
        marks: 4,
        modelAnswer:
          "Murdock tested 103 undergraduate psychology students across laboratory sessions in which they listened to lists of 10 to 40 unrelated common English words presented at 1 or 2 seconds per word. Immediately after the final word, participants had 90 seconds for free recall in any order. Recall formed a U-shaped serial position curve: words at the start showed high recall (~70%+, the primacy effect) and words at the end showed even higher recall (~80%+, the recency effect), whereas middle words dropped sharply to a low asymptote (~20–30%).",
        markScheme: [
          {
            point: "States sample and stimulus details (103 psychology students; 10–40 unrelated English words)",
            keywords: ["103", "unrelated", "10", "40", "student"],
          },
          {
            point: "States presentation pacing and recall method (1–2 s per word; immediate 90-second free recall)",
            keywords: ["1 or 2", "second", "90", "free recall", "any order"],
          },
          {
            point: "Identifies U-shaped curve with high primacy (~70%+) and high recency (~80%+)",
            keywords: ["u-shaped", "primacy", "recency", "70%", "80%"],
          },
          {
            point: "Notes poor recall (~20–30%) for middle-list words (middle asymptote)",
            keywords: ["middle", "asymptote", "20", "30", "low"],
          },
        ],
        commonError: "Explaining STM vs LTM theory without stating Murdock's actual sample (103 students), pacing (1–2 s), 90 s free recall, and U-shaped results.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Include exact procedural facts: sample size (`103`), list lengths (`10–40`), pacing (`1–2 s`), and recall time (`90 s`).",
          "Describe all three regions of the U-shaped serial position curve: primacy, middle asymptote, and recency.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q03",
        question:
          "Sam tries to memorise his new 16-digit bank card number `1968200019321975` by repeating single digits silently, yet loses the middle numbers within 20 seconds. Using **Miller (1956)** and **Atkinson & Shiffrin's Multi-Store Model**, explain **why** Sam struggles and recommend **one** specific strategy applied to his card number. [3 marks]",
        marks: 3,
        modelAnswer:
          "According to Miller (1956), Short-Term Memory holds only 7 ± 2 items (5–9 slots), and in the Multi-Store Model it lasts only about 18–30 seconds without rehearsal, so trying to hold 16 separate digits overflows STM and causes later digits to displace earlier middle digits. Sam should use chunking to group the digits into larger meaningful units. Specifically, he can group the 16 digits into 4 memorable four-digit years (1968, 2000, 1932, 1975), reducing the load to just 4 chunks that fit easily inside STM's 7 ± 2 slot limit.",
        markScheme: [
          {
            point: "Links struggle to STM capacity limit (7 ± 2 items) and/or 18–30 s duration causing displacement",
            keywords: ["7", "5–9", "displac", "overflow", "18", "30"],
          },
          {
            point: "Recommends chunking as the specific strategy",
            keywords: ["chunk"],
          },
          {
            point: "Applies chunking directly to Sam's 16 digits (e.g. grouping into 4 four-digit years: 1968, 2000, 1932, 1975)",
            keywords: ["4", "four", "1968", "2000", "year", "meaningful unit"],
          },
        ],
        commonError: "Naming 'chunking' in general without showing how Sam's exact 16-digit string shrinks into 4 chunks inside STM's 7 ± 2 limit.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Compare 16 individual digits against Miller's `7 ± 2` STM slot limit and 18–30 s duration.",
          "Look closely at the 16 digits (`1968`, `2000`, `1932`, `1975`) — how many meaningful chunks can Sam turn them into?",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q04",
        question:
          "Explain the **word-length effect** and **articulatory suppression** by referring to the exact sub-components of **Baddeley & Hitch's phonological loop**. [4 marks]",
        marks: 4,
        modelAnswer:
          "The phonological loop comprises the phonological store (inner ear), which holds speech sounds for 1–2 seconds, and the articulatory control process (inner voice), which maintains traces through sub-vocal rehearsal and converts printed text into speech code. The word-length effect occurs because this loop holds roughly 2 seconds of spoken speech, so more short monosyllabic words (like cat, bus, pen) fit inside a rehearsal cycle than long polysyllabic words (like hippopotamus). Articulatory suppression — repeating an irrelevant phrase such as 'the, the, the' aloud — ties up the articulatory control process, blocking sub-vocal rehearsal and severely lowering recall.",
        markScheme: [
          {
            point: "Names and outlines both sub-components: phonological store (inner ear) and articulatory control process (inner voice)",
            keywords: ["phonological store", "inner ear", "articulatory control", "inner voice"],
          },
          {
            point: "Explains word-length effect via ~2-second spoken speech capacity (short words > long words)",
            keywords: ["2 second", "two second", "short", "long", "monosyllabic", "polysyllabic"],
          },
          {
            point: "Defines articulatory suppression with an example (e.g. repeating 'the, the, the' aloud)",
            keywords: ["irrelevant", "the, the", "repeating", "aloud", "occupies", "ties up"],
          },
          {
            point: "Explains how suppression blocks sub-vocal rehearsal / written-to-acoustic conversion in the articulatory loop",
            keywords: ["sub-vocal", "rehearsal", "blocks", "prevents", "converts"],
          },
        ],
        commonError: "Describing the phonological loop as one single unit without naming the phonological store (inner ear) and articulatory control process (inner voice).",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Start by naming the *inner ear* and *inner voice* sub-components inside the phonological loop.",
          "Link the word-length effect to the ~2-second spoken capacity, and articulatory suppression to blocking sub-vocal rehearsal.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q05",
        question:
          "Compare how **Atkinson & Shiffrin's (1968) Multi-Store Model** and **Baddeley & Hitch's (1974 / 2000) Working Memory Model** represent Short-Term Memory, and explain **one** piece of supporting evidence for the Working Memory Model. [4 marks]",
        marks: 4,
        modelAnswer:
          "Atkinson & Shiffrin's Multi-Store Model portrays Short-Term Memory as a single, passive, unitary storage box relying mainly on acoustic maintenance rehearsal. By contrast, Baddeley & Hitch's Working Memory Model depicts STM as an active, multi-component workspace consisting of the central executive coordinating specialised slave systems (phonological loop, visuo-spatial sketchpad, and episodic buffer). Supporting evidence comes from dual-task experiments (or patient K.F., who showed impaired verbal STM after a motorcycle accident yet normal visual STM): performing a visual task and a verbal task simultaneously succeeds smoothly, whereas two verbal tasks interfere severely, proving STM is divided into separate modality-specific subsystems rather than one unitary store.",
        markScheme: [
          {
            point: "Describes MSM view of STM (single, passive, unitary store)",
            keywords: ["unitary", "single", "passive", "one box"],
          },
          {
            point: "Describes WMM view of STM (active multi-component workspace with CE, PL, VSS, EB)",
            keywords: ["active", "multi-component", "central executive", "phonological loop", "sketchpad", "episodic buffer"],
          },
          {
            point: "Cites relevant supporting evidence (dual-task studies OR patient K.F. clinical dissociation)",
            keywords: ["dual-task", "k.f.", "kf", "motorcycle", "simultaneous"],
          },
          {
            point: "Explains how the evidence supports separate subsystems and refutes unitary STM",
            keywords: ["separate", "independent", "modality", "subsystem", "refut", "proving"],
          },
        ],
        commonError: "Describing MSM and WMM in separate paragraphs without directly contrasting 'passive unitary store' against 'active multi-component workspace'.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Contrast *passive single unitary box* (MSM) directly with *active multi-component workspace* (WMM).",
          "Choose either dual-task interference evidence or clinical patient K.F. and explain *why* it disproves a single STM box.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q06",
        question:
          "Describe the **procedure** and **findings** of **Craik & Tulving's (1975)** Levels of Processing study. [4 marks]",
        marks: 4,
        modelAnswer:
          "In key laboratory trials, 24 university students viewed 60 target words flashed briefly for 200 ms each on a tachistoscope. Before every word, participants answered a Yes/No orienting question designed to trigger structural processing (capital letters), phonemic processing (rhyme with a word), or semantic processing (fitting meaningfully into a sentence), without knowing a memory test would follow (incidental learning). Afterwards, they completed an unexpected recognition test selecting the 60 targets from 180 words. Recognition rose sharply with processing depth — on 'Yes' trials roughly 15% for structural, 48% for phonemic, and 81% for semantic encoding.",
        markScheme: [
          {
            point: "States sample and presentation controls (24 university students, 60 words flashed for 200 ms on a tachistoscope)",
            keywords: ["24", "60", "200", "tachistoscope"],
          },
          {
            point: "Describes all three Yes/No orienting conditions (structural/capital, phonemic/rhyme, semantic/sentence)",
            keywords: ["structural", "phonemic", "semantic", "capital", "rhyme", "sentence"],
          },
          {
            point: "States incidental learning / unexpected recognition test (60 targets out of 180 words)",
            keywords: ["incidental", "unexpected", "recognition", "180"],
          },
          {
            point: "Reports clear depth gradient findings (~15% structural, ~48% phonemic, ~81% semantic on 'Yes' trials; Yes > No)",
            keywords: ["15%", "48%", "81%", "yes"],
          },
        ],
        commonError: "Writing that Craik & Tulving used a free-recall test rather than an unexpected 180-word recognition test, or omitting the 200 ms exposure and approximate percentages.",
        difficulty: "core",
        guideRef: "working-memory-levels",
        hints: [
          "Include exact study details: `24` students, `60` words at `200 ms`, three Yes/No question types, and an unexpected `180`-word recognition test.",
          "Quote the approximate recognition percentages (`15%`, `48%`, `81%` on 'Yes' trials).",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q07",
        question:
          "Define the term **schema** and explain **one** way schemas help everyday cognition and **one** way they can distort memory. [3 marks]",
        marks: 3,
        modelAnswer:
          "A schema is an organised mental framework of knowledge, beliefs, and cultural expectations about objects, people, or situations built from past experience. Schemas help everyday cognition by enabling fast, automatic comprehension and rapid prediction without needing to process every raw sensory detail from scratch. However, schemas can distort memory during retrieval by triggering assimilation, levelling, or unconscious confabulation, causing honest individuals to alter or invent plausible details that never actually happened.",
        markScheme: [
          {
            point: "Defines schema accurately (organised mental package/framework of knowledge and expectations from past experience)",
            keywords: ["organised", "organized", "framework", "package", "knowledge", "expectation", "past experience"],
          },
          {
            point: "Explains cognitive benefit (fast, automatic comprehension/prediction; avoids overwhelming storage)",
            keywords: ["fast", "efficient", "automatic", "predict", "comprehension", "cognitive load"],
          },
          {
            point: "Explains distortion drawback (alters/omits/invents inaccurate details via assimilation, levelling, or confabulation)",
            keywords: ["assimilation", "levelling", "confabulation", "inaccurate", "false", "invent"],
          },
        ],
        commonError: "Saying schemas are 'always bad because they cause false memories' while ignoring their essential adaptive role in fast perception and prediction.",
        difficulty: "warmup",
        guideRef: "reconstructive-schemas",
        hints: [
          "Give a precise definition first, then provide one clear *adaptive strength* and one clear *memory error*.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q08",
        question:
          "During a cultural exchange, Ravi reads an unfamiliar Inuit hunting tale mentioning *kayaks*, *walrus harpoons*, and *spirit drums*. Two months later, Ravi retells the story as fishermen rowing *wooden boats* with *fishing rods*, leaves out the spirit drums completely, and adds that they ate *hot soup by a campfire* afterwards (which never appeared in the original). Identify and explain **three** distinct reconstructive processes from **Bartlett (1932)** shown here, and state what this reveals about memory. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, changing unfamiliar 'kayaks' into 'wooden boats' and 'walrus harpoons' into 'fishing rods' illustrates assimilation (rationalisation), adapting foreign details to match Ravi's existing cultural schemas. Second, dropping the unfamiliar 'spirit drums' completely shows levelling (omission), making the story shorter and more conventional. Third, unconsciously inventing 'hot soup by a campfire' shows confabulation, honestly filling gaps with plausible schema-consistent details. Together, these distortions reveal that human memory is active and reconstructive rather than a literal tape-recorder playback.",
        markScheme: [
          {
            point: "Identifies and applies assimilation (kayaks → boats / harpoons → fishing rods fitting cultural schemas)",
            keywords: ["assimilation", "rationalisation", "cultural", "kayak", "boat", "harpoon"],
          },
          {
            point: "Identifies and applies levelling (omitting unfamiliar spirit drums so recall shrinks)",
            keywords: ["levelling", "leveling", "omission", "drop", "spirit drum", "shorter"],
          },
          {
            point: "Identifies and applies confabulation (unconsciously inventing plausible hot soup / campfire)",
            keywords: ["confabulation", "unconscious", "invent", "soup", "campfire", "gap"],
          },
          {
            point: "Concludes that memory is active reconstruction from fragments + schemas rather than passive playback",
            keywords: ["reconstructive", "active", "tape recorder", "playback", "fragments"],
          },
        ],
        commonError: "Calling the invented campfire 'lying' instead of unconscious confabulation, or naming Bartlett's terms without quoting Ravi's exact story changes.",
        difficulty: "core",
        guideRef: "reconstructive-schemas",
        hints: [
          "Map each of Ravi's three specific errors to its exact Bartlett term: cultural substitution, omission, and honest invention.",
          "Finish with a clear concluding sentence contrasting *reconstructive* memory against *tape-recorder* reproduction.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q09",
        question:
          "Explain how **Loftus & Palmer's (1974)** car-crash findings support **Bartlett's Theory of Reconstructive Memory**, and evaluate **one** practical strength of reconstructive memory research for the criminal justice system. [4 marks]",
        marks: 4,
        modelAnswer:
          "Loftus & Palmer (1974) found that asking witnesses how fast cars were going when they 'smashed' rather than 'contacted' inflated mean speed estimates from 31.8 mph to 40.8 mph, and in a follow-up experiment 'smashed' roughly doubled false reports of broken glass compared with 'hit'. This directly supports Bartlett's theory because the leading post-event verb activated a severe-crash schema that blended with fragmented visual memory, producing honest confabulation rather than accurate playback. A major real-world strength is improving forensic practice: reconstructive memory research shaped modern police Cognitive Interviews to eliminate leading questions and alerted courts that confident eyewitnesses can still be genuinely mistaken.",
        markScheme: [
          {
            point: "Cites Loftus & Palmer's (1974) speed-estimate finding ('smashed' 40.8 mph vs 'contacted' 31.8 mph)",
            keywords: ["smashed", "contacted", "40.8", "31.8", "speed"],
          },
          {
            point: "Notes doubled false recall of broken glass via post-event cue / schema confabulation",
            keywords: ["broken glass", "doubled", "confabulation", "post-event", "severe"],
          },
          {
            point: "Links explicitly to Bartlett's claim that retrieval actively rebuilds fragments using schemas",
            keywords: ["fragments", "active", "rebuild", "schema", "playback"],
          },
          {
            point: "Explains forensic practical strength (police Cognitive Interviews / avoiding leading questions / cautious reliance on confident EWT)",
            keywords: ["cognitive interview", "leading question", "police", "court", "confident"],
          },
        ],
        commonError: "Stating only that 'smashed gave higher speeds' without citing the broken-glass confabulation or linking the study to police Cognitive Interviews.",
        difficulty: "challenge",
        guideRef: "reconstructive-schemas",
        hints: [
          "Include both key findings from Loftus & Palmer (1974): speed shift (`31.8` vs `40.8 mph`) AND false recall of broken glass.",
          "Connect the post-event verb directly to schema activation and confabulation, then explain how police Cognitive Interviews apply this research.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p3-q10",
        question:
          "Evaluate **Baddeley & Hitch's (1974 / 2000) Working Memory Model** as an explanation of Short-Term Memory. Include both **strengths** and **limitations** supported by psychological evidence. [6 marks]",
        marks: 6,
        modelAnswer:
          "A major strength of the Working Memory Model is strong experimental support from dual-task studies: people perform a verbal and visual task together accurately because the phonological loop and visuo-spatial sketchpad have independent capacities, whereas two verbal tasks (such as articulatory suppression) clash severely, disproving a single passive STM store. Clinical neuropsychology adds further biological validity through patient K.F. (Shallice & Warrington, 1970), whose motorcycle injury destroyed verbal STM while leaving visual STM intact, confirming separate slave systems. Additionally, the model explains active real-world cognition like mental arithmetic and navigation, and Baddeley's (2000) episodic buffer successfully addressed how multimodal streams integrate with LTM. However, a major theoretical limitation is that the central executive remains vague and poorly specified — critics dismiss it as an unmeasurable 'homunculus inside the head' that labels attentional control without explaining its exact mechanism. Finally, much supporting evidence relies on artificial laboratory tasks such as repeating 'the, the, the' or nonsense digits, which can lack mundane realism compared with everyday thinking, and the model focuses primarily on STM rather than explaining wider Long-Term Memory organisation.",
        markScheme: [
          {
            point: "Strength 1: Cites dual-task evidence (verbal + visual smooth vs two verbal / articulatory suppression clash)",
            keywords: ["dual-task", "articulatory suppression", "verbal", "visual", "clash"],
          },
          {
            point: "Explains why selective interference validates separate slave systems over unitary STM",
            keywords: ["independent", "separate", "slave", "disprov", "unitary"],
          },
          {
            point: "Strength 2: Cites clinical case patient K.F. (damaged verbal STM, intact visual STM) for biological validity",
            keywords: ["k.f.", "kf", "motorcycle", "intact visual", "dissociation"],
          },
          {
            point: "Strength 3: Notes real-world active workspace / Baddeley (2000) episodic buffer binding streams with LTM",
            keywords: ["episodic buffer", "2000", "mental arithmetic", "navigation", "active"],
          },
          {
            point: "Limitation 1: Critiques the central executive as vague, difficult to measure, or a 'homunculus'",
            keywords: ["homunculus", "vague", "unmeasurable", "poorly specified", "central executive"],
          },
          {
            point: "Limitation 2: Notes low mundane realism of artificial dual-task lab drills OR limited scope regarding LTM",
            keywords: ["mundane realism", "artificial", "ecological", "narrow", "wider long-term"],
          },
        ],
        commonError: "Spending the entire 6-mark essay describing the four components of WMM instead of evaluating strengths and limitations with evidence.",
        difficulty: "challenge",
        guideRef: "working-memory-levels",
        hints: [
          "Keep description minimal — devote every paragraph to a clear **Strength** or **Limitation** backed by evidence.",
          "Include dual-task evidence, patient **K.F.**, and Baddeley's (2000) **episodic buffer** update as strengths.",
          "Balance with the **central executive 'homunculus'** critique and the artificiality/mundane realism of lab dual-task studies.",
        ],
      },
    ],
  },
  {
    id: "memory-and-forgetting-p4",
    title: "Written Paper 4: Forgetting, Brain Localisation & Research Evaluation",
    questions: [
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q01",
        question:
          "Distinguish between **availability** and **accessibility** problems in forgetting (**Tulving & Pearlstone, 1966**), naming **one** forgetting explanation for each. [2 marks]",
        marks: 2,
        modelAnswer:
          "An availability problem means the memory trace has physically faded or vanished from storage completely — as proposed by trace decay or STM displacement. By contrast, an accessibility problem means the memory trace still exists inside Long-Term Memory but cannot currently be reached — as proposed by cue-dependent retrieval failure or Freudian repression.",
        markScheme: [
          {
            point: "Explains availability (trace vanished/lost) and names trace decay or displacement",
            keywords: ["vanish", "fade", "lost", "decay", "displacement"],
          },
          {
            point: "Explains accessibility (trace still stored in LTM but unreachable) and names cue-dependent retrieval failure or repression",
            keywords: ["still exists", "still stored", "unreachable", "cannot currently be reached", "cue-dependent", "retrieval failure", "repression"],
          },
        ],
        commonError: "Reversing availability and accessibility, or failing to match a named forgetting theory to each half.",
        difficulty: "warmup",
        guideRef: "explanations-forgetting",
        hints: [
          "Think of a library: *unavailable* means the book is gone; *inaccessible* means the book is on the shelf without a catalogue index.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q02",
        question:
          "Outline **Godden & Baddeley's (1975)** scuba diver study and **Carter & Cassaday's (1998)** antihistamine study, clearly contrasting the **type of retrieval cue** each investigated. [4 marks]",
        marks: 4,
        modelAnswer:
          "Godden & Baddeley (1975) tested scuba divers learning and recalling word lists either on dry land or underwater, finding roughly 40% higher recall when learning and recall locations matched than when they differed. This demonstrated context-dependent forgetting, which depends on external physical environmental cues. Carter & Cassaday (1998) gave participants either sedating antihistamine tablets or a placebo during encoding and testing, showing higher recall when drug states matched. This demonstrated state-dependent forgetting, which depends on internal physiological, mood, or drug cues rather than external surroundings.",
        markScheme: [
          {
            point: "Outlines Godden & Baddeley (1975): divers on dry land vs underwater recalled ~40% more when matched",
            keywords: ["diver", "land", "underwater", "40%", "matched"],
          },
          {
            point: "Identifies context-dependent forgetting (external physical environment cues)",
            keywords: ["context-dependent", "external", "environment"],
          },
          {
            point: "Outlines Carter & Cassaday (1998): antihistamine drowsy vs alert/placebo matched states improved recall",
            keywords: ["antihistamine", "drowsy", "placebo", "alert", "drug"],
          },
          {
            point: "Identifies state-dependent forgetting (internal physiological/mood/bodily cues)",
            keywords: ["state-dependent", "internal", "physiological", "mood"],
          },
        ],
        commonError: "Calling Godden & Baddeley 'state-dependent' or forgetting to contrast external environment (context) explicitly against internal bodily/mood state.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Pair Godden & Baddeley (`~40%` matched land/water) with **external context** cues.",
          "Pair Carter & Cassaday (antihistamine drowsy vs alert) with **internal state** cues.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q03",
        question:
          "Every Tuesday evening, Farah learns 30 new Japanese kanji characters. In Week 1 she scores 90% on Wednesday's quiz, but by Week 6 — after learning 150 similar-looking symbols in previous weeks — she scores only 45% on her newest set and keeps writing symbols from Weeks 1–3 by mistake. Identify the exact type of **interference** Farah experiences, explain **why** it is so severe, and suggest **one** practical strategy to reduce it. [4 marks]",
        marks: 4,
        modelAnswer:
          "Farah is experiencing proactive interference because her previously learned older symbols from Weeks 1–3 are intruding forward to disrupt recall of her newly learned Week 6 symbols. This interference is especially severe because all the kanji sets are highly similar material competing for overlapping associations in Long-Term Memory (just as McGeoch & McDonald, 1931 showed similarity intensifies interference). To reduce interference, Farah could link each new symbol to a distinctive semantic story or visual mnemonic — or interleave dissimilar subjects between Japanese sessions — to make new traces more distinct.",
        markScheme: [
          {
            point: "Correctly identifies proactive interference",
            keywords: ["proactive"],
          },
          {
            point: "Applies direction to scenario: older Weeks 1–3 symbols disrupt recall of newer Week 6 set",
            keywords: ["old", "weeks 1", "disrupt", "new", "week 6"],
          },
          {
            point: "Explains similarity factor (competing similar kanji characters in LTM increase interference)",
            keywords: ["similar", "competing", "overlap", "mcgeoch"],
          },
          {
            point: "Gives one valid practical reduction strategy (distinctive semantic elaborative cues / spacing / interleaving dissimilar subjects)",
            keywords: ["distinctive", "semantic", "mnemonic", "dissimilar", "interleav", "space"],
          },
        ],
        commonError: "Labelling Farah's drop as retroactive interference — always check WHICH set failed: she failed her *newest* Week 6 quiz because *old* Weeks 1–3 intruded!",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Check which memory failed: her *old* Week 1 symbols or her *new* Week 6 symbols?",
          "Mention why learning 150 *similar* symbols amplified the problem, then recommend a concrete way to boost distinctiveness or reduce similarity.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q04",
        question:
          "Evaluate **Freud's theory of motivated forgetting (repression)** by explaining **one** strength and **one** limitation, and clearly distinguish **repression** from **suppression**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Freudian repression is an unconscious ego defence mechanism that automatically pushes traumatic or anxiety-provoking memories into the unconscious mind, whereas suppression is a deliberate, conscious decision to avoid thinking about an unpleasant event. One strength is clinical relevance supported by rich case studies and hospital trauma records (such as Freud's clinical cases and Williams, 1994), offering an explanation for profound trauma amnesia where no physical brain injury exists. However, a major limitation is low scientific falsifiability and ethical untestability: researchers cannot ethically traumatise volunteers in a laboratory, nor can they prove a forgotten childhood event was unconsciously repressed rather than lost through ordinary encoding failure or childhood amnesia.",
        markScheme: [
          {
            point: "Distinguishes unconscious repression from deliberate conscious suppression",
            keywords: ["unconscious", "conscious", "deliberate", "suppression"],
          },
          {
            point: "Identifies one strength: rich clinical insight / real trauma evidence (Freud / Williams 1994) without physical brain damage",
            keywords: ["clinical", "case stud", "williams", "trauma", "no physical"],
          },
          {
            point: "Identifies one limitation: low falsifiability or inability to test trauma ethically in a laboratory",
            keywords: ["falsifiab", "untestab", "ethic", "harm", "cannot ethically"],
          },
          {
            point: "Explains why clinical non-reporting is ambiguous (could be ordinary encoding failure or childhood amnesia instead of repression)",
            keywords: ["encoding failure", "childhood amnesia", "ordinary forgetting", "alternative", "prove"],
          },
        ],
        commonError: "Writing 'repression is choosing to ignore painful memories' (that is suppression!) or giving vague criticisms without mentioning falsifiability and ethics.",
        difficulty: "core",
        guideRef: "explanations-forgetting",
        hints: [
          "Contrast *unconscious* repression with *conscious* suppression in your opening sentence.",
          "Pair clinical trauma records (strength) against ethical harm limits and *low falsifiability* (limitation).",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q05",
        question:
          "Outline the primary memory functions of the **hippocampus**, **cerebellum**, and **amygdala**. [3 marks]",
        marks: 3,
        modelAnswer:
          "The hippocampus (medial temporal lobe) consolidates new declarative explicit memories — both episodic events and semantic facts — from Short-Term Memory into neocortical Long-Term Memory and supports spatial navigation. The cerebellum (alongside the basal ganglia) stores implicit procedural motor skills such as cycling or mirror-drawing and motor conditioning. The amygdala attaches emotional significance and fear conditioning to experiences, enhancing hippocampal consolidation of emotionally intense memories.",
        markScheme: [
          {
            point: "Hippocampus: consolidates new declarative/explicit (episodic & semantic) memories into neocortex / spatial navigation",
            keywords: ["consolidat", "declarative", "episodic", "semantic", "spatial"],
          },
          {
            point: "Cerebellum: stores procedural/implicit motor skills and motor conditioning",
            keywords: ["procedural", "motor", "implicit", "skill", "cycling", "mirror"],
          },
          {
            point: "Amygdala: attaches emotional significance / fear conditioning and boosts emotional consolidation",
            keywords: ["emotion", "fear", "boost", "enhanc", "significan"],
          },
        ],
        commonError: "Claiming the hippocampus permanently stores all lifelong memories rather than consolidating new declarative traces into the neocortex.",
        difficulty: "warmup",
        guideRef: "brain-and-amnesia",
        hints: [
          "Give one crisp sentence per brain region matching the exact memory type: declarative consolidation, procedural motor skills, and emotional tagging.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q06",
        question:
          "Describe the **clinical background**, **research methods**, and **key findings** of **Milner et al.'s (1968) / Scoville & Milner's (1957)** case study of patient **H.M.** [4 marks]",
        marks: 4,
        modelAnswer:
          "In 1953 at age 27, Henry Molaison (H.M.) underwent an experimental bilateral medial temporal lobectomy removing ~8 cm of tissue — including two-thirds of both hippocampi and parts of his amygdala — to relieve severe epileptic seizures. Over 50+ years, researchers conducted a longitudinal clinical case study using methodological triangulation: IQ tests, digit-span tasks, the star mirror-drawing task (Milner, 1962), clinical interviews, observations, and later structural MRI and post-mortem brain histology. H.M. showed profound permanent anterograde amnesia for new declarative episodic and semantic memories alongside temporally graded retrograde amnesia for roughly the 1–2 years before surgery (keeping distant childhood memories). Crucially, his IQ rose from 104 to 118, undistracted STM stayed intact, and his errors dropped steeply across three days of mirror-drawing despite zero episodic recall of ever practising it.",
        markScheme: [
          {
            point: "States background: 1953 / age 27 bilateral medial temporal lobectomy removing ~2/3 of hippocampi for severe epilepsy",
            keywords: ["1953", "27", "bilateral", "hippocamp", "epilep", "seizure"],
          },
          {
            point: "Describes longitudinal triangulation methods (IQ, digit span, mirror-drawing, interviews, MRI/post-mortem)",
            keywords: ["longitudinal", "triangulation", "digit", "mirror", "mri", "interview"],
          },
          {
            point: "Reports declarative deficits: profound anterograde amnesia + graded retrograde amnesia (roughly 1–2 years; childhood intact)",
            keywords: ["anterograde", "retrograde", "1–2", "childhood", "declarative", "episodic"],
          },
          {
            point: "Reports preserved abilities: intact STM, IQ rose 104 → 118, and intact procedural motor learning on mirror-drawing",
            keywords: ["104", "118", "procedural", "intact stm", "stm stayed intact", "errors dropped"],
          },
        ],
        commonError: "Saying H.M. lost all memory and could not learn anything new, overlooking his intact STM, higher post-surgery IQ (118), childhood memories, and procedural mirror-drawing gains.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Cover all four marks cleanly: (1) surgery background, (2) longitudinal triangulation methods, (3) anterograde & graded retrograde deficits, and (4) intact STM, IQ (`104 → 118`), and mirror-drawing.",
          "Remember to name *procedural* motor learning explicitly alongside *declarative* amnesia.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q07",
        question:
          "After a mountain-biking collision, Omar cannot remember the last three years of secondary school, yet vividly recalls his primary school teachers from age 8. He remembers every new nurse he meets today and recalls yesterday's physiotherapy exercises cleanly. Identify Omar's exact type of **amnesia**, explain **why** his age-8 memories survived while the last three years were lost, and contrast Omar with **patient H.M.** [4 marks]",
        marks: 4,
        modelAnswer:
          "Omar has temporally graded retrograde amnesia — losing memories formed prior to his brain injury while keeping distant childhood memories. His age-8 memories survived because distant childhood memories had already completed gradual consolidation and were permanently stored across the neocortex, whereas memories from the recent three years were not yet fully consolidated and remained vulnerable to trauma. Because Omar learns new nurses' names and yesterday's exercises easily, he does not suffer from anterograde amnesia. This contrasts sharply with patient H.M., whose primary impairment was profound permanent anterograde declarative amnesia after bilateral hippocampal removal (alongside mild graded retrograde loss).",
        markScheme: [
          {
            point: "Identifies temporally graded retrograde amnesia",
            keywords: ["retrograde", "temporally graded", "graded"],
          },
          {
            point: "Explains survival of age-8 vs loss of recent 3 years via completed neocortical consolidation vs incomplete consolidation",
            keywords: ["neocortex", "neocortical", "consolidat", "vulnerable", "already"],
          },
          {
            point: "Notes intact post-injury learning proves absence of anterograde amnesia",
            keywords: ["no anterograde", "not suffer from anterograde", "without anterograde", "new nurses", "intact post-injury"],
          },
          {
            point: "Contrasts explicitly with H.M.'s severe permanent anterograde declarative amnesia",
            keywords: ["h.m.", "hm", "permanent anterograde", "profound", "bilateral"],
          },
        ],
        commonError: "Calling Omar's condition anterograde amnesia, or saying age-8 memories survived because 'they were stored in the cerebellum' instead of consolidated neocortical LTM.",
        difficulty: "core",
        guideRef: "brain-and-amnesia",
        hints: [
          "Are Omar's lost memories from *before* or *after* the bike crash?",
          "Explain temporal grading using **neocortical consolidation**, then highlight how Omar's intact new learning contrasts with **H.M.**",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q08",
        question:
          "Evaluate **Murdock's (1962)** serial position experiment by explaining **one methodological strength** and **one methodological limitation**, linking each clearly to validity or generalisability. [4 marks]",
        marks: 4,
        modelAnswer:
          "One methodological strength is high standardisation and experimental control: Murdock presented words at fixed rates of 1 or 2 seconds per word and scored objective free-recall totals within a strict 90-second limit. This controlled extraneous variables, producing high internal validity and easy replicability of the U-shaped serial position curve. However, a key limitation is low mundane realism (and student sampling): memorising lists of unrelated random English words in a laboratory does not reflect how people remember meaningful everyday conversations or stories, lowering ecological validity (and relying solely on 103 university psychology students restricts population generalisability).",
        markScheme: [
          {
            point: "Identifies controlled, standardised lab procedure (fixed 1–2 s rate, 90 s limit, objective scoring)",
            keywords: ["standardis", "standardiz", "fixed", "1 or 2", "90", "objective", "control"],
          },
          {
            point: "Links strength explicitly to high internal validity and/or replicability",
            keywords: ["internal validity", "replicab", "extraneous", "reliab"],
          },
          {
            point: "Identifies limitation: artificial disconnected word lists OR unrepresentative sample of 103 psychology students",
            keywords: ["unrelated", "artificial", "random", "disconnected", "103", "student sample"],
          },
          {
            point: "Links limitation explicitly to low mundane realism / ecological validity OR limited population generalisability",
            keywords: ["mundane realism", "ecological validity", "generalis", "generaliz"],
          },
        ],
        commonError: "Claiming Murdock (1962) was 'unethical' because students had to memorise 20 words, instead of evaluating internal validity, mundane realism, and student-sample generalisability.",
        difficulty: "core",
        guideRef: "processes-and-msm",
        hints: [
          "Structure both points as **Point → Evidence from Murdock's procedure → Impact on validity/generalisability**.",
          "Contrast strict timing controls (strength) with disconnected laboratory word lists or the student sample (limitation).",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q09",
        question:
          "A psychology teacher wants to run a controlled **laboratory experiment** testing whether **retroactive interference** is stronger when intervening items are **synonyms** compared with **unrelated 3-digit numbers** (inspired by **McGeoch & McDonald, 1931**). State:\n1. A **directional (one-tailed) hypothesis** with operationalised variables.\n2. Your chosen **experimental design** and **one** reason for choosing it.\n3. **One** ethical guideline you would uphold and how. [4 marks]",
        marks: 4,
        modelAnswer:
          "Directional hypothesis: Participants who study an intervening list of 15 synonyms after learning List A (15 adjectives) will recall significantly fewer List A words out of 15 on a 2-minute free-recall test than participants who study 15 unrelated 3-digit numbers. Experimental design: An independent measures design randomly assigning students to either the synonym or number condition. Reason: This avoids order effects and prevents carryover interference from learning multiple word lists in both conditions. Ethical guideline: Informed consent (or debriefing/right to withdraw) would be upheld by giving participants an information sheet explaining the memory task beforehand and reminding them they may stop at any time without penalty.",
        markScheme: [
          {
            point: "Writes a directional (one-tailed) hypothesis predicting fewer List A words recalled in the synonym condition with operationalised IV and DV",
            keywords: ["significantly fewer", "lower", "out of", "list a", "free-recall", "score"],
          },
          {
            point: "Names an appropriate experimental design (independent measures, matched pairs, or repeated measures with counterbalancing)",
            keywords: ["independent measures", "matched pairs", "repeated measures"],
          },
          {
            point: "Gives a valid methodological justification linked to that design (e.g. avoids order/carryover interference OR controls participant variables)",
            keywords: ["order effect", "carryover", "participant variable", "counterbalanc"],
          },
          {
            point: "Applies one relevant ethical guideline concretely (informed consent, right to withdraw, confidentiality, or debriefing)",
            keywords: ["informed consent", "right to withdraw", "debrief", "confidential", "anonym"],
          },
        ],
        commonError: "Writing a vague non-directional hypothesis ('there will be a difference in memory') without predicting the direction ('significantly fewer words') or specifying an exact recall score out of a total.",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "A **directional** hypothesis must state which condition scores **lower/fewer**, with exact numbers (e.g. words recalled out of 15).",
          "Match your design reason accurately: independent measures prevents carryover interference; repeated measures controls participant variables (with counterbalancing).",
          "Name a specific ethical guideline and state the concrete step taken to uphold it.",
        ],
      },
      {
        kind: "written",
        id: "memory-and-forgetting-p4-q10",
        question:
          "*'Forgetting in Long-Term Memory is caused mainly by retrieval failure rather than interference or permanent trace decay.'* **Discuss** this statement using psychological theories and named studies. [6 marks]",
        marks: 6,
        modelAnswer:
          "Strong evidence supports cue-dependent retrieval failure (Tulving's Encoding Specificity Principle), which argues LTM traces remain available but become inaccessible when encoding cues are absent at recall. For example, Godden & Baddeley (1975) showed scuba divers recalled roughly 40% more words when external land/underwater contexts matched, and Carter & Cassaday (1998) confirmed internal state-dependent cues using drowsy antihistamine versus alert states. However, interference theory provides an equally powerful competing explanation of LTM forgetting when similar memories compete or overwrite each other: McGeoch & McDonald (1931) proved retroactive interference was worst with synonymous intervening lists, and Baddeley & Hitch (1977) confirmed high ecological validity by showing rugby players forgot earlier opponents based on intervening games played rather than elapsed weeks. By contrast, pure trace decay struggles to explain LTM forgetting because Jenkins & Dallenbach (1924) found participants who slept recalled far more than waking participants over identical 1–8 hour intervals, while displacement applies strictly to limited-capacity STM (7 ± 2 slots), never unlimited LTM. In conclusion, LTM forgetting cannot be attributed to retrieval failure alone: cue absence explains temporary accessibility lapses, whereas proactive and retroactive interference play a major role whenever similar memories compete.",
        markScheme: [
          {
            point: "Explains cue-dependent retrieval failure (Tulving encoding specificity: trace available in LTM but inaccessible without cues)",
            keywords: ["encoding specificity", "tulving", "available", "inaccessible", "cue-dependent"],
          },
          {
            point: "Supports retrieval failure with named study evidence (Godden & Baddeley 1975 divers ~40% OR Carter & Cassaday 1998 state-dependent)",
            keywords: ["godden", "diver", "40%", "carter", "antihistamine", "context-dependent", "state-dependent"],
          },
          {
            point: "Presents interference counter-argument (PI/RI competition among similar LTM traces)",
            keywords: ["proactive", "retroactive", "similar", "competing", "overwrite"],
          },
          {
            point: "Supports interference with named study evidence (McGeoch & McDonald 1931 synonyms OR Baddeley & Hitch 1977 rugby players)",
            keywords: ["mcgeoch", "synonym", "rugby", "baddeley & hitch", "intervening games"],
          },
          {
            point: "Evaluates trace decay (Jenkins & Dallenbach 1924 sleep vs awake challenges pure LTM decay) and/or notes displacement is STM-only",
            keywords: ["jenkins", "sleep", "awake", "displacement", "stm"],
          },
          {
            point: "Reaches a balanced reasoned conclusion integrating both retrieval failure and interference in LTM",
            keywords: ["conclusion", "cannot be attributed", "both", "together", "depend"],
          },
        ],
        commonError: "Including Short-Term Memory displacement as a cause of LTM forgetting, or writing a one-sided essay that ignores interference and Jenkins & Dallenbach's critique of trace decay.",
        difficulty: "challenge",
        guideRef: "explanations-forgetting",
        hints: [
          "Support the statement first with **Tulving's encoding specificity** + **Godden & Baddeley (1975)** and/or **Carter & Cassaday (1998)**.",
          "Challenge the statement using **proactive/retroactive interference** + **McGeoch & McDonald (1931)** and **Baddeley & Hitch (1977)**.",
          "Address **trace decay** (**Jenkins & Dallenbach, 1924**) and note that displacement only fits STM, then end with a balanced conclusion.",
        ],
      },
    ],
  },
];
