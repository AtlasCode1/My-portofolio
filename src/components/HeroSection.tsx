import { useRef, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpLeft,
  Clapperboard,
  Film,
  MessageCircle,
  Play,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROFILE } from '../data/portfolio';

const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [avatarError, setAvatarError] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-20 lg:pb-24 border-b border-[#304B8E]/12 dark:border-[#83D7EA]/12"
    >
      {/* Subtle architectural background grid with gentle scroll parallax */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12] dark:opacity-[0.14]"
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(to right, rgba(131,215,234,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(131,215,234,0.22) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Right Column in RTL: Bold Headline, Exact Pitch & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_TIMELINE }}
              className="font-display font-bold text-[#304B8E] dark:text-[#F0EFE0] text-[clamp(2.45rem,4.6vw,4rem)] leading-[1.14] tracking-tight text-balance max-w-xl"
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
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_TIMELINE }}
              className="mt-6 text-lg sm:text-xl text-[#304B8E]/85 dark:text-[#F0EFE0]/80 leading-relaxed max-w-[46ch] whitespace-pre-line"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE_TIMELINE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#304B8E] text-[#F0EFE0] hover:bg-[#4688BD] dark:bg-[#83D7EA] dark:text-[#0B1226] dark:hover:bg-[#F0EFE0] font-bold text-base transition-colors shadow-sm hover:shadow-[0_12px_28px_-10px_rgba(48,75,142,0.5)] dark:hover:shadow-[0_12px_32px_-8px_rgba(131,215,234,0.45)] whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>شوف شغلي</span>
                <ArrowDownLeft className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#83D7EA] text-[#304B8E] hover:bg-[#83D7EA]/88 dark:bg-[#121D3A] dark:text-[#F0EFE0] dark:border dark:border-[#83D7EA]/35 dark:hover:border-[#83D7EA] dark:hover:bg-[#19284F] font-semibold text-base transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#304B8E] dark:text-[#83D7EA]" />
                <span>كلمني دلوقتي</span>
                <ArrowUpLeft className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </div>

          {/* Left Column in RTL: Huge Minimal Personal Brand Card with Floating Editing Icons */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_TIMELINE }}
            className="lg:col-span-6 flex"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="group relative w-full min-h-[420px] sm:min-h-[470px] rounded-3xl bg-[#304B8E] dark:bg-gradient-to-br dark:from-[#16254C] dark:via-[#121D3A] dark:to-[#0E1833] text-[#F0EFE0] p-8 sm:p-12 border border-[#304B8E] dark:border-[#83D7EA]/25 shadow-[0_24px_60px_-24px_rgba(48,75,142,0.5)] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col items-center justify-center text-center gap-7"
            >
              {/* Soft floating themed icons */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [-6, 6, -6], rotate: [-8, -2, -8] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-7 right-7 w-11 h-11 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/30 text-[#83D7EA]/80 flex items-center justify-center"
              >
                <Film className="w-5 h-5" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={{ y: [5, -7, 5], rotate: [10, 4, 10] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-10 left-8 w-11 h-11 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/30 text-[#83D7EA]/80 flex items-center justify-center"
              >
                <Scissors className="w-5 h-5" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={{ y: [-5, 7, -5], rotate: [6, -4, 6] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-8 right-9 w-10 h-10 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/30 text-[#83D7EA]/80 flex items-center justify-center"
              >
                <Clapperboard className="w-5 h-5" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={{ y: [6, -6, 6], scale: [1, 1.08, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-9 left-9 w-10 h-10 rounded-xl bg-[#83D7EA]/14 border border-[#83D7EA]/30 text-[#83D7EA]/80 flex items-center justify-center"
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>

              {/* Soft diagonal sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-[#83D7EA]/12 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
              />

              {/* Subtle floating ambient glow */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.3, 0.16] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute w-72 h-72 rounded-full bg-[#83D7EA]/22 blur-3xl"
              />

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1.5 bg-[#83D7EA]/30 border-2 border-[#83D7EA]/75 shrink-0 shadow-[0_12px_40px_-10px_rgba(131,215,234,0.4)]"
              >
                {!avatarError ? (
                  <img
                    src={PROFILE.avatarPath}
                    alt="صورة يوسف"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full rounded-full object-cover bg-[#F0EFE0]"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-[#F0EFE0] text-[#304B8E] flex items-center justify-center font-display font-bold text-5xl">
                    {PROFILE.monogram}
                  </div>
                )}
              </motion.div>

              <div className="relative flex items-baseline justify-center gap-3.5">
                <h2 className="font-logo font-bold text-5xl sm:text-6xl bg-gradient-to-l from-[#F0EFE0] via-[#83D7EA] to-[#F0EFE0] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(131,215,234,0.45)] leading-[1.15] pb-1">
                  {PROFILE.name}
                </h2>
                <span
                  dir="ltr"
                  className="text-lg sm:text-xl font-medium text-[#83D7EA] font-mono"
                >
                  {PROFILE.englishName}
                </span>
              </div>

              <p className="relative font-display font-semibold text-xl sm:text-2xl lg:text-[1.8rem] text-[#83D7EA] leading-relaxed max-w-md text-balance">
                ابعتلي الفيديو خام… وخُده جاهز يخطف العين من أول ثانية.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
