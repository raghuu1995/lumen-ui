# JS-P8 · Boil-off variance (JavaScript)

Plain JavaScript (ES modules), no framework. Branch: `ex/JS-p8`.

| Step | Do this |
|---|---|
| 1 | `expectedBoilOff`: loaded × rate % per day × days. |
| 2 | `variance`: `{ variance, pct }`, pct rounded to 2 decimals. |
| 3 | `formatMmbtu`: "105,840 MMBtu". |
| 4 | `flagCargo`: "OK" within tolerance, else "INVESTIGATE". |
| 5 | Reject anything that is not a finite number ≥ 0 with a `TypeError` (no silent coercion of strings). |

Check your work: `npx vitest run practice/javascript/boiloff`.
