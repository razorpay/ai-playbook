// The repo and hub are public. Enforce the content rule in CONTRIBUTING.md
// on every build: no Slack channel IDs, no internal Google Docs or Drive
// links, no personal Slack handles. Runs from `npm run build` (prebuild).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// Bots and team aliases, not people.
const TEAM_HANDLES = new Set(['slash', 'techit']);

const RULES = [
  { re: /slack\.com\/archives\/[A-Z0-9]+/g, why: 'Slack channel ID; write the channel as `#name` instead' },
  { re: /(?:docs|drive)\.google\.com\/\S+/g, why: 'internal Google Doc link; name the doc and say where to ask for it' },
  { re: /`@([A-Za-z][A-Za-z .-]*)`/g, why: 'personal Slack handle; use the role name', keep: (m) => !TEAM_HANDLES.has(m[1].toLowerCase()) }
];

const files = execFileSync('git', ['ls-files', '*.md', '*.mjs'], { cwd: repoRoot, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

const problems = [];
for (const rel of files) {
  const lines = fs.readFileSync(path.join(repoRoot, rel), 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const { re, why, keep } of RULES) {
      for (const m of line.matchAll(re)) {
        if (!keep || keep(m)) problems.push(`${rel}:${i + 1}: ${m[0]}  (${why})`);
      }
    }
  });
}

if (problems.length) {
  console.error(`Public content rule (CONTRIBUTING.md) failed in ${problems.length} place(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Public content rule: ${files.length} files clean.`);
