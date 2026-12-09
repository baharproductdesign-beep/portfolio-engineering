---
name: portfolio-vercel-deployment
description: "Manages safe preview-first deployments to Bahar's existing Vercel Pro team (`bahar-product-design`) with zero additional spend, explicit production approval, and documented rollback."
---

# portfolio-vercel-deployment

## Activation Criteria
Invoke via `/portfolio-vercel-deployment` when preparing preview or production deployments on Vercel Pro.

## Responsibilities
- Verify `vercel.json` static-only configuration before deploying.
- Create preview deployments first; never push consequential production changes without approval.
- Verify rollback candidates and preserve existing project/domain configurations.

## Required Inputs
- `VERCEL_CONFIGURATION.md`
- `DEPLOYMENT_WORKFLOW.md`
- `ROLLBACK_GUIDE.md`
- `vercel.json`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/clean-architecture`
- `wondelai/skills/technical-documentation`

## Execution Workflow
1. Run `/portfolio-quality-assurance` locally first.
2. Verify zero billable serverless functions or unprotected confidential routes.
3. Deploy preview, execute `/portfolio-preview-review`, then request approval for production.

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
