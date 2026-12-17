# lumen-ui · CMART Academy starter (Technology Core, Days 16–17)

Angular 21 workspace, strict mode on. Your pair works in its own copy of this repo.

```bash
npm install
npm start              # Day 16 starter app        → http://localhost:4200
npm run start:bugs     # Day 16 Find the Bug app   → http://localhost:4200
npm run mock           # Day 17 mock API           → http://localhost:3001 (keep it running)
npm run start:capture  # Day 17 capture + blotter  → http://localhost:4200
npm run start:dup      # Day 17 duplicate-trade bug → http://localhost:4200
```

| Folder | What it is |
|---|---|
| `projects/starter` | The LUMEN shell. T16-Ex1 and T16-Ex3 are built here. |
| `projects/bug-pack` | T16-Ex2: blotter + cargo detail with 10 planted bugs. Read `projects/bug-pack/SYMPTOMS.md`. |
| `projects/capture` | T17-Ex1 (trade capture form, counterparty typeahead) and T17-Ex3 (blotter, interceptors). |
| `projects/blotter-dup` | T17-Ex2: the blotter the trader complained about. Evidence in `exercises/day17/ex2-evidence/`. |
| `practice/typescript/hedge` | TS-P7: plain TypeScript (hedge lots). |
| `practice/javascript/boiloff` | JS-P8: plain JavaScript (boil-off variance). |
| `csharp/T13-Ex1` | T13-Ex1: C# trade model (.NET 8, builds offline). |
| `tools/mock-api.mjs` | Mock API: counterparties (1–3 s latency), trades (honours `Idempotency-Key`), prices. Add `?fail=1` to any URL for a 500. |
| `shared/data` | `met-26-031.json` (trade, hedge, cargo, 6 events) and `malformed-payloads.json` (2 bad payloads). Served at `/data/...`. |
| `tools/check-no-any.mjs` | `npm run check:no-any`: fails on any use of the `any` type. |

## How your work is checked

Push to the branch named in the exercise. CI builds both apps and checks for `any`.
Your trainers also run hidden tests on your branch. The result shows as a `lumen-grading/<exercise>` check on your commit, and a comment on the commit lists every step with the reason it failed.
From Day 17, each exercise is split into numbered **steps**: look for `TODO STEP n` in the code; the test for step n is named `Step n · ...`.
Keep the file names, class names and public members below exactly as written: the tests use them.

## T16-Ex1 · TypeScript models and Angular signals · branch `ex/T16-ex1`

Work in `projects/starter/src/app/lumen/`.

| File | You write |
|---|---|
| `models.ts` | `Trade`, `Hedge`, `Vessel`, `Cargo`, `CargoSnapshot` (`{ trade, hedge, cargo, events }`) and `CargoEvent`, a union of `Loaded`, `Delayed`, `Discharged`, `Invoiced` on the literal `type` field. No `any`. |
| `guards.ts` | `isCargo(value: unknown): value is Cargo` — checks nested fields (`vessel.name`, `vessel.imo`). `parseEvent(value: unknown): CargoEvent` — returns a typed event or throws an `Error` whose message names the bad field. Both malformed payloads must be rejected. |
| `cargo-card/cargo-card.ts` | `CargoCardComponent` with `snapshot = input.required<CargoSnapshot>()`, `laytimeRemainingHours` and `pnlPerBbl` as `computed()`, and an `effect()` that logs when the cargo status changes. |
| `usd-per-bbl.pipe.ts` | `UsdPerBblPipe` (`usdPerBbl`, pure): `2.15 → "$2.15/bbl"`, `-0.6 → "-$0.60/bbl"`, `null → "–"`. |
| `highlight-late.directive.ts` | Stretch: `HighlightLateDirective`, `[appHighlightLate]="event.at" [eta]="cargo.eta"` adds class `late` when the event is after the ETA. |

Rules:
- **Laytime remaining (hours)** = `laytimeAllowedHours` − hours from `norTenderedAt` to the `Discharged` event (or to the last event if not discharged yet).
- **P&L per bbl** = `sellPriceUsdPerBbl` − `buyPriceUsdPerBbl` + hedge `resultUsdPerBbl`.

