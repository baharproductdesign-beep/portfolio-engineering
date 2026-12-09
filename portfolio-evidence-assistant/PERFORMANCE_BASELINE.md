# Performance Baseline & Budgets

- **Architecture:** Zero-dependency static HTML/CSS/JS + inline SVG for `portfolio-engineering` (sub-50KB initial transfer per demo).
- **Target Core Web Vitals:** `LCP < 1.2s`, `CLS = 0.00`, `INP < 100ms`.
- **Animation Budget:** GPU-composited properties only (`transform`, `opacity`); zero layout-thrashing keyframes.
- **Monitoring:** Use Vercel Web Analytics and Speed Insights only where included inside the existing Vercel Pro `$20/mo` allowance.
