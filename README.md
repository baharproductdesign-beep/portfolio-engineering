# Staff UX Portfolio Engineering — Bahar Tehranian

Hands-on UX engineering artifacts accompanying the Master Figma repository (`Bahar Tehranian — Staff UX Portfolio | Design Evidence & Reconstructions`) and `bahar.info`.

## Modules
1. **`chemia-ai-eval/`** — Deterministic AI Quality & Governance Evaluation Harness (45 synthetic scientific test cases across 13 failure modes, 10 governance dimensions, v1 vs. v2 regression suite, automated `node --test` checks, JSON/Markdown reports, and interactive HTML governance dashboard).
2. **`finops-forecaster/`** — Interactive & Accessible Cloud FinOps Forecaster (real SVG hover/touch scrub, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, ARIA live-region announcements, 80%/95% CI cone toggle, 30d/60d/90d ranges, live budget cap slider, shared-infrastructure ownership split, anomaly root-cause & dispute routing, and Live/Loading/Empty/Error states).
3. **`financial-models/`** — Interactive Business Impact & Sensitivity Modeler across Chemia, Meta, Tillster (Applebee's & Porto's), Solar Turbines, and eSUB, separating observed historical outcomes from projected economic value.

## Run All Automated Tests
```bash
node --test chemia-ai-eval/tests/regression.test.mjs finops-forecaster/tests/forecaster.test.mjs
```
