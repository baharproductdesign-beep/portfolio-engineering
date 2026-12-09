---
name: portfolio-case-study-builder
description: "Structures and elevates Staff-level case studies (Chemia, Meta, Tillster/Applebee's/Porto's, Solar Turbines, eSUB, FinOps) around problem framing, trade-offs, ownership, and leverage."
---

# portfolio-case-study-builder

## Activation Criteria
Invoke via `/portfolio-case-study-builder` to strengthen any case study narrative or section.

## Responsibilities
- Structure each story around business problem, constraints, rejected alternatives, ownership, and leverage.
- Enforce Bahar's Articulation Training rules (headline first, one idea per sentence, own 'I').
- Keep historical work, reconstructions, and independent concepts cleanly separated.

## Required Inputs
- `CASE_STUDY_MATRIX.md`
- `EVIDENCE_REGISTRY.md`
- `INTERVIEW_STORIES.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/storybrand-messaging`
- `wondelai/skills/made-to-stick`
- `wondelai/skills/good-strategy-bad-strategy`

## Execution Workflow
1. Audit the case study against the 15 Staff-level narrative checkpoints.
2. Tighten prose, strip redundant labels and mid-sentence em-dashes, surface rejected alternatives.
3. Cross-check all numbers against `EVIDENCE_REGISTRY.md` and update `CASE_STUDY_MATRIX.md`.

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
