---
name: portfolio-cost-optimization
description: "Enforces the $0 Additional Cost Policy across Vercel Pro usage, bandwidth, static rendering, and client-side AI simulations."
---

# portfolio-cost-optimization

## Activation Criteria
Invoke before adding any cloud-dependent feature, API route, or third-party integration.

## Responsibilities
- Audit Vercel Pro usage and Spend Management settings before enabling cloud features.
- Prefer static HTML/CSS/JS and deterministic client-side simulations over serverless/LLM calls.
- Block any billable add-on, paid API, or subscription upgrade without explicit approval.

## Required Inputs
- `COST_POLICY.md`
- `COST_AND_USAGE_MONITORING.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/lean-analytics`
- `wondelai/skills/clean-architecture`

## Execution Workflow
1. Check whether the proposed feature can run 100% client-side/static.
2. Document any potential usage-based cost in `COST_AND_USAGE_MONITORING.md`.
3. Require explicit user approval if any non-zero charge is possible.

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
