import { useId } from 'react';
import { motion } from 'motion/react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface RoadmapStep {
  num: number;
  ringColor: string;
  accentColor: string;
  delay: number;
}

const STEPS: RoadmapStep[] = [
  { num: 1, ringColor: '#0066FF', accentColor: '#0066FF', delay: 0.15 },
  { num: 2, ringColor: '#00A8E8', accentColor: '#00A8E8', delay: 0.28 },
  { num: 3, ringColor: '#F59E0B', accentColor: '#F59E0B', delay: 0.41 },
  { num: 4, ringColor: '#10B981', accentColor: '#10B981', delay: 0.54 },
  { num: 5, ringColor: '#0066FF', accentColor: '#0066FF', delay: 0.67 },
];

function HandDrawnNumberCircle({
  num,
  color,
  size = 92,
}: {
  num: number;
  color: string;
  size?: number;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.09, rotate: 3 }}
      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
      style={{ width: size, height: size }}
      className="relative inline-flex items-center justify-center bg-white/95 rounded-full select-none shrink-0"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 72 72"
        fill="none"
        className="w-full h-full"
      >
        <motion.path
          d="M39 7C21 6 8 19 8 36C8 53 21 65 37 64C54 63 65 51 64 35C63 21 53 11 42 9"
          stroke={color}
          strokeWidth="3.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 * num, ease: EASE_OUT_EXPO }}
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-display text-[48px] font-bold leading-none"
        style={{ color }}
      >
        {num}
      </span>
    </motion.div>
  );
}

