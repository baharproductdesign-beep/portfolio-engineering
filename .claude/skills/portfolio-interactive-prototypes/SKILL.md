---
name: portfolio-interactive-prototypes
description: "Transforms static case-study concepts into functional, accessible interactive product demonstrations with realistic loading, empty, error, and edge states."
---

# portfolio-interactive-prototypes

## Activation Criteria
Invoke when building or upgrading interactive widgets (FinOps Forecaster, Chemia match states, billing drill-downs).

## Responsibilities
- Implement real keyboard navigation, ARIA live regions, and state machines.
- Include Live, Loading, Empty, and Error recovery states (preserving user input & focus).
- Clearly label simulated data and independent concepts.

## Required Inputs
- Target prototype directory (`finops-forecaster/`, `chemia-ai-eval/`, etc.)

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/microinteractions`
- `wondelai/skills/design-everyday-things`
- `wondelai/skills/clean-code`

## Execution Workflow
1. Define user tasks, state transitions, and keyboard/screen-reader contract.
2. Build deterministic client-side logic (`$0` inference cost) with unit tests.
3. Verify all states and zero console errors in Desktop and Mobile browsers.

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
