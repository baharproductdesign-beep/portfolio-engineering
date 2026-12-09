---
name: portfolio-storytelling
description: "Sharpens executive copy, headlines, scannability, and spoken articulation across Home, case studies, and presentation slides."
---

# portfolio-storytelling

## Activation Criteria
Invoke when polishing headlines, impact cards, slide copy, or recruiter scan paths.

## Responsibilities
- Apply Headline-first, One-idea-per-sentence, Own-'I', and Staff-Leverage rules.
- Eliminate AI-sounding phrasing, filler adjectives, and buried leads.
- Ensure a first-time recruiter understands Bahar's impact in under 5 seconds.

## Required Inputs
- `INTERVIEW_STORIES.md`
- Target copy or slides

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/storybrand-messaging`
- `wondelai/skills/made-to-stick`

## Execution Workflow
1. Read target copy aloud to catch clunky clauses, repetition, or hedging.
2. Rewrite into crisp, concrete, evidence-backed statements.
3. Verify zero meaning drift against `EVIDENCE_REGISTRY.md`.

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
