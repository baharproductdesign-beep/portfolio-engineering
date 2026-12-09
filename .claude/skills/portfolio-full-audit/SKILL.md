---
name: portfolio-full-audit
description: "Performs a comprehensive page-by-page baseline audit of bahar.info and local engineering prototypes across UX, visual craft, motion, accessibility, performance, and Staff-level hiring signals."
---

# portfolio-full-audit

## Activation Criteria
Invoke via `/portfolio-full-audit` before major portfolio iterations or after significant live edits.

## Responsibilities
- Audit every accessible route on `bahar.info` and every local prototype.
- Log page, description, severity (`P0–P3`), supporting evidence, fix, and verification status.
- Establish visual and technical baselines before modifying code.

## Required Inputs
- Live `bahar.info` routes
- Local `portfolio-engineering` apps
- `PORTFOLIO_AUDIT.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/ux-heuristics`
- `wondelai/skills/steve-jobs-design-review`
- `wondelai/skills/improve-website`

## Execution Workflow
1. Enumerate all published pages and local demos.
2. Check console errors, horizontal overflow (1280px & 390px), contrast, and broken links.
3. Audit Staff-level positioning, ownership clarity, and claim alignment.
4. Record findings in `PORTFOLIO_AUDIT.md` with clear P0–P3 priority.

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
