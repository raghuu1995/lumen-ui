# TS-P7 · Hedge lots (TypeScript)

Plain TypeScript, no Angular. Strict mode, no `any`. Branch: `ex/TS-p7`.

| Step | Do this |
|---|---|
| 1 | `lotsForFullHedge`: lots for a 100% hedge, rounded to the nearest lot. |
| 2 | `hedgeRatio` (fraction) and `formatPct` (one decimal, e.g. "87.0%"). |
| 3 | `missingLots`: lots still to buy, never negative. |
| 4 | `bookedLots`: a fill that arrives twice (same `fillId`) counts once. |
| 5 | `parseHedge`: a runtime guard for API data; throw an `Error` that names the bad field. |

Check your work: `npx vitest run practice/typescript/hedge` and `npx tsc -p practice/typescript/hedge`.
