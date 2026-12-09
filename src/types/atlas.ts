export type ProviderRelationship = 'featured' | 'directory';

export type ProviderStatus =
  | 'active_partner'
  | 'pending_verification'
  | 'review_required'
  | 'suspended_reported';

export type SourceType = 'official' | 'third_party' | 'our_test';

export interface ProviderSource {
  label: string;
  type: SourceType;
  date: string;
  note?: string;
}

export interface ProviderPlan {
  name: string;
  price: number | null;
  currency: string;
  billingCycle: string;
  trafficGB: number | null;
  note?: string;
}

export interface ClientCompat {
  name: string;
  status: 'supported' | 'conditional' | 'unsupported' | 'unverified';
  note?: string;
}

export interface TestReport {
  sampleCount: number;
  date: string;
  summary: string;
  score: number | null;
}

export interface ProviderRecord {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  logoCandidateUrl?: string | null;
  logoLicenseVerified: boolean;
  registrationUrl: string;
  officialUrl: string | null;
  couponCode?: string | null;
  couponNote?: string | null;
  relationship: ProviderRelationship;
  displayOrder: number;
  publishLink: boolean;
  status: ProviderStatus;
  reviewReasons: string[];
  verifiedAt: string | null;
  summary: string;
  aliases: string[];
  sources: ProviderSource[];
  plans: ProviderPlan[] | null;
  currency: string | null;
  billingCycle: string[] | null;
  trafficGB: number | null;
  regions: string[] | null;
  lineTypes: string[] | null;
  protocols: string[] | null;
  clients: ClientCompat[] | null;
  refundPolicy: string | null;
  deviceLimit: number | string | null;
  testReports: TestReport | null;
  limitations: string[];
}

export interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
  anchor: string;
  canonical: string;
}

export interface FaqCluster {
  id: string;
  title: string;
  canonical: string;
  description: string;
  questions: FaqQuestion[];
}

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  category: 'conversion' | 'brand' | 'client' | 'tech';
  categoryLabel: string;
  canonical: string;
  directAnswer: string;
  updatedAt: string;
  author: string;
  status: 'published' | 'draft';
  applicableConditions: string[];
  limitations: string[];
  evidence: { label: string; type: SourceType; date: string }[];
  relatedSlugs: string[];
  faqs?: { q: string; a: string }[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export interface ResourceItem {
  id: string;
  name: string;
  category: 'ai' | 'websites' | 'apps' | 'tools';
  subCategory: string;
  officialUrl: string;
  description: string;
  pricingModel: string;
  regions: string;
  platforms: string[];
  loginRequired: boolean;
  updatedAt: string;
}
