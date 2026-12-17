// npm run doctor: checks this machine is ready for the LUMEN exercises and says what to fix.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const ok = (m) => console.log(`  ✔ ${m}`);
const bad = (m, fix) => { console.log(`  ✘ ${m}\n      → ${fix}`); problems++; };
const warn = (m, fix) => console.log(`  • ${m}\n      → ${fix}`);
const version = (cmd) => { try { return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return null; } };
let problems = 0;

console.log('\nLUMEN setup check\n');
const node = process.versions.node;
Number(node.split('.')[0]) >= 20 ? ok(`Node ${node}`) : bad(`Node ${node} is too old`, 'Install Node 22 LTS from https://nodejs.org');
const npm = version('npm -v');
npm ? ok(`npm ${npm}`) : bad('npm not found', 'Reinstall Node 22 LTS (npm comes with it)');
const git = version('git --version');
git ? ok(git) : bad('git not found', 'Install Git from https://git-scm.com');
existsSync('node_modules/@angular/core') ? ok('Dependencies installed') : bad('Dependencies not installed', 'Run: npm install');
const dotnet = version('dotnet --version');
dotnet ? ok(`.NET SDK ${dotnet}`) : warn('.NET SDK not found (only needed for the C# exercises)', 'Install the .NET 8 SDK from https://dotnet.microsoft.com/download');

console.log(problems ? `\n${problems} thing(s) to fix, then run npm run doctor again.\n` : '\nAll set. Try: npm start (then open http://localhost:4200)\n');
process.exit(problems ? 1 : 0);
