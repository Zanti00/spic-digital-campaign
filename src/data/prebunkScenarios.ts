import type { PrebunkScenario } from '../types/campaign';

export const PREBUNK_SCENARIOS: PrebunkScenario[] = [
  {
    id: 'recycled-interview-audio-swap',
    title: 'Two public figures deliver the exact same diabetes-cure testimonial',
    cueType: 'Recycled footage and cloned voiceover',
    schematicVariant: 'voice-splice',
    claimQuote:
      '"I recovered from diabetes using this natural remedy. Tap the link below before this offer disappears."',
    sourceContext:
      'Original footage traced to a past theater interview about Miss Saigon and an unrelated healthy-living vlog.',
    destinationPreview: 'sponsored-post.example/natural-cure -> online-courses-landing',
    isManipulated: true,
    options: [
      {
        id: 'recycled-cue',
        label: 'Manipulated: Unrelated interviews were spliced with identical synthetic voiceovers',
        isCorrect: true,
      },
      {
        id: 'authentic-coincidence',
        label: 'Authentic: Both celebrities likely signed the same paid endorsement contract',
        isCorrect: false,
      },
      {
        id: 'audio-compression',
        label: 'Authentic: Matching scripts are normal when ads are compressed on social media',
        isCorrect: false,
      },
    ],
    explanation:
      'VERA Files documented on July 18, 2024 that Facebook ads posted on July 14 imitated the voices and altered the mouth movements of Lea Salonga and Sharon Cuneta using unrelated source videos. A recognizable face in a clip never proves the speaker actually made the claim.',
    citationLabel: 'VERA Files fact-check (July 18, 2024)',
    citationUrl:
      'https://verafiles.org/articles/fact-check-ai-used-in-fake-ads-of-lea-salonga-sharon-cuneta-selling-diabetes-cure',
  },
  {
    id: 'authority-gospel-hijack',
    title: 'A medical school dean appears to say a 3-ingredient mix beats metformin',
    cueType: 'Institutional authority hijack and altered speech',
    schematicVariant: 'authority-hijack',
    claimQuote:
      '"Stop relying on standard medication. This simple three-ingredient home blend lowers blood sugar more effectively than metformin."',
    sourceContext:
      'Original video was a recorded gospel reflection with no medical product endorsement. Reposted by an unofficial page called "Grey Shark".',
    destinationPreview: 'facebook.com/grey-shark-post (unverified page)',
    isManipulated: true,
    options: [
      {
        id: 'authority-cue',
        label: 'Manipulated: Unrelated institutional footage was altered to claim an unproven remedy beats prescribed medicine',
        isCorrect: true,
      },
      {
        id: 'medical-breakthrough',
        label: 'Authentic: Academic leaders announce breakthrough home remedies directly on third-party pages',
        isCorrect: false,
      },
      {
        id: 'high-views-proof',
        label: 'Authentic: Tens of thousands of views indicate the video has already been vetted',
        isCorrect: false,
      },
    ],
    explanation:
      'The Varsitarian reported on August 10, 2024 that a video circulated from August 6 repurposed a gospel reflection by UST Faculty of Medicine and Surgery Dean Ma. Lourdes Maglinao with altered speech and lip-sync mismatches. High view counts (42,000+ views and 230+ likes as of August 10, 2024) show exposure only, never authenticity or medical validity.',
    citationLabel: 'Gonzales, The Varsitarian (August 10, 2024)',
    citationUrl:
      'https://varsitarian.net/sci-tech/20240810/fact-check-ust-fms-dean-did-not-promote-unapproved-diabetes-treatment',
  },
  {
    id: 'lip-sync-redirect-funnel',
    title: 'Urgent miracle-cure hook with mouth drift and an unrelated landing page',
    cueType: 'Lip-sync mismatch and off-platform redirect trap',
    schematicVariant: 'redirect-funnel',
    claimQuote:
      '"Doctors do not want you to see this clip. Click now to claim the last bottles of this guaranteed cure."',
    sourceContext:
      'Audio cadence drifts out of sync with jaw and lip movement, and the attached link opens an unrelated online-course website with zero FDA CPR details.',
    destinationPreview: 'social-video-ad -> unrelated-course-portal.example (No FDA CPR)',
    isManipulated: true,
    options: [
      {
        id: 'redirect-cue',
        label: 'Manipulated: Lip-sync irregularities, urgency pressure, and an unrelated destination page signal a deceptive funnel',
        isCorrect: true,
      },
      {
        id: 'slow-internet',
        label: 'Authentic: Lip-sync drift and broken product links usually come from slow mobile data',
        isCorrect: false,
      },
      {
        id: 'personal-relevance',
        label: 'Authentic: If the claim addresses diabetes directly, sharing it quickly helps family members',
        isCorrect: false,
      },
    ],
    explanation:
      'Research by Lee and Hameleers (2025) shows audiovisual health deepfakes heighten misperceptions and lower fact-checking intention when a topic feels personally urgent. Checking where a link leads and tracing the original video protects families from falling for mismatched landing pages, as seen in the July 2024 VERA Files case.',
    citationLabel: 'Lee & Hameleers, Media Psychology (2025)',
    citationUrl: 'https://doi.org/10.1080/15213269.2024.2401539',
  },
  {
    id: 'authentic-fda-advisory-control',
    title: 'Official public health advisory warns against an unregistered diabetes product',
    cueType: 'Authentic regulatory notice (verification control)',
    schematicVariant: 'verified-advisory',
    claimQuote:
      '"FDA Advisory No. 2024-1491 warns the public against purchasing and using the unregistered drug product DiabetiCure Advanced Cure Premium Extra Strength."',
    sourceContext:
      'Published on official Food and Drug Administration Philippines channels under Republic Act No. 9711, citing missing Certificate of Product Registration.',
    destinationPreview: 'verification.fda.gov.ph (Official .gov.ph registry)',
    isManipulated: false,
    options: [
      {
        id: 'authentic-advisory',
        label: 'Authentic: Verifiable on official .gov.ph registries without miracle-cure pressure or unauthorized endorsements',
        isCorrect: true,
      },
      {
        id: 'fake-warning',
        label: 'Manipulated: Any online post mentioning a diabetes product name is automatically a deepfake',
        isCorrect: false,
      },
      {
        id: 'ignore-government',
        label: 'Manipulated: Official advisories never name unregistered products publicly',
        isCorrect: false,
      },
    ],
    explanation:
      'Prebunking builds balanced discernment, not blanket cynicism. Legitimate advisories such as FDA Advisory No. 2024-1491 appear on official government domains, cite statutory authority (RA 9711), and can be confirmed independently on the FDA Verification Portal.',
    citationLabel: 'FDA Verification Portal (Official Registry)',
    citationUrl: 'https://verification.fda.gov.ph/',
  },
];
