export type PartnerTierId = 'starter' | 'verified' | 'pro' | 'elite';

export interface HeroKpi {
  value: string;
  label: string;
  detail: string;
}

export interface PartnerCapability {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface PartnerBenefit {
  id: string;
  kicker: string;
  title: string;
  description: string;
  highlight: string;
}

export interface PartnerTier {
  id: PartnerTierId;
  name: string;
  category: 'Entry Level' | 'Official Partner';
  tagline: string;
  newUsersPerYear: string;
  certifiedResources: string;
  retentionRate: string;
  licenseCommission: string;
  commissionRateNumeric: number;
  cloudShCommission: string;
  directoryListing: string;
  accountManager: string;
  enterpriseCodeAccess: string;
  eventCoSponsoring: string;
  internalCoupons: string;
  bestFor: string;
}

export interface PartnerCommitment {
  number: string;
  title: string;
  description: string;
}

export interface PartnerStory {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  tier: string;
  metric: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PARTNER_IMAGES = {
  heroTeam: '/src/assets/images/workunoo_hero_hiring_1796210152809.jpg',
  workshop: '/src/assets/images/workunoo_benefits_team_1796210153972.jpg',
  developer: '/src/assets/images/workunoo_benefits_team_1796210153972.jpg',
  summit: '/src/assets/images/workunoo_hero_hiring_1796210152809.jpg',
};

export const HERO_KPIS: HeroKpi[] = [
  {
    value: '100%',
    label: 'Verified Profiles',
    detail: 'Structured trust badges & fraud-safe hiring on Workunoo',
  },
  {
    value: '5x Faster',
    label: 'Shortlisting',
    detail: 'Plain-English Smart Match & automated AI screening interviews',
  },
  {
    value: '100%',
    label: 'Service Revenue Kept',
    detail: 'Workunoo will not take % from partner consulting & recruiting fees',
  },
  {
    value: 'Up to 20%',
    label: 'Plan Commission',
    detail: 'Recurring share on Workunoo Employer Plans & AI Assessments',
  },
];

export const PARTNER_CAPABILITIES: PartnerCapability[] = [
  {
    number: '01',
    title: 'Smart Match',
    summary:
      'Set up plain-English talent search and explainable AI ranking so hiring teams find verified candidates in minutes.',
    deliverables: ['Conversational search setup', 'Role criteria calibration', 'Candidate match scoring'],
  },
  {
    number: '02',
    title: 'AI Screening',
    summary:
      'Deploy automated initial AI screening interviews to evaluate applicant communication and role readiness at scale.',
    deliverables: ['Structured screening rubrics', 'Comparable scorecards', 'Automated scheduling'],
  },
  {
    number: '03',
    title: 'Verified Profiles & Reviews',
    summary:
      'Enable identity verification, credential badges, and two-way moderated company reviews for safer, transparent hiring.',
    deliverables: ['Trust badge verification', 'Employer showcase setup', 'Fraud safeguard workflows'],
  },
  {
    number: '04',
    title: 'Assessments & ATS Tools',
    summary:
      'Roll out proctored skill assessments, coding challenges, ATS scoring pipelines, and custom API integrations.',
    deliverables: ['Proctored role tests', 'ATS workflow integration', 'Portfolio & Job Radar sync'],
  },
  {
    number: '05',
    title: 'Candidate & Recruiter Coaching',
    summary:
      'Guide HR teams on AI shortlisting and empower job seekers with AI interview practice, resume coaching, and career radar.',
    deliverables: ['Recruiter onboarding', 'AI interview prep playbooks', 'Campus & talent workshops'],
  },
];

export const PARTNER_BENEFITS: PartnerBenefit[] = [
  {
    id: 'commissions',
    kicker: 'Financial Commissions',
    title: 'Up to 20% Commission on Employer Plans',
    description:
      'Earn recurring commissions on Workunoo Employer Pro subscriptions—scaling from 10% at Verified to 15% at Pro and 20% at Elite—plus commissions on AI Assessment Packs.',
    highlight: 'Workunoo will not take % from partner advisory or recruiting fees.',
  },
  {
    id: 'visibility',
    kicker: 'Visibility & Lead Generation',
    title: 'Featured Listing in Workunoo Directory',
    description:
      'Official Verified, Pro, and Elite partners gain public placement in the official Workunoo Partner Directory, connecting your firm with employers scaling AI-verified hiring.',
    highlight: 'Pro and Elite tiers unlock priority regional placement.',
  },
  {
    id: 'account-manager',
    kicker: 'Sales & Growth Support',
    title: 'Dedicated Partnership Manager',
    description:
      'Collaborate with an assigned Workunoo Account Manager for joint employer demos, talent pipeline strategy, deal structuring, and priority onboarding.',
    highlight: 'Aligned commercial support from discovery to renewal.',
  },
  {
    id: 'ai-sandbox',
    kicker: 'AI Hiring Sandbox & APIs',
    title: 'AI Sandbox & Trust API Access',
    description:
      'Gain direct access to Workunoo’s AI Interview Sandbox, Smart Match testing workflows, and verified badge / ATS webhook APIs for employer integrations.',
    highlight: 'Test, customize, and deploy verified hiring flows seamlessly.',
  },
  {
    id: 'training',
    kicker: 'Enablement & Credits',
    title: 'Training, Certifications & Credits',
    description:
      'Access Workunoo Academy playbooks, functional certifications, employer credit packs, and internal Job Radar & ATS seats for your own team.',
    highlight: 'Equip specialists with official Workunoo Trust & AI Hiring credentials.',
  },
  {
    id: 'marketing',
    kicker: 'Partner Portal & Events',
    title: 'Partner Dashboard & Co-Sponsoring',
    description:
      'Track employer referrals, verified hires, and commissions inside your Partner Dashboard CRM, and co-sponsor official Workunoo Hiring Fairs and Talent Summits.',
    highlight: 'Co-market alongside the Workunoo platform.',
  },
];

export const PARTNER_TIERS: PartnerTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    category: 'Entry Level',
    tagline: 'Start mastering Workunoo AI hiring workflows before public listing',
    newUsersPerYear: 'No minimum',
    certifiedResources: '0 required',
    retentionRate: '—',
    licenseCommission: '10% (first year)',
    commissionRateNumeric: 0.1,
    cloudShCommission: 'Included on AI Packs',
    directoryListing: 'Not listed',
    accountManager: 'Onboarding guidance',
    enterpriseCodeAccess: 'AI Sandbox & Docs',
    eventCoSponsoring: 'Partner webinars',
    internalCoupons: 'Starter employer credits',
    bestFor: 'Boutique recruiting agencies, HR consultants, and career coaches launching on Workunoo.',
  },
  {
    id: 'verified',
    name: 'Verified',
    category: 'Official Partner',
    tagline: 'Official recognition and Workunoo Partner Directory visibility',
    newUsersPerYear: '10 teams / year',
    certifiedResources: '1 certified',
    retentionRate: '—',
    licenseCommission: 'Up to 10%',
    commissionRateNumeric: 0.1,
    cloudShCommission: 'Up to 100% (first year)',
    directoryListing: 'Listed in Workunoo Directory',
    accountManager: 'Dedicated Partner Manager',
    enterpriseCodeAccess: 'Full AI Sandbox & Trust API',
    eventCoSponsoring: 'Regional hiring events',
    internalCoupons: 'Employer Pro credits included',
    bestFor: 'Active talent agencies onboarding their first wave of verified employers.',
  },
  {
    id: 'pro',
    name: 'Pro',
    category: 'Official Partner',
    tagline: 'Proven multi-employer delivery and strong retention',
    newUsersPerYear: '75 teams / year',
    certifiedResources: '3 certified',
    retentionRate: '70% minimum',
    licenseCommission: 'Up to 15%',
    commissionRateNumeric: 0.15,
    cloudShCommission: 'Up to 100% (first year)',
    directoryListing: 'Priority directory ranking',
    accountManager: 'Dedicated Partner Manager',
    enterpriseCodeAccess: 'Full AI Sandbox & Trust API',
    eventCoSponsoring: 'Talent Roadshows & fairs',
    internalCoupons: 'Expanded employer credits',
    bestFor: 'Established staffing and HR-tech firms scaling concurrent employer rollouts.',
  },
  {
    id: 'elite',
    name: 'Elite',
    category: 'Official Partner',
    tagline: 'Strategic leaders transforming regional hiring with Workunoo',
    newUsersPerYear: '300 teams / year',
    certifiedResources: '6 certified',
    retentionRate: '80% minimum',
    licenseCommission: 'Up to 20%',
    commissionRateNumeric: 0.2,
    cloudShCommission: 'Up to 100% (first year)',
    directoryListing: 'Top featured directory badge',
    accountManager: 'Strategic Partner Director',
    enterpriseCodeAccess: 'Priority Trust API & SLA',
    eventCoSponsoring: 'Workunoo Summits & keynotes',
    internalCoupons: 'Full enablement credit pack',
    bestFor: 'Enterprise talent consultancies placing Workunoo at the core of their hiring practice.',
  },
];

