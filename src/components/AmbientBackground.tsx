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
  desktopOnly?: boolean;
}

// Lightweight floating editing icons — placed near outer edges so they stay lively without blocking text
const FLOATING_ICONS: FloatingIconItem[] = [
  {
    id: 'film-tr',
    Icon: Film,
    positionClass: 'top-[11%] right-1.5 sm:right-4 xl:right-8',
    sizeClass: 'w-8 h-8 sm:w-11 sm:h-11',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: 'rotate-12',
    motionClass: 'animate-float-slow',
    delay: '0s',
    variant: 'badge',
  },
  {
    id: 'scissors-tl',
    Icon: Scissors,
    positionClass: 'top-[21%] left-1.5 sm:left-4 xl:left-8',
    sizeClass: 'w-8 h-8 sm:w-11 sm:h-11',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: '-rotate-12',
    motionClass: 'animate-float-reverse',
    delay: '0.8s',
    variant: 'badge',
  },
  {
    id: 'play-mr',
    Icon: Play,
    positionClass: 'top-[38%] right-1.5 sm:right-4 xl:right-10',
    sizeClass: 'w-8 h-8 sm:w-10 sm:h-10',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: '-rotate-6',
    motionClass: 'animate-float-slower',
    delay: '1.2s',
    variant: 'outline',
  },
  {
    id: 'audio-ml',
    Icon: AudioLines,
    positionClass: 'top-[48%] left-1.5 sm:left-4 xl:left-10',
    sizeClass: 'w-8 h-8 sm:w-11 sm:h-11',
    iconSizeClass: 'w-4 h-4 sm:w-6 sm:h-6',
    rotateClass: 'rotate-6',
    motionClass: 'animate-float-slow',
    delay: '0.4s',
    variant: 'outline',
  },
  {
    id: 'clapper-br',
    Icon: Clapperboard,
    positionClass: 'top-[65%] right-1.5 sm:right-4 xl:right-8',
    sizeClass: 'w-8 h-8 sm:w-11 sm:h-11',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: '-rotate-12',
    motionClass: 'animate-float-reverse',
    delay: '1.6s',
    variant: 'badge',
  },
  {
    id: 'camera-bl',
    Icon: Camera,
    positionClass: 'top-[76%] left-1.5 sm:left-4 xl:left-8',
    sizeClass: 'w-8 h-8 sm:w-11 sm:h-11',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: 'rotate-12',
    motionClass: 'animate-float-slower',
    delay: '0.6s',
    variant: 'badge',
  },
  {
    id: 'music-lower-r',
    Icon: Music2,
    positionClass: 'bottom-[7%] right-2 sm:right-5 xl:right-10',
    sizeClass: 'w-8 h-8 sm:w-10 sm:h-10',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: 'rotate-12',
    motionClass: 'animate-float-slow',
    delay: '1.8s',
    variant: 'outline',
  },
  {
    id: 'wand-lower-l',
    Icon: Wand2,
    positionClass: 'bottom-[8%] left-2 sm:left-5 xl:left-10',
    sizeClass: 'w-8 h-8 sm:w-10 sm:h-10',
    iconSizeClass: 'w-4 h-4 sm:w-5 sm:h-5',
    rotateClass: '-rotate-12',
    motionClass: 'animate-float-reverse',
    delay: '0.3s',
    variant: 'outline',
  },
  {
    id: 'sliders-xl-l',
    Icon: SlidersHorizontal,
    positionClass: 'top-[32%] left-6 2xl:left-16',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-6',
    motionClass: 'animate-float-slow',
    delay: '2s',
    variant: 'outline',
    desktopOnly: true,
  },
  {
    id: 'video-xl-r',
    Icon: Video,
    positionClass: 'top-[52%] right-6 2xl:right-16',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: 'rotate-6',
    motionClass: 'animate-float-reverse',
    delay: '1.1s',
    variant: 'outline',
    desktopOnly: true,
  },
  {
    id: 'tv-xl-l',
    Icon: Tv,
    positionClass: 'top-[14%] left-8 2xl:left-20',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: 'rotate-6',
    motionClass: 'animate-float-slower',
    delay: '1.5s',
    variant: 'outline',
    desktopOnly: true,
  },
  {
    id: 'sparkles-xl-r',
    Icon: Sparkles,
    positionClass: 'bottom-[20%] right-8 2xl:right-20',
    sizeClass: 'w-10 h-10',
    iconSizeClass: 'w-5 h-5',
    rotateClass: '-rotate-6',
    motionClass: 'animate-float-slow',
    delay: '0.9s',
    variant: 'outline',
    desktopOnly: true,
  },
];

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Tactile dot grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-55 dark:opacity-70" />

      {/* GPU-friendly drifting radial glows (NO slow blur-3xl rasterization!) */}
      <div
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full animate-glow-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(131,215,234,0.3) 0%, rgba(131,215,234,0) 70%)',
        }}
      />
      <div
        className="absolute top-[28%] -left-28 w-[400px] h-[400px] rounded-full animate-glow-drift-alt"
        style={{
          background:
            'radial-gradient(circle, rgba(70,136,189,0.28) 0%, rgba(70,136,189,0) 72%)',
        }}
      />
      <div
        className="absolute -bottom-28 right-[14%] w-[440px] h-[440px] rounded-full animate-glow-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(131,215,234,0.24) 0%, rgba(48,75,142,0) 72%)',
        }}
      />

      {/* Subtle animated timeline rails along wide desktop edges */}
      <svg
        viewBox="0 0 100 480"
        fill="none"
        className="hidden xl:block absolute top-[18%] right-0 w-20 h-[380px] text-[#4688BD]/[0.16] dark:text-[#83D7EA]/[0.18]"
      >
        <path
          d="M76 10 V470"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <rect x="64" y="64" width="24" height="10" rx="5" fill="currentColor" />
        <rect x="52" y="138" width="36" height="10" rx="5" fill="currentColor" />
        <rect x="62" y="218" width="26" height="10" rx="5" fill="currentColor" />
        <rect x="48" y="302" width="40" height="10" rx="5" fill="currentColor" />
        <rect x="60" y="392" width="28" height="10" rx="5" fill="currentColor" />
      </svg>

      <svg
        viewBox="0 0 100 480"
        fill="none"
        className="hidden xl:block absolute top-[30%] left-0 w-20 h-[380px] text-[#304B8E]/[0.12] dark:text-[#4688BD]/[0.24]"
      >
        <path
          d="M24 10 V470"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 12"
        />
        <circle cx="24" cy="80" r="5" fill="currentColor" />
        <circle cx="24" cy="180" r="3.5" fill="currentColor" />
        <circle cx="24" cy="280" r="6" fill="currentColor" />
        <circle cx="24" cy="380" r="4" fill="currentColor" />
        <path
          d="M12 124 H36 M8 234 H40 M12 334 H36"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle floating video-editing icons — fast CSS transform animations */}
      {FLOATING_ICONS.map(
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
          desktopOnly,
        }) => (
          <div
            key={id}
            className={`absolute ${positionClass} ${
              desktopOnly ? 'hidden xl:block' : ''
            }`}
          >
            <div
              style={{ animationDelay: delay }}
              className={`${motionClass} ${rotateClass} ${sizeClass} rounded-xl sm:rounded-2xl flex items-center justify-center ${
                variant === 'badge'
                  ? 'bg-[#83D7EA]/14 border border-[#4688BD]/20 text-[#304B8E]/24 dark:bg-[#83D7EA]/[0.07] dark:border-[#83D7EA]/18 dark:text-[#83D7EA]/36 opacity-70 sm:opacity-100'
                  : 'text-[#4688BD]/20 dark:text-[#83D7EA]/24 opacity-65 sm:opacity-100'
              }`}
            >
              <Icon className={iconSizeClass} strokeWidth={1.75} />
            </div>
          </div>
        )
      )}
    </div>
  );
}
