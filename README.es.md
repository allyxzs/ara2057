<p align="center"><img src="assets/demo.gif" alt="ARA 2057 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2057 logo" width="120"></p>

# ARA 2057 — Cuaderno de Servicios Básicos Universales

**El mapa de lo común: qué servicios compartidos cargan más vida por moneda.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2057/actions/workflows/ci.yml/badge.svg)

## Qué hace

Clasifica servicios básicos universales por beneficio, brecha de cobertura y costo per cápita, para que los escenarios de financiación empiecen donde más vidas cambian.

- Dark premium dashboard with its own visual metaphor (commons), accent #2dd4bf
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 2057](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara2057 demo
./bin/ara2057 plan exemplo/items.json
./bin/ara2057 grafico assets/grafico.svg
./bin/ara2057 serve   # http://127.0.0.1:20570
make check
```

## Demo determinística

```text
ARA 2057 — Cuaderno de Servicios Básicos Universales (demo, 2026-12-18)
- Housing repairs         66.1  moderate
- Broadband               66.0  moderate
- Transit pass            59.8  moderate
- Childcare               58.3  moderate
- Libraries               57.7  moderate
- Primary care            55.2  moderate
average 60.5 · top Housing repairs · 6 items
```

## Ejemplo de entrada

See [`exemplo/items.json`](exemplo/items.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Cada elemento tiene nombre y tres campos numéricos: `benefit` (Beneficio (0-100)), `coverage_gap_pct` (Brecha de cobertura %), `cost_per_capita` (Costo per cápita / año).

## API local

| Method | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2057","porta":20570}` (comprobación de salud) |
| GET | `/api/demo` | resumen de la demo determinística |
| POST | `/api/plan` | analiza elementos y devuelve el resumen clasificado `{"items":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Este cuaderno clasifica escenarios; no presupuesta un programa real ni sustituye el presupuesto público, el análisis fiscal o la elección democrática.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
