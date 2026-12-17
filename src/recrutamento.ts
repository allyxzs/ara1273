// recrutamento.ts — core of ARA 1273 Recruitment Assistant
// (Assistente de Recrutamento). Pure, testable automation rules over
// candidate records you supply: name, stage, score, days waiting and
// whether documents are complete. The output is a prioritized local
// action queue (schedule interview, request documents, follow-up,
// draft feedback) with ready-to-review draft texts and an estimate of
// minutes saved. Nothing is ever sent: no e-mail, no calendar invite,
// no hiring decision. A human reviews every draft before any contact.

export type Lang = "en" | "pt" | "es";
export type Stage =
  | "applied" | "screening" | "interview" | "final" | "offer"
  | "rejected" | "hired";
export type ActionType =
  | "schedule_interview" | "request_documents" | "follow_up" | "draft_feedback";
export type Priority = "urgent" | "high" | "normal";

export class ErroRecrutamento extends Error {}

export interface CandidateInput {
  id?: string;
  name: string;
  role?: string;
  stage: Stage | string;
  score: number;
  daysWaiting: number;
  documentsComplete?: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  stage: Stage;
  score: number;
  daysWaiting: number;
  documentsComplete: boolean;
  actionCount: number;
  highestPriorityScore: number;
}

export interface Action {
  candidateId: string;
  name: string;
  role: string;
  stage: Stage;
  type: ActionType;
  priority: Priority;
  priorityScore: number;
  reason: string;
  reasonText: string;
  minutesSaved: number;
  draft: string;
}

export interface Summary {
  referenceDate: string;
  candidateCount: number;
  actionCount: number;
  minutesSaved: number;
  hoursSaved: number;
  urgentCount: number;
  staleCount: number;
  readyToSchedule: number;
  missingDocuments: number;
  averageScore: number;
  byType: Record<ActionType, number>;
  byStage: Record<string, number>;
}

export interface Analysis {
  candidates: Candidate[];
  queue: Action[];
  summary: Summary;
}

/** Minutes a recruiter typically spends doing each task by hand. */
export const MINUTES_SAVED: Record<ActionType, number> = {
  schedule_interview: 12,
  request_documents: 8,
  follow_up: 6,
  draft_feedback: 10,
};

export function parseLang(v: unknown): Lang {
  return v === "pt" || v === "es" ? v : "en";
}

const STAGE_ALIASES: Record<string, Stage> = {
  applied: "applied", candidatura: "applied", postulado: "applied",
  screening: "screening", triagem: "screening", preseleccion: "screening",
  "preselección": "screening",
  interview: "interview", entrevista: "interview",
  final: "final", offer: "offer", proposta: "offer", oferta: "offer",
  rejected: "rejected", rejeitado: "rejected", rechazado: "rejected",
  hired: "hired", contratado: "hired",
};

const TERMINAL: ReadonlySet<Stage> = new Set(["rejected", "hired"]);

const REASONS: Record<string, Record<Lang, string>> = {
  ready_to_schedule: {
    en: "Score at or above 75, documents complete, still in early stage",
    pt: "Score de 75 ou mais, documentos completos, ainda em etapa inicial",
    es: "Puntuación de 75 o más, documentos completos, aún en etapa inicial",
  },
  ready_for_final: {
    en: "Score at or above 85 in interview stage, documents complete",
    pt: "Score de 85 ou mais na etapa de entrevista, documentos completos",
    es: "Puntuación de 85 o más en entrevista, documentos completos",
  },
  documents_incomplete: {
    en: "Documents are incomplete for the current stage",
    pt: "Documentos incompletos para a etapa atual",
    es: "Documentos incompletos para la etapa actual",
  },
  waiting_too_long: {
    en: "Waiting 7 days or more without a next step",
    pt: "Aguardando há 7 dias ou mais sem próximo passo",
    es: "Esperando 7 días o más sin un siguiente paso",
  },
  offer_waiting: {
    en: "Offer stage waiting 3 days or more for an answer",
    pt: "Etapa de proposta aguardando resposta há 3 dias ou mais",
    es: "Etapa de oferta esperando respuesta desde hace 3 días o más",
  },
  below_threshold_review: {
    en: "Score below 50 after 5+ days — draft a respectful reply for human review",
    pt: "Score abaixo de 50 após 5+ dias — rascunhar retorno respeitoso para revisão humana",
    es: "Puntuación menor de 50 tras 5+ días — redactar respuesta respetuosa para revisión humana",
  },
  terminal_feedback: {
    en: "Process closed as rejected — feedback draft still pending",
    pt: "Processo encerrado como rejeitado — rascunho de retorno pendente",
    es: "Proceso cerrado como rechazado — borrador de respuesta pendiente",
  },
};

