import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpLeft,
  AudioLines,
  Eye,
  Film,
  Play,
  Scissors,
  Tv,
  Users,
  Youtube,
} from 'lucide-react';
import { animate, motion, useInView } from 'motion/react';
import { PROFILE, YOUTUBE_CHANNEL } from '../data/portfolio';

const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

function AnimatedStatValue({
  rawValue,
  large,
}: {
  rawValue: string;
  large?: boolean;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  const prefix = rawValue.startsWith('+')
    ? '+'
    : rawValue.startsWith('~')
      ? '~'
      : '';
  const target = Number(rawValue.replace(/[^0-9]/g, '')) || 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.35,
      ease: EASE_TIMELINE,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <p
      ref={ref}
      dir="ltr"
      className={`text-right font-display font-bold text-[#F0EFE0] tabular-nums tracking-tight leading-none whitespace-nowrap ${
        large
          ? 'text-[clamp(2.25rem,4vw,3.4rem)]'
          : 'text-[clamp(2.25rem,3.6vw,3.1rem)]'
      }`}
    >
      {prefix}
      {display.toLocaleString('en-US')}
    </p>
  );
}

export function ContentSection() {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <section
      id="content"
      className="relative py-16 sm:py-22 lg:py-24 bg-[#304B8E] dark:bg-[#16254C] border-y border-transparent dark:border-[#83D7EA]/15 text-[#F0EFE0] overflow-hidden transition-colors duration-300"
    >
      {/* Lightweight dot texture + animated zero-blur radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(131,215,234,0.45) 1.15px, transparent 1.15px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-[340px] h-[340px] rounded-full animate-glow-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(131,215,234,0.24) 0%, rgba(131,215,234,0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-4 w-[360px] h-[360px] rounded-full animate-glow-drift-alt"
        style={{
          background:
            'radial-gradient(circle, rgba(70,136,189,0.34) 0%, rgba(70,136,189,0) 72%)',
        }}
      />
      {/* Corner floating icons positioned safely at outer edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex absolute top-3 right-3 sm:top-7 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#83D7EA]/10 border border-[#83D7EA]/22 text-[#83D7EA]/40 items-center justify-center animate-float-slow rotate-12"
      >
        <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none flex absolute bottom-3 left-3 sm:bottom-7 sm:left-6 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#83D7EA]/10 border border-[#83D7EA]/22 text-[#83D7EA]/35 items-center justify-center animate-float-reverse -rotate-12"
      >
        <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex absolute top-8 left-5 w-10 h-10 rounded-xl text-[#83D7EA]/25 items-center justify-center animate-float-slower rotate-6"
      >
        <AudioLines className="w-5 h-5" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex absolute bottom-8 right-5 w-10 h-10 rounded-xl text-[#83D7EA]/25 items-center justify-center animate-float-slow -rotate-6"
      >
        <Scissors className="w-4 h-4" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Responsive Stats Grid — Wide Views Card Prevents Any Overflow */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_TIMELINE }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5"
          >
            {YOUTUBE_CHANNEL.stats.map((stat, idx) => {
              const isViews = stat.id === 'views';
              const Icon = isViews ? Eye : Users;
              return (
                <motion.div
                  key={stat.id}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className={`rounded-3xl bg-[#F0EFE0]/8 border border-[#F0EFE0]/18 hover:border-[#83D7EA]/60 transition-colors duration-300 p-7 sm:p-8 flex flex-col justify-between gap-5 overflow-hidden min-w-0 ${
                    isViews ? 'sm:col-span-7' : 'sm:col-span-5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#83D7EA]">
                      {stat.label}
                    </span>
                    <span className="w-11 h-11 rounded-xl bg-[#83D7EA]/18 border border-[#83D7EA]/40 text-[#83D7EA] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <AnimatedStatValue rawValue={stat.value} large={idx === 0} />

                  <p className="text-sm text-[#F0EFE0]/75">{stat.note}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Compact Channel CTA Lockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_TIMELINE }}
            className="lg:col-span-5 flex flex-col items-start gap-6"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#83D7EA] mb-2.5">
                <Youtube className="w-4 h-4" />
                <span>قناتي على يوتيوب</span>
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.15] text-[#F0EFE0]">
                {YOUTUBE_CHANNEL.description}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-3.5">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className="w-16 h-16 rounded-full p-0.5 bg-[#83D7EA]/40 border border-[#83D7EA]/70 shrink-0"
                >
                  {!avatarError ? (
                    <img
                      src={PROFILE.avatarPath}
                      alt="صورة قناة يوسف"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#F0EFE0] text-[#304B8E] flex items-center justify-center font-display font-bold text-xl">
                      {PROFILE.monogram}
                    </div>
                  )}
                </motion.div>
                <div>
                  <p className="font-display font-bold text-xl text-[#F0EFE0]">
                    {YOUTUBE_CHANNEL.channelName}
                  </p>
                  <p
                    dir="ltr"
                    className="text-sm font-mono text-[#83D7EA]"
                  >
                    {YOUTUBE_CHANNEL.handle}
                  </p>
                </div>
              </div>

              {YOUTUBE_CHANNEL.channelUrl && (
                <motion.a
                  href={YOUTUBE_CHANNEL.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#83D7EA] text-[#304B8E] font-bold text-base hover:bg-[#83D7EA]/88 transition-colors whitespace-nowrap shrink-0 shadow-md"
                >
                  <Tv className="w-5 h-5" />
                  <span>زور القناة</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
