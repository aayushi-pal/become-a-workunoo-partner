import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Check,
  Code2,
  FileText,
  Info,
  MessageSquare,
  Package,
  Radio,
} from 'lucide-react';
import type { PartnerTierId } from '../data/partnerData';
import type { ModalKind } from './LandingModals';

interface PricingSectionProps {
  onOpenModal: (kind: ModalKind) => void;
  onSelectTier: (tier: PartnerTierId) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type CellValue = boolean | string;

interface MatrixRow {
  label: string;
  tooltip?: string;
  isLink?: boolean;
  values: [CellValue, CellValue, CellValue, CellValue];
}

interface MatrixGroup {
  id: string;
  title: string;
  icon: ReactNode;
  rows: MatrixRow[];
}

const MATRIX_GROUPS: MatrixGroup[] = [
  {
    id: 'requirements',
    title: 'Requirements',
    icon: <FileText className="w-5 h-5 text-[#4B4D54]" aria-hidden="true" />,
    rows: [
      {
        label: 'Verified employer accounts / year',
        values: ['-', '10 teams', '75 teams', '300 teams'],
      },
      {
        label: 'Certified hiring specialists',
        tooltip: 'Active consultants certified in Workunoo Smart Match, AI Screening, and Verified Hiring.',
        values: ['-', '1', '3', '6'],
      },
      {
        label: 'Minimum employer retention rate',
        tooltip: 'Minimum annual renewal rate across your active Workunoo employer portfolio.',
        values: ['-', '-', '70%', '80%'],
      },
    ],
  },
  {
    id: 'platform',
    title: 'Platform & AI tools',
    icon: <Package className="w-5 h-5 text-[#4B4D54]" aria-hidden="true" />,
    rows: [
      {
        label: 'Internal Employer Pro seat & Job Radar credits (*)',
        values: [true, true, true, true],
      },
      {
        label: 'AI Screening & Skill Assessment Sandbox',
        values: [true, true, true, true],
      },
      {
        label: 'Verified Badge & Trust API access',
        tooltip: 'Direct access to Workunoo verification webhooks and ATS scoring APIs.',
        values: [true, true, true, true],
      },
      {
        label: 'Partner dashboard & pipeline CRM',
        values: [true, true, true, true],
      },
      {
        label: 'Plain-English Smart Match & ATS tools',
        values: [true, true, true, true],
      },
    ],
  },
  {
    id: 'support',
    title: 'Support services',
    icon: <Code2 className="w-5 h-5 text-[#4B4D54]" aria-hidden="true" />,
    rows: [
      {
        label: 'Partner onboarding pack',
        isLink: true,
        values: [true, true, true, true],
      },
      {
        label: 'Dedicated AI workflow specialist',
        isLink: true,
        values: [true, true, true, true],
      },
    ],
  },
  {
    id: 'public-resources',
    title: 'Public resources',
    icon: <Radio className="w-5 h-5 text-[#4B4D54]" aria-hidden="true" />,
    rows: [
      {
        label: 'Hiring playbooks & API documentation',
        values: [true, true, true, true],
      },
      {
        label: 'Workunoo Academy & interview prep hub',
        values: [true, true, true, true],
      },
    ],
  },
  {
    id: 'training',
    title: 'Training',
    icon: <MessageSquare className="w-5 h-5 text-[#4B4D54]" aria-hidden="true" />,
    rows: [
      {
        label: 'AI screening & assessment workshops',
        values: [true, true, true, true],
      },
      {
        label: 'Recruiter & ATS masterclasses',
        values: [true, true, true, true],
      },
      {
        label: 'Partnership knowledge base',
        tooltip: 'Playbooks, candidate coaching scripts, and fraud-safe hiring templates.',
        values: [true, true, true, true],
      },
    ],
  },
  {
    id: 'sales-marketing',
    title: 'Sales & marketing',
    icon: <Briefcase className="w-5 h-5 text-[#4B4D54]" aria-hidden="true" />,
    rows: [
      {
        label: 'Commission on Employer Plans',
        tooltip: 'Annual recurring commission earned on Workunoo Employer Pro plans.',
        values: [true, 'Up to 10%', 'Up to 15%', 'Up to 20%'],
      },
      {
        label: 'Commission on AI Assessment Packs (**)',
        tooltip: 'Recurring commission on proctored skill assessment and AI interview packs.',
        values: [true, true, true, true],
      },
      {
        label: 'Right to use Workunoo marketing material',
        values: [true, true, true, true],
      },
      {
        label: 'Visibility on Workunoo Directory',
        tooltip: 'Public listing in the official Workunoo Partner Directory with tier badge.',
        values: ['-', true, true, true],
      },
      {
        label: 'Co-sponsor hiring fairs with Workunoo',
        tooltip: 'Co-branded talent drives, campus fairs, and employer showcases.',
        values: ['-', true, true, true],
      },
      {
        label: 'Access to partners mailing list',
        values: ['-', true, true, true],
      },
      {
        label: 'Exclusive invites to Workunoo summits',
        values: ['-', true, true, true],
      },
      {
        label: 'Employer & candidate success stories',
        tooltip: 'Joint hiring case studies featured across Workunoo channels.',
        values: ['-', true, true, true],
      },
      {
        label: 'Commercial support',
        values: ['-', true, true, true],
      },
      {
        label: 'Qualified employer leads',
        values: ['-', true, true, true],
      },
      {
        label: 'Talent Match Live! workshop kit',
        tooltip: 'Interactive AI hiring demo kit for running live employer workshops.',
        values: ['-', true, true, true],
      },
    ],
  },
];

const TIER_PILLS: { id: PartnerTierId; label: string; bgClass: string }[] = [
  { id: 'starter', label: 'Starter', bgClass: 'bg-[#FB7185]' },
  { id: 'verified', label: 'Verified', bgClass: 'bg-[#00C8A0]' },
  { id: 'pro', label: 'Pro', bgClass: 'bg-[#0099FF]' },
  { id: 'elite', label: 'Elite', bgClass: 'bg-[#FBBF24]' },
];

function renderCell(val: CellValue) {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center text-[#00C8A0]" aria-label="Included">
        <Check className="w-5 h-5 stroke-[2.6]" />
      </span>
    );
  }
  if (val === '-') {
    return <span className="text-[#8E929B] text-base font-medium">-</span>;
  }
  return <span className="text-[15px] font-medium text-[#2E2F34]">{val}</span>;
}

