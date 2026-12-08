import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const checklist = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'state-checklist.json'), 'utf8'));

test('Required 5-state governance checklist covers all mandatory UX & recovery states', () => {
  const ids = checklist.requiredStates.map(s => s.id);
  for (const req of ['strong_match', 'weak_match', 'no_match', 'error_recovery', 'loading_skeleton']) {
    assert.ok(ids.includes(req), `Missing required state: ${req}`);
  }
});

test('No-match state uses scientifically accurate wording distinct from failure', () => {
  const noMatch = checklist.requiredStates.find(s => s.id === 'no_match');
  assert.equal(noMatch.label, 'No matching evidence found.');
  assert.equal(noMatch.distinguishesFromFailure, true);
  assert.equal(noMatch.preservesQuery, true);
});

test('Error recovery state enforces query and focus preservation on Retry', () => {
  const err = checklist.requiredStates.find(s => s.id === 'error_recovery');
  assert.equal(err.preservesQuery, true);
  assert.equal(err.preservesFocusOnRetry, true);
});
