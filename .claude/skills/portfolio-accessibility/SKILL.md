---
name: portfolio-accessibility
description: "Audits and enforces WCAG 2.1 AA accessibility: keyboard navigation, focus management, ARIA live regions, color contrast, semantic landmarks, and reduced-motion support."
---

# portfolio-accessibility

## Activation Criteria
Invoke when verifying interactive demos, forms, charts, tabs, or animations.

## Responsibilities
- Verify `>= 4.5:1` text contrast and visible keyboard focus outlines.
- Ensure interactive charts/tabs support arrow keys, `Home`/`End`, and `aria-live`.
- Enforce `@media (prefers-reduced-motion: reduce)` across all animations.

## Required Inputs
- Target HTML/CSS/JS files
- `QA_REPORT.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/ux-heuristics`
- `wondelai/skills/design-everyday-things`

## Execution Workflow
1. Check semantic headings, landmarks, ARIA attributes, and keyboard tab order.
2. Verify contrast ratios and reduced-motion behavior.
3. Log executed checks and any remaining manual screen-reader checks in `QA_REPORT.md`.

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
