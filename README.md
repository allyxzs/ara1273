# ARA 1273 · Recruitment Assistant

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1273 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1273 logo" width="96">

**The repetitive side of recruiting, queued as drafts — locally, privately, and never sent for you.**

ARA 1273 (family 12xx, Trabalho, Negócios & Produção) automates the
repetitive tasks of recruiting. You describe candidates — name, role,
stage, score, days waiting, documents complete — and transparent rules
build a **prioritized automation queue**: schedule the next interview,
request missing documents, follow up with whoever has been waiting too
long, and draft a respectful feedback reply. Every queued action comes
with a ready-to-review draft text and an estimate of the minutes it
saves. **Nothing is ever sent**: no e-mail, no calendar invite, no
hiring decision. A human reviews, edits and decides.

## What it does

- **Schedule interview** — score ≥ 75 with documents complete in
  `applied`/`screening`, or score ≥ 85 in `interview` (next/final step).
- **Request documents** — documents incomplete for the current stage
  (urgent in `final`/`offer` when the wait grows).
- **Follow-up** — waiting 7+ days without a next step, or an `offer`
  waiting 3+ days for an answer.
- **Draft feedback** — score below 50 after 5+ days, or a `rejected`
  process whose feedback is still pending. Always a draft for human
  review, never an automatic rejection.
- **Priority score** per action (urgent / high / normal), queue sorted
  highest first, plus **minutes saved** per action type
  (schedule 12, documents 8, follow-up 6, feedback 10) and totals.
- **Trilingual**: full web UI in English (default), Portuguese and
  Spanish with a visible EN/PT/ES selector and a saved preference;
  CLI reports and drafts accept `--lang en|pt|es`.

## Demo (real output)

Deterministic, offline, 8 fictional candidates, reference date
2026-12-17:

```console
$ ./bin/ara1273 demo
ARA 1273 Recruitment Assistant — demo (fictional candidates) (2026-12-17)
Candidates: 8 · Queued actions: 11 · Estimated time saved: 94 min (1.57 h)
urgent: 2 · waiting 7+ days: 4 · schedule 3 · documents 3 · follow-up 4 · feedback 1

Automation queue (highest priority first — drafts only, nothing is sent):
  [urgent  82] request_documents   C03 Carla Mendes — Documents are incomplete for the current stage (+8 min)
  [urgent  81] schedule_interview  C02 Bruno Costa — Score at or above 85 in interview stage, documents complete (+12 min)
  [high    79] schedule_interview  C01 Ana Ribeiro — Score at or above 75, documents complete, still in early stage (+12 min)
  ...
```

![ARA 1273 dashboard](assets/print.png)

![Minutes saved by automation type](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping). Zero
dependencies, no build step, no network access.

```bash
./bin/ara1273 demo                              # fictional demo
./bin/ara1273 demo --lang pt                    # report + drafts in Portuguese
./bin/ara1273 assist exemplo/candidates.json    # queue from your JSON file
./bin/ara1273 assist file.json --json --lang es # full queue as JSON, Spanish drafts
./bin/ara1273 grafico                           # print assets/grafico.svg
./bin/ara1273 serve                             # dashboard at http://127.0.0.1:12730/
./bin/ara1273 --version
make check                                      # tests + deterministic chart diff
```

Input JSON: an array of candidates, or `{"candidates":[...]}`. Each
candidate: `name`, `stage`
(`applied|screening|interview|final|offer|rejected|hired`), `score`
(0–100), `daysWaiting` (0–365), and optionally `id`, `role`,
`documentsComplete` (true/false). Portuguese/Spanish field aliases
(`nome`, `etapa`, `diasAguardando`, …) are also accepted.

## Local API

Served only on `127.0.0.1:12730`:

| Route | Description |
| --- | --- |
| `GET /` | Trilingual lilac dashboard (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1273","porta":12730}` |
| `GET /api/demo?lang=en\|pt\|es` | Fictional demo queue as JSON |
| `POST /api/assist` | Body: `{"candidates":[...],"lang":"en"}` → queue JSON |

## Tests

```bash
node --test tests/*.test.ts   # or: make test
make check                    # tests + chart diff + demo/assist smoke runs
```

The suite covers the automation rules, priority ordering, minutes
saved, validation errors, deterministic demo/chart, the HTTP API, and
the trilingual contract (same i18n key set in EN/PT/ES, selector,
saved preference, three READMEs linking to each other).

## Privacy

Local and private by design: the server binds only to `127.0.0.1:12730`,
there is no CDN, no telemetry and no external network call. Candidate
data you type or load never leaves your machine, and nothing is stored
by the agent.

## Honest limits

- It **does not send messages**, book calendars, read résumés or talk to
  any ATS — it only organizes and drafts locally.
- It **does not decide hiring**. Scores and stages are whatever you
  supply; the rules are simple, transparent thresholds, not a model of
  a person.
- **Human review is mandatory** before any contact, and every step of a
  real process must respect the law and anti-discrimination rules. Never
  use a score you cannot explain, and never let a draft go out unread.
- Minutes-saved figures are a fixed, stated estimate per action type,
  not a measurement of your process.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
