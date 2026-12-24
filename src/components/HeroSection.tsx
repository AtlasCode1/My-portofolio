import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpLeft,
  AudioLines,
  Clapperboard,
  Film,
  MessageCircle,
  Play,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-18 lg:pt-20 lg:pb-24 border-b border-[#304B8E]/12 dark:border-[#83D7EA]/12"
    >
      {/* Lightweight static architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(131,215,234,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(131,215,234,0.22) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Right Column in RTL: Bold Headline, Exact Pitch & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_TIMELINE }}
              className="font-display font-bold text-[#304B8E] dark:text-[#F0EFE0] text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.16] tracking-tight text-balance max-w-xl"
            >
              أنا عملت قناة جابت أكتر من{' '}
              <span
                dir="ltr"
                className="inline-block text-[#4688BD] dark:text-[#83D7EA] tabular-nums"
              >
                100,000
              </span>{' '}
              مشاهدة.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_TIMELINE }}
              className="mt-5 text-base sm:text-xl text-[#304B8E]/85 dark:text-[#F0EFE0]/80 leading-relaxed max-w-[46ch] whitespace-pre-line"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: EASE_TIMELINE }}
              className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#304B8E] text-[#F0EFE0] hover:bg-[#4688BD] dark:bg-[#83D7EA] dark:text-[#0B1226] dark:hover:bg-[#F0EFE0] font-bold text-sm sm:text-base transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] shadow-sm whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>شوف شغلي</span>
                <ArrowDownLeft className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#83D7EA] text-[#304B8E] hover:bg-[#83D7EA]/88 dark:bg-[#121D3A] dark:text-[#F0EFE0] dark:border dark:border-[#83D7EA]/35 dark:hover:border-[#83D7EA] dark:hover:bg-[#19284F] font-semibold text-sm sm:text-base transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] shadow-sm whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#304B8E] dark:text-[#83D7EA]" />
                <span>كلمني دلوقتي</span>
                <ArrowUpLeft className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Left Column in RTL: Personal Brand Card — Zero Overlapping Icons on Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_TIMELINE }}
            className="lg:col-span-6 flex"
          >
            <div className="group relative w-full min-h-[360px] sm:min-h-[460px] rounded-3xl bg-[#304B8E] dark:bg-gradient-to-br dark:from-[#16254C] dark:via-[#121D3A] dark:to-[#0E1833] text-[#F0EFE0] px-6 py-10 sm:p-14 border border-[#304B8E] dark:border-[#83D7EA]/25 shadow-[0_20px_50px_-24px_rgba(48,75,142,0.45)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col items-center justify-center text-center gap-6">
              {/* Fast GPU radial glow (same lush aura, zero blur lag) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-glow-drift"
                style={{
                  background:
                    'radial-gradient(300px circle at 50% 42%, rgba(131,215,234,0.26), transparent 72%)',
                }}
              />

              {/* Soft diagonal sheen sweep on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-[#83D7EA]/12 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
              />

              {/* Corner floating icons strictly on sm+ where card padding guarantees zero overlap */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute top-6 right-6 w-10 h-10 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/28 text-[#83D7EA]/80 items-center justify-center animate-float-slow"
              >
                <Film className="w-5 h-5" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute top-6 left-6 w-10 h-10 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/28 text-[#83D7EA]/80 items-center justify-center animate-float-reverse"
              >
                <Scissors className="w-5 h-5" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute bottom-6 right-6 w-10 h-10 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/28 text-[#83D7EA]/80 items-center justify-center animate-float-slower"
              >
                <Clapperboard className="w-5 h-5" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute bottom-6 left-6 w-10 h-10 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/28 text-[#83D7EA]/80 items-center justify-center animate-float-slow"
              >
                <Sparkles className="w-5 h-5" />
              </div>

              <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-1.5 bg-[#83D7EA]/30 border-2 border-[#83D7EA]/75 shrink-0 shadow-[0_10px_32px_-10px_rgba(131,215,234,0.35)]">
                {!avatarError ? (
                  <img
                    src={PROFILE.avatarPath}
                    alt="صورة يوسف"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full rounded-full object-cover bg-[#F0EFE0]"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-[#F0EFE0] text-[#304B8E] flex items-center justify-center font-display font-bold text-4xl sm:text-5xl">
                    {PROFILE.monogram}
                  </div>
                )}
              </div>

              <div className="relative flex items-baseline justify-center gap-3">
                <h2 className="font-logo font-bold text-4xl sm:text-6xl bg-gradient-to-l from-[#F0EFE0] via-[#83D7EA] to-[#F0EFE0] bg-clip-text text-transparent leading-[1.18] pb-1">
                  {PROFILE.name}
                </h2>
                <span
                  dir="ltr"
                  className="text-base sm:text-xl font-medium text-[#83D7EA] font-mono"
                >
                  {PROFILE.englishName}
                </span>
              </div>

              <p className="relative font-display font-semibold text-lg sm:text-2xl text-[#83D7EA] leading-relaxed max-w-md text-balance">
                ابعتلي الفيديو خام… وخُده جاهز يخطف العين من أول ثانية.
              </p>

              {/* Clean animated in-flow icon row on mobile (zero overlap + full vibe!) */}
              <div
                aria-hidden="true"
                className="flex sm:hidden items-center justify-center gap-3 pt-1"
              >
                {[
                  { Icon: Film, cls: 'animate-float-slow' },
                  { Icon: Scissors, cls: 'animate-float-reverse' },
                  { Icon: Clapperboard, cls: 'animate-float-slower' },
                  { Icon: AudioLines, cls: 'animate-float-slow' },
                ].map(({ Icon, cls }, i) => (
                  <span
                    key={i}
                    style={{ animationDelay: `${i * 0.35}s` }}
                    className={`${cls} w-9 h-9 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/28 text-[#83D7EA] flex items-center justify-center`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
