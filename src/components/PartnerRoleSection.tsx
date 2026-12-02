import { motion } from 'motion/react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface OrbitRoleNode {
  id: string;
  label: string;
  description: string;
  positionClass: string;
  surfaceClass: string;
  floatDelay: number;
}

const ORBIT_NODES: OrbitRoleNode[] = [
  {
    id: 'analysis',
    label: 'SMART MATCH',
    description: 'Configure plain-English candidate search and explainable AI shortlisting.',
    positionClass: 'top-[4%] left-[14%] sm:left-[12%]',
    surfaceClass: 'bg-white border border-neutral-200 text-[#081B33]',
    floatDelay: 0,
  },
  {
    id: 'configuration',
    label: 'AI SCREENING',
    description: 'Automate initial screening interviews and compare candidate readiness at scale.',
    positionClass: 'top-[1%] right-[4%] sm:right-[6%]',
    surfaceClass: 'bg-[#E9ECEF] border border-transparent text-[#081B33]',
    floatDelay: 0.6,
  },
  {
    id: 'training',
    label: 'VERIFIED PROFILES',
    description: 'Enable identity checks, trust badges, and two-way moderated workplace reviews.',
    positionClass: 'top-[20%] left-1/2 -translate-x-1/2',
    surfaceClass: 'bg-[#F8F9FA] border border-neutral-200 text-[#081B33]',
    floatDelay: 1.1,
  },
  {
    id: 'customization',
    label: 'ASSESSMENTS',
    description: 'Roll out proctored role tests, coding challenges, and skill benchmarks.',
    positionClass: 'top-[42%] left-[2%] sm:left-[4%]',
    surfaceClass: 'bg-[#E5E7EB] border border-transparent text-[#081B33]',
    floatDelay: 1.6,
  },
  {
    id: 'deployment',
    label: 'ONBOARDING',
    description: 'Launch company showcase pages, ATS workflows, and fraud-safe hiring pipelines.',
    positionClass: 'top-[44%] right-[2%] sm:right-[3%]',
    surfaceClass: 'bg-[#F8F9FA] border border-neutral-200 text-[#081B33]',
    floatDelay: 2.0,
  },
  {
    id: 'development',
    label: 'CAREER & ATS',
    description: 'Integrate ATS score checkers, AI interview prep, and Job Radar talent feeds.',
    positionClass: 'bottom-[5%] left-[10%] sm:left-[12%]',
    surfaceClass: 'bg-white border border-neutral-200 text-[#081B33]',
    floatDelay: 2.5,
  },
];

