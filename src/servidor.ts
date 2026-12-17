// servidor.ts — local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { assist, ErroRecrutamento, parseLang } from "./recrutamento.ts";
import { executarDemo, DATA_REFERENCIA } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA_PADRAO = 12730;
export const VERSAO = "1.0.0";

function json(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > 1_000_000) throw new ErroRecrutamento("request body too large (max 1 MB)");
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(paginaHtml());
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara1273", porta: PORTA_PADRAO });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, executarDemo(parseLang(url.searchParams.get("lang"))));
      } else if (req.method === "POST" &&
          (url.pathname === "/api/assist" || url.pathname === "/api/assistente")) {
        let parsed: unknown;
        try { parsed = JSON.parse(await lerCorpo(req)); }
        catch (e) {
          if (e instanceof ErroRecrutamento) throw e;
          throw new ErroRecrutamento("request body must be valid JSON");
        }
        const lang = (parsed as Record<string, unknown> | null)?.lang;
        json(res, 200, assist(parsed, DATA_REFERENCIA, parseLang(lang)));
      } else {
        json(res, 404, { ok: false, error: "not found" });
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      json(res, e instanceof ErroRecrutamento ? 400 : 500, { ok: false, error: msg });
    }
  });
}

export function servir(porta = PORTA_PADRAO): Server {
  const server = criarServidor();
  server.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 1273 Recruitment Assistant ${VERSAO} at http://127.0.0.1:${porta}/ (local only)`);
  });
  return server;
}
