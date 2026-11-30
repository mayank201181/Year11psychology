import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, checkWithTraps } from "../lib/answerCheck.ts";
import type { AnswerSpec } from "../lib/types.ts";
import { guide } from "../lib/topics/motivation-and-needs/guide.ts";

type Q = { id?: string; question?: string; answer?: AnswerSpec };

function find(node: unknown, match: (q: Q) => boolean): Q | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Q).answer && match(node as Q)) return node as Q;
  for (const child of Object.values(node as Record<string, unknown>)) {
    const hit = find(child, match);
    if (hit) return hit;
  }
  return undefined;
}

function specOf(source: unknown, id: string): AnswerSpec {
  const q = find(source, (x) => x.id === id);
  assert.ok(q?.answer, `question ${id} not found`);
  return q.answer;
}

function assertExact(spec: AnswerSpec, label: string, right: string, wrong: string[]) {
  assert.equal(spec.type === "text" && spec.exact, true, `${label} should be exact`);
  assert.equal(checkAnswer(spec, right).status, "correct", `${label}: ${right}`);
  assert.equal(checkAnswer(spec, `  ${right.toUpperCase()} `).status, "correct", `${label}: case/whitespace`);
  for (const w of wrong) assert.equal(checkWithTraps(spec, w).status, "incorrect", `${label}: ${w}`);
}

test("'amotivation' check is exact: plain 'motivation' is no longer accepted", () => {
  const q = find(guide, (x) => x.answer?.type === "text" && x.answer.accept.includes("amotivation"));
  assert.ok(q?.answer, "amotivation check not found");
  assertExact(q.answer, "amotivation", "amotivation", ["motivation", "amotivaton", "demotivation"]);
  assert.equal(checkAnswer(q.answer, "a-motivation").status, "correct");
});

test("questions without exact keep their typo tolerance", () => {
  const term: AnswerSpec = { type: "text", accept: ["hippocampus"] };
  assert.equal(checkAnswer(term, "hipocampus").status, "correct");
  assert.equal(checkAnswer({ ...term, exact: true }, "hipocampus").status, "incorrect");
});
