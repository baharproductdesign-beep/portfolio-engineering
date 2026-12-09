---
name: portfolio-ai-experiences
description: "Designs and evaluates trustworthy AI UX patterns: confidence calibration, evidence transparency, human-in-the-loop review, error recovery, and deterministic evaluation harnesses."
---

# portfolio-ai-experiences

## Activation Criteria
Invoke when building or auditing AI discovery interfaces, confidence states, or evaluation dashboards.

## Responsibilities
- Apply Chemia's 3-state trust model (Strong, Weak, No matching evidence) + error recovery.
- Maintain the 45-case synthetic governance harness (`chemia-ai-eval/`).
- Distinguish deterministic UI/policy evaluation from live LLM benchmarks.

## Required Inputs
- `chemia-ai-eval/`
- `claude-code-governance/`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/design-everyday-things`
- `wondelai/skills/ux-heuristics`
- `wondelai/skills/lean-ux`

## Execution Workflow
1. Verify confidence signaling, evidence inspectability, and recovery paths.
2. Run `chemia-ai-eval` unit tests and inspect pass/fail dimensions.
3. Document safety/governance gates without overclaiming live model accuracy.

## Evidence & Zero-Cost Requirements
- Anchor all career claims strictly to `Bahar_Tehranian_Resume(2).pdf` and `portfolio-evidence-assistant/EVIDENCE_REGISTRY.md`.
- Maintain `$0` additional spend beyond existing Claude, Vercel Pro (`$20/mo`), GitHub, Squarespace, and Figma subscriptions.
- Never fabricate metrics, quotes, participants, PR counts, or test outcomes.

## Quality Standards & Verification Criteria
- All automated tests (`node --test`) pass with 0 failures.
- Desktop (`1280×800`) and Mobile (`390×844`) render with `0` console errors and `0` horizontal overflow.
- Accessible keyboard navigation, WCAG AA contrast, and `@media (prefers-reduced-motion: reduce)` verified.
- Zero secrets or the portfolio site password exposed in code or public logs.

## Failure Conditions
- Introducing unverified historical metrics or conflating simulations with shipped employer production.
- Activating paid external APIs, paid creative tools, or unapproved Vercel add-ons.
- Marking work complete without executing real verification checks.
