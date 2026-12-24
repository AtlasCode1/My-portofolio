import { useState } from 'react';
import {
  CheckCircle2,
  Clapperboard,
  ExternalLink,
  Film,
  FolderOpen,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DRIVE_PORTFOLIO_URL, PORTFOLIO_VIDEOS } from '../data/portfolio';
import { VideoPortfolioCarousel } from './VideoPortfolioCarousel';

const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVideo = PORTFOLIO_VIDEOS[activeIndex] ?? PORTFOLIO_VIDEOS[0];

  return (
    <section
      id="projects"
      className="py-16 sm:py-22 lg:py-24 border-b border-[#304B8E]/12 dark:border-[#83D7EA]/12"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_TIMELINE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4688BD] dark:text-[#83D7EA] mb-2">
              <Clapperboard className="w-4 h-4" />
              <span>أعمالي</span>
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight text-[#304B8E] dark:text-[#F0EFE0]">
              شوف شغلي بنفسك.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm text-[#304B8E]/72 dark:text-[#F0EFE0]/68">
              أول 20 ثانية · قلّب بالأسهم
            </p>

            <motion.a
              href={DRIVE_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#304B8E] text-[#F0EFE0] hover:bg-[#4688BD] dark:bg-[#83D7EA] dark:text-[#0B1226] dark:hover:bg-[#F0EFE0] font-bold text-sm shadow-sm dark:shadow-[0_10px_28px_-10px_rgba(131,215,234,0.45)] transition-colors whitespace-nowrap shrink-0"
            >
              <FolderOpen className="w-4 h-4 shrink-0" />
              <span>كل أعمالي على جوجل درايف</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </motion.a>
          </div>
        </motion.div>

        {/* Big Video Player First + Compact Side Panel */}
        {activeVideo && (
          <motion.article
            id="video-showcase-stage"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_TIMELINE }}
            className="rounded-3xl border border-[#304B8E]/16 dark:border-[#83D7EA]/22 bg-[#F0EFE0] md:bg-[#F0EFE0]/94 dark:bg-[#121D3A] md:dark:bg-[#121D3A]/92 md:backdrop-blur-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_48px_-28px_rgba(48,75,142,0.34)] dark:shadow-[0_24px_60px_-26px_rgba(0,0,0,0.72)]"
          >
            <div className="lg:col-span-8 border-b lg:border-b-0 lg:border-l border-[#304B8E]/12 dark:border-[#83D7EA]/15 overflow-hidden">
              <VideoPortfolioCarousel
                activeIndex={activeIndex}
                onActiveIndexChange={setActiveIndex}
              />
            </div>

            <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between gap-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVideo.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.32, ease: EASE_TIMELINE }}
                >
                  <p className="text-sm font-medium text-[#4688BD] dark:text-[#83D7EA]">
                    {activeVideo.categoryLabel}
                  </p>

                  <h3 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-[#304B8E] dark:text-[#F0EFE0] leading-tight">
                    {activeVideo.title}
                  </h3>

                  <p className="mt-4 text-lg text-[#304B8E]/82 dark:text-[#F0EFE0]/78 leading-relaxed">
                    {activeVideo.summary}
                  </p>

                  <ul className="mt-7 space-y-3 text-base text-[#304B8E]/88 dark:text-[#F0EFE0]/86">
                    {activeVideo.highlights.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.06 + idx * 0.05,
                          ease: EASE_TIMELINE,
                        }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#4688BD] dark:text-[#83D7EA] shrink-0" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-[#304B8E]/12 dark:border-[#83D7EA]/15 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-display font-bold text-2xl text-[#304B8E] dark:text-[#F0EFE0] tabular-nums">
                  <Film className="w-5 h-5 text-[#4688BD] dark:text-[#83D7EA]" />
                  <span>
                    {activeIndex + 1} / {PORTFOLIO_VIDEOS.length}
                  </span>
                </span>
                <span className="text-xs font-medium text-[#304B8E]/65 dark:text-[#F0EFE0]/60">
                  {activeVideo.durationNote}
                </span>
              </div>
            </div>
          </motion.article>
        )}
      </div>
    </section>
  );
}
