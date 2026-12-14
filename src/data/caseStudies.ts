import type { CaseStudyItem } from '../types/campaign';

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'salonga-cuneta',
    tabLabel: 'Salonga & Cuneta',
    incidentDate: 'Posted July 14, 2024',
    factCheckDate: 'Fact-checked July 18, 2024',
    title: 'Fabricated celebrity testimonials using recycled interviews',
    summary:
      'Facebook advertisements falsely portrayed Lea Salonga and Sharon Cuneta sharing personal accounts of diabetes recovery and urging viewers to tap a link for a natural treatment.',
    originalSource: {
      label: 'Original verified recordings',
      context:
        'Salonga footage came from an interview discussing her experience in Miss Saigon. Cuneta footage came from a vlog about healthy living.',
      verifiedDetail:
        'Neither original recording contained any endorsement of a diabetes remedy or linked product.',
    },
    manipulatedClaim: {
      label: 'Manipulated advertisement',
      claim:
        'Both public figures appeared to deliver the exact same fabricated diabetes-cure script promoting an unnamed natural remedy.',
      cueObserved:
        'Cloned voices, altered mouth movements, identical scripts across two unrelated personalities, and a destination link leading to unrelated online courses instead of clinical evidence.',
    },
    factCheckSource: {
      label: 'Read VERA Files fact-check (July 18, 2024)',
      href: 'https://verafiles.org/articles/fact-check-ai-used-in-fake-ads-of-lea-salonga-sharon-cuneta-selling-diabetes-cure',
    },
  },
  {
    id: 'ust-dean-maglinao',
    tabLabel: 'UST Dean Maglinao',
    incidentDate: 'Circulated August 6, 2024',
    factCheckDate: 'Fact-checked August 10, 2024',
    title: 'Fabricated medical endorsement appropriating academic authority',
    summary:
      'A Facebook page named "Grey Shark" circulated an altered video falsely depicting University of Santo Tomas Faculty of Medicine and Surgery Dean Ma. Lourdes Maglinao recommending an unapproved home blend.',
    originalSource: {
      label: 'Original verified recording',
      context:
        'The genuine source footage was a gospel reflection recorded by Dean Ma. Lourdes Maglinao.',
      verifiedDetail:
        'The original video contained no medical prescription, product endorsement, or comparison with diabetes drugs.',
    },
    manipulatedClaim: {
      label: 'Manipulated advertisement',
      claim:
        'Claimed a three-ingredient treatment lowers blood sugar more effectively than metformin, borrowing medical-educator authority to persuade patients.',
      cueObserved:
        'Altered speech audio paired with noticeable inconsistencies between mouth movements and the spoken words.',
      exposureNote:
        'Recorded 42,000+ views and 230+ likes on the "Grey Shark" Facebook page as of August 10, 2024 (exposure only).',
    },
    factCheckSource: {
      label: 'Read The Varsitarian fact-check by J. M. A. Gonzales (August 10, 2024)',
      href: 'https://varsitarian.net/sci-tech/20240810/fact-check-ust-fms-dean-did-not-promote-unapproved-diabetes-treatment',
    },
  },
  {
    id: 'fda-global-context',
    tabLabel: 'FDA & Global Context',
    incidentDate: '2024 to 2025 pattern',
    factCheckDate: 'Verified regulatory & press reports',
    title: 'Unregistered remedies and a documented international pattern',
    summary:
      'Philippine incidents mirror a wider global wave of synthetic doctor ads targeting chronic illnesses, alongside domestic FDA warnings against unregistered diabetes drugs.',
    originalSource: {
      label: 'Verified regulatory baseline',
      context:
        'Under Republic Act No. 9711 (FDA Act of 2009), health products sold or promoted in the Philippines require a valid Certificate of Product Registration (CPR).',
      verifiedDetail:
        'FDA Advisory No. 2024-1491 explicitly warned the public against purchasing or using the unregistered drug product "DiabetiCure Advanced Cure Premium Extra Strength".',
    },
    manipulatedClaim: {
      label: 'Documented domestic & global pattern',
      claim:
        'Rappler (n.d.) highlighted deepfake technologies ramping up diabetes-cure disinformation in the Philippines. Internationally, The BMJ (Stokel-Walker, 2024) and The Guardian (Campbell, 2025) documented hundreds of AI-manipulated clips reworking real doctor footage on TikTok and social media.',
      cueObserved:
        'Cheap, fast synthetic cloning of trusted physicians and celebrities paired with unregistered supplements lacking clinical validation or CPR approval.',
    },
    factCheckSource: {
      label: 'Verify products on the official FDA Verification Portal',
      href: 'https://verification.fda.gov.ph/',
    },
  },
];

export const EPISTEMIC_CAVEATS = {
  title: 'Scope and evidence limits (Epistemic caveats)',
  summary:
    'Documented exposure metrics, including 42,000+ views and 230+ likes on the "Grey Shark" Facebook page as of August 10, 2024, demonstrate audience reach only. Cited reports do not prove viewer belief, product purchases, specific medical injuries, financial losses, job displacement, quantified changes in public trust, or a final legal determination against social media platforms or unidentified operators.',
  note: 'Following our ethical policy, SuriAI never displays unauthorized photos or playable deepfake clips of Lea Salonga, Sharon Cuneta, or Dean Ma. Lourdes Maglinao. All case details trace directly to published fact-checks and regulatory records (note: Rappler, n.d. citation retains unverified author/date transparently per our written report).',
} as const;
