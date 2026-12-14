export type SchematicVariant =
  | 'voice-splice'
  | 'authority-hijack'
  | 'redirect-funnel'
  | 'verified-advisory';

export interface PrebunkOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface PrebunkScenario {
  id: string;
  title: string;
  cueType: string;
  schematicVariant: SchematicVariant;
  claimQuote: string;
  sourceContext: string;
  destinationPreview: string;
  isManipulated: boolean;
  options: PrebunkOption[];
  explanation: string;
  citationLabel: string;
  citationUrl: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface VerificationStep {
  stepNumber: 1 | 2 | 3;
  id: string;
  title: string;
  summary: string;
  checklistLabel: string;
  guidancePoints: string[];
  primaryAction: ActionLink;
  secondaryAction?: ActionLink;
  fdaExample?: string;
}

export interface CaseStudyItem {
  id: string;
  tabLabel: string;
  incidentDate: string;
  factCheckDate: string;
  title: string;
  summary: string;
  originalSource: {
    label: string;
    context: string;
    verifiedDetail: string;
  };
  manipulatedClaim: {
    label: string;
    claim: string;
    cueObserved: string;
    exposureNote?: string;
  };
  factCheckSource: {
    label: string;
    href: string;
  };
}

export type GovernanceCategory = 'all' | 'enacted' | 'pending' | 'global';

export interface GovernanceItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<GovernanceCategory, 'all'>;
  statusLabel: string;
  dateOrSession: string;
  summary: string;
  relevanceToDeepfakes: string;
  sourceLabel: string;
  sourceUrl?: string;
}

export interface WorkforceStat {
  id: string;
  figure: string;
  label: string;
  detail: string;
  source: string;
}

export interface StakeholderRow {
  group: string;
  action: string;
  mechanism: string;
}

export type AdvocacyCardLang = 'en' | 'taglish';
export type AdvocacyCardFormat = 'fb-4x5' | 'tiktok-9x16';
export type AdvocacyAccentTone = 'teal' | 'alert' | 'verified' | 'caution';
export type AdvocacyCardVariant =
  | 'split-alert'
  | 'step-blocks'
  | 'clinical-registry'
  | 'dark-civic';

export interface AdvocacyCardLocalizedContent {
  headline: string;
  bandLabel: string;
  points: string[];
  callToAction: string;
  footerSource: string;
  caption: string;
  hashtags: string[];
}

export interface AdvocacyCardTemplate {
  id: string;
  label: string;
  accentTone: AdvocacyAccentTone;
  layoutVariant: AdvocacyCardVariant;
  content: Record<AdvocacyCardLang, AdvocacyCardLocalizedContent>;
}
