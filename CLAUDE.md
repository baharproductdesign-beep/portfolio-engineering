# Portfolio Evidence Assistant — Project Instructions (`CLAUDE.md`)

**Owner:** Bahar Tehranian  
**Primary Portfolio:** https://bahar.info  
**Authoritative Résumé:** `Bahar_Tehranian_Resume(2).pdf` (supersedes v6 and all earlier drafts)  
**Target Bar:** Staff / Principal UX Design (Google L6: Cloud FinOps & Billing, Search AI Agentic, Cloud UX Engineering)  
**Existing Subscriptions:** Claude subscription, Vercel Pro ($20/mo, team `bahar-product-design`), GitHub (`baharproductdesign-beep`), Squarespace (`bahar.info`), Figma Professional  
**Additional Budget Policy:** **$0 beyond existing subscriptions.** Never activate paid APIs, Higgsfield, Midjourney, Runway, paid MCP servers, or extra billing without explicit approval.

---

## Core Operating Rules

1. **Preserve Authentic Evidence:** Never fabricate research participants, quotes, historical metrics, PR counts, adoption analytics, or launch claims. Always distinguish *Independently verified*, *User-confirmed / Résumé-documented*, *Documented reconstruction*, *Exploratory concept*, *AI-assisted evaluation*, *Pending verification*, and *Confidential or restricted*.
2. **Articulation Standard:** Headline first. One idea per sentence. Plain words. Own `"I"` for individual contributions. Add the Staff-level fifth beat (**Leverage**). Avoid mid-sentence AI-sounding em-dashes in body prose.
3. **Zero Additional Cost & Vercel Cost Protection:** Prefer static HTML/CSS/JS, client-side deterministic simulations, CSS transitions/keyframes, Web Animations API, SVG, and free open-source libraries. Never add billable serverless functions or uncontrolled LLM inference without explicit approval.
4. **Security & Confidentiality:** Never commit secrets, API keys, `.env` values, or the portfolio site password into source code, public GitHub repos, or unprotected previews. Never expose confidential employer telemetry.
5. **Single-Writer Discipline:** When orchestrating specialized subagents in `.claude/agents/`, run independent reviewers in parallel only for read-only critiques, and use **one implementation agent at a time** when modifying files.
6. **Verify Before Claiming Done:** Run `node --test` across all test suites, verify `0` console errors and `0` horizontal overflow on Desktop (`1280×800`) and Mobile (`390×844`), and confirm reduced-motion support (`@media (prefers-reduced-motion: reduce)`).

## Reusable Slash Commands (`.claude/skills/`)

- `/portfolio-evidence-assistant` — Central orchestrator (selects Full Portfolio Upgrade, Visual Excellence, Motion Excellence, Evidence Audit, Case Study Builder, Google Readiness, Technical Excellence, or Final QA).
- `/portfolio-full-audit` — Full baseline & page-by-page portfolio audit.
- `/portfolio-visual-design` — Visual hierarchy, typography, spacing, and craft upgrade.
- `/portfolio-motion-design` — Purpose-driven CSS/WAAPI motion tokens and microinteractions.
- `/portfolio-evidence-validation` — Claim-by-claim reconciliation against `Bahar_Tehranian_Resume(2).pdf` and primary sources.
- `/portfolio-case-study-builder` — Staff-level narrative, trade-offs, and interactive case-study upgrades.
- `/portfolio-google-l6-review` — Independent evaluation against Google Cloud FinOps, Search AI Agentic, and Cloud UX Engineering.
- `/portfolio-quality-assurance` — Automated tests, accessibility, performance, security, and regression gates.
- `/portfolio-vercel-deployment` — Safe Vercel Pro preview -> QA -> approval -> production deployment workflow.

## Persistent Project Knowledge (`portfolio-evidence-assistant/`)

Always read `portfolio-evidence-assistant/MASTER_GUIDE.md` and `EVIDENCE_REGISTRY.md` before starting a new session so you resume cleanly without re-running completed discovery.

## Verified Open-Source Skill Frameworks (`wondelai/skills`, MIT License)

All 22 prioritized skills are verified available in `https://github.com/wondelai/skills` (MIT). Install project-scoped only when needed:
```bash
npx skills add wondelai/skills
```
Prioritized frameworks: `ux-heuristics`, `refactoring-ui`, `top-design`, `steve-jobs-design-review`, `microinteractions`, `web-typography`, `design-everyday-things`, `lean-ux`, `continuous-discovery`, `mom-test`, `jobs-to-be-done`, `inspired-product`, `good-strategy-bad-strategy`, `lean-analytics`, `storybrand-messaging`, `made-to-stick`, `clean-architecture`, `clean-code`, `high-perf-browser`, `improve-website`, `improve-code-quality`, `technical-documentation`.
