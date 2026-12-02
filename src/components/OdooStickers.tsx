import { motion } from 'motion/react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Official Workunoo logo with mascot emblem
 */
export function OdooLogoWordmark({ className = 'h-12 w-auto' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/Workunoo_logo_with_tagline_removed_6e48ae4a.png"
      alt="Workunoo"
      className={`object-contain select-none ${className}`}
    />
  );
}

/**
 * Workunoo cyan-blue luminous highlight sweep behind "platform"
 */
export function SoftwareHighlightBrush({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 230 56"
      fill="none"
      className={`pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M8 22C58 14 156 12 220 17C224 26 223 39 216 44C152 48 56 49 6 43C3 35 4 27 8 22Z"
        fill="#38BDF8"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.35 }}
        transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
        style={{ originX: 0 }}
      />
      <motion.path
        d="M12 43C72 39 156 39 214 43"
        stroke="#0066FF"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
      />
    </svg>
  );
}

/**
 * Electric blue AI Smart Match signal arrow pointing into the hero frame
 */
export function BlueSquiggleArrow({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.35, ease: EASE_OUT_EXPO }}
    >
      {/* AI signal node */}
      <circle cx="20" cy="14" r="6" fill="#00C2FF" stroke="#081B33" strokeWidth="2.4" />
      <circle cx="20" cy="14" r="2.2" fill="#FFFFFF" />
      {/* Smooth electric-blue wave path */}
      <motion.path
        d="M23 20C14 34 18 48 33 48C46 48 44 64 58 67C68 69 75 74 82 81"
        stroke="#0066FF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.35, ease: EASE_OUT_EXPO }}
      />
      <motion.path
        d="M71 81L84 83L81 70"
        stroke="#0066FF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, delay: 0.95, ease: EASE_OUT_EXPO }}
      />
    </motion.svg>
  );
}

/**
 * Workunoo 5-Star Trust Arc Doodle (echoing the mascot's signature 5 colorful stars)
 */
export function YellowCrownDoodle({ className = '' }: { className?: string }) {
  const stars = [
    { cx: 12, cy: 30, fill: '#FF4D2E', scale: 0.82 },
    { cx: 28, cy: 19, fill: '#FB923C', scale: 0.92 },
    { cx: 46, cy: 14, fill: '#FBBF24', scale: 1.05 },
    { cx: 64, cy: 20, fill: '#A3E635', scale: 0.92 },
    { cx: 78, cy: 31, fill: '#22C55E', scale: 0.82 },
  ];

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 90 48"
      fill="none"
      className={className}
      initial={{ opacity: 0, y: 8, rotate: 4 }}
      animate={{ opacity: 1, y: 0, rotate: 8 }}
      transition={{ duration: 0.5, delay: 0.45, ease: EASE_OUT_EXPO }}
    >
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {stars.map((star, idx) => (
          <g
            key={idx}
            transform={`translate(${star.cx}, ${star.cy}) scale(${star.scale})`}
          >
            <path
              d="M0 -8.5L2.4 -3.1L8.2 -2.4L3.9 1.6L5 7.4L0 4.5L-5 7.4L-3.9 1.6L-8.2 -2.4L-2.4 -3.1Z"
              fill={star.fill}
              stroke="#081B33"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </motion.g>
    </motion.svg>
  );
}

/**
 * Hand-sketched Workunoo website feature sticker ("smart match" / "verified hiring")
 */
export function WorkunooFeatureSticker({
  label,
  variant,
  className = '',
  tiltDeg = 0,
  delay = 0.45,
}: {
  label: string;
  variant: 'smart-match' | 'verified-hiring';
  className?: string;
  tiltDeg?: number;
  delay?: number;
}) {
  const circleFill = variant === 'smart-match' ? '#FBBF24' : '#00C2FF';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82, rotate: tiltDeg - 4 }}
      animate={{ opacity: 1, scale: 1, rotate: tiltDeg }}
      whileHover={{ scale: 1.06, rotate: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT_EXPO }}
      className={`select-none inline-flex items-center gap-2.5 bg-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-full border-[2.2px] border-[#081B33] shadow-[0_10px_26px_rgba(0,102,255,0.16)] ${className}`}
    >
      <span
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-[2px] border-[#081B33] shrink-0"
        style={{ backgroundColor: circleFill }}
      >
        {variant === 'smart-match' ? (
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
            <path
              d="M8 2L9.5 6.5L14 8L9.5 9.5L8 14L6.5 9.5L2 8L6.5 6.5L8 2Z"
              fill="#081B33"
              stroke="#081B33"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
            <path
              d="M3.5 8.5L6.5 11.5L12.5 5"
              stroke="#081B33"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="font-display text-[28px] sm:text-[33px] font-bold leading-none text-[#081B33] pr-1">
        {label}
      </span>
    </motion.div>
  );
}

/**
 * Workunoo Verified Trust Shield + AI Match Card Doodle (bottom-right)
 */
export function PeopleChatDoodle({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.55, ease: EASE_OUT_EXPO }}
    >
      {/* Floating AI Match Card */}
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect
          x="30"
          y="16"
          width="54"
          height="36"
          rx="10"
          fill="#FFFFFF"
          stroke="#081B33"
          strokeWidth="2.5"
        />
        <rect x="38" y="26" width="24" height="5" rx="2.5" fill="#0066FF" />
        <rect x="38" y="36" width="36" height="4.5" rx="2.25" fill="#93C5FD" />
        <circle cx="72" cy="28.5" r="5" fill="#00C2FF" />
      </motion.g>

      {/* Verified Shield Emblem */}
      <path
        d="M28 43L44 49V63C44 74 37 82 28 86C19 82 12 74 12 63V49L28 43Z"
        fill="#0066FF"
        stroke="#081B33"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M21 64L26 69L36 58"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
