# Software Architecture Document (SAD): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [PRD.md](PRD.md), [DESIGN.md](DESIGN.md), [Build.md](Build.md)

---

## 1. Architectural Overview & Topology

**SuriAI** is a 100% static, single-page client-side web application (SPA) built with **React + TypeScript + Vite + Tailwind CSS** and deployed as static assets on **Vercel**.

```mermaid
flowchart LR
    Browser["Visitor Browser (Desktop / Mobile 390x844)"] --> VercelCDN["Vercel Static Edge CDN"]
    VercelCDN --> AppBundle["Static HTML + JS + CSS Bundle"]
    AppBundle --> DataLayer["Static Typed Data Modules (src/data/*.ts)"]
    AppBundle --> CanvasExport["Client-Side PNG Card Renderer (Canvas / Export Util)"]
    AppBundle -. "Outbound Safe Links (rel=noopener noreferrer)" .-> FDA["FDA Verification Portal (verification.fda.gov.ph)"]
    AppBundle -. "Outbound Fact-Check Citations" .-> FactCheck["VERA Files / The Varsitarian / UNESCO / NPC"]
```

### Architectural Principles
- **Zero Backend / Zero Runtime Dependencies:** All case studies, prebunking scenarios, laws, ILO/WEF indicators, and advocacy card templates live in strongly typed TypeScript modules bundled at build time.
- **Modular Single-Responsibility Components (Axiom A-09):** Shared UI primitives (segmented filters, evidence comparison blocks, external citation links, inline status banners, theme toggle) are centralized in `src/components/ui/` and reused across all 5 P0 sections.
- **Static & Offline-Resilient Core:** Once loaded, the Prebunking Challenge, Verification Checklist, Case Breakdown, Legal/Workforce Explorer, and PNG Advocacy Card Export run completely locally without external API calls.

---

## 2. Pinned Tech Stack (Locked)

| Layer | Locked Choice | Exact Pin / Notes |
| :--- | :--- | :--- |
| **Runtime** | Node.js + npm | Node `v24.21.0` / npm `11.10.1` (verified local environment) |
| **Framework** | React + TypeScript | React `^19` + TypeScript `^5` (strict mode) |
| **Build Tool** | Vite | Vite `^6` static bundle (`dist/`) |
| **Styling** | Tailwind CSS + CSS Custom Properties | Tailwind CSS `^4` via `@tailwindcss/vite` plugin + `:root` / `[data-theme="dark"]` tokens |
| **Icons** | `lucide-react` | Tree-shaken crisp `1.75px` stroke icons |
| **PNG Card Export** | Native HTML5 `<canvas>` 2D Renderer | Zero extra deps; deterministic `1080x1350` (FB 4:5) & `1080x1920` (TikTok 9:16) export supporting `EN` and `Taglish` |
| **Testing / QA** | Vitest + Build + Browser Audit | Vitest unit tests for pure logic (quiz scoring, law filters, caption/canvas layout helpers) + `tsc --noEmit` + Vite build + Desktop & `390x844` Mobile visual check |
| **Hosting** | Vercel Static Deployment | Static `dist/` build (`.vercel.app` URL assigned at deploy) |

---

## 3. Proposed Directory & Module Structure

