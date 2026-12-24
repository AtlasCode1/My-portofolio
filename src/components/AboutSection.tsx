import { AudioLines, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

const PILLAR_ICONS = {
  hook: Zap,
  audio: AudioLines,
  growth: TrendingUp,
} as const;

export function AboutSection() {
  return (
    <section
      id="why-me"
      className="py-16 sm:py-22 lg:py-24 border-b border-[#304B8E]/12 dark:border-[#83D7EA]/12"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_TIMELINE }}
          className="max-w-xl mb-10"
        >
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4688BD] dark:text-[#83D7EA] mb-2">
            <Sparkles className="w-4 h-4" />
            <span>ليه أنا؟</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight text-[#304B8E] dark:text-[#F0EFE0]">
            3 حاجات مش بتنازل عنهم.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROFILE.aboutPillars.map((pillar, idx) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Sparkles;

            return (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: EASE_TIMELINE,
                }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl border border-[#304B8E]/15 dark:border-[#83D7EA]/18 bg-[#F0EFE0] md:bg-[#F0EFE0]/92 dark:bg-[#121D3A] md:dark:bg-[#121D3A]/90 md:backdrop-blur-sm p-6 sm:p-9 min-h-[220px] sm:min-h-[240px] overflow-hidden transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#4688BD]/70 dark:hover:border-[#83D7EA]/60 hover:bg-[#83D7EA]/14 dark:hover:bg-[#17264D] hover:shadow-[0_20px_42px_-24px_rgba(48,75,142,0.32)] dark:hover:shadow-[0_22px_50px_-24px_rgba(0,0,0,0.75)] flex flex-col justify-between gap-6"
              >
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 left-0 h-[3px] bg-gradient-to-l from-[#304B8E] via-[#4688BD] to-[#83D7EA] dark:from-[#83D7EA] dark:via-[#4688BD] dark:to-[#83D7EA]/40 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
                />

                <div className="flex items-center justify-between gap-4">
                  <motion.div
                    whileHover={{ rotate: -6, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    className="w-13 h-13 rounded-2xl bg-[#304B8E] text-[#83D7EA] dark:bg-[#83D7EA]/16 dark:border dark:border-[#83D7EA]/35 dark:text-[#83D7EA] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#4688BD] group-hover:text-[#F0EFE0] dark:group-hover:bg-[#83D7EA] dark:group-hover:text-[#0B1226] shadow-sm"
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>

                  <span className="font-display font-bold text-3xl text-[#4688BD]/50 dark:text-[#83D7EA]/40 tabular-nums transition-all duration-300 group-hover:text-[#304B8E] dark:group-hover:text-[#83D7EA] group-hover:-translate-x-1">
                    {pillar.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl text-[#304B8E] dark:text-[#F0EFE0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-base text-[#304B8E]/80 dark:text-[#F0EFE0]/76 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
