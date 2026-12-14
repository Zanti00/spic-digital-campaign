# Product Requirements Document (PRD): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** Mobaraq Camar & Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [BRD.md](BRD.md), [DESIGN.md](DESIGN.md), [FLOW.md](FLOW.md)

---

## 1. Target Audience & Personas

| Persona | Profile & Context | Primary Need on SuriAI |
| :--- | :--- | :--- |
| **P1: Ate Elena (Patient / Family Caregiver)** | 52-year-old managing Type 2 diabetes via Facebook & TikTok on a mid-range smartphone (`390x844` viewport) | Needs fast, plain-language red-flag cues and a direct link to verify whether a product has an FDA CPR before buying |
| **P2: Carlo (BSIT Student & Social Media User)** | 21-year-old sharing news/health posts on TikTok & Facebook | Wants a quick interactive challenge and ready-to-share PNG advocacy cards to warn family group chats |
| **P3: SPIC Panelist / Faculty Evaluator** | Academic evaluator grading BSIT 4-1 Group 1 on Dec 15, 2026 (4:00 PM) | Needs immediate proof that the digital campaign translates Chapters 1–5 (case evidence, UNESCO/WHO/C2PA, PH laws, ILO/WEF workforce data) accurately without ungrounded claims |

> **Language Localization (Locked):** Primary site UI and citations are written in clear English matching the SPIC Written Report; the Shareable Advocacy Card Studio (**F5**) includes an **`EN | Taglish`** segmented toggle for both PNG card text and copy-ready Facebook/TikTok captions.

---

## 2. Feature Hierarchy & P0 Functional Requirements

