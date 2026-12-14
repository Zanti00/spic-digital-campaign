# Build & Setup Guide (Build): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** Build Engineer & Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [SAD.md](SAD.md), [SPRINT.md](SPRINT.md), [SUMMARY.md](SUMMARY.md)

---

## 1. Prerequisites & Environment Pins

| Tool / Requirement | Target Status | Notes |
| :--- | :--- | :--- |
| **Node.js** | `v24.21.0` (Node 20+ LTS compatible) | Verified local runtime |
| **Package Manager** | `npm` (`11.10.1`) | Zero monorepo workspace complexity needed |
| **React & TypeScript** | React `^19` + TypeScript `^5` | Strict mode enabled |
| **Tailwind CSS** | Tailwind CSS `^4` (`@tailwindcss/vite`) | Zero legacy PostCSS config needed |
| **Icons** | `lucide-react` | Tree-shaken vector icons |
| **PNG Export Engine** | Native HTML5 `<canvas>` 2D API | Zero extra npm dependency; `1080x1350` (FB 4:5) & `1080x1920` (TikTok 9:16) |
| **Test Runner** | `vitest` (`npm test`) | Unit tests for quiz scoring, law filtering, and card export/caption helpers |
| **Environment Variables** | **None required** | 100% static client-side bundle; zero API keys or secrets |

---

## 2. Local Bootstrap & Development Commands

Once Phase 4 `TASK-01` scaffolds `package.json`:

```powershell
# 1. Install dependencies
npm install

# 2. Start local development server (HMR)
npm run dev

# 3. Run Vitest unit tests
npm test

# 4. Type-check and create production static bundle (dist/)
npm run build

# 5. Preview production bundle locally for visual & mobile (390x844) QA
npm run preview
```

---

## 3. Vercel Static Deployment Guide

SuriAI builds to a static `dist/` directory compatible with zero-configuration **Vercel** static hosting.

### Build Settings on Vercel
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Root Directory:** `.` *(repository root)*
- **Environment Variables:** None

### Optional Static Security Headers (`vercel.json`)
If included in Phase 4, configure non-breaking static security headers without blocking outbound links or Google Fonts:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`

> **Domain / Project URL (`[TBD-06]`):** Exact `.vercel.app` project slug or custom domain to be confirmed prior to Dec 15 presentation.

---

## 4. Troubleshooting Checklist

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| **Exported PNG has fallback system font** | Canvas rendered before web fonts finished loading | Await `await document.fonts.ready` before drawing text onto Canvas |
| **White screen or routing 404 on refresh** | Multi-path subroute without SPA rewrite | Keep SuriAI as a single-page anchor experience (`#challenge`, `#verify`, `#cases`, `#laws`, `#share`) |
| **Dark mode flash on initial load** | Theme applied only after React hydration | Inject a minimal inline `<script>` in `index.html` reading `localStorage` / `prefers-color-scheme` before paint |
| **Tailwind utility classes missing** | Tailwind v4 `@tailwindcss/vite` plugin or `@import "tailwindcss";` missing | Verify `vite.config.ts` loads `tailwindcss()` and `src/index.css` starts with `@import "tailwindcss";` |
