import type { GovernanceItem, StakeholderRow, WorkforceStat } from '../types/campaign';

export const GOVERNANCE_ITEMS: GovernanceItem[] = [
  // Enacted Philippine Laws
  {
    id: 'ra-10173-npc',
    code: 'RA 10173 + NPC Notice',
    title: 'Data Privacy Act of 2012 and August 11, 2026 NPC Notice',
    category: 'enacted',
    statusLabel: 'Enacted Law',
    dateOrSession: 'Enacted 2012; NPC Notice Aug 11, 2026',
    summary:
      'Establishes rules protecting personal information under the National Privacy Commission. On August 11, 2026, the NPC clarified that generating and sharing AI imagery of identifiable individuals constitutes personal data processing requiring a lawful basis.',
    relevanceToDeepfakes:
      'Provides an active privacy basis to challenge unauthorized commercial use of a doctor or celebrity likeness, even though the 2012 statute does not name deepfakes explicitly.',
    sourceLabel: 'National Privacy Commission Notice (Aug 11, 2026)',
    sourceUrl:
      'https://privacy.gov.ph/notice-to-the-public-use-of-real-persons-likenesses-in-ai-generated-images/',
  },
  {
    id: 'ra-10175',
    code: 'RA 10175',
    title: 'Cybercrime Prevention Act of 2012',
    category: 'enacted',
    statusLabel: 'Enacted Law',
    dateOrSession: 'Enacted September 12, 2012',
    summary:
      'Defines cybercrime offenses and investigation powers across computer-related fraud, identity misuse, illegal access, and data interference enforced by PNP-ACG and NBI.',
    relevanceToDeepfakes:
      'Covers organized online fraud and identity-related scam campaigns, though it predates consumer generative AI and lacks dedicated synthetic-media provisions.',
    sourceLabel: 'Official Gazette: RA 10175',
    sourceUrl: 'https://www.officialgazette.gov.ph/2012/09/12/republic-act-no-10175/',
  },
  {
    id: 'ra-9711',
    code: 'RA 9711',
    title: 'Food and Drug Administration Act of 2009 (and Advisory No. 2024-1491)',
    category: 'enacted',
    statusLabel: 'Enacted Law',
    dateOrSession: 'Enacted 2009; Advisory 2024-1491',
    summary:
      'Empowers the Philippine FDA to regulate health products and prohibit the promotion, distribution, or sale of unregistered drugs lacking a Certificate of Product Registration (CPR).',
    relevanceToDeepfakes:
      'Directly underpins public health warnings such as FDA Advisory No. 2024-1491 against unregistered diabetes products like "DiabetiCure Advanced Cure Premium Extra Strength".',
    sourceLabel: 'LawPhil: RA 9711',
    sourceUrl: 'https://lawphil.net/statutes/repacts/ra2009/ra_9711_2009.html',
  },
  {
    id: 'ra-7394-art-50',
    code: 'RA 7394, Art. 50',
    title: 'Consumer Act of the Philippines (Article 50)',
    category: 'enacted',
    statusLabel: 'Enacted Law',
    dateOrSession: 'Enacted 1992',
    summary:
      'Prohibits deceptive, unfair, and unconscionable sales acts or practices, including false claims of sponsorship, approval, or product efficacy under DTI oversight.',
    relevanceToDeepfakes:
      'Applies to advertisements fabricating celebrity or medical sponsorship for unproven remedies, subject to evidentiary proof of the operator\'s conduct and transaction.',
    sourceLabel: 'LawPhil: RA 7394',
    sourceUrl: 'https://lawphil.net/statutes/repacts/ra1992/ra_7394_1992.html',
  },

  // Pending 20th Congress Bills
  {
    id: 'sb-2620',
    code: 'SB 2620',
    title: 'Kontra Malisyosong AI Act',
    category: 'pending',
    statusLabel: 'Pending Bill',
    dateOrSession: '20th Congress (Filed Nov 2026)',
    summary:
      'Proposes regulating creation, labeling, and sharing of AI-manipulated media, requiring prior consent before using a person\'s likeness in advertisements or endorsements, and mandating 24-hour platform removal of reported deepfakes.',
    relevanceToDeepfakes:
      'Directly targets false health endorsements, but remains a filed proposal awaiting committee action, three readings, a House counterpart, and Presidential signature.',
    sourceLabel: 'BusinessMirror (Nov 23, 2026)',
    sourceUrl:
      'https://businessmirror.com.ph/2026/11/23/villar-files-bill-to-promote-responsible-ai-use-protect-filipinos-from-deepfake-abuse/',
  },
  {
    id: 'sb-758',
    code: 'SB 758',
    title: 'Deepfake Regulation and Digital Identity Protection Act',
    category: 'pending',
    statusLabel: 'Pending Bill',
    dateOrSession: '20th Congress (Pending in Committee)',
    summary:
      'Seeks to grant individuals exclusive control over their image, voice, and identity, mandate AI-content labeling, and require platforms to remove harmful material within 24 hours after a verified complaint.',
    relevanceToDeepfakes:
      'Closes the statutory takedown and likeness-control gap left by pre-AI Philippine statutes if enacted.',
    sourceLabel: 'Menon, Foundation for Media Alternatives (May 28, 2026)',
    sourceUrl:
      'https://fma.ph/regulating-risk-the-20th-congress-of-the-philippines-response-to-artificial-intelligence/',
  },
  {
    id: 'sb-1714',
    code: 'SB 1714',
    title: 'Commercial Deepfake Fraud and Exploitation Measure',
    category: 'pending',
    statusLabel: 'Pending Bill',
    dateOrSession: '20th Congress (Pending in Committee)',
    summary:
      'Covers broader commercial exploitation and online fraud, including fake advertisements using a person\'s identity to market products, with heavier financial penalties.',
    relevanceToDeepfakes:
      'Targets monetization incentives behind sponsored deepfake health advertisements.',
    sourceLabel: 'Menon, Foundation for Media Alternatives (May 28, 2026)',
    sourceUrl:
      'https://fma.ph/regulating-risk-the-20th-congress-of-the-philippines-response-to-artificial-intelligence/',
  },
  {
    id: 'hb-11815',
    code: 'HB 11815',
    title: 'Digital Likeness and Persona Rights Protection Bill',
    category: 'pending',
    statusLabel: 'Pending Bill',
    dateOrSession: '20th Congress, 2nd Regular Session',
    summary:
      'Seeks to confer economic and persona rights over an individual\'s image, voice, and likeness, build technical forensic and regulatory capacity, define safe harbors, and penalize unauthorized AI cloning.',
    relevanceToDeepfakes:
      'Links consumer protection with fair compensation and consent for medical, media, and creative professionals.',
    sourceLabel: 'House of Representatives Legislative Documents (2026)',
  },
  {
    id: 'hb-3905',
    code: 'HB 3905',
    title: 'AI-Assisted Crime Aggravating Circumstance and Corporate Liability Bill',
    category: 'pending',
    statusLabel: 'Pending Bill',
    dateOrSession: '20th Congress (Pending in Committee)',
    summary:
      'Proposes treating the use of artificial intelligence in committing a crime as an aggravating circumstance while establishing corporate liability.',
    relevanceToDeepfakes:
      'Increases criminal accountability for organized networks and entities deploying synthetic media in commercial scams.',
    sourceLabel: 'Menon, Foundation for Media Alternatives (May 28, 2026)',
    sourceUrl:
      'https://fma.ph/regulating-risk-the-20th-congress-of-the-philippines-response-to-artificial-intelligence/',
  },
  {
    id: 'sb-852-hb-7627',
    code: 'SB 852 & HB 7627',
    title: 'General AI Development Governance Proposals',
    category: 'pending',
    statusLabel: 'Pending Bill',
    dateOrSession: '20th Congress (Pending in Committee)',
    summary:
      'Propose overarching governance rules for responsible artificial intelligence development and deployment in the Philippines.',
    relevanceToDeepfakes:
      'Establish baseline institutional oversight principles alongside narrower likeness and deepfake measures.',
    sourceLabel: 'Menon, Foundation for Media Alternatives (May 28, 2026)',
    sourceUrl:
      'https://fma.ph/regulating-risk-the-20th-congress-of-the-philippines-response-to-artificial-intelligence/',
  },

  // Global Ethics & Technical Standards
  {
    id: 'unesco-ai-ethics',
    code: 'UNESCO (2022 & 2026)',
    title: 'Recommendation on the Ethics of AI & PH Readiness Assessment',
    category: 'global',
    statusLabel: 'Global Standard',
    dateOrSession: 'Adopted Nov 2021 (pub. 2022); PH Report Jan 19, 2026',
    summary:
      'The first global standard on AI ethics, anchoring human rights, informed consent, transparency, explainability, human oversight, and lifecycle accountability. Reinforced by the January 19, 2026 UNESCO Philippines AI Readiness Assessment.',
    relevanceToDeepfakes:
      'Establishes the normative benchmark showing why non-consensual synthetic medical endorsements violate human agency and transparency.',
    sourceLabel: 'UNESCO Digital Library (2022)',
    sourceUrl: 'https://unesdoc.unesco.org/ark:/48223/pf0000381137',
  },
  {
    id: 'who-lmm-health',
    code: 'WHO (2024)',
    title: 'Ethics and Governance of AI for Health: Large Multi-Modal Models',
    category: 'global',
    statusLabel: 'Global Standard',
    dateOrSession: 'Published 2024',
    summary:
      'Provides global governance principles for multimodal AI in healthcare, emphasizing patient safety, verified medical accuracy, transparency, and institutional oversight.',
    relevanceToDeepfakes:
      'Guides healthcare institutions and regulators in protecting clinical communication without blocking legitimate medical outreach.',
    sourceLabel: 'World Health Organization (2024)',
    sourceUrl: 'https://www.who.int/publications/i/item/9789240084759',
  },
  {
    id: 'c2pa-nist',
    code: 'C2PA v2.2 & NIST AI 100-4',
    title: 'Cryptographic Content Credentials and Layered Synthetic Transparency',
    category: 'global',
    statusLabel: 'Technical Standard',
    dateOrSession: 'NIST AI 100-4 (2024); C2PA v2.2 (Apr 22, 2025)',
    summary:
      'C2PA Technical Specification v2.2 attaches cryptographically signed Content Credentials and soft-binding registries to audiovisual media. NIST AI 100-4 pairs provenance metadata, watermarking, labeling, and triage detection.',
    relevanceToDeepfakes:
      'Shifts platform defense from fragile reactive detection alone (Nguyen et al., 2022) toward verifiable origin and pre-publication provenance checks.',
    sourceLabel: 'C2PA Technical Specification v2.2',
    sourceUrl: 'https://spec.c2pa.org/specifications/specifications/2.2/specs/C2PA_Specification.html',
  },
];

