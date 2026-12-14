# Agent Guardrail & Project Constitution (AGENTS): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** Mobaraq Camar (Digital Campaign Owner) & Spec Architect  
> **Canonical Spec:** [AGENTS.md](AGENTS.md) · **Master Hub:** [docs/index.md](docs/index.md) · **Related Docs:** [docs/SUMMARY.md](docs/SUMMARY.md), [docs/PRD.md](docs/PRD.md), [docs/DESIGN.md](docs/DESIGN.md)

---

## 1. Project Identity & Mission

**SuriAI — Verify Before You Share** is the static web campaign hub for the BSIT 4-1 Group 1 Social and Professional Issues in Computing (SPIC) Final Project (*"A Professional Case Analysis and Digital Advocacy Project"* on AI Ethics, Accountability, and the Future of Work).

- **Target Workspace:** `c:\Projects\spic-digital-campaign` (Greenfield, static frontend web app)
- **Presentation Deadline:** December 15, 2026 at 4:00 PM
- **Deployment Target:** Vercel (100% static client-side bundle; zero backend, zero database, zero auth)
- **Source Report:** [SPIC Written Report (Google Docs)](https://docs.google.com/document/d/1RpMzJGbQYRyL4oJMDJo3ujci6wzJ-W9JuZMO__HOVKA/edit?tab=t.8o5ttk65wg0w)

---

## 2. Mandatory Global & Local Governance

Every primary agent and spawned subagent working in this repository MUST read and enforce:

1. **Global Rulebook:** `C:\Users\mobar\.gemini\GEMINI.md` (Non-Negotiable Axioms `A-01` through `A-13`, Ponytail lazy senior dev mode, `A-09` Reuse Before You Write, `A-11` Explicit Consent for Git/VCS).
2. **Project Guardrail:** This file (`AGENTS.md`) at session start and before every code/spec task.
3. **Mandatory UI/UX Skills (Axiom A-13):** Before creating, editing, styling, animating, or reviewing any UI component, page, or overlay, agents MUST read both:
   - `C:\Users\mobar\.gemini\config\plugins\demolab\skills\gemini-frontend-design\SKILL.md`
   - `C:\Users\mobar\.gemini\config\skills\ux-motion\SKILL.md`

### Key Non-Negotiable Rules in This Repo
- **A-04 (Ambiguity is a blocker):** Never guess or invent unconfirmed versions, copy languages, or requirements. Check `[TBD]` markers in [docs/SUMMARY.md](docs/SUMMARY.md) and escalate via `/grill-me` before implementing code.
- **A-09 (Reuse Before You Write):** Scan `src/components/` and `src/utils/` before adding new primitives. Extract shared cards, segmented controls, evidence comparisons, and export helpers on second use.
- **A-11 (Explicit Consent for Git/VCS):** Never run `git init`, `git commit`, `git push`, or alter branches without explicit user approval.
- **Ponytail Mode:** Build the smallest complete solution that meets every P0 acceptance criterion. No speculative abstractions, wrapper bloat, or unrequested backend/API layers. End coding replies with the 1–2 line Ponytail footer (skipped checks + risks).

---

## 3. Canonical Reading Order by Role

| Role | Mandatory Reading Sequence |
| :--- | :--- |
| **Orchestrator / Planner** | `AGENTS.md` → [docs/index.md](docs/index.md) → [docs/SUMMARY.md](docs/SUMMARY.md) → [docs/SPRINT.md](docs/SPRINT.md) |
| **Build Engineer** | `AGENTS.md` → [docs/SAD.md](docs/SAD.md) → [docs/Build.md](docs/Build.md) → [docs/SPRINT.md](docs/SPRINT.md) |
| **Frontend Developer** | `AGENTS.md` → `gemini-frontend-design/SKILL.md` → `ux-motion/SKILL.md` → [docs/DESIGN.md](docs/DESIGN.md) → [docs/FLOW.md](docs/FLOW.md) → [docs/PRD.md](docs/PRD.md) → [docs/SAD.md](docs/SAD.md) |
| **Code Reviewer / Security Auditor** | `AGENTS.md` → `ux-motion/SKILL.md` → [docs/BRD.md](docs/BRD.md) → [docs/PRD.md](docs/PRD.md) → [docs/SAD.md](docs/SAD.md) → [docs/DESIGN.md](docs/DESIGN.md) |

---

## 4. Pinned Stack & Architectural Boundaries

- **Frontend Stack:** React 19 + Vite 6 + TypeScript 5 + Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react` + zero-dependency HTML5 Canvas PNG export + Vitest (Node `v24.21.0` / npm `11.10.1`).
- **Copy Language Mode:** English UI (matching SPIC Written Report) + `EN | Taglish` toggle inside the Shareable FB/TikTok Advocacy Cards module.
- **Hosting:** Static SPA build deployed to Vercel.
- **Strict Non-Goals:**
  - No backend server, REST/GraphQL API, database, or user authentication.
  - No automated AI deepfake video upload or detection scanner (Nguyen et al., 2022).
  - No live scraping or proxying of the FDA Verification Portal (direct external links only).
  - No collection or storage of PII, analytics trackers, or user-submitted medical data.

---

## 5. Campaign Factual & Ethical Integrity Rules (Zero Hallucination)

Every data file, case breakdown, legal entry, and UI copy string MUST remain 100% faithful to the team's SPIC Written Report:

1. **Preserve Epistemic Caveats:** Never state or imply that documented video exposure (e.g., 42,000+ views and 230+ likes on the "Grey Shark" Facebook page as of August 10, 2024) proves viewer belief, purchases, medical injury, financial loss, job displacement, or quantified trust loss. Never claim legal determinations against platforms or unidentified operators.
2. **No Unauthorized Likenesses or Synthetic Media:** Do NOT display real or fabricated photographs/videos of Lea Salonga, Sharon Cuneta, or Dean Ma. Lourdes Maglinao, and do NOT embed playable deepfake clips. Use schematic diagrams, typographic evidence cards, and direct external citations to verified fact-checks (VERA Files, July 18, 2024; The Varsitarian / Gonzales, August 10, 2024).
3. **No Unverified Medical Advice:** Never prescribe, endorse, or evaluate diabetes treatments. Direct users to licensed physicians and official FDA CPR/LTO verification (`https://verification.fda.gov.ph/`).
4. **Accurate Legal Status:** Clearly distinguish **enacted** laws (RA 10173 + Aug 11, 2026 NPC Notice; RA 10175; RA 9711; RA 7394 Art. 50) from **pending** 20th Congress bills (SB 2620 *Kontra Malisyosong AI Act*, SB 758, SB 1714, HB 11815, HB 3905, SB 852, HB 7627).
5. **External Link Safety:** Every outbound link (`verification.fda.gov.ph`, VERA Files, The Varsitarian, etc.) MUST include `target="_blank" rel="noopener noreferrer"`.

---

## 6. Subagent Delegation Template (Mandatory Propagation)

Every subagent invocation prompt in Phase 4 MUST include:
> *"Read and obey `C:\Users\mobar\.gemini\GEMINI.md` (Axioms A-01..A-13, Ponytail mode, A-09 reuse) and `c:\Projects\spic-digital-campaign\AGENTS.md`. If your task touches UI, layout, components, styles, or interactions, you MUST also read `C:\Users\mobar\.gemini\config\plugins\demolab\skills\gemini-frontend-design\SKILL.md` and `C:\Users\mobar\.gemini\config\skills\ux-motion\SKILL.md` before writing code. Return the standard JSON status contract."*
