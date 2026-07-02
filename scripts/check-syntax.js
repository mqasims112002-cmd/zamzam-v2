import fs from 'fs';
import path from 'path';
import ts from 'typescript';

const root = process.cwd();
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
  }
}
walk(root);

let bad = [];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const sourceFile = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, path.extname(file) === '.tsx' ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const errors = sourceFile.parseDiagnostics;
  if (errors.length) {
    bad.push({ file, errors: errors.map(e => ({ message: ts.flattenDiagnosticMessageText(e.messageText, '\n'), start: e.start, length: e.length })) });
  }
}

if (bad.length) {
  console.log(JSON.stringify(bad, null, 2));
  process.exit(1);
}

console.log('No syntax diagnostics found in TS/TSX files.');
