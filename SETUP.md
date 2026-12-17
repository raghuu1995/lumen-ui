# Getting started · LUMEN exercises (CMART Academy, Technology Core)

About 10 minutes, most of it `npm install`.

## 1. Install the tools (once per machine)

| Tool | Version | Get it | Check |
|---|---|---|---|
| Node.js | 22 LTS (20+ works) | https://nodejs.org | `node -v` |
| Git | any recent | https://git-scm.com | `git --version` |
| VS Code | any recent | https://code.visualstudio.com | |
| .NET SDK | 8 | https://dotnet.microsoft.com/download (only for the C# exercises) | `dotnet --version` |

On Windows, use **PowerShell** or **Git Bash** in the VS Code terminal (Terminal → New Terminal, then pick it from the ⌄ menu). Other shells (for example MSYS2) may not see Node.

## 2. Get the code

Your trainer gives you your **pair repo** (for example `lumen-ui-pair-a`). Clone that one:

```bash
cd C:/training                       # or any folder you like
git clone https://github.com/raghuu1995/lumen-ui-pair-a.git lumen-ui
cd lumen-ui
npm install
npm run doctor                       # checks everything is in place
code .                               # opens the folder in VS Code
```

No pair repo yet? Clone the starter instead: `git clone https://github.com/raghuu1995/lumen-ui.git`.

If `npm install` fails with an `edgesOut` error, run `npx npm@11 install`.

## 3. Run the apps

| Day | What | Command | Open |
|---|---|---|---|
| 16 | Starter (T16-Ex1, Ex3) | `npm start` | http://localhost:4200 |
| 16 | Find the bug (T16-Ex2) | `npm run start:bugs` | http://localhost:4200 |
| 17 | Mock API: start this first, in its own terminal | `npm run mock` | http://localhost:3001/api/prices |
| 17 | Capture and blotter (T17-Ex1, Ex3) | `npm run start:capture` | http://localhost:4200 |
| 17 | Duplicate trades (T17-Ex2) | `npm run start:dup` | http://localhost:4200 |
| 13 | C# trade model (T13-Ex1) | `dotnet run --project csharp/T13-Ex1/TradeConsole` | console |
| 16 | TypeScript practice (TS-P7) | `npx vitest run practice/typescript/hedge` | console |
| 17 | JavaScript practice (JS-P8) | `npx vitest run practice/javascript/boiloff` | console |

Stop an app with Ctrl+C. To run two Angular apps at once, add `-- --port 4201` to the second.

## 4. Work on an exercise

```bash
git checkout -b ex/T16-ex1           # the branch name from the exercise (README.md lists them)
# ...follow the TODO STEP comments in the code...
npm run build:starter                # must build with strict mode on
npm run check:no-any                 # no `any` allowed
git add -A
git commit -m "T16-Ex1: models and guards"
git push -u origin ex/T16-ex1
```

After you push, the trainers' grading runs within 30 minutes on weekdays. Your commit on GitHub gets a ✔ or ✘ and a comment listing every step, with the reason any step failed. Fix, commit, push again.

## 5. If something goes wrong

| Problem | Fix |
|---|---|
| `node: command not found` in the VS Code terminal | Switch the terminal to PowerShell or Git Bash, or restart VS Code after installing Node. |
| Port 4200 is already in use | Stop the other app (Ctrl+C), or add `-- --port 4201`. |
| Capture or duplicate-trades app shows no counterparties or prices | Start `npm run mock` in a second terminal. |
| `git push` asks for a password | Sign in when the GitHub window opens (Git Credential Manager). |
| Anything else | Run `npm run doctor` and send the output to your trainer. |
