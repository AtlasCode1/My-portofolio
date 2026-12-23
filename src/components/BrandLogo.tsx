interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const iconBox = size === 'md' ? 'w-11 h-11' : 'w-10 h-10';
  const textSize = size === 'md' ? 'text-[2.1rem]' : 'text-[1.85rem]';

  return (
    <span className="inline-flex items-center gap-2.5 group select-none">
      {/* Custom Geometric Cinema-Play Mark with Glow & Gradient Stroke */}
      <span
        className={`relative inline-flex items-center justify-center ${iconBox} shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
      >
        {/* Subtle ambient aura */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-[#83D7EA]/25 dark:bg-[#83D7EA]/30 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        />
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-[0_4px_12px_rgba(70,136,189,0.3)] dark:drop-shadow-[0_0_14px_rgba(131,215,234,0.45)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="yousef-mark-grad"
              x1="4"
              y1="4"
              x2="40"
              y2="40"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#83D7EA" />
              <stop offset="55%" stopColor="#4688BD" />
              <stop offset="100%" stopColor="#304B8E" />
            </linearGradient>
            <linearGradient
              id="yousef-stroke-grad"
              x1="0"
              y1="0"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F0EFE0" />
              <stop offset="45%" stopColor="#83D7EA" />
              <stop offset="100%" stopColor="#4688BD" />
            </linearGradient>
          </defs>

          {/* Rounded diamond-frame cinema badge */}
          <rect
            x="3"
            y="3"
            width="38"
            height="38"
            rx="12"
            fill="url(#yousef-mark-grad)"
            className="opacity-95"
          />
          <rect
            x="3"
            y="3"
            width="38"
            height="38"
            rx="12"
            stroke="url(#yousef-stroke-grad)"
            strokeWidth="1.6"
          />

          {/* Subtle diagonal timeline cut accents */}
          <path
            d="M11 10H15M29 34H33"
            stroke="#F0EFE0"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Stylized Play / Edit Cut Emblem */}
          <path
            d="M17.5 14.5C17.5 13.3 18.8 12.6 19.8 13.2L30.2 19.9C31.1 20.5 31.1 21.8 30.2 22.4L19.8 29.1C18.8 29.7 17.5 29 17.5 27.8V14.5Z"
            fill="#F0EFE0"
            stroke="#0B1226"
            strokeOpacity="0.18"
            strokeWidth="0.8"
          />
          <path
            d="M14.5 15.5L14.5 27.5"
            stroke="#83D7EA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Signature Arabic Calligraphic Wordmark with Stroke & Glow */}
      <span className="relative inline-flex flex-col leading-none">
        <span
          className={`brand-wordmark font-logo font-bold ${textSize} leading-[1.08] tracking-normal pb-0.5`}
        >
          يوسف
        </span>
        <span
          aria-hidden="true"
          className="h-[2px] w-full rounded-full bg-gradient-to-l from-[#83D7EA] via-[#4688BD] to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 -mt-0.5"
        />
      </span>
    </span>
  );
}
