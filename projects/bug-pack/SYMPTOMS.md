# T16-Ex2 · Find the Bug · symptoms reported by users

Run it with `npm run start:bugs` and open http://localhost:4200.
Ten bugs are planted in `src/app`. Below are the symptoms users and testers reported, in no particular order.
Some symptoms only show in the browser console or in the build output.

| # | Where | Symptom |
|---|-------|---------|
| S1 | Build output | `ng build bug-pack` prints a warning about the trade count. |
| S2 | Blotter | The trade count at the top does not show a number. |
| S3 | Blotter | Sometimes the table is empty and the console shows an `NG0600` error. |
| S4 | Blotter → Cargo detail | A trader clicks a trade on the blotter, opens Cargo detail, and it says "Selected trade: none". |
| S5 | Blotter | Profiling shows the quantity formatting running on every change detection, even when nothing changed. |
| S6 | Blotter | Type a note on the first row, press **Reverse order**: the note stays on the top row instead of moving with its trade. |
| S7 | Blotter | The total at the bottom is a long string of digits instead of 4,312,500. |
| S8 | Cargo detail | Opening Cargo detail throws an error in the console before the data arrives. |
| S9 | Cargo detail | The cargo has four events, but the page says "No events". |
| S10 | Blotter | After opening the blotter a few times, the price feed is called more and more often. |
| S11 | Cargo detail | "Days at sea" shows 480 for a 20-day voyage. |

There are more symptoms than bugs: one bug can cause two symptoms.

## What to hand in (branch `ex/T16-ex2`)

1. A bug log: ID, file and line, symptom, root cause, fix, proof (a test or a manual check).
2. The fixed code. Keep the file names, class names and public members as they are: the grading tests use them.
3. Three preventive controls (for example a lint rule, a compiler flag, a review checklist item).

Pass: 8 of 10 bugs found and proven. 10 of 10 is excellent.