function PuzzlePieceDoodle({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 60 56"
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
      viewport={{ once: true, amount: 0.25 }}
      animate={{ y: [0, -4, 0] }}
      transition={{
        opacity: { duration: 0.45, delay: 0.35 },
        scale: { duration: 0.45, delay: 0.35 },
        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {/* Offset Workunoo Verified Match Card */}
      <rect
        x="11"
        y="13"
        width="40"
        height="30"
        rx="6"
        fill="#00C2FF"
        opacity="0.4"
      />
      <rect
        x="8"
        y="10"
        width="40"
        height="30"
        rx="6"
        fill="#FFFFFF"
        stroke="#081B33"
        strokeWidth="2.3"
      />
      <circle cx="19" cy="25" r="5.5" fill="#0066FF" stroke="#081B33" strokeWidth="1.6" />
      <rect x="28" y="20" width="14" height="3.5" rx="1.75" fill="#081B33" />
      <rect x="28" y="27" width="10" height="3.5" rx="1.75" fill="#93C5FD" />
      {/* Gold verified star badge */}
      <circle cx="44" cy="12" r="6" fill="#FBBF24" stroke="#081B33" strokeWidth="1.8" />
    </motion.svg>
  );
}

function TrophyDoodle({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.8, rotate: 4 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
      viewport={{ once: true, amount: 0.25 }}
      animate={{ y: [0, -5, 0] }}
      transition={{
        opacity: { duration: 0.45, delay: 0.65 },
        scale: { duration: 0.45, delay: 0.65 },
        y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {/* Offset electric blue glow */}
      <path
        d="M17 12H39V21C39 27.5 34.2 32.5 28 32.5C21.8 32.5 17 27.5 17 21V12Z"
        transform="translate(2.5 2.5)"
        fill="#00C2FF"
        opacity="0.45"
      />
      {/* Handles */}
      <path
        d="M17 15H12C10.5 15 9.5 16.5 10 18.5C10.8 21.8 13.5 23.5 17 23.5"
        stroke="#081B33"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M39 15H44C45.5 15 46.5 16.5 46 18.5C45.2 21.8 42.5 23.5 39 23.5"
        stroke="#081B33"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Cup in Workunoo Electric Blue */}
      <path
        d="M17 12H39V21C39 27.2 34.2 32 28 32C21.8 32 17 27.2 17 21V12Z"
        fill="#0066FF"
        stroke="#081B33"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Gold star emblem on cup */}
      <path
        d="M28 16L29.6 19.6L33.5 20.1L30.6 22.8L31.4 26.7L28 24.8L24.6 26.7L25.4 22.8L22.5 20.1L26.4 19.6Z"
        fill="#FBBF24"
      />
      {/* Stem & Base */}
      <path d="M28 32V39" stroke="#081B33" strokeWidth="2.5" strokeLinecap="round" />
      <rect
        x="21"
        y="38"
        width="14"
        height="4.5"
        rx="1"
        fill="#00C2FF"
        stroke="#081B33"
        strokeWidth="2.2"
      />
      <rect
        x="18"
        y="42.5"
        width="20"
        height="4.5"
        rx="1"
        fill="#0066FF"
        stroke="#081B33"
        strokeWidth="2.2"
      />
    </motion.svg>
  );
}

function CoralFlourishDoodle({ className = '' }: { className?: string }) {
  const stars = [
    { cx: 12, cy: 36, fill: '#FF4D2E', scale: 0.72 },
    { cx: 24, cy: 22, fill: '#FB923C', scale: 0.85 },
    { cx: 40, cy: 14, fill: '#FBBF24', scale: 0.95 },
    { cx: 56, cy: 18, fill: '#22C55E', scale: 0.8 },
  ];

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 68 48"
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.75 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      animate={{ y: [0, -3, 0] }}
      transition={{
        opacity: { duration: 0.4, delay: 0.6 },
        scale: { duration: 0.4, delay: 0.6 },
        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {stars.map((star, idx) => (
        <g
          key={idx}
          transform={`translate(${star.cx}, ${star.cy}) scale(${star.scale})`}
        >
          <path
            d="M0 -7.5L2.1 -2.7L7.2 -2.1L3.4 1.4L4.4 6.5L0 3.9L-4.4 6.5L-3.4 1.4L-7.2 -2.1L-2.1 -2.7Z"
            fill={star.fill}
            stroke="#081B33"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </motion.svg>
  );
}

function StepCaption({ num }: { num: number }) {
  switch (num) {
    case 1:
      return (
        <p className="text-[16.5px] lg:text-[17.5px] leading-snug font-medium text-[#2E2F34] text-center">
          Connect with your
          <br />
          <span className="font-semibold text-[#0066FF]">partner manager</span>
        </p>
      );
    case 2:
      return (
        <p className="text-[16.5px] lg:text-[17.5px] leading-snug font-medium text-[#2E2F34] text-center">
          <span className="font-semibold text-[#00A8E8]">Train</span> yourself{' '}
          <span className="font-semibold text-[#00A8E8]">&amp; get</span>
          <br />
          <span className="font-semibold text-[#00A8E8]">certified</span>
        </p>
      );
    case 3:
      return (
        <p className="text-[16.5px] lg:text-[17.5px] leading-snug font-medium text-[#2E2F34] text-center">
          Build your <span className="font-semibold text-[#D97706]">talent brand &amp;</span>
          <br />
          <span className="font-semibold text-[#D97706]">resources</span>
        </p>
      );
    case 4:
      return (
        <p className="text-[16.5px] lg:text-[17.5px] leading-snug font-medium text-[#2E2F34] text-center">
          Strategize, <span className="font-semibold text-[#059669]">win &amp;</span>
          <br />
          <span className="font-semibold text-[#059669]">onboard</span> employers
          <br />
          together
        </p>
      );
    case 5:
      return (
        <p className="text-[16.5px] lg:text-[17.5px] leading-snug font-medium text-[#2E2F34] text-left">
          <span className="font-semibold text-[#0066FF]">Grow</span> the market as
          <br />a team
        </p>
      );
    default:
      return null;
  }
}

export default function RoadmapSection() {
  const maskId = `roadmap-mask-${useId().replace(/:/g, '')}`;
  const roadPath =
    'M 25 235 C 70 210, 105 178, 140 175 C 185 172, 175 238, 225 238 C 260 238, 285 208, 315 205 C 375 198, 435 198, 500 265 C 565 332, 615 372, 680 365 C 755 355, 770 225, 775 165 C 780 105, 845 58, 965 30';

  return (
    <section id="roadmap" className="py-18 lg:py-26 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-12 lg:mb-8"
        >
          {/* "— Your roadmap —" Workunoo Electric Blue kicker */}
          <div className="inline-flex items-center gap-2.5 font-display text-[28px] sm:text-[32px] font-bold text-[#0066FF] mb-1.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 18 6"
              fill="none"
              className="w-5 h-2 text-[#0066FF]"
            >
              <path
                d="M2 3H16"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span>Your roadmap</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 36 6"
              fill="none"
              className="w-10 h-2 text-[#00C2FF]"
            >
              <path
                d="M2 3.2C12 2.5 24 2.5 34 3.2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* "Build your success" with animated Workunoo cyan loop around "success" */}
          <h2 className="font-display text-[clamp(3.25rem,5.8vw,4.95rem)] font-bold leading-[1.03] text-[#081B33] mb-4">
            Build your{' '}
            <span className="relative inline-block px-2">
              <span className="relative z-10">success</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 190 88"
                fill="none"
                className="absolute -inset-x-3 -inset-y-2 w-[calc(100%+24px)] h-[calc(100%+16px)] text-[#00C2FF] pointer-events-none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M158 17C126 5 46 6 20 29C-2 48 16 74 68 78C124 82 178 65 182 40C185 18 148 10 104 12"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT_EXPO }}
                />
              </svg>
            </span>
          </h2>

          <p className="text-[17px] sm:text-[19px] text-[#4B4D54] leading-relaxed">
            When your partnership is active...
          </p>
        </motion.div>

        {/* Desktop & Tablet Wavy Path Layout (md+) */}
        <div className="hidden md:block relative w-full h-[470px] lg:h-[510px] select-none">
          {/* Winding Dotted/Dashed Curve + Upward-Right Arrowhead (viewBox 1000x420 maps directly to %) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 420"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="420">
                <motion.path
                  d={roadPath}
                  stroke="#FFFFFF"
                  strokeWidth="20"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
                />
              </mask>
            </defs>
            <path
              d={roadPath}
              stroke="#93C5FD"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              mask={`url(#${maskId})`}
            />
            <motion.path
              d="M 954 25 L 967 30 L 958 40"
              stroke="#0066FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 1.25 }}
            />
          </svg>

          {/* Step 1: Centered at (14%, 41.7%), text below */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: STEPS[0].delay, ease: EASE_OUT_EXPO }}
            className="absolute left-[14%] top-[41.7%] -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <HandDrawnNumberCircle num={1} color={STEPS[0].ringColor} />
            <div className="absolute top-full mt-3.5 left-1/2 -translate-x-1/2 w-[205px]">
              <StepCaption num={1} />
            </div>
          </motion.div>

          {/* Step 2: Centered at (31.5%, 48.8%), text below */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: STEPS[1].delay, ease: EASE_OUT_EXPO }}
            className="absolute left-[31.5%] top-[48.8%] -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <HandDrawnNumberCircle num={2} color={STEPS[1].ringColor} />
            <div className="absolute top-full mt-3.5 left-1/2 -translate-x-1/2 w-[210px]">
              <StepCaption num={2} />
            </div>
          </motion.div>

          {/* Puzzle piece floating below-left of Step 2 */}
          <PuzzlePieceDoodle className="w-20 h-20 sm:w-[92px] sm:h-[92px] absolute left-[19%] bottom-[2%]" />

          {/* Step 3: Centered at (50%, 63.1%), text ABOVE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: STEPS[2].delay, ease: EASE_OUT_EXPO }}
            className="absolute left-[50%] top-[63.1%] -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="absolute bottom-full mb-3.5 left-1/2 -translate-x-1/2 w-[215px]">
              <StepCaption num={3} />
            </div>
            <HandDrawnNumberCircle num={3} color={STEPS[2].ringColor} />
          </motion.div>

          {/* Step 4: Centered at (68%, 86.9%), text ABOVE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: STEPS[3].delay, ease: EASE_OUT_EXPO }}
            className="absolute left-[68%] top-[86.9%] -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="absolute bottom-full mb-3.5 left-1/2 -translate-x-1/2 w-[225px]">
              <StepCaption num={4} />
            </div>
            <HandDrawnNumberCircle num={4} color={STEPS[3].ringColor} />
          </motion.div>

          {/* Step 5: Centered at (77.5%, 39.3%), coral puff above-left, Grow text on right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: STEPS[4].delay, ease: EASE_OUT_EXPO }}
            className="absolute left-[77.5%] top-[39.3%] -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <CoralFlourishDoodle className="w-[92px] h-18 absolute -top-14 -left-14 pointer-events-none" />
            <HandDrawnNumberCircle num={5} color={STEPS[4].ringColor} />
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 w-[185px]">
              <StepCaption num={5} />
            </div>
          </motion.div>

          {/* Trophy Doodle below-right of Step 5 */}
          <TrophyDoodle className="w-20 h-20 sm:w-[92px] sm:h-[92px] absolute left-[86%] top-[57%]" />
        </div>

        {/* Mobile Responsive Vertical Roadmap (< md) */}
        <div className="md:hidden relative pl-4 space-y-7">
          {/* Vertical Dashed Guide Line */}
          <div
            aria-hidden="true"
            className="absolute left-[55px] top-6 bottom-6 border-l-2 border-dashed border-[#C5CAD3]"
          />

          {STEPS.map((step) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: step.delay * 0.5, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex items-center gap-4"
            >
              <HandDrawnNumberCircle num={step.num} color={step.ringColor} size={78} />
              <div className="flex-1 bg-white rounded-xl border border-neutral-100 px-4 py-3.5 shadow-[0_4px_14px_rgba(30,27,30,0.04)] [&_p]:!text-left">
                <StepCaption num={step.num} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
