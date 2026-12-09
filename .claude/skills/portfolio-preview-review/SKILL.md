---
name: portfolio-preview-review
description: "Performs structured visual, responsive, accessibility, motion, and evidence QA on a live Vercel preview URL before production promotion."
---

# portfolio-preview-review

## Activation Criteria
Invoke after every Vercel preview deployment.

## Responsibilities
- Inspect Desktop (1280px), Tablet (768px), and Mobile (390px) layouts on the preview URL.
- Verify interactive widgets, animations, keyboard navigation, and zero console errors.
- Confirm zero confidential leaks or unverified claims on the preview.

## Required Inputs
- Vercel Preview URL
- `PREVIEW_QA_REPORT.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/ux-heuristics`
- `wondelai/skills/steve-jobs-design-review`

## Execution Workflow
1. Open preview URL across Desktop, Tablet, and Mobile viewports.
2. Exercise every interactive control, tab, slider, and keyboard shortcut.
3. Log pass/fail evidence in `PREVIEW_QA_REPORT.md`.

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
