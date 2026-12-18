<p align="center"><img src="assets/demo.gif" alt="ARA 2057 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2057 logo" width="120"></p>

# ARA 2057 — Caderno de Serviços Básicos Universais

**O mapa do comum: quais serviços compartilhados carregam mais vida por moeda.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2057/actions/workflows/ci.yml/badge.svg)

## O que faz

Classifica serviços básicos universais por benefício, lacuna de cobertura e custo per capita, para cenários de financiamento começarem onde o serviço compartilhado muda mais vidas.

- Dark premium dashboard with its own visual metaphor (commons), accent #2dd4bf
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 2057](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara2057 demo
./bin/ara2057 plan exemplo/items.json
./bin/ara2057 grafico assets/grafico.svg
./bin/ara2057 serve   # http://127.0.0.1:20570
make check
```

## Demo determinística

```text
ARA 2057 — Caderno de Serviços Básicos Universais (demo, 2026-12-18)
- Housing repairs         66.1  moderate
- Broadband               66.0  moderate
- Transit pass            59.8  moderate
- Childcare               58.3  moderate
- Libraries               57.7  moderate
- Primary care            55.2  moderate
average 60.5 · top Housing repairs · 6 items
```

## Exemplo de entrada

See [`exemplo/items.json`](exemplo/items.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Cada item tem nome e três campos numéricos: `benefit` (Benefício (0-100)), `coverage_gap_pct` (Lacuna de cobertura %), `cost_per_capita` (Custo per capita / ano).

## API local

| Method | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2057","porta":20570}` (verificação de saúde) |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/plan` | analisa itens e devolve o resumo classificado `{"items":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Este caderno classifica cenários; não precifica um programa real nem substitui orçamento público, análise tributária ou escolha democrática.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
