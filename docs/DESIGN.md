# UI/UX Design System Specification (DESIGN): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** Frontend Lead & Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [PRD.md](PRD.md), [FLOW.md](FLOW.md), [SAD.md](SAD.md)

---

## 1. Visual Direction: Editorial Civic-Health

SuriAI adopts an **Editorial Civic-Health** aesthetic inspired by public-interest journalism (e.g., *VERA Files*, *The BMJ*) and civic health advisories. It opens in **high-contrast light mode by default** with an accessible **Dark Mode toggle** in the header.

### Anti-Slop Guardrails (Mandatory)
- **Zero AI-Slop Aesthetics:** No purple/indigo neon gradients, no gradient headline text, no pulsing ambient blobs, no glowing glassmorphism cards, and no emoji badges.
- **Zero Decorative Clutter:**
  - Start every section directly with `<h1>` or `<h2>` — **no eyebrow/kicker labels** above headings and no tracked-out `ALL CAPS` micro-labels.
  - **Zero decorative non-interactive chips, pills, or category tags** (capsule or rectangular) above headings, over diagrams, or inside cards. Reserve bordered/capsule shapes strictly for interactive controls and genuine legal-status cells inside the Laws Explorer table/grid.
  - **Zero decorative numbering** (`01`, `02`, `[ 01 / 04 ]`) on editorial headings; numeric prefixes are reserved solely for the genuine sequential **3-Step Verification Toolkit**.
  - **Zero nested card-in-card boxes:** Cap bordered containers at **1 level**. Separate internal groups via whitespace, `1px` hairline dividers, or subtle surface tint.
  - **Copy Hygiene:** Lead headings with clear user benefits, avoid em-dashes (`—`) in generated UI copy, and keep headlines whole without `<br><em>` italic splits.

---

## 2. Color Tokens (WCAG AA / AAA High Contrast)

| Token | Light Mode (Primary) | Dark Mode (Toggle) | Purpose & Contrast Note |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8F9FA` *(Crisp Gallery Paper)* | `#0E1318` *(Deep Civic Slate)* | Primary page surface |
| `--bg-surface` | `#FFFFFF` | `#151C24` | Elevated single-level containers & tables |
| `--bg-tint` | `#EFF3F5` | `#1C2530` | Subtle evidence-row / inset grouping (no extra border) |
| `--text-primary` | `#11181C` | `#F1F5F8` | Primary headings & body (`> 14:1` AAA on canvas) |
| `--text-muted` | `#4A5662` | `#A5B2BF` | Secondary metadata & citations (`>= 6.5:1` AA/AAA) |
| `--border-hairline` | `#D6DEE4` | `#273442` | `1px` section dividers & table hairlines |
| `--accent-primary` | `#0B5D6B` *(Civic Clinical Teal)* | `#38A3B5` | Primary CTA, active tab indicator, focus ring (`>= 4.5:1` with white/dark text) |
| `--accent-primary-hover` | `#084752` | `#52B8C9` | Button & interactive link hover |
| `--semantic-verified` | `#15693B` (bg `#E8F5EE`) | `#4CC38A` (bg `#122B1F`) | Authentic source / verified FDA check / correct cue |
| `--semantic-alert` | `#B42318` (bg `#FEF2F2`) | `#F97066` (bg `#301618`) | Manipulated claim / unregistered product warning / error |
| `--semantic-caution` | `#9A4D00` (bg `#FFF6E8`) | `#F5B041` (bg `#2E2210`) | Pending 20th Congress bill / epistemic caveat notice |

---

## 3. Typography & Strict 3-Size Body Discipline

- **Font Families (Max 2):**
  1. **Display / Editorial Headlines:** `Instrument Serif` (or `Newsreader`, loaded via `<link rel="preconnect">`) for authoritative civic-journalistic headlines (`<h1>`, `<h2>`).
  2. **UI & Body Sans:** `Plus Jakarta Sans` (or `Inter`) across weights (`400`, `500`, `600`, `700`) with `font-variant-numeric: tabular-nums` for statistics (`12.7M`, `26%`, `42,000+`), counters, and quiz scores. **Do NOT add a 3rd monospace font.**
- **Above-the-Fold Exempt Scale:**
  - Navbar brand wordmark (`SuriAI`): `1.25rem` (`20px`), `700` weight — visually stronger than compact single-line nav links.
  - Hero `<h1>`: `clamp(2.75rem, 6vw, 5.25rem)`, `line-height: 0.96`, `letter-spacing: -0.03em`.
  - Zero text smaller than `13px` (`0.8125rem`) above the fold.
- **Strict 3-Size Body Scale (Below the Hero):**
  1. `--text-heading`: `1.5rem` (`24px`, `line-height: 1.2`, `letter-spacing: -0.02em`) — Section `<h2>` titles.
  2. `--text-body`: `1.0625rem` (`17px`, `line-height: 1.6`) — All body prose, bullet/numbered lists, card descriptions, and table body cells (`max-width: 65ch` for prose).
  3. `--text-sm`: `0.875rem` (`14px`, `line-height: 1.45`) — Form labels, citations, segmented control labels, table headers (in **sentence case**).
  - Subheadings (`<h3>`), buttons, and stat figures differentiate via **weight (`600`/`700`), color, or family**, never by inventing intermediate `20px–22px` font steps.

