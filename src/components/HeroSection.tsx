import { useState } from 'react';
import { motion } from 'motion/react';
import { Building2 } from 'lucide-react';
import { PARTNER_IMAGES } from '../data/partnerData';
import type { ModalKind } from './LandingModals';
import {
  BlueSquiggleArrow,
  PeopleChatDoodle,
  SoftwareHighlightBrush,
  WorkunooFeatureSticker,
  YellowCrownDoodle,
} from './OdooStickers';

interface HeroSectionProps {
  onOpenModal: (kind: ModalKind) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-9 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Headline, Copy, and Dual Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 lg:pr-4"
          >
            <h1 className="font-display text-[clamp(3.15rem,5.2vw,4.7rem)] font-bold leading-[1.03] text-[#081B33] text-balance mb-5">
              An amazing{' '}
              <span className="relative inline-block px-2">
                <SoftwareHighlightBrush className="absolute inset-x-0 top-[14%] bottom-[8%] w-full h-[78%]" />
                <span className="relative z-10">platform</span>
              </span>
              <br />
              deserves amazing
              <br />
              partners
            </h1>

            <p className="text-[18px] sm:text-[20px] leading-[1.52] text-[#475569] max-w-[530px] mb-7">
              <strong className="font-bold text-[#081B33]">
                As Workunoo&apos;s official partner,
              </strong>{' '}
              you will connect employers with verified talent through AI screening and smart
              matching, and watch hiring teams thrive.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onOpenModal('apply')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-[16px] font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[6px] shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                Let&apos;s connect
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onOpenModal('dashboard')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-[16px] font-semibold text-[#0066FF] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                Preview Dashboard
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Vertical Stadium/Pill Photo with Stickers & Doodles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 flex justify-center lg:justify-center"
          >
            <div className="relative w-[280px] sm:w-[340px] lg:w-[375px] h-[400px] sm:h-[470px] lg:h-[505px] my-4">
              {/* Top-left Cyan Squiggly Arrow Doodle */}
              <BlueSquiggleArrow className="absolute -top-9 -left-9 sm:-left-14 w-24 h-24 sm:w-28 sm:h-28 z-20" />

              {/* Top-right Workunoo 5-Star Trust Arc Doodle */}
              <YellowCrownDoodle className="absolute -top-8 -right-4 sm:-right-9 w-24 h-14 sm:w-28 sm:h-16 z-20" />

              {/* Vertical Pill / Stadium Image Frame */}
              <div className="relative w-full h-full rounded-[999px] overflow-hidden bg-[#EFF6FF] shadow-[0_14px_38px_rgba(8,27,51,0.1)] ring-1 ring-[#0066FF]/10">
                {!imgFailed ? (
                  <img
                    src={PARTNER_IMAGES.summit}
                    alt="Workunoo partner summit and ecosystem gathering"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFF6FF] via-white to-[#E0F2FE]">
                    <Building2 className="w-12 h-12 text-[#0066FF] mb-3" aria-hidden="true" />
                    <p className="font-ui font-semibold text-lg text-[#081B33]">
                      Workunoo Partner Community
                    </p>
                  </div>
                )}
              </div>

              {/* Upper-right Tilted "smart match" Sticker */}
              <WorkunooFeatureSticker
                label="smart match"
                variant="smart-match"
                tiltDeg={14}
                delay={0.4}
                className="absolute top-9 -right-4 sm:-right-10 z-20"
              />

              {/* Middle-left Tilted "verified hiring" Sticker */}
              <WorkunooFeatureSticker
                label="verified hiring"
                variant="verified-hiring"
                tiltDeg={-15}
                delay={0.55}
                className="absolute top-[52%] -left-5 sm:-left-11 z-20"
              />

              {/* Waving Workunoo Robot Mascot (bottom-left) */}
              <motion.img
                src="/assets/aistudio/robot_workunoo_f3dcd705.png"
                alt="Workunoo AI hiring robot mascot"
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.5 },
                  scale: { duration: 0.5, delay: 0.5 },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="w-26 sm:w-32 h-auto absolute -bottom-5 -left-4 sm:-left-9 z-20 drop-shadow-[0_12px_24px_rgba(0,102,255,0.22)] pointer-events-none select-none"
              />

              {/* Bottom-right Blue People + Speech Bubble Doodle */}
              <PeopleChatDoodle className="absolute -bottom-7 -right-4 sm:-right-8 w-24 h-24 sm:w-28 sm:h-28 z-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
