# Business Requirements Document (BRD): SuriAI — Verify Before You Share

> **Version:** 1.0-draft | **Status:** Draft | **Maintainer:** BSIT 4-1 Group 1 / Spec Architect  
> **Canonical Spec:** [AGENTS.md](../AGENTS.md) · **Master Hub:** [index.md](index.md) · **Related Docs:** [SUMMARY.md](SUMMARY.md), [PRD.md](PRD.md), [SAD.md](SAD.md)

---

## 1. Advocacy Mission & Problem Statement

In the Philippines, social media functions as a primary channel for news, commerce, and health information. Malicious actors increasingly exploit accessible generative AI tools (voice cloning, face-swapping, and lip-sync manipulation) to manufacture deceptive video advertisements impersonating trusted Filipino celebrities and licensed physicians to market unregistered, unproven diabetes remedies.

Because audiovisual deepfakes heighten misperceptions while simultaneously reducing viewers' intention to fact-check personally relevant health issues (Lee & Hameleers, 2025), vulnerable patients and families face heightened risks of financial loss and confusion over evidence-based medical care. Meanwhile, generative AI is reshaping the Philippine labor market and eroding trust in legitimate medical, journalistic, and creative professions.

**SuriAI — Verify Before You Share** operationalizes Chapter 4.3 of the BSIT 4-1 Group 1 SPIC Written Report into an interactive, public-facing civic-health verification hub and social advocacy toolkit ahead of the **December 15, 2026 (4:00 PM)** final project presentation.

---

## 2. Educational, Ethical & Operational Objectives

| Objective ID | Objective | Grounding in SPIC Report | Measurable Demo Outcome |
| :--- | :--- | :--- | :--- |
| **OBJ-01** | **Prebunking via Psychological Inoculation** | Lu et al. (2023) meta-analysis showing inoculation improves misinformation discernment and lowers sharing intentions | Visitors complete an interactive cue-recognition challenge covering recycled footage, lip-sync mismatch, and "miracle cure" redirect traps |
| **OBJ-02** | **Operationalize 3-Step Verification Habit** | Chapter 4.3 consumer workflow & FDA "Click, Check, and Confirm" | Interactive step-by-step checklist linking directly to `https://verification.fda.gov.ph/` and documenting VERA Files / e-Sumbong escalation |
| **OBJ-03** | **Expose Documented Case Evidence Rigorously** | Chapter 3 (Lea Salonga, Sharon Cuneta, UST Dean Ma. Lourdes Maglinao, FDA Advisory No. 2024-1491) | Side-by-side "Original Source vs. Manipulated Claim" breakdown with explicit epistemic caveats |
| **OBJ-04** | **Clarify AI Governance & Future of Work** | Chapters 1, 2, 4.1, 4.2, 4.4, 4.5 (UNESCO, WHO, C2PA v2.2, NIST AI 100-4, PH laws/bills, ILO/WEF stats) | Filterable explorer distinguishing enacted PH laws vs. pending 20th Congress bills, plus ILO/WEF labor stats and 5-group Stakeholder Matrix |
| **OBJ-05** | **Enable Frictionless Social Advocacy** | Chapter 4.3 Facebook & TikTok short-form awareness distribution | Visitors preview, export PNG advocacy cards, and copy ready-to-paste FB/TikTok captions in one click |

---

## 3. Research, Regulatory & Legal Grounding

### 3.1 Academic & Technical Frameworks
- **Lee & Hameleers (2025):** Audiovisual health deepfakes cause stronger misperceptions than text-based disinformation and reduce fact-checking motivation among viewers with high personal issue relevance.
- **Lu et al. (2023):** Systematic review and meta-analysis (*JMIR*) demonstrating psychological inoculation ("prebunking") strengthens discernment and reduces sharing intention.
- **Nguyen et al. (2022):** Survey showing automated deepfake detection remains in an arms race with generators and cannot serve as a standalone consumer defense.
- **C2PA Technical Specification v2.2 (April 22, 2025) & NIST AI 100-4 (Chandra et al., 2024):** Layered content transparency combining cryptographically signed Content Credentials, soft-binding watermarks/registries, synthetic-media labeling, and triage detection.
- **UNESCO (2022) & UNESCO PH Readiness Report (Jan 19, 2026):** Human rights, informed consent, transparency, explainability, human oversight, and accountability across the AI lifecycle.
- **WHO (2024):** *Ethics and governance of artificial intelligence for health: Guidance on large multi-modal models*.

### 3.2 Philippine Legal & Regulatory Matrix

