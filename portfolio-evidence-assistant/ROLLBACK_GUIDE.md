# Rollback Guide (Vercel Pro & Git)

- **Instant Vercel Pro Rollback:** Open https://vercel.com/bahar-product-design -> select project -> **Deployments** -> choose last verified `READY` production deployment (e.g., `signal-design-system`: `dpl_EYUFZHDcWG2pvAyfScC53ti2tZKx`) -> **Instant Rollback**.
- **Git Rollback:** `git revert <commit-sha>` on `main` and push to trigger a clean rebuild.
- **Squarespace (`bahar.info`) Rollback:** Keep local copy of any Code Block HTML before editing; paste previous verified block and save.