export default function PricingSection({ onOpenModal, onSelectTier }: PricingSectionProps) {
  const [openTooltip, setOpenTooltip] = useState<string | null>(null);

  const handleChooseTier = (tier: PartnerTierId) => {
    onSelectTier(tier);
    onOpenModal('apply');
  };

  return (
    <section id="levels" className="py-18 lg:py-26 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header: < Pricing > / Select your partnership */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 font-display text-[28px] sm:text-[32px] font-bold text-[#0066FF] mb-1.5">
            <span aria-hidden="true">&lsaquo;</span>
            <span>Pricing</span>
            <span aria-hidden="true">&rsaquo;</span>
          </div>

          <h2 className="font-display text-[clamp(3.15rem,5.6vw,4.8rem)] font-bold leading-[1.04] text-[#081B33]">
            <span className="relative inline-block px-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 56"
                fill="none"
                className="absolute inset-x-0 top-[14%] bottom-[10%] w-full h-[76%] pointer-events-none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M8 21C48 13 130 12 172 17C176 26 175 39 169 44C122 48 45 48 6 43C3 35 4 27 8 21Z"
                  fill="#00C2FF"
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 0.35 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.15, ease: EASE_OUT_EXPO }}
                  style={{ originX: 0 }}
                />
              </svg>
              <span className="relative z-10">Select</span>
            </span>{' '}
            your partnership
          </h2>
        </motion.div>

        {/* Comparison Table Wrapper (scrolls horizontally on very narrow screens) */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[780px]">
            {/* Top Header Row: Official partners curly brace + 4 Tier Pills */}
            <div className="grid grid-cols-[minmax(300px,1.8fr)_repeat(4,minmax(105px,1fr))] items-end gap-3 px-4 mb-3">
              <div />
              <div />
              <div className="col-span-3 flex flex-col items-center">
                <span className="font-display text-2xl sm:text-[30px] font-bold text-[#4B4D54] leading-none mb-1.5">
                  Official partners
                </span>
                {/* Hand-drawn horizontal curly brace spanning Verified, Pro, Elite */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 26"
                  fill="none"
                  className="w-full h-7 text-[#3D4047] mb-1.5"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M8 23C10 13 24 12 45 12H186C198 12 206 8 210 3C214 8 222 12 234 12H375C396 12 410 13 412 23"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Tier Pill Buttons */}
            <div className="grid grid-cols-[minmax(300px,1.8fr)_repeat(4,minmax(105px,1fr))] items-center gap-3 px-4 mb-4">
              <div />
              {TIER_PILLS.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleChooseTier(pill.id)}
                  className={`w-full py-2.5 px-4 rounded-[6px] text-white font-semibold text-sm sm:text-[15px] shadow-xs hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap ${pill.bgClass}`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Matrix Groups */}
            <div className="rounded-xl bg-[#F8F9FB] border border-neutral-100 overflow-hidden">
              {MATRIX_GROUPS.map((group, groupIndex) => (
                <div key={group.id} className={groupIndex > 0 ? 'border-t border-neutral-200/70' : ''}>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 px-6 py-4 bg-[#F1F3F6]">
                    {group.icon}
                    <h3 className="font-ui text-[16px] font-bold text-[#181B20]">
                      {group.title}
                    </h3>
                  </div>

                  {/* Category Rows */}
                  <div className="divide-y divide-neutral-200/60 bg-white">
                    {group.rows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-[minmax(300px,1.8fr)_repeat(4,minmax(105px,1fr))] items-center gap-3 px-6 py-3.5 hover:bg-[#FAFBFD] transition-colors"
                      >
                        <div className="text-[14.5px] sm:text-[15.5px] text-[#3D4047] flex items-center gap-2 pr-2">
                          {row.isLink ? (
                            <button
                              type="button"
                              onClick={() => onOpenModal('benefits')}
                              className="text-left font-medium text-[#0066FF] underline underline-offset-2 hover:text-[#0052CC] cursor-pointer"
                            >
                              {row.label}
                            </button>
                          ) : (
                            <span>{row.label}</span>
                          )}

                          {row.tooltip && (
                            <div className="relative inline-flex items-center">
                              <button
                                type="button"
                                aria-label={`More info about ${row.label}`}
                                onClick={() =>
                                  setOpenTooltip((prev) =>
                                    prev === row.label ? null : row.label,
                                  )
                                }
                                onMouseEnter={() => setOpenTooltip(row.label)}
                                onMouseLeave={() => setOpenTooltip(null)}
                                className="text-[#9CA3AF] hover:text-[#0066FF] transition-colors cursor-pointer"
                              >
                                <Info className="w-4 h-4" />
                              </button>

                              {openTooltip === row.label && (
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-64 rounded-lg bg-[#1E1B1E] text-white text-xs leading-snug px-3.5 py-2.5 shadow-lg pointer-events-none">
                                  {row.tooltip}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {row.values.map((val, colIdx) => (
                          <div key={colIdx} className="text-center flex items-center justify-center">
                            {renderCell(val)}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 2 Summary Pricing Cards: Starter vs Verified, Pro & Elite */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-12">
          {/* Card 1: Starter */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="rounded-xl bg-[#F5F6F8] px-7 py-9 text-center flex flex-col items-center"
          >
            <div className="font-display text-4xl font-bold text-[#FB7185] mb-1.5">Starter</div>
            <div className="font-ui text-xl sm:text-2xl font-bold text-[#081B33] mb-5">
              32,245.00 Rs
            </div>
            <button
              type="button"
              onClick={() => handleChooseTier('starter')}
              className="px-7 py-3 rounded-[6px] bg-[#E5E7EB] hover:bg-[#D5D8DE] text-[#081B33] text-base font-semibold transition-colors cursor-pointer"
            >
              Start now
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('commitments')}
              className="mt-3.5 text-sm font-medium text-[#0066FF] underline underline-offset-2 hover:text-[#0052CC] cursor-pointer"
            >
              Terms &amp; conditions
            </button>
            <div className="mt-5 text-[13px] leading-relaxed text-[#6B7280] space-y-0.5">
              <p>(*) up to 10,660.00 Rs / year.</p>
              <p>(**) up to 14,580.00 Rs / month</p>
              <p>( 139,968.00 Rs / year )</p>
            </div>
          </motion.div>

          {/* Card 2: Verified, Pro & Elite */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="rounded-xl bg-[#F5F6F8] px-7 py-9 text-center flex flex-col items-center"
          >
            <div className="font-display text-4xl font-bold mb-1.5">
              <span className="text-[#00C8A0]">Verified</span>
              <span className="text-[#081B33]">, </span>
              <span className="text-[#0099FF]">Pro</span>
              <span className="text-[#081B33]"> &amp; </span>
              <span className="text-[#F5A623]">Elite</span>
            </div>
            <div className="font-ui text-xl sm:text-2xl font-bold text-[#081B33] mb-5">
              161,229.00 Rs
            </div>
            <button
              type="button"
              onClick={() => handleChooseTier('verified')}
              className="px-7 py-3 rounded-[6px] bg-[#0066FF] hover:bg-[#0052CC] text-white text-base font-semibold transition-colors cursor-pointer"
            >
              Let&apos;s discuss
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('commitments')}
              className="mt-3.5 text-sm font-medium text-[#0066FF] underline underline-offset-2 hover:text-[#0052CC] cursor-pointer"
            >
              Terms &amp; conditions
            </button>
            <div className="mt-5 text-[13px] leading-relaxed text-[#6B7280] space-y-0.5">
              <p>(*) up to 106,600.00 Rs / year.</p>
              <p>(**) up to 14,580.00 Rs / month</p>
              <p>( 139,968.00 Rs / year )</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
