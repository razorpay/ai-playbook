// Path-containment checks for generate-docs.mjs (Strix ISS-3933164/65/63).
// Each case runs the real script on a scratch copy of the repo with one
// hostile manifest entry. Run: node --test hub/scripts/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hubRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(hubRoot, '..');

// Scratch layout: <tmp>/repo is the copy, <tmp>/outside-secret.* sit beside it.
function scratch({ slug, chapterPath, files = {} } = {}) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gen-docs-'));
  const root = path.join(tmp, 'repo');
  fs.mkdirSync(root);
  execFileSync('tar', ['-x', '-C', root], { input: execFileSync('git', ['archive', 'HEAD'], { cwd: repoRoot, maxBuffer: 1 << 30 }) });
  fs.copyFileSync(path.join(hubRoot, 'scripts/generate-docs.mjs'), path.join(root, 'hub/scripts/generate-docs.mjs'));
  fs.symlinkSync(path.join(hubRoot, 'node_modules'), path.join(root, 'hub/node_modules'));
  fs.writeFileSync(path.join(tmp, 'outside-secret.md'), '# OUTSIDE-REPO-SECRET\n');
  fs.writeFileSync(path.join(tmp, 'outside-secret.svg'), '<svg xmlns="http://www.w3.org/2000/svg"><text>OUTSIDE-REPO-SECRET</text></svg>');
  for (const [rel, make] of Object.entries(files)) make(path.join(root, rel), tmp);

  if (slug) {
    const block = `  - slug: "${slug}"\n    path: "${chapterPath}"\n    title: "POC"\n    section: "root"\n    track: null\n    status: "drafted"\n    type: "readme"\n    order: 900\n    time_minutes: 1\n    audience: "everyone"\n    outcome: "poc"\n    prev: null\n    next: null\n    pillar: null\n    belt: null\n    tags: ["poc"]\nplanned_sections: []`;
    const manifest = path.join(root, 'manifest.yml');
    fs.writeFileSync(manifest, fs.readFileSync(manifest, 'utf8').replace('planned_sections: []', block));
    fs.appendFileSync(path.join(root, 'slugs.yml'), `  - slug: "${slug}"\n    path: "${chapterPath}"\n    status: "drafted"\n`);
  }

  const run = spawnSync(process.execPath, ['hub/scripts/generate-docs.mjs'], { cwd: root, encoding: 'utf8' });
  const leaked = () => {
    const found = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (fs.readFileSync(p, 'utf8').includes('OUTSIDE-REPO-SECRET')) found.push(path.relative(root, p));
      }
    };
    for (const d of ['hub/.generated', 'hub/src/content/docs', 'hub/public']) if (fs.existsSync(path.join(root, d))) walk(path.join(root, d));
    return found;
  };
  return { tmp, root, run, leaked, cleanup: () => fs.rmSync(tmp, { recursive: true, force: true }) };
}

test('clean repo still generates', () => {
  const s = scratch();
  try {
    assert.equal(s.run.status, 0, s.run.stderr);
  } finally { s.cleanup(); }
});

test('chapter path with ../ is refused', () => {
  const s = scratch({ slug: 'poc-read', chapterPath: '../outside-secret.md' });
  try {
    assert.notEqual(s.run.status, 0);
    assert.match(s.run.stderr, /escapes/);
    assert.deepEqual(s.leaked(), []);
  } finally { s.cleanup(); }
});

test('chapter path through a committed symlink is refused', () => {
  const s = scratch({
    slug: 'poc-link',
    chapterPath: 'poc-link.md',
    files: { 'poc-link.md': (p, tmp) => fs.symlinkSync(path.join(tmp, 'outside-secret.md'), p) }
  });
  try {
    assert.notEqual(s.run.status, 0);
    assert.match(s.run.stderr, /escapes/);
    assert.deepEqual(s.leaked(), []);
  } finally { s.cleanup(); }
});

test('slug with ../ cannot write outside the output trees', () => {
  const s = scratch({ slug: '../../../../escape', chapterPath: 'README.md' });
  try {
    assert.notEqual(s.run.status, 0);
    assert.match(s.run.stderr, /escapes/);
    assert.equal(fs.existsSync(path.join(s.tmp, 'escape.md')), false);
    assert.equal(fs.existsSync(path.join(s.root, 'escape.md')), false);
  } finally { s.cleanup(); }
});

test('image link with ../ is not copied into public/', () => {
  const s = scratch({
    slug: 'poc-asset',
    chapterPath: 'poc-asset.md',
    files: { 'poc-asset.md': (p) => fs.writeFileSync(p, '# POC\n\n![x](../outside-secret.svg)\n') }
  });
  try {
    assert.equal(s.run.status, 0, s.run.stderr);
    assert.deepEqual(s.leaked(), []);
  } finally { s.cleanup(); }
});
