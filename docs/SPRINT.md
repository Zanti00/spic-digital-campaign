# Sprint Execution Plan & Subagent Task Graph (SPRINT): SuriAI — Verify Before You Share

> **Version:** 1.1-ready | **Status:** Ready for Approval | **Maintainer:** Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [SUMMARY.md](SUMMARY.md), [SAD.md](SAD.md), [DESIGN.md](DESIGN.md), [Build.md](Build.md)

---

## 1. Sprint Cadence & Pre-Build Gate

- **Target Milestone:** Production-ready static site deployed to Vercel ahead of **December 15, 2026 at 4:00 PM**.
- **Pre-Build Gate (Phase 3):** All Critical `[TBD]` items (`TBD-01`, `TBD-02`, `TBD-03`) and official agency links (`TBD-04`) are **RESOLVED**. Phase 4 implementation starts immediately upon explicit user approval of this Sprint Plan.

---

## 2. Subagent Task Dependency Graph

```mermaid
flowchart TD
    T1["TASK-01: Scaffold Vite + React + TS + Tailwind + Theme Tokens (build-engineer)"] --> T2["TASK-02: Shared UI Primitives, Header/Footer & Typed Data Modules (frontend-developer)"]
    T2 --> T3["TASK-03: Hero + F1 Prebunking Challenge + F2 3-Step Verification Toolkit (frontend-developer)"]
    T2 --> T4["TASK-04: F3 Case Study Breakdown + F4 Laws & Future of Work Explorer (frontend-developer)"]
    T2 --> T5["TASK-05: F5 Advocacy Card Studio + Client PNG Export & Clipboard (frontend-developer)"]
    T3 --> T6["TASK-06: Code Quality, A-09 Reuse, Security & Factual Accuracy Audit (code-reviewer + security-auditor)"]
    T4 --> T6
    T5 --> T6
    T6 --> T7["TASK-07: Production Build, Browser Visual Audit (Desktop + 390x844) & Vercel Deploy Check (build-engineer)"]
```

---

## 3. Detailed Task Breakdown & Definition of Done (DoD)

### TASK-01 — Project Bootstrap & Design Token Foundation
- **Assigned Subagent:** `build-engineer`
- **Dependencies:** User approval of `docs/SPRINT.md`.
- **Deliverables:** `package.json` (React 19, Vite 6, TypeScript 5, Tailwind CSS v4 `@tailwindcss/vite`, `lucide-react`, Vitest), `tsconfig.json`, `vite.config.ts`, `index.html` (with font preconnects & flash-free theme script), `src/index.css` (Light/Dark tokens, 3-size body scale, reduced-motion utility rules), `src/main.tsx`, `src/hooks/useTheme.ts`.
- **DoD:** `npm run build` and TypeScript type-check pass cleanly with zero warnings on empty shell.

### TASK-02 — Shared Primitives (A-09), Layout Shell & Verified Static Datasets
- **Assigned Subagent:** `frontend-developer`
- **Dependencies:** `TASK-01`
- **A-09 Reuse Checkpoint:** Create shared `SegmentedControl`, `ExternalCitationLink` (`rel="noopener noreferrer"`), `StatusCallout`, and `SectionShell` before building section views so zero controls or external links are duplicated.
- **Deliverables:** `src/types/campaign.ts`, `src/data/*.ts` (100% faithful to SPIC Written Report), `src/components/ui/*`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`.
- **DoD:** All citations, dates, metrics, and caveats cross-checked against [BRD.md](BRD.md) and [PRD.md](PRD.md); single-line desktop header and mobile drawer pass keyboard navigation.

### TASK-03 — Hero Stage, F1 Prebunking Challenge & F2 3-Step Verification Toolkit
- **Assigned Subagent:** `frontend-developer`
- **Dependencies:** `TASK-02`
- **Mandatory Skills:** `gemini-frontend-design` + `ux-motion`
- **Deliverables:** `HeroSection.tsx`, `PrebunkChallenge.tsx` (4+ scenarios with schematic SVG cues, inline explanation, `aria-live` feedback, reset), `VerificationToolkit.tsx` (3 interactive steps, `https://verification.fda.gov.ph/` link, FDA Advisory No. 2024-1491 example).
- **DoD:** Zero CLS on feedback reveal; touch targets `>= 44x44px`; `prefers-reduced-motion` verified.

### TASK-04 — F3 Case Study Breakdown & F4 Laws, Ethics & Future of Work Explorer
- **Assigned Subagent:** `frontend-developer`
- **Dependencies:** `TASK-02`
- **Mandatory Skills:** `gemini-frontend-design` + `ux-motion`
- **Deliverables:** `CaseStudyBreakdown.tsx` (Original Source vs. Manipulated Claim side-by-side + mandatory Epistemic Caveats banner), `GovernanceWorkExplorer.tsx` (segmented filter for Enacted vs. Pending 20th Congress vs. Global Standards, ILO/WEF `tabular-nums` stats, 5-group Stakeholder Matrix).
- **DoD:** Zero unauthorized portraits; clear status separation between enacted statutes and pending bills; responsive stacking on `390x844`.

### TASK-05 — F5 Advocacy Card Studio (PNG Export + Caption Copy)
- **Assigned Subagent:** `frontend-developer`
- **Dependencies:** `TASK-02`
- **Mandatory Skills:** `gemini-frontend-design` + `ux-motion`
- **Deliverables:** `src/hooks/useClipboard.ts`, `src/utils/exportAdvocacyCard.ts` (zero-dep HTML5 Canvas 2D renderer at `1080x1350` & `1080x1920`), `AdvocacyCardStudio.tsx` (4 card templates, `FB 4:5` / `TikTok 9:16` toggle, `EN | Taglish` toggle, PNG download, one-click caption copy with fallback), plus Vitest unit tests (`src/utils/*.test.ts`) for Prebunking scoring, Governance filters, and Canvas/caption helpers.
- **DoD:** Exported PNGs render cleanly at high resolution with zero clipped text or missing fonts; clipboard fallback works cleanly.

### TASK-06 — Mandatory Reviewer & Security Gate
- **Assigned Subagents:** `code-reviewer` + `security-auditor`
- **Dependencies:** `TASK-03`, `TASK-04`, `TASK-05`
- **Audit Checklist:**
  1. **Axiom A-09 Reuse:** Zero duplicated segmented controls, citation links, or card wrappers.
  2. **Security Posture:** Every external link uses `target="_blank" rel="noopener noreferrer"`; zero `dangerouslySetInnerHTML`; zero PII storage.
  3. **UI/UX Checklist:** Enforce every bullet of `gemini-frontend-design` §5 and `ux-motion` Pre-Ship Checklist (no eyebrows, no decorative badges, no `transition: all`, no em-dashes in UI copy, strict 3-size body scale).
  4. **Factual Integrity:** Epistemic caveats, dates, and bill statuses match `output.txt`.

### TASK-07 — Build Verification, Browser Visual Audit & Vercel Readiness
- **Assigned Subagent:** `build-engineer` (with browser inspection)
- **Dependencies:** `TASK-06` PASS
- **Verification Steps:**
  1. Run `npm test` (Vitest unit suite), `npx tsc --noEmit`, and `npm run build`.
  2. Serve `dist/` locally via `npm run preview` and inspect rendered screenshots in both **Desktop (above-the-fold + scrolled sections)** and **`390x844` Mobile** in Light and Dark modes.
  3. Verify zero console errors, zero horizontal overflow, zero clipped typography, and working PNG download.
  4. Prepare Vercel static deployment (`vercel.json` if headers configured). *(Do NOT commit/push git without explicit user approval per Axiom A-11.)*
