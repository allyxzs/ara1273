import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1273", porta: 12730 });
});

test("GET /api/demo returns the fictional queue, localized on request", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.candidateCount, 8);
  assert.ok(d.queue.length > 0);
  const pt = await (await fetch(`${baseUrl}/api/demo?lang=pt`)).json();
  assert.notEqual(pt.queue[0].draft, d.queue[0].draft);
});

test("POST /api/assist builds a queue from user candidates", async () => {
  const r = await fetch(`${baseUrl}/api/assist`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ candidates: [
      { id: "Z1", name: "Ana Ribeiro", stage: "screening", score: 88, daysWaiting: 4, documentsComplete: true },
      { id: "Z2", name: "Carla Mendes", stage: "final", score: 79, daysWaiting: 12, documentsComplete: false },
    ] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.summary.candidateCount, 2);
  assert.ok(d.queue.some((a: { type: string }) => a.type === "schedule_interview"));
  assert.ok(d.queue.some((a: { type: string }) => a.type === "request_documents"));
});

test("POST /api/assist rejects invalid JSON and invalid candidates", async () => {
  const bad = await fetch(`${baseUrl}/api/assist`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/assist`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ candidates: [{ name: "Z", stage: "applied", score: 999, daysWaiting: 1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1273"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
