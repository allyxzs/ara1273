// demo.ts — deterministic offline demo: 8 fictional candidates, fixed date.
import { assist } from "./recrutamento.ts";
import type { Analysis, CandidateInput, Lang } from "./recrutamento.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const CANDIDATOS_DEMO: CandidateInput[] = [
  { id: "C01", name: "Ana Ribeiro", role: "Product Designer", stage: "screening", score: 88, daysWaiting: 4, documentsComplete: true },
  { id: "C02", name: "Bruno Costa", role: "Backend Developer", stage: "interview", score: 91, daysWaiting: 9, documentsComplete: true },
  { id: "C03", name: "Carla Mendes", role: "Data Analyst", stage: "final", score: 79, daysWaiting: 12, documentsComplete: false },
  { id: "C04", name: "Diego Santos", role: "Support Specialist", stage: "applied", score: 42, daysWaiting: 8, documentsComplete: false },
  { id: "C05", name: "Elisa Rocha", role: "QA Engineer", stage: "offer", score: 86, daysWaiting: 5, documentsComplete: false },
  { id: "C06", name: "Felipe Alves", role: "Frontend Developer", stage: "screening", score: 67, daysWaiting: 16, documentsComplete: true },
  { id: "C07", name: "Gabriela Lima", role: "People Analyst", stage: "applied", score: 78, daysWaiting: 2, documentsComplete: true },
  { id: "C08", name: "Henrique Melo", role: "DevOps Engineer", stage: "interview", score: 73, daysWaiting: 3, documentsComplete: false },
];

export function executarDemo(lang: Lang = "en"): Analysis {
  return assist(CANDIDATOS_DEMO, DATA_REFERENCIA, lang);
}

const TXT: Record<Lang, Record<string, string>> = {
  en: {
    title: "ARA 1273 Recruitment Assistant",
    demo: "demo (fictional candidates)",
    candidates: "Candidates", actions: "Queued actions", saved: "Estimated time saved",
    minutes: "min", urgent: "urgent", stale: "waiting 7+ days",
    queue: "Automation queue (highest priority first — drafts only, nothing is sent):",
    note1: "Note: this only organizes and drafts locally. It never sends",
    note2: "messages and never decides a hire — human review is mandatory,",
    note3: "and every step must respect the law and anti-discrimination rules.",
  },
  pt: {
    title: "ARA 1273 Assistente de Recrutamento",
    demo: "demo (candidatos fictícios)",
    candidates: "Candidatos", actions: "Ações na fila", saved: "Tempo estimado economizado",
    minutes: "min", urgent: "urgentes", stale: "aguardando há 7+ dias",
    queue: "Fila de automação (maior prioridade primeiro — só rascunhos, nada é enviado):",
    note1: "Nota: isto só organiza e rascunha localmente. Nunca envia",
    note2: "mensagens nem decide contratação — revisão humana é obrigatória",
    note3: "e cada passo deve respeitar a lei e as regras antidiscriminação.",
  },
  es: {
    title: "ARA 1273 Asistente de Reclutamiento",
    demo: "demo (candidatos ficticios)",
    candidates: "Candidatos", actions: "Acciones en cola", saved: "Tiempo estimado ahorrado",
    minutes: "min", urgent: "urgentes", stale: "esperando 7+ días",
    queue: "Cola de automatización (mayor prioridad primero — solo borradores, nada se envía):",
    note1: "Nota: esto solo organiza y redacta localmente. Nunca envía",
    note2: "mensajes ni decide una contratación: la revisión humana es obligatoria",
    note3: "y cada paso debe respetar la ley y las normas antidiscriminación.",
  },
};

export function relatorio(
  a: Analysis = executarDemo(),
  lang: Lang = "en",
  titulo?: string,
): string {
  const t = TXT[lang];
  const s = a.summary;
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.candidates}: ${s.candidateCount} · ${t.actions}: ${s.actionCount} · ${t.saved}: ${s.minutesSaved} ${t.minutes} (${s.hoursSaved} h)`,
    `${t.urgent}: ${s.urgentCount} · ${t.stale}: ${s.staleCount} · schedule ${s.byType.schedule_interview} · documents ${s.byType.request_documents} · follow-up ${s.byType.follow_up} · feedback ${s.byType.draft_feedback}`,
    "",
    t.queue,
    ...a.queue.map((x) =>
      `  [${x.priority.padEnd(6)} ${String(x.priorityScore).padStart(3)}] ${x.type.padEnd(19)} ${x.candidateId} ${x.name} — ${x.reasonText} (+${x.minutesSaved} ${t.minutes})`),
    "",
    t.note1, t.note2, t.note3,
  ];
  return lines.join("\n") + "\n";
}