| Instrument | Status | Core Relevance to SuriAI |
| :--- | :--- | :--- |
| **RA 10173** — *Data Privacy Act of 2012* + **NPC Notice (Aug 11, 2026)** | **Enacted** | NPC clarifies generating/sharing AI imagery of identifiable individuals constitutes personal data processing requiring a lawful basis |
| **RA 10175** — *Cybercrime Prevention Act of 2012* | **Enacted** | Covers fraud and identity-related cyber offenses via PNP-ACG and NBI; predates consumer generative AI |
| **RA 9711** — *FDA Act of 2009* & **FDA Advisory No. 2024-1491** | **Enacted** | Prohibits promoting/selling unregistered health products without a Certificate of Product Registration (e.g., *DiabetiCure Advanced Cure Premium Extra Strength*) |
| **RA 7394, Art. 50** — *Consumer Act of the Philippines (1992)* | **Enacted** | Prohibits deceptive sales practices including false claims of sponsorship, approval, or product efficacy (DTI) |
| **SB 2620** — *Kontra Malisyosong AI Act* (filed Nov 2026) | **Pending (20th Congress)** | Requires consent for likeness in ads/endorsements, synthetic-media labeling, and 24-hour platform takedowns; awaits committee, 3 readings, House counterpart, Presidential signature |
| **SB 758** — *Deepfake Regulation & Digital Identity Protection Act* | **Pending in Committee** | Exclusive control over image/voice/identity, AI labeling, 24-hour removal after verified complaint |
| **SB 1714** | **Pending in Committee** | Targets commercial exploitation and fraudulent fake-identity ads with heavier fines |
| **HB 11815** (20th Congress, 2nd Reg. Session) | **Pending** | Confers economic & persona rights over image, voice, and likeness; forensic/regulatory capabilities; safe harbors and penalties |
| **HB 3905** | **Pending in Committee** | Treats AI use in crime as an aggravating circumstance and establishes corporate liability |
| **SB 852 & HB 7627** | **Pending in Committee** | General governance rules for AI development |

### 3.3 Philippine Workforce Impact Data (Chapter 4.4)
- **ILO (Feb 2026) / Hassan (Aug 17, 2026):** **12.7 million** Filipino jobs (>25% of national employment) exposed to generative AI; **women face 2x the exposure rate of men** in clerical, administrative, and IT-BPM roles; **~3.6%** fall into the highest risk tier for outright displacement.
- **WEF / BusinessWorld (Dec 3, 2026):** Roughly **26%** of Philippine roles face disruption by **2032**, exceeding the **23%** global average.

---

## 4. Stakeholder Recommendations Matrix (Report Table 1, Sec 4.5)

1. **Social Media & Ad Platforms:** Enforce C2PA Content Credentials and synthetic-media labels; require verified identity and consent for paid health ads; implement 24-hour takedown pipelines *(C2PA v2.2; NIST AI 100-4; SB 2620 & SB 758)*.
2. **Philippine Congress & Regulators (NPC, FDA, DTI, DICT):** Enact deepfake/likeness legislation; fast-track NPC privacy complaints; integrate FDA product checks into e-commerce/ad takedowns; prosecute deceptive ads *(HB 11815, SB 2620; RA 10173, RA 9711, RA 7394, RA 10175)*.
3. **Healthcare Institutions, Media & Creatives:** Publish rapid official disavowals for impersonated staff; maintain verified public channels; enforce human oversight and likeness-consent policies *(UNESCO 2022; WHO 2024)*.
4. **Labor Agencies, Employers & Schools (DOLE, TESDA, CHED):** Expand gender-responsive AI reskilling for exposed IT-BPM and clerical workers; strengthen transition safety nets; integrate media/AI literacy into curricula *(ILO 2026 PHL Policy Brief; Tripartite Social Dialogue)*.
5. **Consumers, Patients & Families:** Apply the 3-step verification workflow taught in the digital advocacy campaign *(FDA Verification Portal; Psychological Inoculation per Lu et al., 2023)*.

---

## 5. Compliance, Epistemic & Ethical Constraints

1. **Epistemic Rigor (Ch. 3.4–3.6):** SuriAI MUST explicitly state that documented exposure metrics (e.g., 42,000+ views and 230+ likes on the "Grey Shark" Facebook page as of Aug 10, 2024) do **not** establish viewer belief, purchases, medical injury, financial loss, job displacement, or legal determinations.
2. **Citation Completeness (`[TBD-05]`):** The Rappler article cited in Chapter 1 (*"Deepfake technologies ramp up disinformation on diabetes cures"*) carries `[Verify exact author and publication date on article page]` in the report bibliography; resolve or retain `(n.d.)` transparently.
3. **No Unauthorized Likenesses:** Never display photos, video frames, or AI-generated portraits of Lea Salonga, Sharon Cuneta, or Dean Ma. Lourdes Maglinao. Link out to verified VERA Files and The Varsitarian fact-check publications.
4. **Zero PII & Zero Medical Advice:** The application collects zero user data, stores zero health queries, and never substitutes for licensed medical advice.

---

## 6. Success Criteria for the December 15, 2026 Demo

- **Completeness:** All 5 P0 interactive modules work cleanly end-to-end on Vercel with zero broken links or placeholder copy.
- **Clarity & Accessibility:** Panelists and mobile visitors (`390x844`) can complete the Prebunking Challenge, step through the 3-Step Verification Checklist, inspect both case studies, filter PH AI laws, and download a PNG advocacy card in under 3 minutes.
- **Factual Fidelity:** 100% alignment with every statute, bill number, date, statistic, and caveat in the SPIC Written Report.
