import { useId } from 'react';
import { motion } from 'motion/react';
import type { ModalKind } from './LandingModals';

interface QualityCommitmentSectionProps {
  onOpenModal: (kind: ModalKind) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const COMMITMENT_BULLETS: {
  id: string;
  text: string;
  linkLabel?: string;
}[] = [
  { id: 'cert', text: 'Obtain Workunoo Certification' },
  { id: 'meet', text: 'Regularly meet your partner manager' },
  {
    id: 'train',
    text: 'Train your team by following ',
    linkLabel: 'training sessions',
  },
  { id: 'resources', text: 'Champion verified & fraud-safe hiring' },
  { id: 'support', text: 'Become the 1st level of support for your employers' },
  { id: 'promote', text: 'Promote Workunoo in your region' },
];

function BlueSwirlIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="w-6 h-6 text-[#0066FF] shrink-0 mt-0.5"
    >
      <circle cx="12" cy="12" r="9" fill="#EFF6FF" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M8.5 12.2L10.8 14.5L15.8 9.5"
        stroke="#00C2FF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function QualityCommitmentSection({
  onOpenModal,
}: QualityCommitmentSectionProps) {
  const qualityDotsMaskId = `quality-dots-${useId().replace(/:/g, '')}`;

  return (
    <section id="commitments" className="py-18 lg:py-26 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          {/* Left Column: Tilted Certificate of Partnership featuring Top-Center Workunoo Logo */}
          <div className="lg:col-span-6 flex justify-center py-8">
            <div className="relative w-full max-w-[520px] flex items-center justify-center">
              {/* Pastel Sky-Blue Tilted Backdrop Card */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9, rotate: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -34 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="absolute w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] rounded-[32px] bg-[#C8EBFC]"
              />

              {/* Top-Right Workunoo Gold Star + AI Spark Doodle */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                className="w-16 h-16 sm:w-20 sm:h-20 absolute -top-14 right-4 sm:right-6 z-20"
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={{ rotate: [0, 8, 0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.2 },
                  scale: { duration: 0.4, delay: 0.2 },
                  rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <path
                  d="M24 5L28.8 16.2L41 17.5L31.6 25.8L34.2 38L24 31.6L13.8 38L16.4 25.8L7 17.5L19.2 16.2L24 5Z"
                  fill="#FBBF24"
                  stroke="#081B33"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <circle cx="39" cy="9" r="3" fill="#00C2FF" />
              </motion.svg>

              {/* Middle-Left Workunoo Verified Trust Shield Doodle */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 44 46"
                fill="none"
                className="w-16 h-17 sm:w-18 sm:h-20 absolute -left-2 sm:-left-6 top-[54%] z-20"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.3 },
                  x: { duration: 0.4, delay: 0.3 },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <path
                  d="M22 5L37 10.5V22.5C37 32.5 30.5 39 22 42C13.5 39 7 32.5 7 22.5V10.5L22 5Z"
                  fill="#0066FF"
                  stroke="#081B33"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 23.5L20 28L29.5 17.5"
                  stroke="#00C2FF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>

              {/* Main Tilted Certificate Card */}
              <motion.div
                initial={{ opacity: 0, y: 18, rotate: -10 }}
                whileInView={{ opacity: 1, y: 0, rotate: -8 }}
                whileHover={{ rotate: -5, y: -3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="relative z-10 w-full max-w-[460px] bg-white rounded-xl border border-neutral-200 shadow-[0_20px_48px_rgba(30,27,30,0.12)] p-3.5 sm:p-5"
              >
                {/* Inner Subtle Certificate Frame */}
                <div className="relative rounded-lg border border-neutral-200 bg-gradient-to-b from-[#FAFAFC] to-white px-6 pt-18 pb-8 overflow-hidden">
                  {/* Top Center Hanging Tab with Official Workunoo Logo */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#08244B] text-white px-6 pt-2.5 pb-3 rounded-b-2xl shadow-sm flex flex-col items-center">
                    <div className="bg-white px-3.5 py-1.5 rounded-lg shadow-xs">
                      <img
                        src="/assets/aistudio/Workunoo_logo_with_tagline_removed_6e48ae4a.png"
                        alt="Workunoo"
                        className="h-8 sm:h-9 w-auto object-contain select-none"
                      />
                    </div>
                  </div>

                  {/* Certificate Title with Blue Underline & Sparkle Rays */}
                  <div className="text-center relative mt-3 mb-6">
                    <h3 className="font-display text-[28px] sm:text-[35px] font-bold text-[#181B20] inline-block relative">
                      <span className="relative inline-block">
                        Certificate
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 110 12"
                          fill="none"
                          className="absolute -bottom-0.5 left-0 w-full h-3 text-[#38BDF8]"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M2 8C34 3 76 3 108 7"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>{' '}
                      of partnership
                    </h3>

                    {/* Blue Sparkle Lines on Right of Title */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-8 h-8 text-[#38BDF8] inline-block -mt-4 ml-1"
                    >
                      <path
                        d="M5 10L16 7M6 16L19 16M8 22L16 25"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Certificate Body Copy */}
                  <div className="mb-7 px-2 text-xs sm:text-sm text-[#4B4D54] space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="shrink-0">Workunoo certifies that</span>
                      <span className="flex-1 border-b border-neutral-300 font-display text-lg sm:text-xl font-bold text-[#181B20] pl-1 leading-none">
                        Workunoo Partner
                      </span>
                    </div>
                    <p>
                      is a <strong className="font-bold text-[#081B33]">Certified Partner</strong> in
                      the Workunoo AI hiring network.
                    </p>
                  </div>

                  {/* Signature / Date Lines */}
                  <div className="grid grid-cols-2 gap-4 pt-2 pr-14 text-[11px] sm:text-xs text-[#5A5560]">
                    <div>
                      <div className="font-medium">Date issued</div>
                      <div className="mt-3.5 border-b border-neutral-300" />
                    </div>
                    <div>
                      <div className="font-medium">Partner Account Manager</div>
                      <div className="mt-3.5 border-b border-neutral-300" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Bottom-Right Deep Navy Workunoo Rosette Ribbon Seal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.06, rotate: 4 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.25, ease: EASE_OUT_EXPO }}
                className="absolute -bottom-10 right-0 sm:right-2 z-20 flex flex-col items-center select-none"
              >
                <svg viewBox="0 0 110 130" fill="none" className="w-32 h-36 sm:w-40 sm:h-44 drop-shadow-md" aria-hidden="true">
                  {/* Hanging Ribbons */}
                  <path d="M36 74L22 122L38 111L46 125L54 78Z" fill="#0A2E5C" />
                  <path d="M74 74L88 122L72 111L64 125L56 78Z" fill="#0A2E5C" />
                  {/* Scalloped Rosette Outer Edge */}
                  <path
                    d="M55 8L62 14L71 11L75 19L84 19L85 28L94 31L92 40L99 46L94 54L99 62L91 68L93 77L84 79L82 88L73 87L68 94L60 90L53 96L46 90L38 94L33 87L24 88L22 79L13 77L15 68L7 62L12 54L7 46L14 40L12 31L21 28L22 19L31 19L35 11L44 14L51 8Z"
                    fill="#08244B"
                  />
                  {/* Inner Dashed Ring */}
                  <circle
                    cx="53"
                    cy="52"
                    r="30"
                    stroke="#00C2FF"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {/* Laurel Arc */}
                  <path
                    d="M34 57C37 66 44 71 53 71C62 71 69 66 72 57"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Wordmark inside seal */}
                  <text
                    x="53"
                    y="52"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="Inter, sans-serif"
                    letterSpacing="-0.3"
                  >
                    workunoo
                  </text>
                </svg>
              </motion.div>

              {/* Handwritten "Functional certification" Annotation + Curved Arrow */}
              <div className="absolute -bottom-13 right-32 sm:right-40 z-20 flex items-start gap-1.5">
                <div className="font-display text-2xl sm:text-[30px] font-bold text-[#0066FF] leading-none text-center -rotate-6">
                  Functional
                  <br />
                  certification
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="w-9 h-7 text-[#0066FF] -mt-3"
                >
                  <path
                    d="M4 20C10 10 20 7 30 9M24 4L31 9L24 14"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Column: [ Your commitment ] / Our Quality & 6 Swirl Bullets */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 lg:pl-4 pt-8 lg:pt-0"
          >
            {/* [ Your commitment ] Kicker with Workunoo Electric Blue Brackets */}
            <div className="inline-flex items-center gap-2 mb-2 relative px-3.5 py-0.5">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#0066FF]"
              />
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#0066FF]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#0066FF]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#0066FF]"
              />
              <span className="font-display text-[28px] sm:text-[32px] font-bold text-[#0066FF]">
                Your commitment
              </span>
            </div>

            {/* "Our Quality" with Dotted Workunoo Cyan Underline */}
            <h2 className="font-display text-[clamp(3.25rem,5.6vw,4.85rem)] font-bold leading-[1.03] text-[#081B33] mb-5">
              Our{' '}
              <span className="relative inline-block px-1">
                Quality
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-3.5 text-[#00C2FF]"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <mask id={qualityDotsMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="14">
                      <motion.path
                        d="M0 7H180"
                        stroke="#FFFFFF"
                        strokeWidth="14"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT_EXPO }}
                      />
                    </mask>
                  </defs>
                  <path
                    d="M6 7H174"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="2 18"
                    mask={`url(#${qualityDotsMaskId})`}
                  />
                </svg>
              </span>
            </h2>

            <p className="text-[17px] sm:text-[19px] text-[#4B4D54] leading-relaxed mb-7 max-w-lg">
              As a Workunoo official partner, we will grow together if you:
            </p>

            <ul className="space-y-4 text-[17px] sm:text-[19px] text-[#2E2F34]">
              {COMMITMENT_BULLETS.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.1 + idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex items-start gap-3"
                >
                  <BlueSwirlIcon />
                  <span>
                    {item.text}
                    {item.linkLabel && (
                      <button
                        type="button"
                        onClick={() => onOpenModal('commitments')}
                        className="font-medium text-[#0066FF] underline underline-offset-4 hover:text-[#0052CC] transition-colors cursor-pointer"
                      >
                        {item.linkLabel}
                      </button>
                    )}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
