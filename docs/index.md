# Master Documentation Hub (INDEX): SuriAI — Verify Before You Share

> **Version:** 1.2-verified | **Status:** Release Ready (Phase 4 Verified) | **Maintainer:** Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [SUMMARY.md](SUMMARY.md), [SPRINT.md](SPRINT.md)

---

## 1. Document Matrix (15 Canonical FMD Slots)

SuriAI is a 100% static client-side digital advocacy web app with zero backend, zero database, and zero server operations. Per FMD lean scoping, 10 canonical documents are active and 5 backend/ops-specific documents are intentionally excluded.

| # | Document | File | Status | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Root Guardrail | [AGENTS.md](../AGENTS.md) | Active (Draft) | Axioms A-01..A-13, Ponytail rules, factual accuracy guardrails, reading paths |
| 2 | Master Hub | [docs/index.md](index.md) | Active (Draft) | Navigation matrix, role reading paths, and FMD health status |
| 3 | Executive Summary | [docs/SUMMARY.md](SUMMARY.md) | Active (Draft) | Project snapshot, scope summary, and Outstanding `[TBD]` Ledger |
| 4 | Business Requirements | [docs/BRD.md](BRD.md) | Active (Draft) | Advocacy mission, UNESCO/WHO/PH legal grounding, 5-group stakeholder matrix, Dec 15 demo criteria |
| 5 | Product Requirements | [docs/PRD.md](PRD.md) | Active (Draft) | Target personas, 5 P0 feature specs & acceptance criteria, P1/P2 backlog, non-goals |
| 6 | Software Architecture | [docs/SAD.md](SAD.md) | Active (Draft) | Static React + Vite + TS + Tailwind architecture, data modules, privacy/security posture, Vercel hosting |
| 7 | System Design | `docs/SDD.md` | **Skipped** | *Skipped (Lean Static Campaign Scope — no backend APIs, routes, or queues)* |
| 8 | Database Design | `docs/DSD.md` | **Skipped** | *Skipped (Lean Static Campaign Scope — no database, ORM, or migrations; static TS datasets documented in SAD)* |
| 9 | UI/UX Design System | [docs/DESIGN.md](DESIGN.md) | Active (Draft) | Editorial Civic-Health light/dark tokens, 3-size typography, layout compositions, `ux-motion` choreography, ethical visual policy |
| 10 | User & System Flows | [docs/FLOW.md](FLOW.md) | Active (Draft) | Mermaid journeys & interactive state machines for all 5 P0 features |
| 11 | Sprint Execution Plan | [docs/SPRINT.md](SPRINT.md) | Active (Draft) | Presentation-ready Phase 4 task graph, subagent assignments, A-09 & reviewer gates |
| 12 | Build & Setup Guide | [docs/Build.md](Build.md) | Active (Ready) | Prerequisites, locked React 19 / Vite 6 / Tailwind v4 pins, local dev/test/build/preview scripts, Vercel deployment guide |
| 13 | QA & Test Plan | `docs/QAD.md` | **Skipped** | *Skipped (Lean Static Campaign Scope — Vitest unit test + browser verification criteria embedded in PRD, SPRINT, and Build)* |
| 14 | Operations Runbook | `docs/OPS.md` | **Skipped** | *Skipped (Lean Static Campaign Scope — static Vercel deployment with zero backend SLOs or servers)* |
| 15 | Changelog | `docs/CHANGELOG.md` | **Skipped** | *Skipped (Lean Static Campaign Scope — initial Greenfield v1.0-draft baseline)* |

---

## 2. Quick Role Paths

- **Evaluating the campaign & requirements (Mobaraq / SPIC Team):** Start at [SUMMARY.md](SUMMARY.md) → [BRD.md](BRD.md) → [PRD.md](PRD.md).
- **Resolving Phase 3 Pre-Build Gate (`[TBD]` Ledger):** Review [SUMMARY.md §3](SUMMARY.md#3-outstanding-tbd-ledger) before approving [SPRINT.md](SPRINT.md).
- **Building the UI & Interactive Modules:** Read [AGENTS.md](../AGENTS.md) → [DESIGN.md](DESIGN.md) → [FLOW.md](FLOW.md) → [SAD.md](SAD.md) → [SPRINT.md](SPRINT.md).
- **Deploying to Vercel:** Follow [Build.md](Build.md).

---

## 3. Suite Health Check

| Check | Status | Notes |
| :--- | :--- | :--- |
| Canonical Metadata Headers | Pass | Applied across all 10 active documents |
| Cross-Document Links | Pass | Bidirectional links verified across root & `docs/` |
| Source Report Fidelity | Pass | All stats, dates, bills, and epistemic caveats verified against SPIC Written Report |
| Pre-Build `[TBD]` Gate | **Passed & Implemented (Phase 4 Complete)** | All critical `[TBD]`s resolved, 5 P0 modules built, 26/26 Vitest tests passed, `TASK-06` code & security audit passed, Desktop + `390x844` Mobile browser QA verified |
