---
name: portfolio-production-qa
description: "Executes the final production release checklist and post-deploy verification after user-approved production promotion on Vercel Pro or bahar.info."
---

# portfolio-production-qa

## Activation Criteria
Invoke immediately before and after any production release.

## Responsibilities
- Run every gate in `PRODUCTION_RELEASE_CHECKLIST.md`.
- Verify live HTTP status codes, security headers, password gates (`401` on `bahar.info`), and links.
- Confirm rollback target ID in `ROLLBACK_GUIDE.md`.

## Required Inputs
- `PRODUCTION_RELEASE_CHECKLIST.md`
- `ROLLBACK_GUIDE.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/improve-website`
- `wondelai/skills/technical-documentation`

## Execution Workflow
1. Verify preview QA passed and explicit user approval was granted.
2. Promote to production and verify live URLs, headers, and zero errors.
3. Record release commit SHA and rollback deployment ID.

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
