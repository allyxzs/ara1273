// pagina.ts — trilingual (EN default / PT / ES) lilac screening-automation
// dashboard. Every UI string comes from DICIONARIOS; the language
// selector is visible, the preference persists in localStorage and
// <html lang> follows the choice. No external resources, no CDN.
import type { Lang } from "./recrutamento.ts";

export const DICIONARIOS: Record<Lang, Record<string, string>> = {
  en: {
    title: "Recruitment Assistant",
    subtitle: "Screening and scheduling automation queue — drafts only, nothing is sent",
    badge: "ARA 1273 · local & private",
    heroLabel: "Estimated time saved in this queue",
    heroUnit: "minutes",
    heroNote: "Sum of the repetitive minutes each queued draft replaces. A human reviews everything before any contact.",
    statCandidates: "Candidates",
    statActions: "Queued actions",
    statUrgent: "Urgent",
    statStale: "Waiting 7+ days",
    queueTitle: "Automation queue",
    queueNote: "Highest priority first. Open a draft, review it, then decide — the assistant never sends or decides.",
    screeningTitle: "Screening cards",
    screeningNote: "Every candidate you supplied, with stage, score, waiting time and documents.",
    inputTitle: "Your candidates (JSON)",
    inputNote: "Array of {name, role, stage, score, daysWaiting, documentsComplete} or {\"candidates\":[...]}. Stages: applied, screening, interview, final, offer, rejected, hired.",
    loadDemo: "Load fictional demo",
    run: "Build automation queue",
    filterAll: "All actions",
    action_schedule_interview: "Schedule interview",
    action_request_documents: "Request documents",
    action_follow_up: "Follow-up",
    action_draft_feedback: "Draft feedback",
    priority_urgent: "Urgent",
    priority_high: "High",
    priority_normal: "Normal",
    stage_applied: "Applied",
    stage_screening: "Screening",
    stage_interview: "Interview",
    stage_final: "Final",
    stage_offer: "Offer",
    stage_rejected: "Rejected",
    stage_hired: "Hired",
    score: "Score",
    daysWaiting: "days waiting",
    docsComplete: "Documents complete",
    docsMissing: "Documents missing",
    actionsFor: "queued actions",
    draftLabel: "Review draft",
    minutesSaved: "min saved",
    priorityScore: "priority",
    emptyQueue: "No repetitive action is due for these candidates right now.",
    errorPrefix: "Could not build the queue: ",
    loading: "Building queue…",
    footer: "Local only on 127.0.0.1:12730 · zero dependencies · no telemetry · human review is mandatory and every step must respect the law and anti-discrimination rules.",
    langLabel: "Language",
  },
  pt: {
    title: "Assistente de Recrutamento",
    subtitle: "Fila de automação de triagem e agendamentos — só rascunhos, nada é enviado",
    badge: "ARA 1273 · local e privado",
    heroLabel: "Tempo estimado economizado nesta fila",
    heroUnit: "minutos",
    heroNote: "Soma dos minutos repetitivos que cada rascunho na fila substitui. Uma pessoa revisa tudo antes de qualquer contato.",
    statCandidates: "Candidatos",
    statActions: "Ações na fila",
    statUrgent: "Urgentes",
    statStale: "Aguardando há 7+ dias",
    queueTitle: "Fila de automação",
    queueNote: "Maior prioridade primeiro. Abra um rascunho, revise e então decida — o assistente nunca envia nem decide.",
    screeningTitle: "Cartões de triagem",
    screeningNote: "Todos os candidatos informados, com etapa, score, tempo de espera e documentos.",
    inputTitle: "Seus candidatos (JSON)",
    inputNote: "Lista de {name, role, stage, score, daysWaiting, documentsComplete} ou {\"candidates\":[...]}. Etapas: applied, screening, interview, final, offer, rejected, hired.",
    loadDemo: "Carregar demo fictícia",
    run: "Montar fila de automação",
    filterAll: "Todas as ações",
    action_schedule_interview: "Agendar entrevista",
    action_request_documents: "Cobrar documentos",
    action_follow_up: "Follow-up",
    action_draft_feedback: "Rascunho de retorno",
    priority_urgent: "Urgente",
    priority_high: "Alta",
    priority_normal: "Normal",
    stage_applied: "Candidatura",
    stage_screening: "Triagem",
    stage_interview: "Entrevista",
    stage_final: "Final",
    stage_offer: "Proposta",
    stage_rejected: "Rejeitado",
    stage_hired: "Contratado",
    score: "Score",
    daysWaiting: "dias aguardando",
    docsComplete: "Documentos completos",
    docsMissing: "Documentos faltando",
    actionsFor: "ações na fila",
    draftLabel: "Revisar rascunho",
    minutesSaved: "min economizados",
    priorityScore: "prioridade",
    emptyQueue: "Nenhuma ação repetitiva vence para estes candidatos agora.",
    errorPrefix: "Não foi possível montar a fila: ",
    loading: "Montando a fila…",
    footer: "Somente local em 127.0.0.1:12730 · zero dependências · sem telemetria · revisão humana é obrigatória e cada passo deve respeitar a lei e as regras antidiscriminação.",
    langLabel: "Idioma",
  },
  es: {
    title: "Asistente de Reclutamiento",
    subtitle: "Cola de automatización de preselección y agendas — solo borradores, nada se envía",
    badge: "ARA 1273 · local y privado",
    heroLabel: "Tiempo estimado ahorrado en esta cola",
    heroUnit: "minutos",
    heroNote: "Suma de los minutos repetitivos que reemplaza cada borrador en cola. Una persona revisa todo antes de cualquier contacto.",
    statCandidates: "Candidatos",
    statActions: "Acciones en cola",
    statUrgent: "Urgentes",
    statStale: "Esperando 7+ días",
    queueTitle: "Cola de automatización",
    queueNote: "Mayor prioridad primero. Abre un borrador, revísalo y luego decide: el asistente nunca envía ni decide.",
    screeningTitle: "Tarjetas de preselección",
    screeningNote: "Todos los candidatos indicados, con etapa, puntuación, tiempo de espera y documentos.",
    inputTitle: "Tus candidatos (JSON)",
    inputNote: "Lista de {name, role, stage, score, daysWaiting, documentsComplete} o {\"candidates\":[...]}. Etapas: applied, screening, interview, final, offer, rejected, hired.",
    loadDemo: "Cargar demo ficticia",
    run: "Crear cola de automatización",
    filterAll: "Todas las acciones",
    action_schedule_interview: "Agendar entrevista",
    action_request_documents: "Pedir documentos",
    action_follow_up: "Seguimiento",
    action_draft_feedback: "Borrador de respuesta",
    priority_urgent: "Urgente",
    priority_high: "Alta",
    priority_normal: "Normal",
    stage_applied: "Postulación",
    stage_screening: "Preselección",
    stage_interview: "Entrevista",
    stage_final: "Final",
    stage_offer: "Oferta",
    stage_rejected: "Rechazado",
    stage_hired: "Contratado",
    score: "Puntuación",
    daysWaiting: "días esperando",
    docsComplete: "Documentos completos",
    docsMissing: "Documentos faltantes",
    actionsFor: "acciones en cola",
    draftLabel: "Revisar borrador",
    minutesSaved: "min ahorrados",
    priorityScore: "prioridad",
    emptyQueue: "Ninguna acción repetitiva vence para estos candidatos ahora.",
    errorPrefix: "No se pudo crear la cola: ",
    loading: "Creando la cola…",
    footer: "Solo local en 127.0.0.1:12730 · cero dependencias · sin telemetría · la revisión humana es obligatoria y cada paso debe respetar la ley y las normas antidiscriminación.",
    langLabel: "Idioma",
  },
};

