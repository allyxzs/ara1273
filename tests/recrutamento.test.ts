import { test } from "node:test";
import assert from "node:assert/strict";
import { assist, ErroRecrutamento, MINUTES_SAVED } from "../src/recrutamento.ts";
import { executarDemo, CANDIDATOS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const one = (c: object) => assist([c]);

test("ready candidate in screening queues a schedule-interview draft", () => {
  const a = one({ name: "Ana Ribeiro", role: "Designer", stage: "screening", score: 88, daysWaiting: 4, documentsComplete: true });
  assert.equal(a.queue.length, 1);
  assert.equal(a.queue[0].type, "schedule_interview");
  assert.equal(a.queue[0].reason, "ready_to_schedule");
  assert.equal(a.queue[0].minutesSaved, MINUTES_SAVED.schedule_interview);
  assert.match(a.queue[0].draft, /Ana/);
  assert.match(a.queue[0].draft, /review before sending/);
});

test("incomplete documents in final/offer are urgent document requests", () => {
  const a = one({ name: "Carla Mendes", stage: "final", score: 79, daysWaiting: 12, documentsComplete: false });
  const doc = a.queue.find((x) => x.type === "request_documents");
  assert.ok(doc);
  assert.equal(doc.priority, "urgent"); // 55 + 12 + 15 = 82
  assert.equal(doc.priorityScore, 82);
});

test("waiting 7+ days queues follow-up; offer waiting 3+ days too", () => {
  const stale = one({ name: "Felipe Alves", stage: "screening", score: 67, daysWaiting: 16, documentsComplete: true });
  assert.deepEqual(stale.queue.map((x) => x.type), ["follow_up"]);
  assert.equal(stale.summary.staleCount, 1);
  const offer = one({ name: "Elisa Rocha", stage: "offer", score: 86, daysWaiting: 4, documentsComplete: true });
  assert.deepEqual(offer.queue.map((x) => x.reason), ["offer_waiting"]);
});

test("low score after 5+ days drafts feedback for human review, never a decision", () => {
  const a = one({ name: "Diego Santos", stage: "applied", score: 42, daysWaiting: 8, documentsComplete: false });
  const fb = a.queue.find((x) => x.type === "draft_feedback");
  assert.ok(fb);
  assert.equal(fb.reason, "below_threshold_review");
  assert.match(fb.draft, /human review/);
});

test("rejected queues pending feedback; hired queues nothing", () => {
  const r = one({ name: "X Y", stage: "rejected", score: 60, daysWaiting: 3, documentsComplete: true });
  assert.deepEqual(r.queue.map((x) => x.reason), ["terminal_feedback"]);
  const h = one({ name: "X Y", stage: "hired", score: 95, daysWaiting: 30, documentsComplete: false });
  assert.equal(h.queue.length, 0);
  assert.equal(h.summary.staleCount, 0);
});

test("queue is sorted by priority and minutes saved add up", () => {
  const a = executarDemo();
  const scores = a.queue.map((x) => x.priorityScore);
  assert.deepEqual(scores, [...scores].sort((x, y) => y - x));
  assert.equal(a.summary.minutesSaved,
    a.queue.reduce((s, x) => s + x.minutesSaved, 0));
  assert.equal(a.summary.actionCount, a.queue.length);
  assert.equal(a.summary.candidateCount, CANDIDATOS_DEMO.length);
  assert.ok(a.summary.byType.schedule_interview >= 2);
  assert.ok(a.summary.byType.request_documents >= 2);
  assert.ok(a.summary.byType.follow_up >= 2);
  assert.ok(a.summary.byType.draft_feedback >= 1);
});

test("demo is deterministic and localized drafts differ per language", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.equal(executarDemo().summary.referenceDate, "2026-12-17");
  const pt = executarDemo("pt").queue[0];
  const es = executarDemo("es").queue[0];
  const en = executarDemo("en").queue[0];
  assert.notEqual(pt.draft, en.draft);
  assert.notEqual(es.draft, en.draft);
  assert.match(pt.draft, /revisar antes de enviar/);
  assert.match(es.draft, /revisar antes de enviar/);
});

test("aliases and wrapper object are accepted", () => {
  const a = assist({ candidatos: [{ nome: "Ana", etapa: "triagem", score: 90, diasAguardando: 1, documentosCompletos: true }] });
  assert.equal(a.candidates[0].stage, "screening");
  assert.equal(a.queue[0].type, "schedule_interview");
});

test("invalid input is rejected with clear errors", () => {
  assert.throws(() => assist([]), ErroRecrutamento);
  assert.throws(() => assist({ nope: 1 }), ErroRecrutamento);
  assert.throws(() => one({ name: "", stage: "applied", score: 50, daysWaiting: 1 }), /name/);
  assert.throws(() => one({ name: "A", stage: "moon", score: 50, daysWaiting: 1 }), /stage/);
  assert.throws(() => one({ name: "A", stage: "applied", score: 101, daysWaiting: 1 }), /score/);
  assert.throws(() => one({ name: "A", stage: "applied", score: 50, daysWaiting: -1 }), /daysWaiting/);
  assert.throws(() => one({ name: "A", stage: "applied", score: 50, daysWaiting: 1, documentsComplete: "yes" }), /documentsComplete/);
  assert.throws(() => assist([
    { id: "C1", name: "A", stage: "applied", score: 50, daysWaiting: 1 },
    { id: "C1", name: "B", stage: "applied", score: 50, daysWaiting: 1 },
  ]), /duplicate/);
});

test("grafico is deterministic SVG with the demo totals", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes("ARA 1273"));
  assert.ok(svg.includes(`${executarDemo().summary.minutesSaved} min`));
});
