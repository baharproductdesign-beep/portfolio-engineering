---
name: portfolio-evidence-validation
description: "Audits every portfolio claim, metric, and artifact against Bahar_Tehranian_Resume(2).pdf and primary sources, maintaining strict classification and missing-evidence protocols."
---

# portfolio-evidence-validation

## Activation Criteria
Invoke via `/portfolio-evidence-validation` whenever adding/editing metrics, case-study outcomes, or presentation slides.

## Responsibilities
- Verify claims against `Bahar_Tehranian_Resume(2).pdf` and primary Figma/GitHub/code records.
- Classify every entry across the 7/10-tier evidence taxonomy.
- Block unverified numbers (e.g., '3 merged PRs', '40->25 min', '2x7') from public claims.
- Log unresolved gaps in `EVIDENCE_GAPS.md` with prioritized human questions.

## Required Inputs
- `Bahar_Tehranian_Resume(2).pdf`
- `EVIDENCE_REGISTRY.md`
- Source Figma & GitHub records

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/lean-analytics`
- `wondelai/skills/mom-test`
- `wondelai/skills/lean-ux`

## Execution Workflow
1. Extract every quantitative and ownership claim from target files.
2. Cross-check each claim against `Bahar_Tehranian_Resume(2).pdf` and primary sources.
3. Reclassify or soften unsupported claims; never fabricate quotes or logs.
4. Update `EVIDENCE_REGISTRY.md` and `EVIDENCE_GAPS.md`.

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