---

## 4. Opening Screen & Section Layout Architecture

1. **Compact Single-Line Header:**
   - Borderless over `y = 0` at initial load; gains a clean opaque surface + `1px` bottom hairline once scrolled (`position: sticky; top: 0`).
   - Contains: Brand wordmark (`SuriAI`), concise anchor links (`Challenge`, `Verify`, `Cases`, `Laws & Work`, `Share Cards`), and accessible Light/Dark theme switch (`>= 44x44px` hit area). On `390x844` mobile, collapses cleanly into wordmark + theme toggle + accessible compact menu drawer/sheet.
2. **Hero Opening (Non-Split Editorial Stage):**
   - **Abandons the 50/50 split template.** Full-width editorial stage bleeding to `y = 0` with oversized `<h1>` (*"Spot fake health endorsements before they spread"*), **at most 22 words** of supporting copy, and **one primary CTA button** (`Take the Prebunking Check`).
   - **No bottom 3–4 column KPI/spec strip** inside the hero. Immediately below the fold line, transition directly into the interactive Prebunking workbench so the page invites immediate action.
3. **Below-the-Fold Rhythm (Varied Editorial Pacing):**
   - **Section 1 (Prebunking Challenge):** Focused centered interactive card stage (`max-width: 52rem`) with scenario progress bar, schematic ad cue preview, binary/cue choice controls, and immediate inline feedback.
   - **Section 2 (3-Step Verification Toolkit):** Asymmetric 2-column layout (sticky left summary + FDA Verification Portal launch on desktop; vertical sequence on mobile) with 3 numbered interactive checklist rows and inline expandable guidance.
   - **Section 3 (Real-World Case Study Breakdown):** Segmented case switcher (`Salonga & Cuneta` | `UST Dean Maglinao` | `FDA & Global Context`) above a crisp **2-column side-by-side "Original Source vs. Manipulated Claim"** comparison table/split + full-width **Epistemic Caveats** notice bar.
   - **Section 4 (PH AI Laws, Ethics & Future of Work):** Connected segmented filter (`All` | `Enacted PH Laws` | `Pending 20th Congress` | `Global Standards`) controlling a sortable/filterable reference list, paired with a bold typographic **ILO & WEF Workforce Impact** band and a 5-row **Stakeholder Recommendations Matrix**.
   - **Section 5 (Shareable Advocacy Card Studio):** Live interactive preview (`Facebook 4:5` / `TikTok 9:16` segmented toggle) beside card selector, one primary `Download PNG` button, and a `Copy Caption` control with inline confirmation.

---

## 5. UX & Motion Choreography (`ux-motion` Compliance)

| Principle (`ux-motion`) | Concrete Application in SuriAI |
| :--- | :--- |
| **#5 Directional Easing & #8 Snappy Timing** | Hover/press micro-feedback: `120ms`; UI transitions (tabs, feedback panels, theme shift): `180ms–220ms` `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-out`). Closing/dismissing disclosures: `120ms` `cubic-bezier(0.7, 0, 0.84, 0)` (`ease-in`). Explicitly name `transform`, `opacity`, `clip-path` — **never `transition: all`**. |
| **#11 Interruptible Motion** | Segmented tab indicators, expandable verification steps, and mobile menu use CSS transitions or reversible state rather than locked `@keyframes`. |
| **#18 Object Constancy** | Filtering items in the Laws & Standards Explorer animates smoothly without jarring jumps (gentle fade/translate or FLIP; instant/crossfade under reduced motion). |
| **#31 Fitts's Law** | Every button, checkbox row, segmented option, and theme toggle maintains a `>= 44x44px` interactive hit area. |
| **#32 Visual Stability (Zero CLS `<= 0.1`)** | Reserve fixed aspect ratios (`aspect-[4/5]`, `aspect-[9/16]`) for advocacy card previews and schematic cue diagrams; reserve space for quiz feedback and clipboard confirmations. |
| **#44 Von Restorff Effect** | Maximum **1 primary filled CTA button** per section; secondary actions use clean links or connected segmented controls. |
| **#46 Peak-End Rule & #47 Goal Gradient** | Prebunking completion and 3-step checklist completion display a crisp drawn SVG checkmark (`stroke-dashoffset` `180ms ease-out`) and clear `%` completion indicator. |
| **Universal Reduced Motion** | `@media (prefers-reduced-motion: reduce)` replaces spatial travel/scale pops with `120ms` opacity crossfades or instant state swaps. |

---

## 6. Ethical & Schematic Visual Policy

- **No Real/Fake Celebrity or Doctor Portraits:** Never place photographs, screenshots, or AI-generated faces of Lea Salonga, Sharon Cuneta, or Dean Ma. Lourdes Maglinao.
- **Schematic Evidence Visuals:** Each Prebunking scenario and Case Study renders a bespoke **editorial evidence schematic** (inline SVG waveform showing audio splice vs. original interview timeline, lip-sync offset indicator diagram, and URL redirect path schematic `Social Ad -> Unrelated Course Page`) so users learn the structural pattern safely.
- **Language Toggle Slot (Locked):** Keep main navigation clean in English; place a compact `EN | Taglish` segmented switch inside the **Shareable Advocacy Card Studio (Section 5)** beside the `Facebook 4:5 | TikTok 9:16` format toggle.
