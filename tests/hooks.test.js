const { test } = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

test('session start adds the triage and worktree reminder', () => {
  const r = spawnSync(process.execPath, [path.join(__dirname, '..', 'hooks', 'session-start.js')], { input: '{}', encoding: 'utf8' });
  assert.strictEqual(r.status, 0, r.stderr);
  const ctx = JSON.parse(r.stdout).hookSpecificOutput.additionalContext;
  assert.match(ctx, /fstack:triage/);
  assert.match(ctx, /~\/\.fstack\/worktrees\/<checkout>/);
});
