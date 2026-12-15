import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-claude-code-skin-public-'));

function readJsonIfPresent(file) {
  return fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
    : null;
}

try {
  execFileSync(process.execPath, ['build.mjs', '--public', '--out', out], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const client = fs.readFileSync(path.join(out, 'client.js'), 'utf8');
  assert.ok(client.includes('const CLAWD_BASE_MATRIX'), 'public build includes the programmatic Clawd');
  assert.ok(client.includes('const CLAWD_PRIVATE_STRIPS = null;'), 'public build must not embed private Clawd strips');
  assert.ok(client.includes('claude-running-spinner'), 'public build includes the Claude thinking spinner');
  assert.ok(!client.includes('data:font/woff2;base64'), 'public build must not embed private fonts');

  const profile = readJsonIfPresent(path.join(root, 'assets', 'private', 'profile.json'));
  const name = typeof profile?.name === 'string' ? profile.name.trim() : '';
  if (name) assert.ok(!client.includes(name), 'public build must not embed the private profile name');

  const privateSpark = readJsonIfPresent(path.join(root, 'assets', 'private', 'claude-spark.json'));
  if (typeof privateSpark?.path === 'string' && privateSpark.path.length > 20) {
    assert.ok(!client.includes(privateSpark.path), 'public build must not embed the extracted official Spark path');
  }

  console.log('public build isolation: OK');
} finally {
  fs.rmSync(out, { recursive: true, force: true });
}
