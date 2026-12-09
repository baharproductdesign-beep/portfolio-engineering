---
name: portfolio-quality-assurance
description: "Executes automated tests, security/secret scans, link checks, responsive layout checks, and regression gates before any release."
---

# portfolio-quality-assurance

## Activation Criteria
Invoke via `/portfolio-quality-assurance` before committing or deploying.

## Responsibilities
- Run all `node --test` suites and verify 100% pass.
- Scan repo for secrets, API keys, and the portfolio site password.
- Verify `0` console errors and `0` horizontal overflow on Desktop and Mobile.

## Required Inputs
- All test files (`*.test.mjs`)
- `QA_REPORT.md`
- `SECURITY_AND_PERMISSIONS.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/clean-code`
- `wondelai/skills/improve-code-quality`

## Execution Workflow
1. Run `find . -name '*.test.mjs' -print0 | xargs -0 node --test`.
2. Run secret & site-password grep audit.
3. Record exact command output and timestamp in `QA_REPORT.md`.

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
