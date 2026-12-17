# T17-Ex2 · Business scenario · "Blotter shows duplicate trades"

Evidence: `email.txt` (the trader's complaint), `timeline.md` (front-end action log), `blotter.har` (network capture; open it in the browser DevTools Network tab with *Import HAR*).
Code: `projects/blotter-dup` (`npm run mock` and `npm run start:dup`).

## Steps (branch `ex/T17-ex2`)

| Step | Do this | Checked by |
|---|---|---|
| 1 | Find why one click captures twice. Stop a double-click from sending two POSTs (`exhaustMap` for submit). | Step 1 test |
| 2 | Disable the Capture button while a capture is pending. | Step 2 test |
| 3 | Send an `Idempotency-Key` header on each capture, so the server can return the first result again. | Step 3 test |
| 4 | Find why an old price can win. Only the latest refresh may update the price (`switchMap`). | Step 4 test |
| 5 | Your trainer will add a twist part-way through. Be ready to update your answer. | Step 5 test (appears after the twist) |
| 6 | Write a root-cause note with evidence from the HAR and timeline, and a 5-line reply to the trader. | Trainer |

Keep the names in `blotter-dup.ts` (`capture()`, `refresh()`, `pending`, `price`, `rows`) and the exported `interceptors` list.
