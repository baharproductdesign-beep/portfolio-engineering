---
name: portfolio-design-system
description: "Governs design tokens, reusable UI components, typography scales, multi-brand patterns, and Figma-to-code parity across the portfolio."
---

# portfolio-design-system

## Activation Criteria
Invoke when auditing or extending CSS variables, shared components, or Figma presentation libraries.

## Responsibilities
- Maintain consistent tokens across `motion-tokens.css`, `index.html`, and demo apps.
- Connect portfolio engineering components to Bahar's public repos (`signal-design-system`, `design-system-prototype-kit`).
- Document token architecture and governance rules in `DESIGN_SYSTEM.md`.

## Required Inputs
- `DESIGN_SYSTEM.md`
- Public GitHub repos
- Master Figma tokens

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/refactoring-ui`
- `wondelai/skills/clean-architecture`
- `wondelai/skills/technical-documentation`

## Execution Workflow
1. Audit token consistency (color, type, spacing, radius, motion).
2. Extract repeated UI patterns into reusable components/classes.
3. Update `DESIGN_SYSTEM.md` and run regression tests.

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
