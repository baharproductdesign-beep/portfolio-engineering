# Staff UX Portfolio Engineering — Bahar Tehranian

Hands-on UX engineering, AI quality governance, accessible data visualization, and financial modeling artifacts demonstrating end-to-end Staff UX Designer + UX Engineer execution.

> **Repository Security & Confidentiality Audit:** Verified free of API keys, credentials, environment files, proprietary employer code, internal endpoints, or confidential customer data. All datasets and code samples are independently implemented or sanitized demonstrations.

---

## Architecture & Modules

### 1. `chemia-ai-eval/` — Automated AI Quality & Governance Harness
- **Dataset (`dataset/chemia-eval-cases.mjs`):** 45 realistic synthetic scientific scenarios spanning 13 failure modes (high/low/no match, ambiguous queries, conflicting evidence, unsupported claims, incomplete info, incorrect recommendations, missing citations, invalid inputs, HITL escalation, error recovery, fallback behavior).
- **Deterministic Policy & Interface Evaluator (`src/evaluator.mjs`):** Scores 10 governance dimensions with explicit pass/fail thresholds, failure severity categorization, and release-readiness gating (`READY` / `CONDITIONAL_HOLD` / `BLOCKED`). Explicitly separates deterministic interface/policy governance checks from live LLM model-weight benchmarks.
- **Interactive Dashboard (`dashboard/index.html`):** Visualizes `v1 Baseline` (`67/100`, `3/45` passed, `BLOCKED`) vs. `v2 Candidate` (`100/100` rounded, `43/45 = 95.6%`, `0` critical fails, `CONDITIONAL_HOLD`), failure-to-UX decisions, individual scenario evidence traceability, and JSON/CSV export.

### 2. `finops-forecaster/` — Interactive & Accessible Cloud FinOps Forecaster
- **Model (`src/forecaster-model.mjs`):** 30d/60d/90d cumulative trajectories, widening 80%/95% confidence intervals, live budget-cap breach projection, direct vs. shared infrastructure allocation, and Day 18 GPU anomaly attribution.
- **Accessible UI (`index.html`):** Real SVG hover & touch scrub, full `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard navigation with `:focus-visible` outlines, `role="status" aria-live="polite"` readouts, least-privilege dispute escalation routing, and explicit `Live` / `Loading` / `Empty` / `Error` (503 retry preserving filters) states.

### 3. `claude-code-governance/` — Sanitized Design-to-Code Quality Gate
- **Workflow (`SKILL.md`, `state-checklist.json`):** Independently implemented, sanitized demonstration of the 5-state required-screens checklist (`strong_match`, `weak_match`, `no_match` using *"No matching evidence found."*, `error_recovery`, `loading_skeleton`) enforced at design review *before* engineering code review.

### 4. `financial-models/` — Interactive Business Impact & Sensitivity Modeler
- **Interactive Tool (`index.html`):** Conservative, baseline, and optimistic economic models across Chemia (`$416,000/yr` baseline), Meta, Tillster (Applebee's & Porto's), Solar Turbines (`12→4 min`), and eSUB (`22%` dev efficiency), strictly separating observed historical outcomes from projected economic value.

---

## Run Automated Tests (Zero External Dependencies — Node 20+)
```bash
node chemia-ai-eval/src/runner.mjs
node --test \
  chemia-ai-eval/tests/regression.test.mjs \
  finops-forecaster/tests/forecaster.test.mjs \
  claude-code-governance/tests/state-gate.test.mjs
```

## Local Preview
```bash
python3 -m http.server 8765 --bind 127.0.0.1
# Open:
#   http://127.0.0.1:8765/chemia-ai-eval/dashboard/index.html
#   http://127.0.0.1:8765/finops-forecaster/index.html
#   http://127.0.0.1:8765/financial-models/index.html
```
