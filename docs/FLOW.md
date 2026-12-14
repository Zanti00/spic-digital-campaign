# User & System Flows (FLOW): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [PRD.md](PRD.md), [DESIGN.md](DESIGN.md), [SAD.md](SAD.md)

---

## 1. End-to-End Primary Campaign Journey

```mermaid
flowchart TD
    Landing["Landing Hero: Editorial Hook + Primary CTA"] --> Challenge["F1: Prebunking Challenge (Spot Manipulation Cues)"]
    Challenge -->|"Score + Inoculation Takeaways"| Toolkit["F2: 3-Step Verification Toolkit"]
    Toolkit -->|"Step 1: Official Channels / VERA Files"| CaseStudy["F3: Real-World Case Study Breakdown"]
    Toolkit -->|"Step 2: Launch verification.fda.gov.ph"| FDAExternal["External: FDA Verification Portal (New Tab)"]
    CaseStudy --> Explorer["F4: PH AI Laws, Ethics & Future of Work Explorer"]
    Explorer --> Studio["F5: Shareable FB & TikTok Advocacy Card Studio"]
    Studio -->|"Download PNG / Copy Caption"| AdvocacyShare["User Shares Verified Habit on FB / TikTok"]
```

---

## 2. F1 — Prebunking "Spot the Deepfake" State Machine

```mermaid
stateDiagram-v2
    [*] --> ActiveScenario : Load Scenario 1 of N
    ActiveScenario --> CueSelected : User chooses Authentic vs. Manipulated + Cue
    CueSelected --> FeedbackRevealed : Immediate explanation + citation (<100ms)
    FeedbackRevealed --> ActiveScenario : Click "Next scenario" (i < N)
    FeedbackRevealed --> ChallengeComplete : Click "View inoculation score" (i == N)
    ChallengeComplete --> ActiveScenario : Click "Retake challenge" (reset state)
    ChallengeComplete --> [*] : Proceed to 3-Step Toolkit (#verify)
```

### Flow Guardrails
- **Zero Blocking Modals:** Feedback renders inline below the scenario controls with `aria-live="polite"` announcement.
- **Deterministic Scoring:** Score increments strictly once per scenario on initial submission; changing mind after reveal is disabled for that scenario until reset.

---

## 3. F2 — 3-Step Verification Toolkit Flow

```mermaid
flowchart LR
    S1["Step 1: Check Source & Speaker"] -->|"Verify Official Page / VERA Files"| C1["Mark Step 1 Done"]
    C1 --> S2["Step 2: FDA Click, Check, and Confirm"]
    S2 -->|"Open verification.fda.gov.ph (rel=noopener)"| C2["Mark Step 2 Done"]
    C2 --> S3["Step 3: Report Deceptive Ad & Escalate"]
    S3 -->|"Platform Fraud Tool / FDA e-Sumbong"| C3["All 3 Steps Complete (Goal Gradient Payoff)"]
```

- Users can check steps in any order, though visual cues guide sequential `1 -> 2 -> 3` completion.
- Progress bar (`0/3` -> `3/3`) updates synchronously (`<= 100ms`).

---

## 4. F3 — Real-World Case Study Evidence Inspector

```mermaid
flowchart TD
    SelectCase["Segmented Toggle: Salonga & Cuneta | Dean Maglinao | FDA & Global Context"] --> RenderSplit["Render Side-by-Side Comparison"]
    RenderSplit --> LeftCol["Original Verified Recording (Date, Context, Source)"]
    RenderSplit --> RightCol["Manipulated Claim (Platform, Script/Claim, Redirect/Metrics)"]
    RenderSplit --> CaveatBar["Mandatory Epistemic Caveat Banner (Exposure != Injury/Loss)"]
    RenderSplit --> OutLink["External Fact-Check Link (VERA Files / The Varsitarian)"]
```

---

## 5. F4 — PH AI Laws, Ethics & Future of Work Explorer

```mermaid
flowchart TD
    FilterControl["Segmented Filter: All | Enacted PH Laws | Pending 20th Congress | Global Standards"] --> FilterList["Filter Typed Dataset (governanceData.ts)"]
    FilterList --> CardGrid["Render Single-Level Status Rows (Enacted vs. Pending Badge in Table/Row)"]
    CardGrid --> WorkforceBand["Display ILO (12.7M, 2x Women, 3.6%) & WEF (26% vs 23%) Metrics"]
    WorkforceBand --> StakeholderMatrix["Display 5-Group Stakeholder Recommendations Matrix"]
```

---

## 6. F5 — Shareable Advocacy Card PNG Export & Caption Copy Flow

```mermaid
sequenceDiagram
    actor User
    participant Studio as AdvocacyCardStudio UI
    participant Fonts as document.fonts.ready
    participant Exporter as exportAdvocacyCard()
    participant Clipboard as navigator.clipboard

    User->>Studio: Select Card Template (1..4) & Format (FB 4:5 | TikTok 9:16)
    Studio-->>User: Update Live Preview (reserved aspect-ratio, zero CLS)
    User->>Studio: Click "Download PNG"
    Studio->>Fonts: Await loaded web fonts (if Canvas text used)
    Studio->>Exporter: Render high-res PNG Blob client-side
    alt Export succeeds
        Exporter-->>User: Trigger browser download (suriai-card-[slug]-[format].png)
        Studio-->>User: Inline confirmation ("PNG downloaded")
    else Browser blocks download / Canvas error
        Exporter-->>Studio: Return actionable error message
        Studio-->>User: Inline StatusCallout ("Unable to export PNG; try copying caption or screenshot")
    end
    User->>Studio: Click "Copy Caption & Hashtags"
    Studio->>Clipboard: writeText(caption + hashtags)
    alt Clipboard succeeds
        Studio-->>User: Button label & aria-live confirm ("Copied to clipboard") for 2.5s
    else Clipboard API unavailable
        Studio-->>User: Reveal selectable caption textarea fallback
    end
```
