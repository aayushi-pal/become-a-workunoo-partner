import { useId } from 'react';
import { motion } from 'motion/react';
import type { ModalKind } from './LandingModals';

interface PartnerCtaSectionProps {
  onOpenModal: (kind: ModalKind) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

function RocketDoodle({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      initial={{ opacity: 0, x: -12, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      animate={{ y: [0, -5, 0], x: [0, 3, 0] }}
      transition={{
        opacity: { duration: 0.45 },
        y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        x: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {/* Flame */}
      <path
        d="M15 41L7 53L19 46"
        fill="#FBBF24"
        stroke="#081B33"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Left & Right Fins in Cyan */}
      <path
        d="M22 28L12 31L18 40"
        fill="#00C2FF"
        stroke="#081B33"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M36 42L33 52L24 46"
        fill="#00C2FF"
        stroke="#081B33"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Rocket Body in Electric Blue */}
      <path
        d="M50 14C42 15 31 20 22 30L18 44L32 40C42 31 48 22 50 14Z"
        fill="#0066FF"
        stroke="#081B33"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Window */}
      <circle
        cx="35"
        cy="29"
        r="5"
        fill="#FFFFFF"
        stroke="#081B33"
        strokeWidth="2.2"
      />
    </motion.svg>
  );
}

function ChartCardDoodle({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 56"
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      animate={{ rotate: [-6, -2, -6] }}
      transition={{
        opacity: { duration: 0.45 },
        scale: { duration: 0.45 },
        rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {/* Offset Workunoo blue shadow */}
      <rect
        x="11"
        y="12"
        width="44"
        height="34"
        rx="6"
        fill="#0066FF"
        opacity="0.3"
      />
      {/* Main Cyan Card */}
      <rect
        x="8"
        y="9"
        width="44"
        height="34"
        rx="6"
        fill="#00C2FF"
        stroke="#081B33"
        strokeWidth="2.4"
      />
      {/* Rising Chart Arrow */}
      <path
        d="M16 33L25 24L31 28L43 17"
        stroke="#081B33"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 17H43V24"
        stroke="#081B33"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export default function PartnerCtaSection({ onOpenModal }: PartnerCtaSectionProps) {
  const leftMaskId = `cta-left-${useId().replace(/:/g, '')}`;
  const rightMaskId = `cta-right-${useId().replace(/:/g, '')}`;
  const leftTrail = 'M 0 38 C 70 62, 130 120, 178 168';
  const rightTrail = 'M 1010 155 C 1075 110, 1135 55, 1200 18';

  return (
    <section className="relative overflow-hidden bg-white pt-10">
      {/* Curved Soft Ice-Blue Banner Surface */}
      <div className="relative bg-[#F3F8FF] rounded-t-[48px] sm:rounded-t-[84px] py-20 sm:py-24 overflow-hidden">
        {/* Background Faint Dashed Trails */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 220"
          fill="none"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <defs>
            <mask id={leftMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="220">
              <motion.path
                d={leftTrail}
                stroke="#FFFFFF"
                strokeWidth="16"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE_OUT_EXPO }}
              />
            </mask>
            <mask id={rightMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="220">
              <motion.path
                d={rightTrail}
                stroke="#FFFFFF"
                strokeWidth="16"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: EASE_OUT_EXPO }}
              />
            </mask>
          </defs>
          <path
            d={leftTrail}
            stroke="#CBD8EC"
            strokeWidth="2.4"
            strokeDasharray="7 7"
            vectorEffect="non-scaling-stroke"
            mask={`url(#${leftMaskId})`}
          />
          <path
            d={rightTrail}
            stroke="#CBD8EC"
            strokeWidth="2.4"
            strokeDasharray="7 7"
            vectorEffect="non-scaling-stroke"
            mask={`url(#${rightMaskId})`}
          />
        </svg>

        {/* Bottom-left Rocket Doodle */}
        <RocketDoodle className="hidden md:block w-22 h-22 absolute left-[10%] lg:left-[13%] bottom-5 z-10" />

        {/* Waving Workunoo Robot Mascot (bottom-right) */}
        <motion.img
          src="/assets/aistudio/robot_workunoo_f3dcd705.png"
          alt="Workunoo AI robot mascot"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            scale: { duration: 0.5 },
            y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="hidden md:block w-32 lg:w-40 h-auto absolute right-[10%] lg:right-[14%] bottom-4 z-10 drop-shadow-[0_12px_24px_rgba(0,102,255,0.2)] pointer-events-none select-none"
        />

        {/* Top-right Mint-Teal Rising Chart Sticker */}
        <ChartCardDoodle className="hidden md:block w-22 h-19 absolute right-[15%] lg:right-[20%] top-7 z-10" />

        {/* Centered Headline + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center"
        >
          <h2 className="font-display text-[clamp(3.2rem,6vw,5.1rem)] font-bold leading-[1.06] text-[#081B33] mb-9">
            <span className="relative inline-block">
              {/* Golden Sparkle Rays Top-Left */}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 32"
                fill="none"
                className="w-11 h-9 text-[#FBBF24] absolute -left-11 -top-4"
              >
                <path
                  d="M22 4L24 14M9 12L17 18M5 24L15 24"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
              Interested in
            </span>
            <br />
            our{' '}
            <span className="relative inline-block px-1">
              partner
              <svg
                aria-hidden="true"
                viewBox="0 0 180 18"
                fill="none"
                className="absolute -bottom-1 left-0 w-full h-4 text-[#00A8FF]"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M4 11C58 5 124 5 176 9"
                  stroke="currentColor"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT_EXPO }}
                />
              </svg>
            </span>{' '}
            program?
          </h2>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenModal('apply')}
            className="inline-flex items-center justify-center px-8 py-4 text-[17px] font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[6px] shadow-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            Let&apos;s build a roadmap
          </motion.button>

          <p className="mt-3.5 text-sm text-[#475569]">
            with a Workunoo Partnership expert
          </p>
        </motion.div>
      </div>
    </section>
  );
}
