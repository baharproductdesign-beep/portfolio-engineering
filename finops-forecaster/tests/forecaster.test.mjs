import test from 'node:test';
import assert from 'node:assert/strict';
import { generateSeries, clampIndex, SERVICES } from '../src/forecaster-model.mjs';

test('Generates accurate 30d/60d/90d series with actual vs forecast split', () => {
  for (const days of [30, 60, 90]) {
    const s = generateSeries({ rangeDays: days, ciLevel: 95, budgetLimit: days * 3800 });
    assert.equal(s.points.length, days);
    assert.ok(s.actualDays > 0 && s.actualDays < days);
    assert.equal(s.points[0].type, 'actual');
    assert.equal(s.points[days - 1].type, 'forecast');
  }
});

test('95% CI cone is strictly wider than 80% CI cone on forecast horizon', () => {
  const s95 = generateSeries({ rangeDays: 30, ciLevel: 95 });
  const s80 = generateSeries({ rangeDays: 30, ciLevel: 80 });
  const w95 = s95.projectedHigh - s95.projectedLow;
  const w80 = s80.projectedHigh - s80.projectedLow;
  assert.ok(w95 > w80, `Expected 95% CI (${w95}) > 80% CI (${w80})`);
});

test('Budget breach detection triggers when budget cap drops below projected total', () => {
  const lowCap = generateSeries({ rangeDays: 30, budgetLimit: 60000 });
  assert.ok(lowCap.breachDay !== null && lowCap.breachDay < 30);
  const highCap = generateSeries({ rangeDays: 30, budgetLimit: 300000 });
  assert.equal(highCap.breachDay, null);
});

test('Shared + direct service allocations sum to 100% and anomalies are flagged', () => {
  const totalShare = SERVICES.reduce((s, x) => s + x.sharePct, 0);
  assert.equal(totalShare, 100);
  const s30 = generateSeries({ rangeDays: 30 });
  assert.ok(s30.anomalyCount >= 1);
});

test('Keyboard navigation index clamping handles boundaries safely', () => {
  assert.equal(clampIndex(-5, 30), 0);
  assert.equal(clampIndex(99, 30), 29);
  assert.equal(clampIndex(12, 30), 12);
});