### F1 (P0): Interactive Prebunking "Spot the Deepfake" Challenge
- **Purpose:** Operationalize psychological inoculation (Lu et al., 2023) so users learn to spot manipulation techniques before encountering live scam ads.
- **Functional Requirements:**
  - **F1.1:** Present a curated multi-scenario interactive challenge (minimum 4 scenarios) modeled strictly on documented manipulation cues from the report (without showing real/fake celebrity photos or videos):
    1. *Recycled Interview Audio Swap* (modeled on Lea Salonga *Miss Saigon* interview / Sharon Cuneta healthy-living vlog sharing an identical miracle-cure script).
    2. *Gospel Reflection / Authority Hijack* (modeled on Dean Ma. Lourdes Maglinao's gospel reflection repurposed to claim a three-ingredient mix beats metformin).
    3. *Lip-Sync & Cadence Mismatch + Off-Platform Redirect* (mouth movement inconsistencies + link funneling to unrelated online-course pages instead of clinical evidence).
    4. *Authentic Public Health Advisory Control Scenario* (a legitimate FDA/physician advisory verifiable on official channels, teaching users not to over-reject real public health guidance).
  - **F1.2:** Each scenario displays a schematic/editorial Ad Mockup Card (text script excerpt, visual cue diagram such as waveform/mouth-sync marker, destination domain preview) and asks the user to identify whether it shows synthetic manipulation cues and select the primary red flag.
  - **F1.3:** Immediate per-question educational explanation citing the corresponding cue and report source (VERA Files, July 18, 2024; Gonzales / The Varsitarian, Aug 10, 2024; Lee & Hameleers, 2025).
  - **F1.4:** Completion summary displaying inoculation score (`X / N` cues spotted), key takeaways, and a direct transition to the **3-Step Verification Toolkit (F2)**.
- **Acceptance Criteria:**
  - Keyboard and touch accessible (`>= 44x44px` hit targets); dynamic feedback announced via `aria-live="polite"`.
  - Users can reset/retake the challenge without page reload.
  - Zero fabricated endorsements or unauthorized portraits appear anywhere in the module.

### F2 (P0): 3-Step Verification Toolkit
- **Purpose:** Turn Chapter 4.3's consumer habit into an interactive, actionable checklist.
- **Functional Requirements:**
  - **F2.1:** Three sequential, interactive checklist steps with completion progress tracking:
    - **Step 1 — Check Source & Speaker:** Verify against official verified channels of the physician, university, or celebrity, or search independent fact-checkers (**VERA Files**, **The Varsitarian**).
    - **Step 2 — FDA "Click, Check, and Confirm":** Look up product name, Certificate of Product Registration (**CPR**), or establishment License to Operate (**LTO**) via direct outbound link to **`https://verification.fda.gov.ph/`** and **eGovPH** (**`https://e.gov.ph/`**).
    - **Step 3 — Report & Escalate:** Report deceptive ads via Facebook/TikTok fraud tools and escalate unregistered products to **FDA e-Sumbong** via the official FDA Philippines portal (**`https://www.fda.gov.ph/`**).
  - **F2.2:** Each step includes expandable/inline "What to look for" tips (e.g., FDA Advisory No. 2024-1491 example for *DiabetiCure Advanced Cure Premium Extra Strength*).
  - **F2.3:** Progress persists in React state (optional `localStorage` persistence optional/non-PII) and celebrates full 3-step completion cleanly.
- **Acceptance Criteria:**
  - All outbound links open in a new tab with `rel="noopener noreferrer"`.
  - Checklist state updates immediately (`<= 100ms`) with accessible checkbox/button semantics.

### F3 (P0): Real-World Case Study Breakdown
- **Purpose:** Present Chapter 3's evidence comparing original recordings against manipulated claims while preserving strict epistemic caveats.
- **Functional Requirements:**
  - **F3.1:** Interactive case selector / toggle switching between:
    - **Case A — Fabricated Celebrity Testimonials (Lea Salonga & Sharon Cuneta):** Posted July 14, 2024; fact-checked by VERA Files on July 18, 2024; identical script; original sources (*Miss Saigon* interview & healthy-living vlog); linked site showed unrelated online courses.
    - **Case B — Fabricated Medical Endorsement (UST Medicine Dean Ma. Lourdes Maglinao):** Circulated by "Grey Shark" Facebook page starting August 6, 2024; fact-checked by J. M. A. Gonzales in *The Varsitarian* on August 10, 2024; claimed 3-ingredient remedy beats metformin; original source was a gospel reflection; 42,000+ views and 230+ likes recorded by Aug 10, 2024.
    - **Case C — Regulatory & Global Context:** FDA Advisory No. 2024-1491 (*DiabetiCure Advanced Cure Premium Extra Strength*, RA 9711) and Rappler / BMJ (Stokel-Walker, 2024) / Guardian (Campbell, 2025) context (`[TBD-05]` Rappler author/date verification).
  - **F3.2:** Side-by-side **"Original Source vs. Manipulated Claim"** comparison layout highlighting: Source Context, Manipulated Claim, Forensic/Comparison Cue, and Fact-Check Citation link.
  - **F3.3:** Dedicated **Epistemic Caveats Callout** clearly stating: documented views/likes show exposure only—not proven belief, purchases, medical injury, financial loss, job displacement, or legal determination against platforms/operators.
- **Acceptance Criteria:**
  - Side-by-side comparison stacks cleanly on `390x844` mobile without horizontal overflow.
  - Every date, metric (`42,000+ views`, `230+ likes`), and source URL matches the SPIC Written Report verbatim.

### F4 (P0): PH AI Laws, Ethics & Future of Work Explorer
- **Purpose:** Make Chapters 2 and 4 (global frameworks, PH laws/bills, labor stats, stakeholder matrix) searchable and filterable without wall-of-text fatigue.
- **Functional Requirements:**
  - **F4.1:** Filterable **Governance & Legal Explorer** with segmented controls by category (`All`, `Enacted PH Laws`, `Pending 20th Congress Bills`, `Global Ethics & Technical Standards`):
    - *Enacted PH Laws:* RA 10173 + Aug 11, 2026 NPC Notice; RA 10175; RA 9711 (+ FDA Advisory 2024-1491); RA 7394 Art. 50.
    - *Pending 20th Congress Bills:* SB 2620 (*Kontra Malisyosong AI Act*, filed Nov 2026), SB 758, SB 1714, HB 11815, HB 3905, SB 852 & HB 7627 — each clearly marked with legislative status (`Pending in Committee` / `Filed — Needs Readings & Signature`).
    - *Global & Technical Standards:* UNESCO (2022) & UNESCO PH Readiness (2026); WHO (2024) LMM Health Guidance; C2PA v2.2 (Apr 22, 2025) & NIST AI 100-4 (Chandra et al., 2024).
  - **F4.2:** **Future of Work Impact Band** visualizing verified Philippine statistics with `tabular-nums`:
    - `12.7M` Filipino jobs (>25% of national employment) exposed to generative AI (ILO, Feb 2026 / Hassan, Aug 2026).
    - `2x` exposure rate for women vs. men in clerical, administrative, and IT-BPM roles (ILO, 2026).
    - `~3.6%` highest risk tier for outright displacement (ILO, 2026).
    - `26%` projected PH job disruption by 2032 vs. `23%` global average (WEF / BusinessWorld, Dec 3, 2026).
  - **F4.3:** Interactive **5-Group Stakeholder Recommendations Matrix** (Social Media & Ad Platforms; Congress & Regulators; Healthcare/Media/Creatives; Labor Agencies/Employers/Schools DOLE/TESDA/CHED; Consumers/Patients/Families) per Report Table 1 (Sec 4.5).
- **Acceptance Criteria:**
  - Filtering updates visible items cleanly using smooth list transitions (honoring `prefers-reduced-motion`).
  - Clear visual distinction between enacted statutes and pending bills so users never mistake a filed bill for active law.

### F5 (P0): Shareable Facebook & TikTok Advocacy Cards
- **Purpose:** Equip users to distribute prebunking and verification habits directly on Facebook and TikTok.
- **Functional Requirements:**
  - **F5.1:** Gallery of 4 pre-designed advocacy cards covering:
    1. *Prebunking Red Flags* (Recycled footage + lip-sync mismatch + miracle cure hook)
    2. *3-Step Verification Habit* (Check Speaker → FDA Click, Check, Confirm → Report)
    3. *FDA Advisory Reminder* (Check CPR/LTO at `verification.fda.gov.ph`)
    4. *Digital Likeness & AI Accountability* (Consent matters — NPC Notice & PH AI bills)
  - **F5.2:** Platform format selector (`Facebook 4:5` exported at `1080x1350px` vs. `TikTok 9:16` exported at `1080x1920px` via zero-dependency HTML5 Canvas 2D renderer) plus an **`EN | Taglish`** language toggle updating both the live card preview/PNG render and the copy-ready caption.
  - **F5.3:** One-click **Download PNG** button exporting a crisp, high-resolution, watermark-attributed SuriAI PNG card strictly client-side.
  - **F5.4:** One-click **Copy Caption & Hashtags** button copying tailored Facebook/TikTok advocacy copy with inline `aria-live` confirmation feedback.
- **Acceptance Criteria:**
  - PNG download works offline/client-side with zero network calls and zero blank canvas artifacts.
  - Clipboard copy falls back gracefully or informs user clearly if Clipboard API is restricted.

---

## 3. P1 / P2 Backlog (Post-MVP / Optional If Time Permits)

- **P1:** Print/PDF one-page Campaign Summary sheet for SPIC panelists.
- **P1:** Quick-jump Table of Contents / Reading Progress rail on desktop.
- **P2:** Expand the `EN | Taglish` toggle from Advocacy Cards (P0) to full site-wide UI copy.

---

## 4. Explicit Non-Goals

- No backend server, user database, login, or comment section.
- No deepfake file upload or automated AI detection tool.
- No live scraping or framing (`<iframe>`) of `verification.fda.gov.ph` or external news sites.
- No third-party tracking cookies, ad pixels, or PII collection.
