# Portfolio Evidence Assistant — Master Guide

**Owner:** Bahar Tehranian  
**Primary Portfolio:** https://bahar.info  
**Authoritative Résumé:** `Bahar_Tehranian_Resume(2).pdf`  
**Master Figma:** https://www.figma.com/design/YweKxReNdQmvmoqG8RE9KO  
**GitHub Account:** https://github.com/baharproductdesign-beep  
**Vercel Pro Team:** `Bahar Product Design` (`bahar-product-design`, `team_AzBCU9jNlNK8HMaihGQOaHtS`)  
**Budget Policy:** **$0 additional cost** beyond existing Claude, Vercel Pro ($20/mo), GitHub, Squarespace, and Figma subscriptions.

## System Architecture
- **Project Instructions:** `CLAUDE.md`
- **26 Custom Claude Skills:** `.claude/skills/` (20 core portfolio skills + 6 Vercel Pro skills)
- **11 Specialized Subagents:** `.claude/agents/` (10 read-only independent reviewers + 1 single-writer `frontend-engineer`)
- **25 Persistent Knowledge Docs:** `portfolio-evidence-assistant/`
- **Interactive Engineering Demos:** `index.html`, `finops-forecaster/`, `chemia-ai-eval/`, `claude-code-governance/`, `financial-models/`
- **Shared Motion System:** `motion-tokens.css` (zero-dependency CSS transitions/keyframes with `prefers-reduced-motion`)
- **Static Vercel Pro Config:** `vercel.json` (zero serverless spend, clean caching & security headers)

## How to Resume Any Future Claude Code Session
1. Open `/Users/bahar/Documents/Figma/portfolio-engineering` in Claude Code.
2. Run `/portfolio-evidence-assistant` or any focused command (`/portfolio-full-audit`, `/portfolio-visual-design`, `/portfolio-motion-design`, `/portfolio-evidence-validation`, `/portfolio-google-l6-review`, `/portfolio-vercel-deployment`, `/portfolio-quality-assurance`).
3. Claude reads `CLAUDE.md` + `MASTER_GUIDE.md` + `EVIDENCE_REGISTRY.md` automatically and resumes from `NEXT_STEPS.md`.
