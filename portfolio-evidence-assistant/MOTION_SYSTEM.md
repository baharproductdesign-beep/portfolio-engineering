# Motion Design System

- **Implementation Order:** 1) Native CSS transitions & `@keyframes` -> 2) Web Animations API -> 3) Free open-source libraries only if justified.
- **Tokens (`motion-tokens.css`):** Standardized durations, spring-like ease-out curve (`cubic-bezier(0.22, 1, 0.36, 1)`), stagger intervals (`70ms`), and `-4px` hover lift.
- **Implemented Patterns:** Staggered entrance (`pea-rise`), subtle active-state pulse (`pea-pulse`), tab/content swap (`pea-swap`), tactile card hover elevation, and `+5px` gliding `→` arrows.
- **Accessibility Gate:** Every animation and transition is wrapped in `@media (prefers-reduced-motion: reduce)` resetting durations to `0.01ms` and disabling infinite pulses.
