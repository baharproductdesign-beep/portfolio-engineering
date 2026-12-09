---
name: portfolio-motion-design
description: "Designs and implements purposeful, accessible, reduced-motion-safe CSS and Web Animations API motion systems that communicate product behavior and state transitions."
---

# portfolio-motion-design

## Activation Criteria
Invoke via `/portfolio-motion-design` when adding microinteractions, state transitions, scroll reveals, or data-viz motion.

## Responsibilities
- Maintain reusable motion tokens in `motion-tokens.css` (durations, easings, distances).
- Prefer native CSS transitions/keyframes and WAAPI before any external library.
- Enforce `@media (prefers-reduced-motion: reduce)` on every animated rule.
- Ensure motion communicates causality, confidence states, or click affordance.

## Required Inputs
- `MOTION_SYSTEM.md`
- `motion-tokens.css`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/microinteractions`
- `wondelai/skills/design-everyday-things`
- `wondelai/skills/high-perf-browser`

## Execution Workflow
1. Define the UX purpose of each animation (state change, feedback, hierarchy).
2. Implement GPU-friendly (`transform`, `opacity`) rules using `motion-tokens.css`.
3. Add complete `prefers-reduced-motion` fallbacks.
4. Test smooth 60fps rendering and focus/hover states in desktop & mobile browsers.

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
