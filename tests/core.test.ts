import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, band, demo, report, scoreItem, DEMO_ITEMS } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";
import { PAGINA } from "../src/pagina.ts";

test("demo deterministic and ranked", () => {
  assert.deepEqual(demo(), demo());
  assert.equal(demo().count, 6);
  const scores = demo().items.map((r) => r.score);
  assert.deepEqual(scores, [...scores].sort((a, b) => b - a));
  assert.equal(demo().top, demo().items[0].name);
});
test("bands", () => {
  assert.equal(band(90), "high"); assert.equal(band(60), "moderate");
  assert.equal(band(40), "watch"); assert.equal(band(10), "low");
});
test("score bounds", () => {
  for (const item of DEMO_ITEMS) { const s = scoreItem(item); assert.ok(s >= 0 && s <= 100); }
});
test("invalid input rejected", () => {
  assert.throws(() => analyze({ items: [] }));
  assert.throws(() => analyze({ items: [{ name: "x" }] }));
});
test("report in three languages", () => {
  for (const lang of ["en", "pt", "es"]) assert.ok(report(demo(), lang).includes("2026-12-18"));
});
test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("#2dd4bf"));
});
test("example file analyzes", () => {
  const data = JSON.parse(readFileSync(new URL("../exemplo/items.json", import.meta.url), "utf-8"));
  assert.equal(analyze(data).count, 6);
});
test("trilingual dictionaries have same keys", () => {
  for (const key of ["subtitle", "scoreLabel", "average", "topItem", "itemsLabel", "analyze", "inputLabel", "results", "bandHigh", "bandModerate", "bandWatch", "bandLow", "privacy", "limits", "demoNote", "fieldA", "fieldB", "fieldC", "errorMsg", "localOnly"]) {
    assert.equal(PAGINA.split(`"${key}":`).length - 1, 3, key);
  }
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara2057-lang"])
    assert.ok(PAGINA.includes(needle), needle);
});
test("readmes exist and link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${name}`, import.meta.url), "utf-8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md") && text.includes("assets/demo.gif"), name);
  }
});