function draftFor(type: ActionType, reason: string, name: string, role: string, lang: Lang): string {
  const first = name.split(/\s+/)[0];
  const rolePart = role ? ` (${role})` : "";
  const T: Record<string, Record<Lang, string>> = {
    schedule_interview: {
      en: `Hi ${first}, good news: we would like to invite you to the next interview step${rolePart}. Could you share a few times that work for you this week? [review before sending]`,
      pt: `Olá ${first}, boa notícia: queremos convidar você para a próxima etapa de entrevista${rolePart}. Pode compartilhar alguns horários disponíveis nesta semana? [revisar antes de enviar]`,
      es: `Hola ${first}, buenas noticias: queremos invitarte a la siguiente etapa de entrevista${rolePart}. ¿Podrías compartir algunos horarios disponibles esta semana? [revisar antes de enviar]`,
    },
    request_documents: {
      en: `Hi ${first}, to keep your process moving${rolePart} we still need your pending documents. Could you send them when you can? [review before sending]`,
      pt: `Olá ${first}, para dar andamento ao seu processo${rolePart} ainda precisamos dos seus documentos pendentes. Pode enviá-los quando puder? [revisar antes de enviar]`,
      es: `Hola ${first}, para avanzar con tu proceso${rolePart} aún necesitamos tus documentos pendientes. ¿Podrías enviarlos cuando puedas? [revisar antes de enviar]`,
    },
    follow_up: {
      en: `Hi ${first}, just checking in on your process${rolePart} — thank you for your patience. We will share the next step shortly. [review before sending]`,
      pt: `Olá ${first}, passando para atualizar você sobre o seu processo${rolePart} — obrigado pela paciência. Compartilharemos o próximo passo em breve. [revisar antes de enviar]`,
      es: `Hola ${first}, te escribimos para actualizarte sobre tu proceso${rolePart}: gracias por tu paciencia. Compartiremos el siguiente paso pronto. [revisar antes de enviar]`,
    },
    draft_feedback: {
      en: `Hi ${first}, thank you for your interest${rolePart} and for the time you dedicated to the process. After careful human review, we will not move forward this time, and we wish you success in your next steps. [review before sending]`,
      pt: `Olá ${first}, obrigado pelo interesse${rolePart} e pelo tempo dedicado ao processo. Após revisão humana cuidadosa, não seguiremos desta vez e desejamos sucesso nos próximos passos. [revisar antes de enviar]`,
      es: `Hola ${first}, gracias por tu interés${rolePart} y por el tiempo dedicado al proceso. Tras una revisión humana cuidadosa, no seguiremos esta vez y te deseamos éxito en tus próximos pasos. [revisar antes de enviar]`,
    },
  };
  void reason;
  return T[type][lang];
}

function priorityOf(score: number): Priority {
  return score >= 80 ? "urgent" : score >= 60 ? "high" : "normal";
}

function asRecord(v: unknown): Record<string, unknown> {
  if (typeof v !== "object" || v === null || Array.isArray(v))
    throw new ErroRecrutamento("each candidate must be a JSON object");
  return v as Record<string, unknown>;
}

function pick(r: Record<string, unknown>, keys: string[]): unknown {
  for (const k of keys) if (r[k] !== undefined) return r[k];
  return undefined;
}

function normalize(raw: unknown, index: number): Omit<Candidate, "actionCount" | "highestPriorityScore"> {
  const r = asRecord(raw);
  const name = pick(r, ["name", "nome", "nombre"]);
  if (typeof name !== "string" || name.trim() === "")
    throw new ErroRecrutamento(`candidate #${index + 1}: name must be a non-empty string`);
  const stageRaw = pick(r, ["stage", "etapa"]);
  const stage = typeof stageRaw === "string"
    ? STAGE_ALIASES[stageRaw.trim().toLowerCase()] : undefined;
  if (!stage)
    throw new ErroRecrutamento(
      `candidate ${name}: stage must be one of applied|screening|interview|final|offer|rejected|hired`);
  const score = pick(r, ["score", "pontuacao", "puntuacion"]);
  if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 100)
    throw new ErroRecrutamento(`candidate ${name}: score must be a number 0..100`);
  const days = pick(r, ["daysWaiting", "diasAguardando", "diasEsperando"]);
  if (typeof days !== "number" || !Number.isInteger(days) || days < 0 || days > 365)
    throw new ErroRecrutamento(`candidate ${name}: daysWaiting must be an integer 0..365`);
  const docs = pick(r, ["documentsComplete", "documentosCompletos", "documentosCompletosEs"]);
  if (docs !== undefined && typeof docs !== "boolean")
    throw new ErroRecrutamento(`candidate ${name}: documentsComplete must be true or false`);
  const idRaw = pick(r, ["id"]);
  const roleRaw = pick(r, ["role", "cargo", "puesto"]);
  return {
    id: typeof idRaw === "string" && idRaw.trim() ? idRaw.trim() : `C${index + 1}`,
    name: name.trim(),
    role: typeof roleRaw === "string" ? roleRaw.trim() : "",
    stage,
    score,
    daysWaiting: days,
    documentsComplete: docs === true,
  };
}

