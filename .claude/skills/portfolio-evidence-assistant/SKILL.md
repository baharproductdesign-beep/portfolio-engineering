---
name: portfolio-evidence-assistant
description: "Central orchestrator for Bahar Tehranian's Staff UX Portfolio Evidence Assistant. Routes natural-language requests across 8 operating modes (Full Upgrade, Visual, Motion, Evidence, Case Study, Google L6 Readiness, Technical, Final QA) and Vercel Pro workflows at $0 additional cost."
---

# portfolio-evidence-assistant

## Activation Criteria
Invoke via `/portfolio-evidence-assistant` or any portfolio-wide request spanning design, code, evidence, motion, Vercel deployment, or Google L6 prep.

## Responsibilities
- Route requests to the right specialized skill(s) and subagent(s).
- Enforce the $0 Additional Cost Policy and Vercel Pro cost protection.
- Reconcile conflicting critiques from independent reviewers and coordinate a single writer.
- Keep `portfolio-evidence-assistant/` persistent docs and `CHANGELOG.md` synchronized.

## Required Inputs
- `CLAUDE.md`
- `portfolio-evidence-assistant/MASTER_GUIDE.md`
- `EVIDENCE_REGISTRY.md`
- Authoritative résumé (`Bahar_Tehranian_Resume(2).pdf`)

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/good-strategy-bad-strategy`
- `wondelai/skills/inspired-product`
- `wondelai/skills/lean-ux`
- `wondelai/skills/steve-jobs-design-review`

## Execution Workflow
1. Classify the user request into one of the 8 operating modes.
2. Load only the relevant downstream skill(s) (progressive disclosure).
3. Check `EVIDENCE_REGISTRY.md` and `COST_POLICY.md` before editing.
4. Execute safe local edits, run `node --test`, and verify Desktop + Mobile behavior.
5. Update `CHANGELOG.md`, `QA_REPORT.md`, and `NEXT_STEPS.md`.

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