export const PARTNER_COMMITMENTS: PartnerCommitment[] = [
  {
    number: '01',
    title: 'Pass Official Workunoo Certifications',
    description:
      'Maintain active certified specialists trained in Smart Match, AI Screening Interviews, Skill Assessments, and Verified Hiring standards.',
  },
  {
    number: '02',
    title: 'Meet Regularly with Your Partner Manager',
    description:
      'Hold scheduled pipeline and employer success reviews with your assigned Workunoo Partner Manager to align growth and retention.',
  },
  {
    number: '03',
    title: 'Invest in Continuous Team Training',
    description:
      'Keep recruiters and talent advisors up to date on new Workunoo AI tools, ATS benchmarks, and fraud-prevention releases.',
  },
  {
    number: '04',
    title: 'Uphold Safer, Verified Hiring Standards',
    description:
      'Act as the first level of support for your employer accounts while championing verified profiles and transparent two-way reviews.',
  },
  {
    number: '05',
    title: 'Actively Promote Workunoo Locally',
    description:
      'Grow regional adoption by publishing employer success stories, hosting hiring workshops, and representing Workunoo at talent events.',
  },
];

export const PARTNER_FAQS: FaqItem[] = [
  {
    id: 'cost',
    question: 'Is there an annual fee to become a Workunoo Partner?',
    answer:
      'Yes, Workunoo offers an annual partnership subscription tailored to Starter and Official Partner tiers. In exchange, Workunoo takes 0% of your consulting, recruiting, or training fees and provides recurring plan commissions, employer credits, AI Sandbox access, and Partner Manager support.',
  },
  {
    id: 'starter-vs-official',
    question: 'What is the difference between a Starter Partner and an Official Partner?',
    answer:
      'Starter Partner is designed for agencies and HR consultants mastering Workunoo’s AI hiring suite without minimum employer quotas. Official Partners (Verified, Pro, and Elite) meet annual employer, certification, and retention benchmarks and are publicly featured in the Workunoo Partner Directory.',
  },
  {
    id: 'certifications',
    question: 'How do Workunoo Certifications work?',
    answer:
      'Workunoo Certification validates expertise across Plain-English Smart Match, AI Screening Interviews, Skill Assessments, ATS scoring, and Verified Profile workflows. Verified requires 1 certified specialist, Pro requires 3, and Elite requires 6.',
  },
  {
    id: 'service-revenue',
    question: 'Does Workunoo take a cut of my recruiting or advisory fees?',
    answer:
      'Never. You set your own consulting, talent advisory, and placement retainers and keep 100% of your service revenue while earning recurring commissions on Workunoo Employer Plans.',
  },
  {
    id: 'commissions',
    question: 'How are Workunoo Employer Plan commissions calculated?',
    answer:
      'When you onboard employers to Workunoo plans, your commission tier applies based on your partner level—up to 10% for Verified, up to 15% for Pro, and up to 20% for Elite—plus recurring commissions on AI Assessment Packs.',
  },
  {
    id: 'upgrade',
    question: 'How fast can we upgrade from Verified to Pro or Elite?',
    answer:
      'Partner levels are evaluated on rolling 12-month performance across verified employer accounts onboarded, certified internal specialists, and client retention rate. As soon as your team crosses the next threshold, your Partner Manager activates your upgrade.',
  },
];
