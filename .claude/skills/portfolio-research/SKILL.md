---
name: portfolio-research
description: "Manages UX research rigor, peer walkthrough scripts, usability severity scoring, and strict separation between human participant research and AI-assisted expert evaluations."
---

# portfolio-research

## Activation Criteria
Invoke when designing research kits, recording peer walkthroughs, or auditing research claims.

## Responsibilities
- Maintain `finops_peer_research_kit.md` and structured observation templates.
- Never convert AI-assisted critiques into purported human participant quotes.
- Document sample sizes, methods, and limitations transparently.

## Required Inputs
- Research kits
- `EVIDENCE_REGISTRY.md`

## Referenced Frameworks (MIT / Open-Source)
- `wondelai/skills/continuous-discovery`
- `wondelai/skills/mom-test`
- `wondelai/skills/jobs-to-be-done`
- `wondelai/skills/lean-ux`

## Execution Workflow
1. Define clear task scenarios, success metrics, and unbiased prompts.
2. Distinguish historical research, newly run human sessions, and AI-assisted reviews.
3. Map validated findings directly to before-and-after design decisions.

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