export const WORKFORCE_STATS: WorkforceStat[] = [
  {
    id: 'ilo-exposed-jobs',
    figure: '12.7M',
    label: 'Filipino jobs exposed to generative AI',
    detail:
      'More than one-quarter (>25%) of total national employment has occupational exposure to generative AI tasks.',
    source: 'ILO (Feb 2026); Hassan (Aug 17, 2026)',
  },
  {
    id: 'ilo-women-exposure',
    figure: '2x',
    label: 'Higher exposure rate for women vs. men',
    detail:
      'Women face twice the generative AI exposure rate of men, concentrated in clerical, administrative, and IT-BPM roles.',
    source: 'ILO PHL Policy Brief (Feb 2026)',
  },
  {
    id: 'ilo-displacement-tier',
    figure: '~3.6%',
    label: 'Highest risk tier for outright displacement',
    detail:
      'While exposure is broad, roughly 3.6% of Philippine jobs fall into the highest risk tier for full automation displacement.',
    source: 'ILO (Feb 2026)',
  },
  {
    id: 'wef-disruption-2032',
    figure: '26%',
    label: 'Projected PH role disruption by 2032',
    detail:
      'Surpasses the 23% global average as routine tasks contract and demand shifts rapidly toward AI and data competencies.',
    source: 'WEF / BusinessWorld (Dec 3, 2026)',
  },
];

