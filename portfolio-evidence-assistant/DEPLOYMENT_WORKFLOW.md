# Safe Vercel Pro Deployment Workflow (16-Step Gate)

1. Inspect current production site (`bahar.info` / existing Vercel deployments).
2. Establish visual and functional baseline.
3. Preserve existing code, uncommitted user changes, and evidence.
4. Implement improvements locally using `frontend-engineer` (single writer).
5. Run all automated tests (`find . -name '*.test.mjs' -print0 | xargs -0 node --test`) + secret scan.
6. Push branch to GitHub (`baharproductdesign-beep/portfolio-engineering`) to trigger a Vercel Pro Preview Deployment.
7. Inspect actual deployed preview URL.
8. Verify Desktop (`1280×800`), Tablet (`768×1024`), and Mobile (`390×844`) layouts.
9. Verify motion (`prefers-reduced-motion`) and interactive state machines.
10. Check accessibility (keyboard, focus, contrast, ARIA) and performance.
11. Compare before-and-after screenshots.
12. Validate all claims against `EVIDENCE_REGISTRY.md`.
13. Share verified Preview URL with Bahar.
14. **Obtain explicit approval** before promoting consequential changes to production.
15. Verify production deployment HTTP status, headers, and zero console errors.
16. Record deployment ID and rollback candidate in `ROLLBACK_GUIDE.md`.
