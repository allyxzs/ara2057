import { createServer, type Server } from "node:http";
import { analyze, demo, AGENTE, PORTA } from "./core.ts";
import { PAGINA } from "./pagina.ts";

// Local-only HTTP server for ARA 2057 (127.0.0.1:20570).
export function createApp(): Server {
  return createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json; charset=utf-8") => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGINA, "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: AGENTE, porta: PORTA }));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/plan") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        try {
          send(200, JSON.stringify(analyze(JSON.parse(body))));
        } catch (err) {
          send(400, JSON.stringify({ error: String((err as Error).message) }));
        }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
}

export function serve(port = PORTA): void {
  createApp().listen(port, "127.0.0.1", () =>
    console.log(`ARA 2057 at http://127.0.0.1:${port} (Ctrl+C to stop)`));
}
