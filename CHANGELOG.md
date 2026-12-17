# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1273 Recruitment Assistant (Assistente de
  Recrutamento), family 12xx Trabalho, Negócios & Produção.
- Automation rules over candidate records (stage, score, days waiting,
  documents complete) building a prioritized local queue: schedule
  interview, request documents, follow-up and draft feedback, each
  with a ready-to-review draft and a minutes-saved estimate. Nothing
  is sent and no hiring decision is made.
- CLI: `demo`, `assist <candidates.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` for reports and drafts.
- Local API on 127.0.0.1:12730 (`/api/health`, `/api/demo`,
  `POST /api/assist`) and a trilingual lilac dashboard (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (8 fictional candidates, 2026-12-17) and chart.