export const STAKEHOLDER_MATRIX: StakeholderRow[] = [
  {
    group: 'Social Media & Ad Platforms',
    action:
      'Enforce C2PA Content Credentials and synthetic-media labels; require verified identity and consent for paid health ads; implement 24-hour takedown pipelines.',
    mechanism: 'C2PA v2.2; NIST AI 100-4; SB 2620 & SB 758',
  },
  {
    group: 'Philippine Congress & Regulators (NPC, FDA, DTI, DICT)',
    action:
      'Enact comprehensive deepfake/likeness legislation; fast-track NPC privacy complaints; integrate FDA product checks into e-commerce/ad takedowns; prosecute deceptive ads.',
    mechanism: 'HB 11815, SB 2620; RA 10173, RA 9711, RA 7394, RA 10175',
  },
  {
    group: 'Healthcare Institutions, Media & Creatives',
    action:
      'Publish rapid official disavowals for impersonated staff; maintain verified public channels; enforce human oversight and likeness-consent policies.',
    mechanism: 'UNESCO (2022) AI Ethics; WHO (2024) LMM Guidance',
  },
  {
    group: 'Labor Agencies, Employers & Schools (DOLE, TESDA, CHED)',
    action:
      'Expand gender-responsive AI reskilling for exposed IT-BPM and clerical workers; strengthen transition safety nets; integrate media/AI literacy into curricula.',
    mechanism: 'ILO (2026) PHL Policy Brief; Tripartite Social Dialogue',
  },
  {
    group: 'Consumers, Patients & Families',
    action:
      'Apply the three-step verification workflow (check official sources/fact-checkers, verify CPR/LTO via FDA Verification Portal, report scam ads) taught in the digital advocacy campaign.',
    mechanism: 'FDA Verification Portal; Psychological Inoculation (Lu et al., 2023)',
  },
];
