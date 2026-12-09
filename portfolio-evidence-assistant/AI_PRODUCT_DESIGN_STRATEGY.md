# AI Product Design Strategy (Trust, Explainability & Recovery)

1. **Calibrated Trust:** Replace opaque percentages with action-oriented confidence states (Strong / Weak / No matching evidence).
2. **Progressive Disclosure:** Lead with state + next action; reveal underlying evidence (gene clusters, spectra, TF-IDF terms, forecast assumptions) on demand.
3. **Human-in-the-Loop Recovery:** Separate inconclusive results from system errors; preserve user query and keyboard focus on Retry.
4. **Deterministic Governance:** Validate interface safety, citation traceability, and escalation gates via automated test suites (`chemia-ai-eval/`, 45 synthetic cases).
