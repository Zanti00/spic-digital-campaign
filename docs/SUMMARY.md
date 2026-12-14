# Executive Summary & [TBD] Ledger (SUMMARY): SuriAI — Verify Before You Share

> **Version:** 1.1-ready | **Status:** Ready for Phase 4 Approval | **Maintainer:** Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [BRD.md](BRD.md), [PRD.md](PRD.md), [SPRINT.md](SPRINT.md)

---

## 1. Executive Project Snapshot

| Attribute | Confirmed Value |
| :--- | :--- |
| **Project Name** | **SuriAI — Verify Before You Share** |
| **Academic Context** | Social and Professional Issues in Computing (SPIC) Final Project, BSIT 4-1, Group 1 |
| **Report Title** | *A Professional Case Analysis and Digital Advocacy Project* (AI Ethics, Accountability, and the Future of Work) |
| **Team (10 Members)** | Camar, Mobaraq *(Digital Campaign Website Owner)*; Cirilo, Ethan; Cruz, Cristian James; Esquivel, Munich; Laguitan, Kyle; Pamintuan, Derrick Emmanuel; Paraiso, Matt Janli; Rivera, Adrian; Sesante, Shelley; Tormo, Bernadette |
| **Presentation Deadline** | **December 15, 2026 at 4:00 PM** |
| **Lifecycle Mode** | Greenfield, In-Place (`c:\Projects\spic-digital-campaign`) |
| **Pinned Tech Stack** | React 19 + Vite 6 + TypeScript 5 + Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react` + HTML5 Canvas PNG export + Vitest (Node `v24.21.0`) |
| **Copy Language Mode** | English UI across main modules + `EN | Taglish` toggle on Shareable Facebook & TikTok Advocacy Cards |
| **Deployment Target** | Vercel |
| **Visual Direction** | Editorial Civic-Health (high-contrast light mode primary + accessible dark mode toggle) |

---

## 2. Scope Overview (5 P0 Modules & Strict Non-Goals)

### Confirmed P0 Features
1. **Interactive Prebunking "Spot the Deepfake" Challenge:** Psychological inoculation (Lu et al., 2023) training users on manipulation cues from documented Philippine diabetes-cure cases (recycled footage, lip-sync/audio mismatch, urgent "miracle cure" hooks redirecting to unrelated websites) with immediate feedback and inoculation score.
2. **3-Step Verification Toolkit:** Operationalizes Chapter 4.3 — (1) Verify speaker/source via official channels & VERA Files / The Varsitarian; (2) FDA "Click, Check, and Confirm" CPR/LTO check linking to `https://verification.fda.gov.ph/` and eGovPH; (3) Report deceptive ads via platform tools & FDA e-Sumbong.
3. **Real-World Case Study Breakdown:** Side-by-side "Original Source vs. Manipulated Claim" evidence breakdown for Lea Salonga (*Miss Saigon* interview) & Sharon Cuneta (healthy-living vlog) via VERA Files (July 18, 2024), UST Medicine Dean Ma. Lourdes Maglinao (gospel reflection, "Grey Shark" Facebook page, 42,000+ views, 230+ likes, Aug 6–10, 2024 via The Varsitarian), FDA Advisory No. 2024-1491 ("DiabetiCure Advanced Cure Premium Extra Strength"), and Rappler context — explicitly preserving all epistemic caveats.
4. **PH AI Laws, Ethics & Future of Work Explorer:** Filterable explorer covering UNESCO (2022), WHO (2024), C2PA v2.2 & NIST AI 100-4; Existing PH laws (RA 10173 + Aug 11, 2026 NPC Notice, RA 10175, RA 9711, RA 7394 Art. 50); Pending 20th Congress PH bills (SB 2620 *Kontra Malisyosong AI Act*, SB 758, SB 1714, HB 11815, HB 3905, SB 852, HB 7627); ILO (2026) & WEF (2026) Future of Work statistics; and the 5-group Stakeholder Recommendations Matrix.
5. **Shareable Facebook & TikTok Advocacy Cards:** Pre-designed visual advocacy cards with clean client-side PNG download and one-click FB/TikTok caption + hashtag copy.

### Confirmed Non-Goals
- No backend server, database, or user accounts/authentication.
- No automated deepfake video upload or AI detector scanner (Ch. 4.1 / Nguyen et al., 2022).
- No live scraping or proxying of the FDA Verification Portal.
- No fabricated endorsements, unauthorized celebrity/physician portraits, or medical advice.

---

## 3. Resolved & Remaining `[TBD]` Ledger

All Critical Pre-Build Gate blockers (`TBD-01`–`TBD-03`) and official agency URLs (`TBD-04`) have been resolved in Phase 3.

### Critical Pre-Build Gate Items (Resolved)

| ID | Category | Locked Decision | Target Docs | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TBD-01** | Copy & Localization | **English UI + `EN \| Taglish` toggle on Shareable FB/TikTok Advocacy Cards** (academic fidelity across main modules + relatable PH social cards) | [PRD.md](PRD.md), [DESIGN.md](DESIGN.md), [SAD.md](SAD.md), [FLOW.md](FLOW.md) | **Resolved** |
| **TBD-02** | Tech Stack Pins | **Node `v24.21.0` / npm `11.10.1` · React 19 · Vite 6 · TypeScript 5 · Tailwind CSS v4 (`@tailwindcss/vite`) · `lucide-react` · Zero-dep HTML5 Canvas 2D PNG export (`1080x1350` FB 4:5 & `1080x1920` TikTok 9:16)** | [SAD.md](SAD.md), [Build.md](Build.md), [SPRINT.md](SPRINT.md), [AGENTS.md](../AGENTS.md) | **Resolved** |
| **TBD-03** | QA & Verification | **Vitest unit tests** for pure core logic (Prebunking scoring, Governance filters, Canvas/caption export helpers) + `tsc --noEmit` + Vite production build + **live browser visual audit** (Desktop + `390x844` Mobile, Light & Dark) | [SPRINT.md](SPRINT.md), [Build.md](Build.md), [SAD.md](SAD.md) | **Resolved** |

### Non-Critical Polish Items

| ID | Category | Resolution / Remaining Note | Target Docs | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TBD-04** | External Links | Verified official portals: **FDA Verification Portal** (`https://verification.fda.gov.ph/`), **FDA Philippines / e-Sumbong** (`https://www.fda.gov.ph/`), and **eGovPH** (`https://e.gov.ph/`). | [PRD.md](PRD.md), [SAD.md](SAD.md) | **Resolved** |
| **TBD-05** | Citation Detail | Source report lists Rappler as `(n.d.)` with verification note; retain `(Rappler, n.d.)` transparently without inventing an unverified author/date and foreground verified primary fact-checks (VERA Files, Jul 18, 2024; The Varsitarian, Aug 10, 2024). | [BRD.md](BRD.md), [PRD.md](PRD.md) | **Retained Transparently** |
| **TBD-06** | Hosting Config | Default footer displays all 10 BSIT 4-1 Group 1 authors from the SPIC Written Report; final `.vercel.app` URL confirmed upon Vercel deployment. | [Build.md](Build.md), [PRD.md](PRD.md) | **Optional Post-Build** |
