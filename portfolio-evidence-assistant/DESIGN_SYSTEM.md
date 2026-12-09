# Design System Architecture

- **Typography:** Clean geometric sans-serif headings (`letter-spacing: -0.02em`), readable 15–16px body prose (`line-height: 1.55`), uppercase tracked monospace/sans eyebrows (`11px`).
- **Layout:** `1160px` max-width container (`bahar.info`), responsive 3-column / 2-column CSS grids collapsing cleanly to `1fr` below `768px`, `0px` horizontal overflow at `390px`.
- **Shared Motion Tokens:** `motion-tokens.css` (`--t-fast: 220ms`, `--t-reveal: 520ms`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`).
- **Public React/TS Reference Systems:** `signal-design-system` (live on Vercel Pro) & `design-system-prototype-kit` (GitHub).
