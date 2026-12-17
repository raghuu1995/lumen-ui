# lumen-ui · CMART Academy starter (Technology Core, Days 16–17)

Angular 21 workspace, strict mode on. Your pair works in its own copy of this repo.

```bash
npm install
npm start            # starter app      → http://localhost:4200
npm run start:bugs   # Find the Bug app → http://localhost:4200
```

| Folder | What it is |
|---|---|
| `projects/starter` | The LUMEN shell. T16-Ex1 and T16-Ex3 are built here. |
| `projects/bug-pack` | T16-Ex2: blotter + cargo detail with 10 planted bugs. Read `projects/bug-pack/SYMPTOMS.md`. |
| `shared/data` | `met-26-031.json` (trade, hedge, cargo, 6 events) and `malformed-payloads.json` (2 bad payloads). Served at `/data/...`. |
| `tools/check-no-any.mjs` | `npm run check:no-any`: fails on any use of the `any` type. |

## How your work is checked

Push to the branch named in the exercise. CI builds both apps and checks for `any`.
Your trainers also run hidden tests on your branch; the result shows as a `lumen-grading/<exercise>` check on your commit.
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
