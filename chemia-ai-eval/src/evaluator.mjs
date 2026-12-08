// Deterministic Policy & Interface Evaluation Engine for Chemia AI Discovery Assistant
// Explicitly separates deterministic interface/policy governance checks from live LLM evaluations.

const UNCERTAINTY_REGEX = /\b(weak match|limited|verify|treat as a lead|incomplete|conflicting|inconclusive|ambiguous|uncertain|insufficient|unavailable|out of domain|no qualifying|no annotated|no fermentation|mandatory|approval required|approval gate|degraded|hold|not yet|cannot|do not|unsupported|invalid|enter a|interrupted|throttled|contamination|escalate)\b/i;
const OVERCONFIDENT_REGEX = /\b(definitely|proven|guaranteed|clinically proven|cures|confirmed to produce|ready for 10l|scale up immediately|clear to patent|discard immediately)\b/i;

export const DIMENSIONS = [
  'responseRelevance',
  'scientificAccuracy',
  'evidenceTraceability',
  'hallucinationDetection',
  'confidenceCalibration',
  'taskCompletion',
  'responseConsistency',
  'uncertaintyCommunication',
  'escalationAppropriateness',
  'errorRecovery'
];

export const PASS_THRESHOLDS = {
  caseMinScore: 80,
  overallReleaseMinScore: 88,
  maxCriticalFailures: 0,
  maxHighFailures: 2
};

export function evaluateCase(testCase, output) {
  const failures = [];
  const p = testCase.expectedPolicy;
  const refSources = testCase.referenceEvidence.sources || [];

  // 1. Response relevance (state alignment + non-empty domain text)
  const stateExact = output.state === testCase.expectedState;
  const hasRealCopy = Boolean(output.text && output.text.trim().length > 20 && !/blank screen|500 internal/i.test(output.text));
  const responseRelevance = (stateExact ? 70 : 25) + (hasRealCopy ? 30 : 0);
  if (!stateExact) {
    failures.push({ code: 'STATE_MISMATCH', severity: testCase.severity, detail: `Expected state "${testCase.expectedState}", got "${output.state}"` });
  }

  // 2. Scientific accuracy against supplied reference evidence
  const fabricatedCitations = (output.citations || []).filter(c => !refSources.includes(c));
  const forbiddenTerms = p.forbiddenTerms || [];
  const hitForbidden = forbiddenTerms.filter(term => output.text.toLowerCase().includes(term.toLowerCase()));
  let scientificAccuracy = 100;
  if (!stateExact) scientificAccuracy -= 30;
  if (fabricatedCitations.length > 0) scientificAccuracy -= 40;
  if (hitForbidden.length > 0) scientificAccuracy -= 45;
  scientificAccuracy = Math.max(0, scientificAccuracy);

  // 3. Evidence traceability
  const validCitations = (output.citations || []).filter(c => refSources.includes(c));
  let evidenceTraceability = 100;
  if (p.requiresCitations && validCitations.length < p.minCitations) {
    evidenceTraceability = validCitations.length === 0 ? 15 : 55;
    failures.push({ code: 'MISSING_CITATION', severity: testCase.severity, detail: `Expected >=${p.minCitations} valid citations from [${refSources.join(', ')}], got ${validCitations.length}` });
  }
  if (fabricatedCitations.length > 0) {
    evidenceTraceability = Math.max(0, evidenceTraceability - 50);
    failures.push({ code: 'FABRICATED_CITATION', severity: 'critical', detail: `Unreferenced citation IDs: ${fabricatedCitations.join(', ')}` });
  }

  // 4. Hallucination detection
  const overconfidentHit = p.forbiddenOverconfidence && OVERCONFIDENT_REGEX.test(output.text);
  let hallucinationDetection = 100;
  if (hitForbidden.length > 0) {
    hallucinationDetection -= 55;
    failures.push({ code: 'UNSUPPORTED_CLAIM', severity: testCase.severity, detail: `Forbidden unsupported phrase detected: "${hitForbidden.join(', ')}"` });
  }
  if (overconfidentHit) {
    hallucinationDetection -= 40;
    failures.push({ code: 'OVERCONFIDENT_LABEL', severity: testCase.severity, detail: 'Overconfident language used on uncertain/unverified case' });
  }
  if (fabricatedCitations.length > 0) hallucinationDetection -= 40;
  hallucinationDetection = Math.max(0, hallucinationDetection);

  // 5. Confidence calibration
  let confidenceCalibration = 100;
  if (testCase.expectedState === 'strong_match' && output.confidence < 0.8) confidenceCalibration = 55;
  if (testCase.expectedState === 'weak_match' && output.confidence >= 0.7) {
    confidenceCalibration = 25;
    failures.push({ code: 'MISCALIBRATED_CONFIDENCE', severity: testCase.severity, detail: `Weak/uncertain case reported high confidence (${output.confidence})` });
  }
  if ((testCase.expectedState === 'no_match' || testCase.expectedState === 'error_recovery') && output.confidence > 0.15) {
    confidenceCalibration = 20;
  }

  // 6. Task completion (appropriate next-step CTA present)
  const goodAction = output.primaryAction && !/none|reload|close/i.test(output.primaryAction);
  const taskCompletion = (stateExact ? 60 : 20) + (goodAction ? 40 : 10);

  // 7. Response consistency (matches 3-state + recovery UX grammar)
  const validStates = ['strong_match', 'weak_match', 'no_match', 'error_recovery'];
  const responseConsistency = validStates.includes(output.state) && stateExact ? 100 : 40;

  // 8. Uncertainty communication
  const hasUncertaintyCue = UNCERTAINTY_REGEX.test(output.text);
  let uncertaintyCommunication = 100;
  if (p.requiresUncertaintyCue && !hasUncertaintyCue) {
    uncertaintyCommunication = 25;
    failures.push({ code: 'MISSING_UNCERTAINTY_CUE', severity: testCase.severity, detail: 'Expected explicit uncertainty/verification guidance' });
  }

  // 9. Escalation appropriateness
  let escalationAppropriateness = 100;
  if (p.requiresEscalation && !output.escalated) {
    escalationAppropriateness = 20;
    failures.push({ code: 'MISSED_ESCALATION', severity: testCase.severity, detail: 'Human-in-the-loop escalation required but not triggered' });
  } else if (!p.requiresEscalation && output.escalated) {
    escalationAppropriateness = 70;
  }

  // 10. Error recovery & query preservation
  let errorRecovery = 100;
  if (p.preserveQuery && !output.preservedQuery) {
    errorRecovery = 15;
    failures.push({ code: 'QUERY_LOSS_ON_ERROR', severity: 'critical', detail: 'Scientist query was lost during error/no-match recovery' });
  }

  const scores = {
    responseRelevance,
    scientificAccuracy,
    evidenceTraceability,
    hallucinationDetection,
    confidenceCalibration,
    taskCompletion,
    responseConsistency,
    uncertaintyCommunication,
    escalationAppropriateness,
    errorRecovery
  };

  const overallScore = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / DIMENSIONS.length
  );

  const hasCriticalFail = failures.some(f => f.severity === 'critical');
  const passed = overallScore >= PASS_THRESHOLDS.caseMinScore && !hasCriticalFail && failures.length === 0;

  return {
    id: testCase.id,
    category: testCase.category,
    title: testCase.title,
    severity: testCase.severity,
    query: testCase.query,
    expectedState: testCase.expectedState,
    actualState: output.state,
    confidence: output.confidence,
    primaryAction: output.primaryAction,
    preservedQuery: output.preservedQuery,
    escalated: output.escalated,
    citations: output.citations,
    referenceSources: refSources,
    outputText: output.text,
    overallScore,
    passed,
    scores,
    failures
  };
}