export function extractCandidates(input: unknown): unknown[] {
  if (Array.isArray(input)) return input;
  const r = asRecord(input);
  const list = pick(r, ["candidates", "candidatos"]);
  if (Array.isArray(list)) return list;
  throw new ErroRecrutamento('input must be an array of candidates or {"candidates":[...]}');
}

export function assist(
  input: unknown,
  referenceDate = "2026-12-17",
  lang: Lang = "en",
): Analysis {
  const rawList = extractCandidates(input);
  if (rawList.length === 0) throw new ErroRecrutamento("at least one candidate is required");
  if (rawList.length > 500) throw new ErroRecrutamento("at most 500 candidates per run");
  const base = rawList.map(normalize);
  const seen = new Set<string>();
  for (const c of base) {
    if (seen.has(c.id)) throw new ErroRecrutamento(`duplicate candidate id: ${c.id}`);
    seen.add(c.id);
  }

  const queue: Action[] = [];
  const push = (
    c: (typeof base)[number], type: ActionType, reason: string, priorityScore: number,
  ) => {
    const ps = Math.round(priorityScore);
    queue.push({
      candidateId: c.id, name: c.name, role: c.role, stage: c.stage, type,
      priority: priorityOf(ps), priorityScore: ps, reason,
      reasonText: REASONS[reason][lang],
      minutesSaved: MINUTES_SAVED[type],
      draft: draftFor(type, reason, c.name, c.role, lang),
    });
  };

  for (const c of base) {
    if (c.stage === "rejected") {
      if (c.daysWaiting >= 2) push(c, "draft_feedback", "terminal_feedback", 40 + Math.min(c.daysWaiting, 20));
      continue;
    }
    if (TERMINAL.has(c.stage)) continue; // hired: nothing repetitive left

    if (!c.documentsComplete && (c.stage !== "applied" || c.score >= 60)) {
      push(c, "request_documents", "documents_incomplete",
        55 + Math.min(c.daysWaiting, 25) + (c.stage === "final" || c.stage === "offer" ? 15 : 0));
    }
    if (c.documentsComplete && c.score >= 75 && (c.stage === "applied" || c.stage === "screening")) {
      push(c, "schedule_interview", "ready_to_schedule",
        62 + (c.score - 75) + Math.min(c.daysWaiting, 10));
    }
    if (c.documentsComplete && c.score >= 85 && c.stage === "interview") {
      push(c, "schedule_interview", "ready_for_final",
        66 + (c.score - 85) + Math.min(c.daysWaiting, 10));
    }
    if (c.daysWaiting >= 7) {
      push(c, "follow_up", "waiting_too_long", 48 + Math.min(c.daysWaiting, 35));
    } else if (c.stage === "offer" && c.documentsComplete && c.daysWaiting >= 3) {
      push(c, "follow_up", "offer_waiting", 58 + c.daysWaiting);
    }
    if (c.score < 50 && c.daysWaiting >= 5 && (c.stage === "applied" || c.stage === "screening")) {
      push(c, "draft_feedback", "below_threshold_review", 35 + Math.min(c.daysWaiting, 20));
    }
  }

  const daysOf = new Map(base.map((c) => [c.id, c.daysWaiting]));
  queue.sort((a, b) =>
    b.priorityScore - a.priorityScore ||
    (daysOf.get(b.candidateId) ?? 0) - (daysOf.get(a.candidateId) ?? 0) ||
    a.name.localeCompare(b.name) ||
    a.type.localeCompare(b.type));

  const candidates: Candidate[] = base.map((c) => {
    const mine = queue.filter((a) => a.candidateId === c.id);
    return {
      ...c,
      actionCount: mine.length,
      highestPriorityScore: mine.reduce((m, a) => Math.max(m, a.priorityScore), 0),
    };
  });

  const byType: Record<ActionType, number> = {
    schedule_interview: 0, request_documents: 0, follow_up: 0, draft_feedback: 0,
  };
  for (const a of queue) byType[a.type]++;
  const byStage: Record<string, number> = {};
  for (const c of base) byStage[c.stage] = (byStage[c.stage] ?? 0) + 1;
  const minutesSaved = queue.reduce((s, a) => s + a.minutesSaved, 0);

  return {
    candidates,
    queue,
    summary: {
      referenceDate,
      candidateCount: base.length,
      actionCount: queue.length,
      minutesSaved,
      hoursSaved: Math.round((minutesSaved / 60) * 100) / 100,
      urgentCount: queue.filter((a) => a.priority === "urgent").length,
      staleCount: base.filter((c) => !TERMINAL.has(c.stage) && c.daysWaiting >= 7).length,
      readyToSchedule: byType.schedule_interview,
      missingDocuments: base.filter((c) => !TERMINAL.has(c.stage) && !c.documentsComplete).length,
      averageScore: Math.round((base.reduce((s, c) => s + c.score, 0) / base.length) * 10) / 10,
      byType,
      byStage,
    },
  };
}
