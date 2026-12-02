import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  FileSearch,
  Radar,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
} from 'lucide-react';
import type { ModalKind } from './LandingModals';

interface WorkunooPlatformSectionProps {
  onOpenModal: (kind: ModalKind) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type AudienceTab = 'employers' | 'candidates';

interface PlatformFeature {
  id: string;
  title: string;
  description: string;
  icon: typeof Sparkles;
  accentBg: string;
  accentText: string;
}

const PLATFORM_FEATURES: Record<AudienceTab, PlatformFeature[]> = {
  employers: [
    {
      id: 'smart-match',
      title: 'Plain-English Smart Match',
      description:
        'Describe your ideal hire in plain English and get ranked, verified candidates with clear match breakdowns.',
      icon: Sparkles,
      accentBg: 'bg-[#FEF3C7]',
      accentText: 'text-[#D97706]',
    },
    {
      id: 'ai-screening',
      title: 'AI Screening Interviews',
      description:
        'Run structured initial AI interviews automatically so hiring teams review comparable candidate scorecards.',
      icon: Video,
      accentBg: 'bg-[#DBEAFE]',
      accentText: 'text-[#0066FF]',
    },
    {
      id: 'verified-trust',
      title: 'Verified Profiles & Badges',
      description:
        'Hire safer with background-checked talent profiles, trust scores, and fraud-safe verification workflows.',
      icon: ShieldCheck,
      accentBg: 'bg-[#D1FAE5]',
      accentText: 'text-[#059669]',
    },
    {
      id: 'two-way-reviews',
      title: 'Company Showcase & Reviews',
      description:
        'Publish authentic employer showcases with two-way moderated workplace reviews that attract top talent.',
      icon: Briefcase,
      accentBg: 'bg-[#FFE4E6]',
      accentText: 'text-[#E11D48]',
    },
  ],
  candidates: [
    {
      id: 'job-radar',
      title: 'AI Job Radar',
      description:
        'Automatically discover roles matched to your verified skills, preferred compensation, and career trajectory.',
      icon: Radar,
      accentBg: 'bg-[#DBEAFE]',
      accentText: 'text-[#0066FF]',
    },
    {
      id: 'interview-prep',
      title: 'AI Interview Practice',
      description:
        'Rehearse role-specific interviews with an AI interviewer and receive instant scoring and actionable coaching.',
      icon: Video,
      accentBg: 'bg-[#D1FAE5]',
      accentText: 'text-[#059669]',
    },
    {
      id: 'ats-coach',
      title: 'ATS Score & Resume Coach',
      description:
        'Benchmark your resume against job descriptions, improve keyword alignment, and build a personal portfolio.',
      icon: FileSearch,
      accentBg: 'bg-[#FEF3C7]',
      accentText: 'text-[#D97706]',
    },
    {
      id: 'skill-badges',
      title: 'Proctored Skill Challenges',
      description:
        'Earn verified Workunoo competency badges through real-world coding and role assessments employers trust.',
      icon: BadgeCheck,
      accentBg: 'bg-[#FFE4E6]',
      accentText: 'text-[#E11D48]',
    },
  ],
};

interface SampleSearch {
  id: string;
  query: string;
  roleLabel: string;
  candidateName: string;
  matchScore: string;
  trustScore: string;
  aiInterview: string;
  atsScore: string;
  highlights: string[];
}

const SAMPLE_SEARCHES: SampleSearch[] = [
  {
    id: 'frontend',
    query: 'Senior React & TypeScript engineer with verified system design test',
    roleLabel: 'Frontend Architecture · Remote',
    candidateName: 'Aarav Mehta',
    matchScore: '96%',
    trustScore: '99/100',
    aiInterview: '9.4 / 10',
    atsScore: '94%',
    highlights: ['Identity & Work History Verified', 'Proctored React Assessment Passed', 'AI Screening Completed'],
  },
  {
    id: 'product',
    query: 'Product Designer experienced in SaaS onboarding & user research',
    roleLabel: 'Product Design · Hybrid',
    candidateName: 'Priya Nair',
    matchScore: '94%',
    trustScore: '98/100',
    aiInterview: '9.1 / 10',
    atsScore: '92%',
    highlights: ['Verified Portfolio Showcase', 'Two-Way Employer Endorsed', 'Design Case Challenge Top 5%'],
  },
  {
    id: 'data',
    query: 'Data Analyst skilled in SQL, Python & executive dashboards',
    roleLabel: 'Analytics & BI · Full-time',
    candidateName: 'Rohan Kulkarni',
    matchScore: '95%',
    trustScore: '97/100',
    aiInterview: '9.2 / 10',
    atsScore: '91%',
    highlights: ['Proctored SQL & Python Verified', 'Credential & Degree Checked', 'Ready for Final Round'],
  },
];

export default function WorkunooPlatformSection({ onOpenModal }: WorkunooPlatformSectionProps) {
  const [activeTab, setActiveTab] = useState<AudienceTab>('employers');
  const [selectedQueryId, setSelectedQueryId] = useState<string>(SAMPLE_SEARCHES[0].id);

  const activeSample =
    SAMPLE_SEARCHES.find((item) => item.id === selectedQueryId) ?? SAMPLE_SEARCHES[0];

  return (
    <section
      id="workunoo-platform"
      className="py-16 lg:py-24 bg-[#F3F8FF] border-y border-[#E2EDFF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-display text-[28px] sm:text-[32px] font-bold text-[#0066FF] mb-1.5">
              <span aria-hidden="true">[</span>
              <span>Workunoo Platform</span>
              <span aria-hidden="true">]</span>
            </div>
            <h2 className="font-display text-[clamp(2.9rem,5.2vw,4.35rem)] font-bold leading-[1.04] text-[#081B33]">
              Inside the{' '}
              <span className="text-[#0066FF]">Workunoo</span> platform
            </h2>
            <p className="mt-3.5 text-[17px] sm:text-[19px] text-[#475569] max-w-2xl leading-relaxed">
              See what you bring to employers and job seekers as a Workunoo partner—from plain-English
              Smart Match and AI screening interviews to verified profiles and ATS coaching.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Workunoo platform audience"
              className="inline-flex items-center p-1.5 rounded-lg bg-white border border-[#D7E6FF] shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'employers'}
                onClick={() => setActiveTab('employers')}
                className={`px-5 py-2.5 text-sm sm:text-base font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'employers'
                    ? 'bg-[#0066FF] text-white'
                    : 'text-[#475569] hover:text-[#081B33]'
                }`}
              >
                For Employers
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'candidates'}
                onClick={() => setActiveTab('candidates')}
                className={`px-5 py-2.5 text-sm sm:text-base font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'candidates'
                    ? 'bg-[#0066FF] text-white'
                    : 'text-[#475569] hover:text-[#081B33]'
                }`}
              >
                For Candidates
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Split: 4 Feature Cards + Live Smart Match & Trust Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 2x2 Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PLATFORM_FEATURES[activeTab].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                  className="bg-white rounded-2xl border border-[#DCE8FA] p-6 sm:p-7 shadow-[0_6px_20px_rgba(8,27,51,0.04)] flex flex-col"
                >
                  <div
                    className={`w-13 h-13 rounded-xl ${feature.accentBg} ${feature.accentText} flex items-center justify-center mb-5`}
                  >
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-ui text-[18px] sm:text-[19px] font-bold text-[#081B33] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[15.5px] sm:text-[16px] leading-relaxed text-[#475569] flex-1">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Interactive Workunoo Smart Match & Verified Trust Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#CFE0FF] p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,102,255,0.08)] flex flex-col justify-between"
          >
            <div>
              {/* Card Header with Workunoo Robot Thumbnail */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EEF4FF]">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/assets/aistudio/robot_workunoo_f3dcd705.png"
                    alt="Workunoo Smart Match assistant"
                    className="w-14 h-14 object-contain shrink-0"
                  />
                  <div>
                    <div className="text-sm font-bold uppercase tracking-wider text-[#0066FF]">
                      Workunoo Smart Match
                    </div>
                    <div className="text-sm text-[#64748B]">
                      Try a plain-English talent query
                    </div>
                  </div>
                </div>
                <UserCheck className="w-6 h-6 text-[#00C8A0] shrink-0" aria-hidden="true" />
              </div>

              {/* Query Switcher Buttons */}
              <div className="mt-4 space-y-2.5">
                {SAMPLE_SEARCHES.map((sample) => {
                  const isActive = sample.id === activeSample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => setSelectedQueryId(sample.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-[15px] transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#EFF6FF] border-[#0066FF] text-[#081B33] font-semibold'
                          : 'bg-[#FAFBFD] border-[#E5ECF6] text-[#475569] hover:border-[#BFD7FF]'
                      }`}
                    >
                      &ldquo;{sample.query}&rdquo;
                    </button>
                  );
                })}
              </div>

              {/* Selected Candidate Match Output */}
              <div className="mt-5 rounded-xl bg-[#081B33] text-white p-5">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div>
                    <div className="text-base sm:text-lg font-bold">{activeSample.candidateName}</div>
                    <div className="text-xs sm:text-[13px] text-[#93C5FD]">{activeSample.roleLabel}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-[#00C2FF] tabular-nums leading-none">
                      {activeSample.matchScore}
                    </div>
                    <div className="text-xs text-[#B0C4DE] mt-1">Smart Match</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-center">
                  <div>
                    <div className="text-sm sm:text-base font-bold text-white tabular-nums">
                      {activeSample.trustScore}
                    </div>
                    <div className="text-xs text-[#94A3B8]">Trust Score</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[#34D399] tabular-nums">
                      {activeSample.aiInterview}
                    </div>
                    <div className="text-xs text-[#94A3B8]">AI Screening</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[#FBBF24] tabular-nums">
                      {activeSample.atsScore}
                    </div>
                    <div className="text-xs text-[#94A3B8]">ATS Alignment</div>
                  </div>
                </div>

                <ul className="mt-3.5 space-y-2">
                  {activeSample.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[13.5px] sm:text-sm text-[#DBEAFE]">
                      <CheckCircle2 className="w-4 h-4 text-[#00C2FF] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-[#EEF4FF] flex items-center justify-between gap-3">
              <span className="text-sm text-[#475569]">
                Bring this AI workflow to your clients
              </span>
              <button
                type="button"
                onClick={() => onOpenModal('apply')}
                className="text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] underline underline-offset-4 cursor-pointer shrink-0"
              >
                Partner with Workunoo
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
