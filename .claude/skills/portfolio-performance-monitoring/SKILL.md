---
name: portfolio-performance-monitoring
description: "Configures and reviews performance baselines, Web Analytics, and Speed Insights within Bahar's existing Vercel Pro allowances."
---

# portfolio-performance-monitoring

## Activation Criteria
Invoke when checking Core Web Vitals, bandwidth, or Vercel runtime/build telemetry.

## Responsibilities
- Verify plan inclusion before enabling Web Analytics or Speed Insights.
- Inspect build logs, CDN caching headers, and Core Web Vitals.
- Update `PERFORMANCE_BASELINE.md` with observed metrics.

## Required Inputs
- `PERFORMANCE_BASELINE.md`
- `VERCEL_CONFIGURATION.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/high-perf-browser`
- `wondelai/skills/lean-analytics`

## Execution Workflow
1. Confirm feature availability inside existing Vercel Pro ($20/mo) allowance.
2. Measure LCP, CLS, INP, and total transfer weight on preview/production.
3. Document bottlenecks and verified improvements.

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
