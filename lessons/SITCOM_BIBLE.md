# Control Group — Year 11 IGCSE Psychology Sitcom Bible

## Show Premise
**Control Group** is a mockumentary comedy set in **Room P2** (Psychology Lab (CIE 0266), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 11 IGCSE Psychology** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `tara` | TARA SINGH, 15 | `af_bella` | Year 11 Psychology student · Mixes up IV, DV and confounding variables. |
| `dr_kerr` | DR KERR | `bf_emma` | IGCSE Psychology Lead · Insists on exact sample sizes & ethics. |
| `hippo` | HIPPO | `am_puck` | Hippocampus memory orb · Obsessed with STM, LTM, schemas & dreams. |
| `ethics` | ETHICS | `bm_george` | Clipboard guardian · Checks consent, debrief & right to withdraw. |
| `stat` | STAT | `af_sky` | Research-methods shield · Guards mean, median, mode & validity. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "psy"]`.

## Visual Kit (`lessons/engine/psy.js`)
- `psyDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `psyTitle(parent, epLine)` — Cold-open / title card for **CONTROL GROUP**.
- `psyRoom(parent)` & `psyStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `psyCast(parent, kind, o)` — Animated cast puppets (`tara, dr_kerr, hippo, ethics, stat`).
- `psyCard`, `psySteps`, `psyCompare`, `psyStamp`, `psyQuizScene(S, o)`.