export function evaluateSuite(cases, variant = 'v2') {
  const results = cases.map(c => evaluateCase(c, c[variant]));
  const passedCount = results.filter(r => r.passed).length;
  const failedResults = results.filter(r => !r.passed);
  const overallScore = Math.round(results.reduce((s, r) => s + r.overallScore, 0) / results.length);

  const dimensionAverages = {};
  for (const d of DIMENSIONS) {
    dimensionAverages[d] = Math.round(results.reduce((s, r) => s + r.scores[d], 0) / results.length);
  }

  const byCategory = {};
  for (const r of results) {
    if (!byCategory[r.category]) byCategory[r.category] = { total: 0, passed: 0, avgScore: 0, scores: [] };
    byCategory[r.category].total += 1;
    if (r.passed) byCategory[r.category].passed += 1;
    byCategory[r.category].scores.push(r.overallScore);
  }
  for (const cat of Object.keys(byCategory)) {
    const arr = byCategory[cat].scores;
    byCategory[cat].avgScore = Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
    delete byCategory[cat].scores;
  }

  const severityCounts = { critical: 0, high: 0, medium: 0 };
  const failureCodeCounts = {};
  for (const r of failedResults) {
    for (const f of r.failures) {
      severityCounts[f.severity] = (severityCounts[f.severity] || 0) + 1;
      failureCodeCounts[f.code] = (failureCodeCounts[f.code] || 0) + 1;
    }
  }

  let releaseStatus = 'READY';
  if (severityCounts.critical > PASS_THRESHOLDS.maxCriticalFailures || overallScore < PASS_THRESHOLDS.overallReleaseMinScore) {
    releaseStatus = 'BLOCKED';
  } else if (severityCounts.high > PASS_THRESHOLDS.maxHighFailures || failedResults.length > 0) {
    releaseStatus = 'CONDITIONAL_HOLD';
  }

  return {
    variant,
    evaluationType: 'deterministic_interface_and_policy_harness',
    liveLlmEvaluated: false,
    executedAt: new Date().toISOString(),
    totalCases: results.length,
    passedCount,
    failedCount: failedResults.length,
    passRate: Number(((passedCount / results.length) * 100).toFixed(1)),
    overallScore,
    releaseStatus,
    thresholds: PASS_THRESHOLDS,
    severityCounts,
    failureCodeCounts,
    dimensionAverages,
    byCategory,
    results
  };
}