Also hand in a 5-line README of your design choices.

## T16-Ex2 · Find the Bug · branch `ex/T16-ex2`

See `projects/bug-pack/SYMPTOMS.md`. Pass: 8 of 10 bugs fixed and proven.

## T16-Ex3 · Mega Case, UI shell tab · branch `ex/T16-ex3`

In `projects/starter`: add your slice as a **lazy** route in `app.routes.ts` (`loadComponent` or `loadChildren`), a link to it from the shell, and one screen listing the POC data using the shared models from `lumen/models.ts`. Do not copy the models into the slice. Record open questions for the API (Day 18) in the Mega Case tracker.

## T17-Ex1 · Reactive forms, RxJS and HTTP · branch `ex/T17-ex1`

Work in `projects/capture/src/app/capture/`. Keep the control names `counterparty`, `volumeMmbtu`, `laycanStart`, `laycanEnd`, `pricingLegs`.

| Step | Do this | File |
|---|---|---|
| 1 | Counterparty required; volume required and greater than 0. | `trade-capture.ts` |
| 2 | `laycanValidator` on the form group: `{ laycanOrder: true }` if start is not before end, `{ laycanTooLong: true }` if longer than 30 days. Compare dates, not strings. | `laycan.validator.ts` |
| 3 | `minLegs(1)` on the pricing-legs FormArray → `{ minLegs: true }`. | `laycan.validator.ts`, `trade-capture.ts` |
| 4 | `submit()` must not call the API when the form is invalid. | `trade-capture.ts` |
| 5 | Typeahead: `debounceTime(300)` and `distinctUntilChanged()`. | `counterparty-search.ts` |
| 6 | `switchMap`, so a slow old response never overwrites a newer one. | `counterparty-search.ts` |
| 7 | `retry(2)`, then `catchError` returning `[]`. | `counterparty-search.ts` |

Stretch (not graded): an NgRx store for the blotter shown in AG Grid with sorting. Also hand in a short note on why `switchMap`, not `mergeMap`, for search.

## T17-Ex2 · Blotter shows duplicate trades · branch `ex/T17-ex2`

See `exercises/day17/ex2-evidence/README.md`. Keep `capture()`, `refresh()`, `pending`, `price`, `rows` in `blotter-dup.ts`, and `interceptors` and `clearHttpCache` in `interceptors.ts`.

## T17-Ex3 · Mega Case, capture and blotter tab · branch `ex/T17-ex3`

Work in `projects/capture/src/app/`. New input: `shared/data/day17-new-trades.json` (+5 trades: N-4 is a duplicate, N-5 an amendment).

| Step | Do this | File |
|---|---|---|
| 1 | `authInterceptor` adds `Authorization: Bearer dummy-token`. | `interceptors.ts` |
| 2 | `errorInterceptor` turns an HTTP error into `Error("Request failed (<status>): <url>")`. | `interceptors.ts` |
| 3 | `applyIncoming` accepts new trades with version 1. | `blotter/trade-store.ts` |
| 4 | Reject a duplicate (same `brokerFillId` as a trade on the blotter) with a reason that says "Duplicate" and names the broker fill. | `blotter/trade-store.ts` |
| 5 | An amendment keeps the trade ID, bumps the version and adds no row. | `blotter/trade-store.ts` |

Hand in a blotter screenshot with the 5 new trades handled correctly.

## Other tracks

Not everything is Angular. Each folder has its own README with the steps.

| Exercise | Track | Folder | Branch | Check your work |
|---|---|---|---|---|
| T13-Ex1 · C# trade model | C# | `csharp/T13-Ex1` | `ex/T13-ex1` | `dotnet run --project csharp/T13-Ex1/TradeConsole` |
| TS-P7 · Hedge lots | TypeScript | `practice/typescript/hedge` | `ex/TS-p7` | `npx vitest run practice/typescript/hedge` |
| JS-P8 · Boil-off variance | JavaScript | `practice/javascript/boiloff` | `ex/JS-p8` | `npx vitest run practice/javascript/boiloff` |
