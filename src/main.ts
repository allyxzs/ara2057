// CLI for ARA 2057: demo | plan <items.json> | grafico [out.svg] | serve | --version.
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, report, VERSAO } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0] ?? "demo";
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
const asJson = args.includes("--json");
const rest = args.slice(1).filter((a, i, arr) => !a.startsWith("--") && arr[i - 1] !== "--lang");

try {
  if (cmd === "--version" || cmd === "version") {
    console.log(`ara2057 ${VERSAO}`);
  } else if (cmd === "demo") {
    const s = demo();
    console.log(asJson ? JSON.stringify(s, null, 2) : report(s, lang));
  } else if (cmd === "plan") {
    if (!rest[0]) { console.error("usage: ara2057 plan exemplo/items.json"); process.exit(2); }
    const s = analyze(JSON.parse(readFileSync(rest[0], "utf-8")));
    console.log(asJson ? JSON.stringify(s, null, 2) : report(s, lang));
  } else if (cmd === "grafico") {
    const out = rest[0] ?? "assets/grafico.svg";
    writeFileSync(out, chartSvg());
    console.log(`wrote ${out}`);
  } else if (cmd === "serve") {
    serve();
  } else {
    console.error(`unknown command: ${cmd}\nusage: ara2057 demo|plan|grafico|serve|--version`);
    process.exit(2);
  }
} catch (err) {
  console.error(`error: ${(err as Error).message}`);
  process.exit(1);
}
