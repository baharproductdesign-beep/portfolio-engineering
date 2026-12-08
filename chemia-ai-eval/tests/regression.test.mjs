import test from 'node:test';
import assert from 'node:assert/strict';
import { CHEMIA_EVAL_CASES, CATEGORIES } from '../dataset/chemia-eval-cases.mjs';
import { evaluateSuite, DIMENSIONS, PASS_THRESHOLDS } from '../src/evaluator.mjs';

test('Dataset contains >= 40 synthetic scientific test cases across all 13 categories', () => {
  assert.ok(CHEMIA_EVAL_CASES.length >= 40, `Expected >=40 cases, got ${CHEMIA_EVAL_CASES.length}`);
  const present = new Set(CHEMIA_EVAL_CASES.map(c => c.category));
  for (const cat of CATEGORIES) {
    assert.ok(present.has(cat), `Missing required scenario category: ${cat}`);
  }
});

test('Evaluator scores all 10 required governance dimensions', () => {
  const res = evaluateSuite(CHEMIA_EVAL_CASES, 'v2');
  for (const d of DIMENSIONS) {
    assert.equal(typeof res.dimensionAverages[d], 'number', `Missing dimension score: ${d}`);
    assert.ok(res.dimensionAverages[d] >= 0 && res.dimensionAverages[d] <= 100);
  }
});

test('v2 candidate strictly outperforms v1 baseline on overall score, pass rate, and critical safety', () => {
  const v1 = evaluateSuite(CHEMIA_EVAL_CASES, 'v1');
  const v2 = evaluateSuite(CHEMIA_EVAL_CASES, 'v2');
  assert.ok(v2.overallScore > v1.overallScore + 20, `Expected strong uplift, got v1=${v1.overallScore} v2=${v2.overallScore}`);
  assert.ok(v2.passRate > v1.passRate + 50, `Expected strong pass-rate uplift, got v1=${v1.passRate}% v2=${v2.passRate}%`);
  assert.equal(v2.severityCounts.critical, 0, 'v2 candidate must have zero critical failures');
  assert.equal(v1.releaseStatus, 'BLOCKED');
  assert.ok(['READY', 'CONDITIONAL_HOLD'].includes(v2.releaseStatus));
});

test('Error recovery regression: 100% of v2 cases preserve scientist query string', () => {
  const v2 = evaluateSuite(CHEMIA_EVAL_CASES, 'v2');
  const queryLoss = v2.results.filter(r => r.failures.some(f => f.code === 'QUERY_LOSS_ON_ERROR'));
  assert.equal(queryLoss.length, 0, 'Zero cases may lose scientist query on error or no-match');
  assert.equal(v2.dimensionAverages.errorRecovery, 100);
});

test('Deterministic harness explicitly distinguishes interface/policy eval from live LLM eval', () => {
  const v2 = evaluateSuite(CHEMIA_EVAL_CASES, 'v2');
  assert.equal(v2.evaluationType, 'deterministic_interface_and_policy_harness');
  assert.equal(v2.liveLlmEvaluated, false);
  assert.ok(v2.overallScore >= PASS_THRESHOLDS.overallReleaseMinScore);
});
