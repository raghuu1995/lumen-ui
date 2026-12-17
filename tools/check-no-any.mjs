// Fails if any non-test TypeScript file under the given folders uses the `any` type.
// Usage: node tools/check-no-any.mjs projects/starter/src [more folders...]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

const roots = process.argv.slice(2);
if (roots.length === 0) {
  console.error('Usage: node tools/check-no-any.mjs <folder> [folder...]');
  process.exit(2);
}

function* tsFiles(dir) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '__grading__') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* tsFiles(path);
    else if (name.endsWith('.ts') && !name.endsWith('.spec.ts') && !name.endsWith('.d.ts')) yield path;
  }
}

const findings = [];
for (const root of roots) {
  for (const file of tsFiles(root)) {
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    const visit = (node) => {
      if (node.kind === ts.SyntaxKind.AnyKeyword) {
        const { line, character } = source.getLineAndCharacterOfPosition(node.getStart());
        findings.push(`${relative(process.cwd(), file)}:${line + 1}:${character + 1}  uses \`any\``);
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
}

if (findings.length) {
  console.error(findings.join('\n'));
  console.error(`\n${findings.length} use(s) of \`any\` found.`);
  process.exit(1);
}
console.log('No `any` found.');
