import type { VerificationStep } from '../types/campaign';

export const VERIFICATION_STEPS: VerificationStep[] = [
  {
    stepNumber: 1,
    id: 'check-source-and-speaker',
    title: 'Check the source and speaker',
    summary:
      'Confirm whether the physician, university, or public figure actually posted the statement on their official verified channel before trusting the clip.',
    checklistLabel: 'I checked official channels or an independent fact-checker',
    guidancePoints: [
      'Inspect the page name running the ad. Unofficial pages (such as "Grey Shark" in the August 2024 case) often repost altered clips from genuine interviews or reflections.',
      'Search the speaker name plus the product name on independent fact-checkers like VERA Files or campus publications like The Varsitarian.',
      'Pause when a video uses urgency ("limited offer", "doctors hide this") or promises a cure that replaces prescribed medicine.',
    ],
    primaryAction: {
      label: 'Search VERA Files Fact Checks',
      href: 'https://verafiles.org/',
    },
    secondaryAction: {
      label: 'Check The Varsitarian',
      href: 'https://varsitarian.net/',
    },
  },
  {
    stepNumber: 2,
    id: 'fda-click-check-confirm',
    title: 'Practice FDA Click, Check, and Confirm',
    summary:
      'Verify whether the advertised remedy holds a valid Certificate of Product Registration (CPR) or establishment License to Operate (LTO) on the official FDA registry.',
    checklistLabel: 'I verified the product CPR or establishment LTO on FDA Verification Portal',
    guidancePoints: [
      'Open the official FDA Verification Portal (verification.fda.gov.ph) or access its mobile integration inside the eGovPH app.',
      'Search by exact product name, registration number (CPR), or distributor name (LTO). If a drug or supplement is missing from the registry, do not purchase or consume it.',
      'Consult a licensed physician before starting, stopping, or changing any diabetes medication. SuriAI does not provide medical advice.',
    ],
    primaryAction: {
      label: 'Open FDA Verification Portal',
      href: 'https://verification.fda.gov.ph/',
    },
    secondaryAction: {
      label: 'Access eGovPH Portal',
      href: 'https://e.gov.ph/',
    },
    fdaExample:
      'Documented example: FDA Advisory No. 2024-1491 warned the public against purchasing or using the unregistered drug product "DiabetiCure Advanced Cure Premium Extra Strength" under RA 9711.',
  },
  {
    stepNumber: 3,
    id: 'report-and-escalate',
    title: 'Report deceptive ads and escalate unregistered products',
    summary:
      'Disrupt scam pages quickly by reporting fake endorsements inside Facebook or TikTok and escalating unregistered health products to FDA reporting channels.',
    checklistLabel: 'I know how to report deceptive ads and escalate to FDA e-Sumbong',
    guidancePoints: [
      'Use Facebook or TikTok in-app reporting tools to flag the post under scam, fraud, or false health claims so ad distribution slows down.',
      'Escalate unregistered health products and suspicious online sellers through the official FDA Philippines portal and e-Sumbong reporting channels.',
      'Warn family group chats calmly using verified source links rather than resharing the deceptive video clip itself.',
    ],
    primaryAction: {
      label: 'Visit Official FDA Philippines Portal (e-Sumbong)',
      href: 'https://www.fda.gov.ph/',
    },
  },
];
