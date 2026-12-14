import type { AdvocacyCardTemplate } from '../types/campaign';

export const ADVOCACY_CARDS: AdvocacyCardTemplate[] = [
  {
    id: 'prebunk-red-flags',
    label: 'Spot Deepfake Health Scams',
    accentTone: 'alert',
    layoutVariant: 'split-alert',
    content: {
      en: {
        headline: 'Spot fake health endorsements before you share',
        bandLabel: 'Red flags in AI-dubbed health ads',
        points: [
          'Recycled interviews or reflections can be dubbed with cloned voices.',
          'Watch for mouth-movement drift and urgent "miracle cure" claims.',
          'Check where the link goes: scam ads often redirect to unrelated pages.',
        ],
        callToAction: 'Verify every health claim at verification.fda.gov.ph',
        footerSource: 'SuriAI Campaign | Grounded in VERA Files (2024) & The Varsitarian (2024)',
        caption:
          'A familiar face on your feed does not guarantee the endorsement is real. Fact-checkers documented AI-manipulated videos using unrelated footage of Filipino celebrities and a medical school dean to push unproven diabetes remedies. Pause before sharing or buying, and check official channels plus verification.fda.gov.ph first.',
        hashtags: ['#SuriAI', '#VerifyBeforeYouShare', '#FactCheckPH', '#FDAPhilippines', '#AIEthics'],
      },
      taglish: {
        headline: 'Kilalanin ang pekeng AI health ad bago i-share',
        bandLabel: 'Mga senyales ng AI-dubbed health scam',
        points: [
          'Puwedeng lagyan ng cloned voice ang lumang interview o reflection video.',
          'Bantayan ang hindi tugmang buka ng bibig at pangakong "miracle cure".',
          'Tingnan ang link: kadalasang iba ang page na binubuksan ng scam ad.',
        ],
        callToAction: 'I-verify muna sa verification.fda.gov.ph bago bumili',
        footerSource: 'SuriAI Campaign | Batay sa VERA Files (2024) at The Varsitarian (2024)',
        caption:
          'Hindi porket kilalang artista o doktor ang nasa video ay totoo na ang endorsement. May mga dokumentadong AI-manipulated ads na gumamit ng lumang footage para magbenta ng hindi rehistradong gamot sa diabetes. Bago bumili o mag-share sa family GC, i-check muna ang official page at verification.fda.gov.ph.',
        hashtags: ['#SuriAI', '#VerifyBeforeYouShare', '#FactCheckPH', '#FDAPhilippines', '#AIEthics'],
      },
    },
  },
  {
    id: 'three-step-habit',
    label: 'The 3-Step Verification Habit',
    accentTone: 'teal',
    layoutVariant: 'step-blocks',
    content: {
      en: {
        headline: 'Three steps before trusting any online health ad',
        bandLabel: 'Click, Check, and Confirm routine',
        points: [
          '1. Check the speaker on official verified channels or VERA Files.',
          '2. Click, Check, and Confirm product CPR or LTO on verification.fda.gov.ph.',
          '3. Report deceptive ads on Facebook or TikTok and escalate to FDA e-Sumbong.',
        ],
        callToAction: 'Protect your family chat: verify first, share second',
        footerSource: 'SuriAI Campaign | Based on FDA Verification & Psychological Inoculation',
        caption:
          'Save this 3-step habit for your family group chat. Before buying or forwarding any online diabetes cure ad: (1) Check the speaker on official pages or VERA Files, (2) Confirm the product CPR/LTO at verification.fda.gov.ph, and (3) Report fake ads and escalate unregistered remedies to FDA e-Sumbong. Always consult a licensed doctor.',
        hashtags: ['#SuriAI', '#VerifyBeforeYouShare', '#ClickCheckConfirm', '#MediaLiteracyPH'],
      },
      taglish: {
        headline: 'Tatlong hakbang bago magtiwala sa health ad online',
        bandLabel: 'Araw-araw na verification habit',
        points: [
          '1. I-check ang speaker sa official verified page o sa VERA Files.',
          '2. Mag-Click, Check, and Confirm ng CPR o LTO sa verification.fda.gov.ph.',
          '3. I-report ang pekeng ad sa Facebook o TikTok at sa FDA e-Sumbong.',
        ],
        callToAction: 'I-save para sa family GC: suriin muna bago i-share',
        footerSource: 'SuriAI Campaign | Batay sa FDA Verification Portal at SPIC Advocacy',
        caption:
          'I-save at ibahagi ang 3-step habit na ito sa pamilya. Bago bumili o mag-forward ng health video online: (1) Tingnan ang official page ng doktor o artista at ang VERA Files, (2) I-verify ang CPR o LTO sa verification.fda.gov.ph, at (3) I-report ang scam ad at i-escalate sa FDA e-Sumbong. Kumonsulta pa rin sa lisensyadong doktor.',
        hashtags: ['#SuriAI', '#VerifyBeforeYouShare', '#ClickCheckConfirm', '#MediaLiteracyPH'],
      },
    },
  },
  {
    id: 'fda-click-check-confirm',
    label: 'FDA Click, Check, and Confirm',
    accentTone: 'verified',
    layoutVariant: 'clinical-registry',
    content: {
      en: {
        headline: 'Check FDA registration before buying any remedy',
        bandLabel: 'Search official CPR / LTO records',
        points: [
          'Under RA 9711, health products need a valid Certificate of Product Registration.',
          'FDA Advisory No. 2024-1491 warned against unregistered diabetes products sold online.',
          'Search exact product names on verification.fda.gov.ph or via eGovPH.',
        ],
        callToAction: 'Talk to a licensed physician before changing prescribed care',
        footerSource: 'SuriAI Campaign | RA 9711 & FDA Advisory No. 2024-1491',
        caption:
          'Unregistered health products marketed with viral videos put patients at risk. Under RA 9711, legitimate medicines and supplements carry an FDA Certificate of Product Registration (CPR). Take one minute to search the product name on verification.fda.gov.ph or the eGovPH app, and always consult a licensed doctor for diabetes care.',
        hashtags: ['#SuriAI', '#FDAPhilippines', '#ClickCheckConfirm', '#VerifyBeforeYouShare'],
      },
      taglish: {
        headline: 'I-check sa FDA bago bumili ng anumang gamot online',
        bandLabel: 'Hanapin ang opisyal na CPR / LTO',
        points: [
          'Sa ilalim ng RA 9711, kailangan ng Certificate of Product Registration (CPR).',
          'Nagbabala ang FDA Advisory No. 2024-1491 laban sa unregistered diabetes product.',
          'Hanapin ang pangalan ng produkto sa verification.fda.gov.ph o sa eGovPH.',
        ],
        callToAction: 'Magtanong sa lisensyadong doktor bago magpalit ng gamot',
        footerSource: 'SuriAI Campaign | RA 9711 at FDA Advisory No. 2024-1491',
        caption:
          'Huwag agad magpapaniwala sa viral na "miracle cure" para sa diabetes. Sa ilalim ng RA 9711, kailangang rehistrado sa FDA ang mga ibinebentang gamot at supplement. I-search ang produkto sa verification.fda.gov.ph o sa eGovPH app bago bumili, at kumonsulta sa totoong doktor bago itigil o palitan ang reseta.',
        hashtags: ['#SuriAI', '#FDAPhilippines', '#ClickCheckConfirm', '#VerifyBeforeYouShare'],
      },
    },
  },
  {
    id: 'digital-likeness-consent',
    label: 'Your Voice and Face Need Consent',
    accentTone: 'caution',
    layoutVariant: 'dark-civic',
    content: {
      en: {
        headline: 'AI likeness cloning violates consent and accountability',
        bandLabel: 'Digital likeness & privacy rights',
        points: [
          'NPC (Aug 2026) clarified AI likeness use counts as personal data processing under RA 10173.',
          'Pending 20th Congress bills (SB 2620, SB 758, HB 11815) push for consent and 24-hour takedowns.',
          'Protecting digital likeness also defends medical, media, and creative livelihoods.',
        ],
        callToAction: 'Support clear AI labels, provenance standards, and worker protections',
        footerSource: 'SuriAI Campaign | RA 10173, NPC (2026), UNESCO (2022) & ILO (2026)',
        caption:
          "Using someone else's face or voice in an AI advertisement without permission is not harmless marketing. The National Privacy Commission (Aug 2026) affirmed that AI imagery of identifiable people involves personal data processing under RA 10173, while pending 20th Congress bills like SB 2620 and HB 11815 push for stronger likeness consent and 24-hour takedowns.",
        hashtags: ['#SuriAI', '#AIEthicsPH', '#DigitalConsent', '#DataPrivacyPH', '#FutureOfWorkPH'],
      },
      taglish: {
        headline: 'Kailangan ng pahintulot bago gamitin ang mukha at boses sa AI',
        bandLabel: 'Karapatan sa boses, mukha, at privacy',
        points: [
          'Nilinaw ng NPC (Aug 2026) na saklaw ng RA 10173 ang paggamit ng AI likeness.',
          'Isinusulong sa 20th Congress (SB 2620, SB 758, HB 11815) ang consent at 24-hour takedown.',
          'Ang proteksyon sa digital likeness ay proteksyon din sa kabuhayan at propesyon.',
        ],
        callToAction: 'Suportahan ang malinaw na AI labeling at pananagutan ng platforms',
        footerSource: 'SuriAI Campaign | RA 10173, NPC (2026), UNESCO (2022) at ILO (2026)',
        caption:
          'May pananagutan ang paggamit ng mukha at boses ng ibang tao sa AI ads nang walang pahintulot. Nilinaw ng National Privacy Commission (Aug 2026) na personal data processing ito sa ilalim ng RA 10173, habang nakabinbin sa 20th Congress ang mga panukala tulad ng SB 2620 at HB 11815 para sa mas malinaw na consent at 24-hour takedown.',
        hashtags: ['#SuriAI', '#AIEthicsPH', '#DigitalConsent', '#DataPrivacyPH', '#FutureOfWorkPH'],
      },
    },
  },
];
