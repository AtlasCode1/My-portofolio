import {
  AudioLines,
  Camera,
  Clapperboard,
  Film,
  Music2,
  Play,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Tv,
  Video,
  Wand2,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

interface FloatingIconItem {
  id: string;
  Icon: typeof Film;
  positionClass: string;
  sizeClass: string;
  iconSizeClass: string;
  rotateClass: string;
  motionClass: string;
  delay: string;
  variant: 'badge' | 'outline';
  hideOnMobile?: boolean;
}

const FLOATING_ICONS: FloatingIconItem[] = [
  {
    id: 'film-tr',
    Icon: Film,
    positionClass: 'top-[9%] right-[3%]',
    sizeClass: 'w-14 h-14',
    iconSizeClass: 'w-6 h-6',
    rotateClass: 'rotate-12',
    motionClass: 'animate-float-slow',
    delay: '0s',
    variant: 'badge',
  },
  {
    id: 'scissors-tl',
    Icon: Scissors,
    positionClass: 'top-[16%] left-[3%]',
    sizeClass: 'w-12 h-12',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-12',
    motionClass: 'animate-float-reverse',
    delay: '0.8s',
    variant: 'badge',
  },
  {
    id: 'play-mr',
    Icon: Play,
    positionClass: 'top-[33%] right-[1.5%]',
    sizeClass: 'w-12 h-12',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-6',
    motionClass: 'animate-float-slower',
    delay: '1.2s',
    variant: 'outline',
    hideOnMobile: true,
  },
  {
    id: 'audio-ml',
    Icon: AudioLines,
    positionClass: 'top-[40%] left-[2%]',
    sizeClass: 'w-14 h-14',
    iconSizeClass: 'w-7 h-7',
    rotateClass: 'rotate-6',
    motionClass: 'animate-float-slow',
    delay: '0.4s',
    variant: 'outline',
    hideOnMobile: true,
  },
  {
    id: 'clapper-br',
    Icon: Clapperboard,
    positionClass: 'top-[58%] right-[2.5%]',
    sizeClass: 'w-14 h-14',
    iconSizeClass: 'w-6 h-6',
    rotateClass: '-rotate-12',
    motionClass: 'animate-float-reverse',
    delay: '1.6s',
    variant: 'badge',
  },
  {
    id: 'camera-bl',
    Icon: Camera,
    positionClass: 'top-[66%] left-[2.5%]',
    sizeClass: 'w-12 h-12',
    iconSizeClass: 'w-5 h-5',
    rotateClass: 'rotate-12',
    motionClass: 'animate-float-slower',
    delay: '0.6s',
    variant: 'badge',
    hideOnMobile: true,
  },
  {
    id: 'sliders-mid-l',
    Icon: SlidersHorizontal,
    positionClass: 'top-[26%] left-[12%]',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-6',
    motionClass: 'animate-float-slow',
    delay: '2s',
    variant: 'outline',
    hideOnMobile: true,
  },
  {
    id: 'video-mid-r',
    Icon: Video,
    positionClass: 'top-[49%] right-[11%]',
    sizeClass: 'w-11 h-11',
    iconSizeClass: 'w-5 h-5',
    rotateClass: 'rotate-6',
    motionClass: 'animate-float-reverse',
    delay: '1.1s',
    variant: 'outline',
    hideOnMobile: true,
  },
  {
    id: 'music-lower-r',
    Icon: Music2,
    positionClass: 'top-[80%] right-[3.5%]',
    sizeClass: 'w-12 h-12',
    iconSizeClass: 'w-5 h-5',
    rotateClass: 'rotate-12',
    motionClass: 'animate-float-slow',
    delay: '1.8s',
    variant: 'badge',
  },
  {
    id: 'wand-lower-l',
    Icon: Wand2,
    positionClass: 'top-[84%] left-[4%]',
    sizeClass: 'w-12 h-12',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-12',
    motionClass: 'animate-float-reverse',
    delay: '0.3s',
    variant: 'badge',
  },
  {
    id: 'tv-top-center',
    Icon: Tv,
    positionClass: 'top-[7%] left-[24%]',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: 'rotate-6',
    motionClass: 'animate-float-slower',
    delay: '1.5s',
    variant: 'outline',
    hideOnMobile: true,
  },
  {
    id: 'sparkles-bottom-center',
    Icon: Sparkles,
    positionClass: 'top-[74%] left-[19%]',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-6',
    motionClass: 'animate-float-slow',
    delay: '0.9s',
    variant: 'outline',
    hideOnMobile: true,
  },
];

export function AmbientBackground() {
  const { scrollY } = useScroll();
  const parallaxSlow = useTransform(scrollY, [0, 2400], [0, -110]);
  const parallaxFast = useTransform(scrollY, [0, 2400], [0, -180]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle tactile dot grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-55 dark:opacity-70" />

      {/* Soft drifting palette washes */}
      <div
        className="absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full bg-[#83D7EA]/30 dark:bg-[#4688BD]/26 blur-3xl animate-glow-drift"
      />
      <div
        className="absolute top-[28%] -left-32 w-[440px] h-[440px] rounded-full bg-[#4688BD]/16 dark:bg-[#83D7EA]/14 blur-3xl animate-glow-drift-alt"
      />
      <div
        className="absolute bottom-[-120px] right-[18%] w-[500px] h-[500px] rounded-full bg-[#83D7EA]/24 dark:bg-[#304B8E]/40 blur-3xl animate-glow-drift"
      />

      {/* Subtle animated timeline / waveform accents along edges */}
      <motion.svg
        style={{ y: parallaxSlow }}
        viewBox="0 0 120 520"
        fill="none"
        className="hidden xl:block absolute top-[18%] right-0 w-24 h-[420px] text-[#4688BD]/[0.16] dark:text-[#83D7EA]/[0.18]"
      >
        <path
          d="M90 10 V510"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <rect x="78" y="64" width="24" height="10" rx="5" fill="currentColor" />
        <rect x="64" y="138" width="38" height="10" rx="5" fill="currentColor" />
        <rect x="74" y="218" width="28" height="10" rx="5" fill="currentColor" />
        <rect x="58" y="302" width="44" height="10" rx="5" fill="currentColor" />
        <rect x="72" y="392" width="30" height="10" rx="5" fill="currentColor" />
      </motion.svg>

      <motion.svg
        style={{ y: parallaxFast }}
        viewBox="0 0 120 520"
        fill="none"
        className="hidden xl:block absolute top-[32%] left-0 w-24 h-[420px] text-[#304B8E]/[0.12] dark:text-[#4688BD]/[0.24]"
      >
        <path
          d="M30 10 V510"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 12"
        />
        <circle cx="30" cy="80" r="5" fill="currentColor" />
        <circle cx="30" cy="180" r="3.5" fill="currentColor" />
        <circle cx="30" cy="280" r="6" fill="currentColor" />
        <circle cx="30" cy="380" r="4" fill="currentColor" />
        <path
          d="M18 124 H42 M14 234 H46 M18 334 H42"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Subtle floating video-editing icons with gentle parallax */}
      <motion.div style={{ y: parallaxSlow }} className="absolute inset-0">
        {FLOATING_ICONS.slice(0, 6).map(
          ({
            id,
            Icon,
            positionClass,
            sizeClass,
            iconSizeClass,
            rotateClass,
            motionClass,
            delay,
            variant,
            hideOnMobile,
          }) => (
            <div
              key={id}
              className={`absolute ${positionClass} ${
                hideOnMobile ? 'hidden md:block' : ''
              }`}
            >
              <div
                style={{ animationDelay: delay }}
                className={`${motionClass} ${rotateClass} ${sizeClass} rounded-2xl flex items-center justify-center ${
                  variant === 'badge'
                    ? 'bg-[#83D7EA]/18 border border-[#4688BD]/22 text-[#304B8E]/28 dark:bg-[#83D7EA]/[0.08] dark:border-[#83D7EA]/20 dark:text-[#83D7EA]/40 shadow-[0_10px_28px_-14px_rgba(48,75,142,0.22)] dark:shadow-[0_10px_30px_-14px_rgba(131,215,234,0.22)]'
                    : 'text-[#4688BD]/24 dark:text-[#83D7EA]/25'
                }`}
              >
                <Icon className={iconSizeClass} strokeWidth={1.75} />
              </div>
            </div>
          )
        )}
      </motion.div>

      <motion.div style={{ y: parallaxFast }} className="absolute inset-0">
        {FLOATING_ICONS.slice(6).map(
          ({
            id,
            Icon,
            positionClass,
            sizeClass,
            iconSizeClass,
            rotateClass,
            motionClass,
            delay,
            variant,
            hideOnMobile,
          }) => (
            <div
              key={id}
              className={`absolute ${positionClass} ${
                hideOnMobile ? 'hidden md:block' : ''
              }`}
            >
              <div
                style={{ animationDelay: delay }}
                className={`${motionClass} ${rotateClass} ${sizeClass} rounded-2xl flex items-center justify-center ${
                  variant === 'badge'
                    ? 'bg-[#304B8E]/[0.07] border border-[#304B8E]/15 text-[#4688BD]/30 dark:bg-[#4688BD]/12 dark:border-[#83D7EA]/18 dark:text-[#83D7EA]/36 shadow-[0_10px_28px_-16px_rgba(48,75,142,0.22)]'
                    : 'text-[#304B8E]/18 dark:text-[#4688BD]/30'
                }`}
              >
                <Icon className={iconSizeClass} strokeWidth={1.75} />
              </div>
            </div>
          )
        )}
      </motion.div>
    </div>
  );
}
