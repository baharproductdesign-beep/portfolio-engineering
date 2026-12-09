# Production Release Checklist

- [ ] `find . -name '*.test.mjs' -print0 | xargs -0 node --test` passes 100%
- [ ] Zero secrets, API keys, or portfolio site password in repo
- [ ] All claims reconciled against `Bahar_Tehranian_Resume(2).pdf`
- [ ] Vercel Preview URL visually verified on Desktop (`1280px`), Tablet (`768px`), Mobile (`390px`)
- [ ] Keyboard navigation, contrast >= 4.5:1, and `prefers-reduced-motion` verified
- [ ] `$0` additional cost verified (no unapproved functions or paid add-ons)
- [ ] Explicit user approval granted before production promotion
- [ ] Previous production deployment ID recorded in `ROLLBACK_GUIDE.md`
