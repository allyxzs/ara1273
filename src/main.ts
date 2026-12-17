// main.ts — CLI of ARA 1273 Recruitment Assistant (Assistente de Recrutamento).
//
//   bin/ara1273 demo [--json] [--lang en|pt|es]
//   bin/ara1273 assist exemplo/candidates.json [--json] [--lang en|pt|es]
//   bin/ara1273 grafico [file.svg]
//   bin/ara1273 serve [--porta 12730]
//   bin/ara1273 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { assist, ErroRecrutamento, parseLang } from "./recrutamento.ts";
import type { Lang } from "./recrutamento.ts";
import { executarDemo, relatorio, DATA_REFERENCIA } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1273 · Recruitment Assistant ${VERSAO}
A screening & scheduling automation queue — local and private.

It automates the repetitive side of recruiting over candidate records
you supply (name, role, stage, score, days waiting, documents complete):
rules build a prioritized queue of drafts — schedule interview, request
documents, follow-up, draft feedback — with an estimate of minutes
saved. Nothing is ever sent and no hiring decision is made: a human
reviews every draft, and every step must respect the law and
anti-discrimination rules.

Usage:
  ./bin/ara1273 demo                              offline demo (fictional candidates)
  ./bin/ara1273 demo --json                       the same demo as JSON
  ./bin/ara1273 demo --lang pt                    demo report/drafts in Portuguese (en|pt|es)
  ./bin/ara1273 assist exemplo/candidates.json    build the queue from a JSON file
  ./bin/ara1273 assist file.json --json --lang es full queue as JSON, drafts in Spanish
  ./bin/ara1273 grafico                           print assets/grafico.svg
  ./bin/ara1273 grafico out.svg                   write the chart to out.svg
  ./bin/ara1273 serve                             dashboard at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1273 --version                         version
  ./bin/ara1273 help                              this help

Input JSON: an array of candidates, or {"candidates":[...]}. Each one:
  name, stage (applied|screening|interview|final|offer|rejected|hired),
  score (0-100), daysWaiting (0-365), and optionally id, role,
  documentsComplete (true/false).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang");
  if (v !== undefined && v !== "en" && v !== "pt" && v !== "es")
    throw new ErroRecrutamento("--lang must be en, pt or es");
  return parseLang(v);
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1273 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const lang = langDe(rest);
      const demo = executarDemo(lang);
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorio(demo, lang).trimEnd());
    } else if (cmd === "assist" || cmd === "assistente") {
      const lang = langDe(rest);
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new ErroRecrutamento("usage: ara1273 assist <candidates.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroRecrutamento(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = assist(parsed, DATA_REFERENCIA, lang);
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorio(analise, lang, `assist ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroRecrutamento("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
