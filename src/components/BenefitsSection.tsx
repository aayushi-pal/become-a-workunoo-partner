import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import { PARTNER_IMAGES } from '../data/partnerData';
import type { ModalKind } from './LandingModals';

interface BenefitsSectionProps {
  onOpenModal: (kind: ModalKind) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface BenefitItem {
  id: string;
  label: string;
  isLink?: boolean;
  modalTarget?: ModalKind;
  icon: ReactNode;
}

const BENEFIT_ITEMS: BenefitItem[] = [
  {
    id: 'commission',
    label: 'Up to 20% commission',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Growth revenue badge with rising bar & coin */}
        <rect
          x="7"
          y="9"
          width="30"
          height="26"
          rx="6"
          fill="#0066FF"
          stroke="#081B33"
          strokeWidth="2.2"
        />
        <path
          d="M14 27L20 20L25 23L31 15"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="31" cy="15" r="3.5" fill="#FBBF24" stroke="#081B33" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'coupon',
    label: 'Employer Pro credits',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Workunoo verified credit card / token */}
        <rect
          x="6"
          y="12"
          width="32"
          height="20"
          rx="4"
          fill="#00C2FF"
          stroke="#081B33"
          strokeWidth="2.2"
        />
        <rect x="6" y="17" width="32" height="5" fill="#081B33" />
        <circle cx="14" cy="27" r="2.5" fill="#FBBF24" stroke="#081B33" strokeWidth="1.4" />
        <rect x="21" y="25.5" width="12" height="3" rx="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'services',
    label: 'Hiring playbooks & trainings',
    isLink: true,
    modalTarget: 'benefits',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Workunoo Academy certified playbook */}
        <rect
          x="10"
          y="8"
          width="24"
          height="28"
          rx="4"
          fill="#10B981"
          stroke="#081B33"
          strokeWidth="2.2"
        />
        <path d="M16 16H28M16 22H25" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="27" cy="29" r="5" fill="#FBBF24" stroke="#081B33" strokeWidth="1.8" />
        <path
          d="M25 29L26.5 30.5L29.5 27.5"
          stroke="#081B33"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'visibility',
    label: 'Visibility on Workunoo Directory',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Verified directory globe & spotlight */}
        <circle cx="22" cy="22" r="13" fill="#FBBF24" stroke="#081B33" strokeWidth="2.2" />
        <ellipse cx="22" cy="22" rx="6" ry="13" stroke="#081B33" strokeWidth="1.9" />
        <path d="M9.5 22H34.5" stroke="#081B33" strokeWidth="1.9" />
        <circle cx="32" cy="12" r="4.5" fill="#0066FF" stroke="#081B33" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    id: 'support',
    label: 'Commercial & marketing support',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Partner support headset in electric blue & cyan */}
        <path
          d="M12 22C12 15.9 16.5 11 22 11C27.5 11 32 15.9 32 22"
          stroke="#081B33"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect
          x="8.5"
          y="20"
          width="6"
          height="10"
          rx="3"
          fill="#0066FF"
          stroke="#081B33"
          strokeWidth="2"
        />
        <rect
          x="29.5"
          y="20"
          width="6"
          height="10"
          rx="3"
          fill="#00C2FF"
          stroke="#081B33"
          strokeWidth="2"
        />
        <path
          d="M32 30C32 33.5 28.5 35 23 35H20"
          stroke="#081B33"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'sandbox',
    label: 'AI Interview & ATS Sandbox',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* AI voice wave & screening console */}
        <rect
          x="7"
          y="10"
          width="30"
          height="24"
          rx="5"
          fill="#081B33"
          stroke="#081B33"
          strokeWidth="2"
        />
        <path
          d="M14 25V19M19 28V16M24 24V20M29 27V17"
          stroke="#00C2FF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="34" cy="12" r="4" fill="#FBBF24" stroke="#081B33" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'events',
    label: 'Co-sponsor hiring fairs',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Talent Summit calendar badge */}
        <rect
          x="9"
          y="12"
          width="26"
          height="23"
          rx="4"
          fill="#FFFFFF"
          stroke="#081B33"
          strokeWidth="2.2"
        />
        <path d="M9 19H35V15C35 13.3 33.7 12 32 12H12C10.3 12 9 13.3 9 15V19Z" fill="#0066FF" />
        <path d="M9 19H35" stroke="#081B33" strokeWidth="2.2" />
        <path
          d="M16 8V14M28 8V14"
          stroke="#081B33"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M22 23L23.5 26L26.8 26.4L24.4 28.6L25 31.8L22 30.2L19 31.8L19.6 28.6L17.2 26.4L20.5 26Z"
          fill="#FBBF24"
          stroke="#081B33"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'sh-access',
    label: 'Trust API & ATS access',
    isLink: true,
    modalTarget: 'benefits',
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-16 h-16" aria-hidden="true">
        {/* Verified Trust Shield + API brackets */}
        <path
          d="M22 7L35 12V22C35 30 29.5 35.5 22 38C14.5 35.5 9 30 9 22V12L22 7Z"
          fill="#00C2FF"
          stroke="#081B33"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 19L14.5 22L17.5 25M26.5 19L29.5 22L26.5 25M23.5 17.5L20.5 26.5"
          stroke="#081B33"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function BenefitsSection({ onOpenModal }: BenefitsSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="benefits" className="py-18 lg:py-26 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          {/* "+ Your benefits +" kicker */}
          <div className="inline-flex items-center gap-2 font-display text-[28px] sm:text-[32px] font-bold text-[#0066FF] mb-2">
            <span aria-hidden="true">+</span>
            <span>Your benefits</span>
            <span aria-hidden="true">+</span>
          </div>

          {/* Workunoo 4-point AI spark doodle + "What's in it for you?" with cyan underline */}
          <div className="relative inline-flex items-center justify-center gap-3.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 44 44"
              fill="none"
              className="w-14 h-14 sm:w-18 sm:h-18 shrink-0 -mt-2"
            >
              <path
                d="M22 5L26 18L39 22L26 26L22 39L18 26L5 22L18 18L22 5Z"
                fill="#00C2FF"
                stroke="#081B33"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle cx="35" cy="10" r="3" fill="#FBBF24" />
            </svg>

            <h2 className="font-display text-[clamp(3.15rem,5.6vw,4.75rem)] font-bold leading-[1.05] text-[#081B33]">
              What&apos;s in it{' '}
              <span className="relative inline-block px-1">
                for you
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 18"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-4 text-[#00C2FF]"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M4 11C55 6 126 5 176 9"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
                  />
                </svg>
              </span>
              ?
            </h2>
          </div>

          <p className="mt-5 text-[17px] sm:text-[19px] text-[#475569] leading-relaxed">
            Over time, you&apos;ll become a trusted talent pillar in your community, with our full
            support along the way.
            <br className="hidden sm:inline" /> Workunoo&apos;s official partners benefit from:
          </p>
        </motion.div>

        {/* 2-Column Content Split: Portrait Photo + 8 Benefit Sticker Items */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Vertical Rounded Portrait Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-[400px] sm:max-w-[430px] h-[490px] sm:h-[570px] rounded-2xl overflow-hidden bg-[#EFF6FF] shadow-[0_12px_32px_rgba(8,27,51,0.08)]">
              {!imgFailed ? (
                <img
                  src={PARTNER_IMAGES.workshop}
                  alt="Workunoo partner workshop and community seminar"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFF6FF] to-[#E0F2FE]">
                  <Layers className="w-12 h-12 text-[#0066FF] mb-2" aria-hidden="true" />
                  <p className="font-ui font-semibold text-lg text-[#081B33]">
                    Workunoo Partner Community
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: 2-Column x 4-Row Grid of Hand-Drawn Benefit Icons */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9">
            {BENEFIT_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: EASE_OUT_EXPO,
                }}
                className="flex items-center gap-5 group"
              >
                {/* Soft ice-blue rounded square backdrop with offset Workunoo vector icon */}
                <div className="relative w-20 h-20 rounded-2xl bg-[#EFF6FF] border border-[#DCE8FA] shrink-0 flex items-center justify-center">
                  <div className="-translate-x-2.5 -translate-y-2.5 transition-transform duration-150 group-hover:scale-105">
                    {item.icon}
                  </div>
                </div>

                {/* Benefit Title (or underlined Workunoo blue link) */}
                {item.isLink && item.modalTarget ? (
                  <button
                    type="button"
                    onClick={() => onOpenModal(item.modalTarget!)}
                    className="text-left text-[17px] sm:text-[19px] font-medium text-[#0066FF] underline underline-offset-4 hover:text-[#0052CC] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span className="text-[17px] sm:text-[19px] font-medium text-[#081B33] leading-snug">
                    {item.label}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Centered CTA Button */}
        <div className="mt-16 text-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenModal('apply')}
            className="inline-flex items-center justify-center px-8 py-4 text-[17px] font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[6px] shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            Reach out for more
          </motion.button>
        </div>
      </div>
    </section>
  );
}