const EXAMPLE = JSON.stringify({
  candidates: [
    { id: "C01", name: "Ana Ribeiro", role: "Product Designer", stage: "screening", score: 88, daysWaiting: 4, documentsComplete: true },
    { id: "C03", name: "Carla Mendes", role: "Data Analyst", stage: "final", score: 79, daysWaiting: 12, documentsComplete: false },
    { id: "C04", name: "Diego Santos", role: "Support Specialist", stage: "applied", score: 42, daysWaiting: 8, documentsComplete: false },
  ],
}, null, 2);

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1273 · Recruitment Assistant</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    background: radial-gradient(1100px 520px at 85% -10%, #3b2566 0%, transparent 60%),
      radial-gradient(800px 420px at -10% 30%, #2a1a4d 0%, transparent 55%), #120e1f;
    color:#f3efff; min-height:100vh; }
  .wrap { max-width:1180px; margin:0 auto; padding:22px 18px 40px; }
  header { display:flex; flex-wrap:wrap; gap:14px; align-items:center; justify-content:space-between; }
  .badge { display:inline-block; padding:6px 14px; border-radius:999px; font-size:12.5px;
    letter-spacing:.08em; text-transform:uppercase; color:#d8ccff;
    background:rgba(167,139,250,.16); border:1px solid rgba(196,181,253,.45); }
  .langs { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
  .langs span { color:#a99bc9; font-size:13px; }
  .langs button, .pill { cursor:pointer; border-radius:999px; padding:8px 16px; font-size:14px;
    color:#e6defc; background:rgba(255,255,255,.06); border:1px solid rgba(196,181,253,.35); }
  .langs button[aria-pressed="true"], .pill[aria-pressed="true"] {
    background:linear-gradient(135deg,#a78bfa,#7c3aed); color:#fff; border-color:transparent;
    box-shadow:0 0 18px rgba(167,139,250,.55); }
  h1 { font-size:clamp(30px,5vw,46px); margin:16px 0 4px; letter-spacing:-.02em; }
  h1 .lilac { background:linear-gradient(90deg,#e9d5ff,#a78bfa); -webkit-background-clip:text;
    background-clip:text; color:transparent; }
  .subtitle { color:#c9bdea; font-size:clamp(15px,2.4vw,18px); margin:0 0 22px; max-width:760px; }
  .hero { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr)); gap:16px; }
  .glass { background:rgba(255,255,255,.055); border:1px solid rgba(196,181,253,.28);
    border-radius:22px; padding:20px; backdrop-filter:blur(10px);
    box-shadow:0 18px 44px rgba(0,0,0,.35); }
  .heroLabel { color:#c9bdea; font-size:13px; text-transform:uppercase; letter-spacing:.09em; }
  .bigNum { font-size:clamp(58px,10vw,92px); font-weight:800; line-height:1.02;
    background:linear-gradient(120deg,#f3efff,#c4b5fd 55%,#8b5cf6);
    -webkit-background-clip:text; background-clip:text; color:transparent; }
  .bigUnit { font-size:20px; color:#d8ccff; font-weight:600; }
  .heroNote, .note { color:#a99bc9; font-size:14px; line-height:1.5; }
  .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr)); gap:12px; }
  .stat { background:rgba(255,255,255,.05); border:1px solid rgba(196,181,253,.22);
    border-radius:18px; padding:16px; }
  .stat b { display:block; font-size:38px; line-height:1; color:#e9d5ff; }
  .stat span { color:#a99bc9; font-size:13px; }
  section { margin-top:26px; }
  h2 { font-size:23px; margin:0 0 4px; }
  .filters { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0; }
  .timeline { position:relative; margin-left:10px; padding-left:26px;
    border-left:2px solid rgba(167,139,250,.4); display:grid; gap:12px; }
  .qcard { position:relative; background:rgba(255,255,255,.055);
    border:1px solid rgba(196,181,253,.26); border-radius:18px; padding:16px 18px; }
  .qcard::before { content:""; position:absolute; left:-35px; top:22px; width:14px; height:14px;
    border-radius:50%; background:#120e1f; border:3px solid #a78bfa;
    box-shadow:0 0 12px rgba(167,139,250,.8); }
  .qcard.urgent::before { border-color:#f0abfc; box-shadow:0 0 14px rgba(240,171,252,.9); }
  .qtop { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
  .tag { padding:4px 11px; border-radius:999px; font-size:12.5px; font-weight:700;
    background:rgba(167,139,250,.22); color:#e9d5ff; }
  .tag.urgent { background:rgba(240,171,252,.25); color:#fae8ff; }
  .tag.high { background:rgba(196,181,253,.35); }
  .qname { font-size:18px; font-weight:700; }
  .qmeta { color:#a99bc9; font-size:13.5px; }
  .qreason { color:#d8ccff; font-size:14.5px; margin:8px 0 0; line-height:1.45; }
  details { margin-top:10px; }
  summary { cursor:pointer; color:#c4b5fd; font-size:14px; font-weight:600; }
  .draft { margin-top:8px; padding:12px 14px; border-radius:12px; font-size:14.5px;
    line-height:1.55; background:rgba(18,14,31,.65); border:1px dashed rgba(196,181,253,.4); }
  .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr)); gap:12px; margin-top:14px; }
  .card { background:rgba(255,255,255,.05); border:1px solid rgba(196,181,253,.22);
    border-radius:18px; padding:16px; }
  .card .nm { font-weight:700; font-size:16.5px; }
  .card .role { color:#a99bc9; font-size:13.5px; margin-bottom:10px; }
  .row { display:flex; flex-wrap:wrap; gap:6px; }
  .chip { font-size:12.5px; padding:4px 10px; border-radius:999px;
    background:rgba(255,255,255,.07); color:#e6defc; }
  .chip.warn { background:rgba(240,171,252,.2); color:#fae8ff; }
  .chip.ok { background:rgba(167,139,250,.28); color:#f3efff; }
  textarea { width:100%; min-height:170px; resize:vertical; border-radius:14px; padding:14px;
    background:rgba(10,7,20,.75); color:#f3efff; border:1px solid rgba(196,181,253,.35);
    font-family:ui-monospace, Menlo, monospace; font-size:13.5px; }
  .actions { display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; }
  .btn { cursor:pointer; border-radius:999px; padding:11px 22px; font-size:15px; font-weight:700;
    border:1px solid rgba(196,181,253,.45); background:rgba(255,255,255,.06); color:#f3efff; }
  .btn.primary { background:linear-gradient(135deg,#c4b5fd,#7c3aed); color:#fff; border-color:transparent;
    box-shadow:0 8px 26px rgba(139,92,246,.5); }
  .error { display:none; margin-top:12px; padding:12px 16px; border-radius:12px;
    background:rgba(240,171,252,.14); border:1px solid rgba(240,171,252,.5); color:#fae8ff; }
  footer { margin-top:34px; color:#8d7fb8; font-size:13px; line-height:1.6; }
  @media (max-width:560px) { .timeline { margin-left:4px; padding-left:20px; }
    .qcard::before { left:-29px; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <span class="badge" data-i18n="badge"></span>
    <nav class="langs" aria-label="Language">
      <span data-i18n="langLabel"></span>
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>
  <h1><span class="lilac" data-i18n="title"></span></h1>
  <p class="subtitle" data-i18n="subtitle"></p>

  <div class="hero">
    <div class="glass">
      <div class="heroLabel" data-i18n="heroLabel"></div>
      <div><span class="bigNum" id="minutes">–</span> <span class="bigUnit" data-i18n="heroUnit"></span></div>
      <p class="heroNote" data-i18n="heroNote"></p>
    </div>
    <div class="stats">
      <div class="stat"><b id="stCandidates">–</b><span data-i18n="statCandidates"></span></div>
      <div class="stat"><b id="stActions">–</b><span data-i18n="statActions"></span></div>
      <div class="stat"><b id="stUrgent">–</b><span data-i18n="statUrgent"></span></div>
      <div class="stat"><b id="stStale">–</b><span data-i18n="statStale"></span></div>
    </div>
  </div>

  <section>
    <h2 data-i18n="queueTitle"></h2>
    <p class="note" data-i18n="queueNote"></p>
    <div class="filters" id="filters"></div>
    <div class="timeline" id="queue"></div>
  </section>

  <section>
    <h2 data-i18n="screeningTitle"></h2>
    <p class="note" data-i18n="screeningNote"></p>
    <div class="cards" id="cards"></div>
  </section>

  <section class="glass">
    <h2 data-i18n="inputTitle"></h2>
    <p class="note" data-i18n="inputNote"></p>
    <textarea id="input" spellcheck="false"></textarea>
    <div class="actions">
      <button type="button" class="btn primary" id="run" data-i18n="run"></button>
      <button type="button" class="btn" id="demo" data-i18n="loadDemo"></button>
    </div>
    <div class="error" id="error" role="alert"></div>
  </section>

  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
"use strict";
const DICT = JSON.parse(document.getElementById("i18n-data").textContent);
const EXAMPLE = ${JSON.stringify(EXAMPLE)};
const TYPES = ["schedule_interview","request_documents","follow_up","draft_feedback"];
let lang = localStorage.getItem("ara1273-lang") || "en";
if (!DICT[lang]) lang = "en";
let filter = "all";
let last = null;      // last analysis payload
let lastInput = null; // null = demo, otherwise parsed JSON input
const $ = (id) => document.getElementById(id);
const t = (k) => (DICT[lang] && DICT[lang][k]) || DICT.en[k] || k;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function applyLang() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1273 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
  });
  renderFilters();
  if (last) render(last);
}

function renderFilters() {
  const box = $("filters");
  box.innerHTML = "";
  ["all", ...TYPES].forEach((f) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pill";
    b.textContent = f === "all" ? t("filterAll") : t("action_" + f);
    b.setAttribute("aria-pressed", filter === f ? "true" : "false");
    b.addEventListener("click", () => { filter = f; renderFilters(); if (last) render(last); });
    box.appendChild(b);
  });
}

function render(a) {
  last = a;
  const s = a.summary;
  $("minutes").textContent = s.minutesSaved;
  $("stCandidates").textContent = s.candidateCount;
  $("stActions").textContent = s.actionCount;
  $("stUrgent").textContent = s.urgentCount;
  $("stStale").textContent = s.staleCount;
  const queue = a.queue.filter((x) => filter === "all" || x.type === filter);
  $("queue").innerHTML = queue.length ? queue.map((x) =>
    '<article class="qcard ' + esc(x.priority) + '">' +
      '<div class="qtop"><span class="tag ' + esc(x.priority) + '">' + esc(t("priority_" + x.priority)) +
        " · " + x.priorityScore + '</span>' +
      '<span class="tag">' + esc(t("action_" + x.type)) + '</span>' +
      '<span class="qname">' + esc(x.name) + '</span>' +
      '<span class="qmeta">' + esc(x.role || "") + " · " + esc(t("stage_" + x.stage)) +
        " · +" + x.minutesSaved + " " + esc(t("minutesSaved")) + '</span></div>' +
      '<p class="qreason">' + esc(x.reasonText) + '</p>' +
      '<details><summary>' + esc(t("draftLabel")) + '</summary>' +
      '<div class="draft">' + esc(x.draft) + '</div></details>' +
    '</article>').join("")
    : '<p class="note">' + esc(t("emptyQueue")) + '</p>';
  $("cards").innerHTML = a.candidates.map((c) =>
    '<article class="card"><div class="nm">' + esc(c.name) + '</div>' +
    '<div class="role">' + esc(c.role || "—") + '</div><div class="row">' +
    '<span class="chip">' + esc(t("stage_" + c.stage)) + '</span>' +
    '<span class="chip">' + esc(t("score")) + " " + c.score + '</span>' +
    '<span class="chip' + (c.daysWaiting >= 7 ? " warn" : "") + '">' + c.daysWaiting + " " + esc(t("daysWaiting")) + '</span>' +
    '<span class="chip ' + (c.documentsComplete ? "ok" : "warn") + '">' +
      esc(t(c.documentsComplete ? "docsComplete" : "docsMissing")) + '</span>' +
    '<span class="chip">' + c.actionCount + " " + esc(t("actionsFor")) + '</span>' +
    '</div></article>').join("");
}

function showError(msg) {
  const e = $("error");
  e.textContent = msg ? t("errorPrefix") + msg : "";
  e.style.display = msg ? "block" : "none";
}

async function load() {
  showError("");
  try {
    let r;
    if (lastInput === null) {
      r = await fetch("/api/demo?lang=" + lang);
    } else {
      r = await fetch("/api/assist", { method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ candidates: lastInput, lang: lang }) });
    }
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || r.status);
    render(data);
  } catch (err) { showError(String(err.message || err)); }
}

document.querySelectorAll("[data-lang]").forEach((b) => {
  b.addEventListener("click", () => {
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1273-lang", lang);
    applyLang();
    load(); // re-draft in the new language
  });
});
$("run").addEventListener("click", () => {
  try {
    const parsed = JSON.parse($("input").value);
    lastInput = Array.isArray(parsed) ? parsed : parsed.candidates;
    if (!Array.isArray(lastInput)) throw new Error(t("inputNote"));
    load();
  } catch (err) { showError(String(err.message || err)); }
});
$("demo").addEventListener("click", () => { lastInput = null; load(); });

$("input").value = EXAMPLE;
applyLang();
load();
</script>
</body>
</html>
`;
}
