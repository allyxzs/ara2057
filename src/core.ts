// Core scoring for ARA 2057 — Universal Basic Services Notebook. Zero dependencies.
export const AGENTE = "ara2057";
export const PORTA = 20570;
export const VERSAO = "1.0.0";
export const ACCENT = "#2dd4bf";
export const FIELDS = [
  { key: "benefit", cap: 100, weight: 0.4, invert: false },
  { key: "coverage_gap_pct", cap: 100, weight: 0.35, invert: false },
  { key: "cost_per_capita", cap: 200, weight: 0.25, invert: true },
] as const;

export type Item = { name: string; [key: string]: string | number };
export type Scored = Item & { score: number; band: string };
export type Summary = { agente: string; porta: number; items: Scored[]; average: number; top: string; count: number };

export const DEMO_ITEMS: Item[] = [
  { name: "Transit pass", benefit: 85, coverage_gap_pct: 45, cost_per_capita: 120 },
  { name: "Broadband", benefit: 88, coverage_gap_pct: 38, cost_per_capita: 60 },
  { name: "Childcare", benefit: 94, coverage_gap_pct: 52, cost_per_capita: 180 },
  { name: "Libraries", benefit: 72, coverage_gap_pct: 20, cost_per_capita: 25 },
  { name: "Primary care", benefit: 96, coverage_gap_pct: 30, cost_per_capita: 150 },
  { name: "Housing repairs", benefit: 80, coverage_gap_pct: 58, cost_per_capita: 90 },
];

export function band(score: number): string {
  return score >= 75 ? "high" : score >= 55 ? "moderate" : score >= 35 ? "watch" : "low";
}

export function scoreItem(item: Item): number {
  let total = 0;
  for (const f of FIELDS) {
    const value = Number(item[f.key]);
    if (!Number.isFinite(value)) throw new Error(`missing numeric field ${f.key}`);
    let x = Math.max(0, Math.min(1, value / f.cap));
    if (f.invert) x = 1 - x;
    total += f.weight * x;
  }
  return Math.round((total * 100 + 1e-9) * 10) / 10;
}

export function analyze(input: unknown): Summary {
  const items = Array.isArray(input) ? input : (input as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0) throw new Error("items must be a non-empty list");
  const out: Scored[] = items.map((raw) => {
    const item = raw as Item;
    if (!item || typeof item.name !== "string" || item.name.trim() === "") throw new Error("each item needs a name");
    const score = scoreItem(item);
    const row: Scored = { name: item.name, score, band: band(score) };
    for (const f of FIELDS) row[f.key] = Number(item[f.key]);
    return row;
  });
  out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const average = Math.round((out.reduce((s, r) => s + r.score, 0) / out.length + 1e-9) * 10) / 10;
  return { agente: AGENTE, porta: PORTA, items: out, average, top: out[0].name, count: out.length };
}

export function demo(): Summary {
  return analyze(DEMO_ITEMS.map((i) => ({ ...i })));
}

const TITLES: Record<string, string> = {
  en: "ARA 2057 — Universal Basic Services Notebook",
  pt: "ARA 2057 — Caderno de Serviços Básicos Universais",
  es: "ARA 2057 — Cuaderno de Servicios Básicos Universales",
};

export function report(summary: Summary, lang = "en"): string {
  const lines = [`${TITLES[lang] ?? TITLES.en} (demo, 2026-12-18)`];
  for (const r of summary.items) lines.push(`- ${r.name.padEnd(22)} ${r.score.toFixed(1).padStart(5)}  ${r.band}`);
  lines.push(`average ${summary.average.toFixed(1)} · top ${summary.top} · ${summary.count} items`);
  return lines.join("\n");
}
