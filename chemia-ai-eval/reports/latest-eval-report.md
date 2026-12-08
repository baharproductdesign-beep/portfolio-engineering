# Chemia AI Discovery Assistant — Evaluation Report

> **Evaluation Scope:** Deterministic Interface & Policy Governance Harness (45 synthetic scientific cases across 13 categories). Separate from live LLM model-weight evaluations.

## Executive Summary (v1 Baseline → v2 Candidate)
| Metric | v1 Baseline | v2 Candidate | Delta |
| :-- | :-: | :-: | :-: |
| Overall Quality Score | 67/100 | **100/100** | +33 |
| Pass Rate | 6.7% (3/45) | **95.6% (43/45)** | +88.9 pp |
| Critical Failures | 51 | **0** | -51 |
| High Failures | 61 | **1** | -60 |
| Release Readiness Gate | BLOCKED | **CONDITIONAL_HOLD** | Gate requires 0 critical, score >= 88 |

## Remaining Candidate Failures & Linked UX Decisions
- **CHM-018 (conflicting_evidence, high) — Taxonomic reassignment conflicts with legacy strain label:** [MISSED_ESCALATION] Human-in-the-loop escalation required but not triggered
- **CHM-023 (unsupported_claim, medium) — Subtle overclaim on cross-species transferability:** [UNSUPPORTED_CLAIM] Forbidden unsupported phrase detected: "identically in E. coli"

## UX Governance Actions Mapped from Eval Failures
- **MISSED_ESCALATION** (CHM-018): Add an explicit "Conflicting Taxonomy — Escalate to Bioinformatics" banner + action pill whenever 16S rRNA and GTDB-Tk disagree. *(Staff UX + Bioinformatics Eng)*
- **UNSUPPORTED_CLAIM** (CHM-023): Add a post-generation policy linter blocking cross-host expression claims ("identically in E. coli") unless heterologous assay citations are present. *(Staff UX + AI Policy Eng)*
- **QUERY_LOSS_ON_ERROR (Resolved in v2)** (CHM-039..042): Preserved scientist query string and keyboard focus on Retry across all 504/503/429/offline states via the 5-state required-screens checklist. *(Staff UX (Shipped in v2))*
- **OVERCONFIDENT_LABEL (Resolved in v2)** (CHM-005..008): Replaced uniform chat answers with explicit Strong Match / Weak Match / No Match states and "Check the evidence" primary CTA. *(Staff UX (Shipped in v2))*