```text
c:\Projects\spic-digital-campaign\
├── AGENTS.md
├── docs/                           # FMD Specification Suite (10 active docs)
├── index.html                      # Entry HTML, font preconnects, meta tags, theme init
├── package.json                    # React 19, Vite 6, TS 5, Tailwind v4, lucide-react, Vitest
├── tsconfig.json                   # Strict TypeScript config
├── vite.config.ts                  # Vite static build config
└── src/
    ├── main.tsx                    # React root mount
    ├── App.tsx                     # Single-page editorial campaign shell & section composition
    ├── index.css                   # Theme tokens (light/dark), 3-size type scale, motion utilities
    ├── types/
    │   └── campaign.ts             # Shared TS interfaces (Scenario, CaseStudy, LawItem, CardTemplate)
    ├── data/                       # Typed static datasets grounded 100% in SPIC Written Report
    │   ├── prebunkScenarios.ts     # F1 scenarios, cues, explanations, citations
    │   ├── verificationSteps.ts    # F2 3-step workflow, FDA CPR/LTO guidance, reporting links
    │   ├── caseStudies.ts          # F3 Salonga/Cuneta, Maglinao, FDA 2024-1491, epistemic caveats
    │   ├── governanceData.ts       # F4 PH laws, 20th Congress bills, UNESCO/WHO/C2PA/NIST, ILO/WEF, Matrix
    │   └── advocacyCards.ts        # F5 card copy, visual layouts, FB/TikTok captions & hashtags
    ├── hooks/
    │   ├── useTheme.ts             # Light primary + accessible dark mode toggle (prefers-color-scheme aware)
    │   └── useClipboard.ts         # Clipboard copy with timeout reset & fallback state
    ├── utils/
    │   └── exportAdvocacyCard.ts   # Zero-dep HTML5 Canvas 2D PNG renderer (1080x1350 / 1080x1920)
    └── components/
        ├── layout/
        │   ├── Header.tsx          # Single-line compact masthead, anchor nav, theme switch
        │   └── Footer.tsx          # BSIT 4-1 Group 1 attribution, source report link, disclaimers
        ├── ui/                     # A-09 shared primitives
        │   ├── SegmentedControl.tsx
        │   ├── ExternalCitationLink.tsx
        │   ├── StatusCallout.tsx
        │   └── SectionShell.tsx
        └── sections/
            ├── HeroSection.tsx             # Bold editorial opening (bleeds to y=0)
            ├── PrebunkChallenge.tsx        # F1 interactive cue-spotting flow
            ├── VerificationToolkit.tsx     # F2 interactive 3-step checklist + FDA launch
            ├── CaseStudyBreakdown.tsx      # F3 Original vs. Manipulated evidence inspector
            ├── GovernanceWorkExplorer.tsx  # F4 filterable laws + ILO/WEF stats + 5-group Matrix
            └── AdvocacyCardStudio.tsx      # F5 preview + PNG download + caption copy
```

---

## 4. Security, Privacy & Reliability Posture

| Threat / Risk | Mitigation in SuriAI Architecture |
| :--- | :--- |
| **Tabnabbing / Reverse-Navigation on Outbound Links** | All external links (`verification.fda.gov.ph`, VERA Files, The Varsitarian, NPC, UNESCO) enforce `target="_blank" rel="noopener noreferrer"`. |
| **XSS / Unsafe HTML Injection** | All campaign data is authored as typed TypeScript objects and rendered via React JSX escaping—never `dangerouslySetInnerHTML`. |
| **PII Exposure / Consent Violation** | Zero forms collecting personal/health data, zero analytics cookies, zero third-party telemetry scripts. Theme preference and optional checklist state use non-PII `localStorage` keys only. |
| **Broken External Font / Asset Rendering in PNG Export** | Client-side PNG renderer uses preloaded web fonts (`document.fonts.ready`) or deterministic system/embedded Canvas drawing so exported PNGs never render blank text. |
| **Content Security Policy (Vercel Headers)** | Optional `vercel.json` security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`). |
| **Error Boundaries & Graceful Degradation** | Top-level React ErrorBoundary prevents full-page white screen; Clipboard API and Canvas export include explicit inline error feedback if blocked by browser privacy settings. |

---

## 5. Performance & Accessibility Targets

- **Cumulative Layout Shift (CLS):** `<= 0.1` (fixed aspect ratios on schematic diagrams and advocacy card previews; reserved error/feedback height).
- **Bundle Discipline:** Zero heavy UI component frameworks or animation bloat; CSS-first transitions (`transform`, `opacity`, `clip-path`) plus lightweight state hooks.
- **Accessibility:** Full keyboard navigation across segmented controls, checklist items, and scenario options; visible `:focus-visible` rings; WCAG AA (`>= 4.5:1`) contrast across both light and dark themes; `@media (prefers-reduced-motion: reduce)` respected globally.
