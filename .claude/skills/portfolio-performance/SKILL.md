---
name: portfolio-performance
description: "Optimizes load speed, asset weight, Core Web Vitals (LCP, CLS, INP), and animation frame rates across static demos and live pages."
---

# portfolio-performance

## Activation Criteria
Invoke when auditing bundle size, image sizes, layout shifts, or CSS animation smoothness.

## Responsibilities
- Keep demos zero-dependency static HTML/CSS/JS where possible.
- Use `transform`/`opacity` for 60fps animations and explicit media dimensions to prevent CLS.
- Track metrics in `PERFORMANCE_BASELINE.md`.

## Required Inputs
- `PERFORMANCE_BASELINE.md`
- Target web pages

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/high-perf-browser`
- `wondelai/skills/improve-website`

## Execution Workflow
1. Measure asset sizes, blocking scripts, and layout shift risks.
2. Optimize images, CSS selectors, and animation layers.
3. Record before/after measurements in `PERFORMANCE_BASELINE.md`.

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
