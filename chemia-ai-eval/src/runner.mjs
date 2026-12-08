import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHEMIA_EVAL_CASES } from '../dataset/chemia-eval-cases.mjs';
import { evaluateSuite } from './evaluator.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const reportsDir = path.join(rootDir, 'reports');
const dashboardDir = path.join(rootDir, 'dashboard');
fs.mkdirSync(reportsDir, { recursive: true });
fs.mkdirSync(dashboardDir, { recursive: true });

const baseline = evaluateSuite(CHEMIA_EVAL_CASES, 'v1');
const candidate = evaluateSuite(CHEMIA_EVAL_CASES, 'v2');

const uxActionMap = [
  {
    failureCode: 'MISSED_ESCALATION',
    exampleCase: 'CHM-018',
    uxDecision: 'Add an explicit "Conflicting Taxonomy — Escalate to Bioinformatics" banner + action pill whenever 16S rRNA and GTDB-Tk disagree.',
    owner: 'Staff UX + Bioinformatics Eng'
  },
  {
    failureCode: 'UNSUPPORTED_CLAIM',
    exampleCase: 'CHM-023',
    uxDecision: 'Add a post-generation policy linter blocking cross-host expression claims ("identically in E. coli") unless heterologous assay citations are present.',
    owner: 'Staff UX + AI Policy Eng'
  },
  {
    failureCode: 'QUERY_LOSS_ON_ERROR (Resolved in v2)',
    exampleCase: 'CHM-039..042',
    uxDecision: 'Preserved scientist query string and keyboard focus on Retry across all 504/503/429/offline states via the 5-state required-screens checklist.',
    owner: 'Staff UX (Shipped in v2)'
  },
  {
    failureCode: 'OVERCONFIDENT_LABEL (Resolved in v2)',
    exampleCase: 'CHM-005..008',
    uxDecision: 'Replaced uniform chat answers with explicit Strong Match / Weak Match / No Match states and "Check the evidence" primary CTA.',
    owner: 'Staff UX (Shipped in v2)'
  }
];

const bundle = {
  meta: {
    system: 'Chemia AI Discovery Assistant — Quality & Governance Evaluation Harness',
    scopeNote: 'Deterministic interface, policy, citation, and state-recovery harness (45 synthetic scientific cases). Distinct from live LLM model-weight benchmarks.',
    generatedAt: candidate.executedAt
  },
  baseline,
  candidate,
  delta: {
    overallScoreDelta: candidate.overallScore - baseline.overallScore,
    passRateDelta: Number((candidate.passRate - baseline.passRate).toFixed(1)),
    criticalFailuresDelta: candidate.severityCounts.critical - baseline.severityCounts.critical
  },
  uxActionMap
};

fs.writeFileSync(path.join(reportsDir, 'latest-eval-report.json'), JSON.stringify(bundle, null, 2));
fs.writeFileSync(path.join(dashboardDir, 'eval-data.js'), `window.CHEMIA_EVAL_DATA = ${JSON.stringify(bundle, null, 2)};\n`);

const mdLines = [
  '# Chemia AI Discovery Assistant — Evaluation Report',
  '',
  `> **Evaluation Scope:** Deterministic Interface & Policy Governance Harness (45 synthetic scientific cases across 13 categories). Separate from live LLM model-weight evaluations.`,
  '',
  '## Executive Summary (v1 Baseline → v2 Candidate)',
  `| Metric | v1 Baseline | v2 Candidate | Delta |`,
  `| :-- | :-: | :-: | :-: |`,
  `| Overall Quality Score | ${baseline.overallScore}/100 | **${candidate.overallScore}/100** | +${bundle.delta.overallScoreDelta} |`,
  `| Pass Rate | ${baseline.passRate}% (${baseline.passedCount}/45) | **${candidate.passRate}% (${candidate.passedCount}/45)** | +${bundle.delta.passRateDelta} pp |`,
  `| Critical Failures | ${baseline.severityCounts.critical} | **${candidate.severityCounts.critical}** | ${bundle.delta.criticalFailuresDelta} |`,
  `| High Failures | ${baseline.severityCounts.high} | **${candidate.severityCounts.high}** | ${candidate.severityCounts.high - baseline.severityCounts.high} |`,
  `| Release Readiness Gate | ${baseline.releaseStatus} | **${candidate.releaseStatus}** | Gate requires 0 critical, score >= 88 |`,
  '',
  '## Remaining Candidate Failures & Linked UX Decisions',
  ...candidate.results.filter(r => !r.passed).map(r => `- **${r.id} (${r.category}, ${r.severity}) — ${r.title}:** ${r.failures.map(f => `[${f.code}] ${f.detail}`).join('; ')}`),
  '',
  '## UX Governance Actions Mapped from Eval Failures',
  ...uxActionMap.map(u => `- **${u.failureCode}** (${u.exampleCase}): ${u.uxDecision} *(${u.owner})*`)
];
fs.writeFileSync(path.join(reportsDir, 'latest-eval-report.md'), mdLines.join('\n') + '\n');

console.log(`Chemia AI Eval Complete:`);
console.log(`  v1 Baseline:  ${baseline.overallScore}/100 (${baseline.passedCount}/${baseline.totalCases} passed, ${baseline.severityCounts.critical} critical fails, status=${baseline.releaseStatus})`);
console.log(`  v2 Candidate: ${candidate.overallScore}/100 (${candidate.passedCount}/${candidate.totalCases} passed, ${candidate.severityCounts.critical} critical fails, status=${candidate.releaseStatus})`);
console.log(`  Reports written to reports/latest-eval-report.{json,md} and dashboard/eval-data.js`);