function SwirlBulletIcon() {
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

export default function PartnerRoleSection() {
  return (
    <section id="role" className="py-18 lg:py-26 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Your role kicker, Make businesses thrive, copy, and Exclusive opportunities box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            {/* "• Your role • • • •" + rising electric blue growth arrows */}
            <div className="flex items-center gap-3 mb-3">
              <div className="inline-flex items-center gap-2 font-display text-[28px] sm:text-[32px] font-bold text-[#0066FF]">
                <span aria-hidden="true" className="text-xl">•</span>
                <span>Your role</span>
                <span aria-hidden="true" className="tracking-[0.25em] text-xl">••••</span>
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 64 42"
                fill="none"
                className="w-[92px] h-15 text-[#00C2FF] -mt-2"
              >
                <motion.path
                  d="M4 32L14 16L24 21L37 6"
                  stroke="#0066FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT_EXPO }}
                />
                <motion.path
                  d="M27 7L38 5L38 16"
                  stroke="#0066FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.55, ease: EASE_OUT_EXPO }}
                />
                <motion.path
                  d="M24 38L34 29L43 32L56 21"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT_EXPO }}
                />
                <motion.path
                  d="M48 21L57 20L56 29"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.7, ease: EASE_OUT_EXPO }}
                />
              </svg>
            </div>

            {/* "Make businesses thrive" with Workunoo cyan brush underline */}
            <h2 className="font-display text-[clamp(3.15rem,5.5vw,4.65rem)] font-bold leading-[1.04] text-[#081B33] mb-6">
              Make{' '}
              <span className="relative inline-block px-1">
                businesses
                <svg
                  aria-hidden="true"
                  viewBox="0 0 230 18"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-4 text-[#00C2FF]"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M4 11C64 5 162 5 226 10"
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
              thrive
            </h2>

            {/* Copy tailored to workunoo.com */}
            <p className="text-[17px] sm:text-[19px] text-[#4B4D54] leading-relaxed mb-9 max-w-lg">
              Help employers hire faster and safer with Workunoo by setting up plain-English Smart
              Match, AI screening interviews, and verified talent assessments.
            </p>

            {/* Exclusive opportunities dashed box with yellow crown doodle */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="relative rounded-xl border border-dashed border-neutral-300 bg-white p-7"
            >
              {/* Workunoo Star-Shield badge sticker on top-right corner */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 56 52"
                fill="none"
                className="w-18 h-17 absolute -top-8 right-3"
                animate={{ rotate: [6, 12, 6, 3, 6] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M28 6L45 12.5V25C45 35.5 37.8 42.8 28 46.5C18.2 42.8 11 35.5 11 25V12.5L28 6Z"
                  fill="#0066FF"
                  stroke="#081B33"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M28 16L30.8 22L37.4 22.8L32.5 27.3L33.8 33.8L28 30.6L22.2 33.8L23.5 27.3L18.6 22.8L25.2 22Z"
                  fill="#FBBF24"
                  stroke="#081B33"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </motion.svg>

              <h3 className="font-ui text-lg sm:text-xl font-bold text-[#081B33] mb-4">
                Exclusive opportunities
              </h3>

              <ul className="space-y-4 text-base sm:text-[17px] text-[#4B4D54]">
                <li className="flex items-start gap-3">
                  <SwirlBulletIcon />
                  <span>
                    Workunoo will <strong className="font-bold text-[#081B33]">not take %</strong> from
                    partner recruiting &amp; advisory services
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <SwirlBulletIcon />
                  <span>
                    Partners are free to set their{' '}
                    <strong className="font-bold text-[#081B33]">services fees</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <SwirlBulletIcon />
                  <span>Your main source of revenue</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Concentric Orbit Diagram (No Hosting) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
              {/* Outer Solid Ring */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="absolute inset-[8%] rounded-full border border-[#DBEAFE]"
              />

              {/* Inner Dashed Ring (gently rotating) */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                animate={{ rotate: 360 }}
                transition={{
                  opacity: { duration: 0.6, ease: EASE_OUT_EXPO },
                  scale: { duration: 0.6, ease: EASE_OUT_EXPO },
                  rotate: { duration: 75, repeat: Infinity, ease: 'linear' },
                }}
                className="absolute inset-[22%] rounded-full border border-dashed border-[#93C5FD]"
              />

              {/* Orbiting Workunoo Blue & Cyan Nodes */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[8%] rounded-full pointer-events-none"
              >
                <span className="absolute -top-2 left-[38%] w-3.5 h-3.5 rounded-full bg-[#0066FF]" />
                <span className="absolute top-[22%] right-[5%] w-3 h-3 rounded-full bg-[#00C2FF]" />
                <span className="absolute bottom-[14%] right-[12%] w-3.5 h-3.5 rounded-full bg-[#0066FF]" />
                <span className="absolute top-[52%] -left-2 w-3 h-3 rounded-full bg-[#00C2FF]" />
              </motion.div>

              {/* Center "You" Electric Blue Circle + Verified Partner Emblem */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT_EXPO }}
                className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#0066FF] to-[#0099FF] shadow-[0_14px_30px_rgba(0,102,255,0.3)] flex items-center justify-center"
              >
                {/* Overlapping Workunoo Verified Shield on Left Edge */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 38"
                  fill="none"
                  className="w-15 h-15 absolute -left-8 top-1/2 -translate-y-1/2"
                >
                  <path
                    d="M18 4L31 9V19C31 27 25.5 32.5 18 35C10.5 32.5 5 27 5 19V9L18 4Z"
                    fill="#00C2FF"
                    stroke="#081B33"
                    strokeWidth="2.3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.5 19.5L16.2 23.2L24 15"
                    stroke="#081B33"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span className="font-display text-4xl sm:text-5xl font-bold text-white pl-2 select-none">
                  You
                </span>
              </motion.div>

              {/* 6 Orbit Capability Nodes (Hosting Removed) */}
              {ORBIT_NODES.map((node, index) => (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.15 + index * 0.07,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`absolute z-20 ${node.positionClass}`}
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 4.5,
                      delay: node.floatDelay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.06 }}
                    className={`relative px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wider shadow-[0_6px_18px_rgba(30,27,30,0.06)] transition-colors whitespace-nowrap select-none ${node.surfaceClass}`}
                  >
                      {/* Workunoo AI Sparkle Search Lens Doodle on SMART MATCH */}
                      {node.id === 'analysis' && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 44 44"
                          fill="none"
                          className="w-15 h-15 absolute -left-9 -top-4.5 pointer-events-none"
                        >
                          <circle
                            cx="18"
                            cy="18"
                            r="10.5"
                            fill="#0066FF"
                            stroke="#081B33"
                            strokeWidth="2.2"
                          />
                          <path
                            d="M18 11.5L19.6 15.9L24 17.5L19.6 19.1L18 23.5L16.4 19.1L12 17.5L16.4 15.9Z"
                            fill="#FBBF24"
                          />
                          <path
                            d="M26 26L35 35"
                            stroke="#081B33"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}

                      <span
                        className={
                          node.id === 'analysis'
                            ? 'pl-3.5'
                            : node.id === 'deployment'
                              ? 'pr-2.5'
                              : ''
                        }
                      >
                        {node.label}
                      </span>

                      {/* Cyan Verified Launch Badge Doodle on ONBOARDING */}
                      {node.id === 'deployment' && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 44 44"
                          fill="none"
                          className="w-14 h-14 absolute -right-8 top-1/2 -translate-y-1/4 pointer-events-none"
                        >
                          <circle
                            cx="22"
                            cy="22"
                            r="13"
                            fill="#00C2FF"
                            stroke="#081B33"
                            strokeWidth="2.2"
                          />
                          <path
                            d="M15.5 22.5L20 27L29 17.5"
                            stroke="#081B33"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
