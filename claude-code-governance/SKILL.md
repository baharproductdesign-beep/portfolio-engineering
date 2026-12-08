# Sanitized Design-to-Code Quality Governance Workflow (Claude Code)

> **Attribution Note:** This package is an **independently implemented, sanitized demonstration** of the design-to-code governance workflow, 5-state required-screens checklist, and pre-code-review design gate used in production. No proprietary employer code, endpoints, or confidential data are included.

## Why This Exists
AI-assisted front-end generation accelerates happy-path UI delivery, but frequently omits non-happy-path states (empty, weak-evidence, error recovery, loading, and keyboard focus management). A rebrand audit exposed a missing error screen — prompting a process-level fix rather than a one-off patch:

1. **Five Required States Gate (`state-checklist.json`):** Every AI-generated screen must implement and pass automated checks for:
   - `strong_match` (primary confident result with traceable evidence)
   - `weak_match` (limited evidence, amber non-color cue, `"Check the evidence"` primary CTA)
   - `no_match` (`"No matching evidence found."` — clearly distinct from a failed search, with query-broadening guidance)
   - `error_recovery` (transient failure preserving user query string and keyboard focus on `Retry`)
   - `loading_skeleton` (accessible `role="status"` loading state respecting `prefers-reduced-motion`)
2. **Design Review Before Code Review:** AI-generated PRs pass visual/state checklist verification against shared design tokens *before* engineering reviews logic and merges.
3. **Zero Silent State Regressions:** Automated Node tests (`tests/state-gate.test.mjs`) verify every required state, ARIA role, and query-preservation rule before merge.
