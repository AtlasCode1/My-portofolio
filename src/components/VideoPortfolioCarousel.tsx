import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_VIDEOS } from '../data/portfolio';

const PREVIEW_LIMIT_SECONDS = 20;
const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

interface VideoPortfolioCarouselProps {
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}

function formatSeconds(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VideoPortfolioCarousel({
  activeIndex: controlledIndex,
  onActiveIndexChange,
}: VideoPortfolioCarouselProps = {}) {
  const items = PORTFOLIO_VIDEOS;
  const [internalIndex, setInternalIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeIndex = controlledIndex ?? internalIndex;
  const setActiveIndex = (next: number | ((prev: number) => number)) => {
    const resolved = typeof next === 'function' ? next(activeIndex) : next;
    if (onActiveIndexChange) {
      onActiveIndexChange(resolved);
    } else {
      setInternalIndex(resolved);
    }
  };

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [previewEnded, setPreviewEnded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setPreviewEnded(false);
    setVideoError(false);
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
  }, [activeIndex]);

  if (!activeItem) {
    return (
      <div className="relative w-full h-full min-h-[440px] bg-[#304B8E] text-[#F0EFE0] flex flex-col items-center justify-center p-8 text-center gap-3">
        <Film className="w-9 h-9 text-[#83D7EA]" />
        <p className="text-sm text-[#F0EFE0]/85">مفيش فيديوهات دلوقتي.</p>
      </div>
    );
  }

  const goPrev = () => {
    if (items.length <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (items.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (previewEnded) {
      el.currentTime = 0;
      setPreviewEnded(false);
    }
    if (el.paused) {
      try {
        setIsBuffering(el.readyState < 3);
        await el.play();
      } catch {
        setIsPlaying(false);
        setIsBuffering(false);
      }
    } else {
      el.pause();
    }
  };

  const replayPreview = async () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setPreviewEnded(false);
    try {
      setIsBuffering(el.readyState < 3);
      await el.play();
    } catch {
      setIsPlaying(false);
      setIsBuffering(false);
    }
  };

  const effectiveLimit =
    duration > 0 ? Math.min(PREVIEW_LIMIT_SECONDS, duration) : PREVIEW_LIMIT_SECONDS;

  const progressPct =
    effectiveLimit > 0
      ? Math.min(100, (currentTime / effectiveLimit) * 100)
      : 0;

  const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current;
    if (!el || effectiveLimit <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const targetTime = ratio * effectiveLimit;
    el.currentTime = targetTime;
    setCurrentTime(targetTime);
    setPreviewEnded(targetTime >= PREVIEW_LIMIT_SECONDS);
  };

  return (
    <div
      className="relative w-full h-full min-h-[460px] sm:min-h-[540px] bg-[#304B8E] text-[#F0EFE0] flex flex-col justify-between overflow-hidden select-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goPrev();
        if (e.key === 'ArrowLeft') goNext();
      }}
    >
      {/* Top Bar */}
      <div className="relative z-10 px-5 pt-4 pb-3 flex items-center justify-between gap-2 bg-[#304B8E] dark:bg-[#0E1833] border-b border-[#F0EFE0]/12">
        <span className="text-sm font-semibold text-[#F0EFE0] truncate">
          {activeItem.title}
        </span>

        <span className="text-xs font-medium text-[#83D7EA] shrink-0">
          {activeItem.durationNote}
        </span>
      </div>

      {/* Center Video Stage with Optimized Buffering & Smooth Directional Transitions */}
      <div className="relative flex-1 bg-[#22386f] dark:bg-[#080D1C] flex items-center justify-center min-h-[380px] sm:min-h-[460px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, x: direction * -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * 24 }}
            transition={{ duration: 0.24, ease: EASE_TIMELINE }}
            className="relative w-full h-full flex items-center justify-center p-2 sm:p-4"
          >
            {activeItem.src && !videoError ? (
              <>
                <video
                  ref={videoRef}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  onError={() => {
                    setVideoError(true);
                    setIsBuffering(false);
                  }}
                  onLoadedMetadata={(e) => {
                    setDuration(e.currentTarget.duration || 0);
                  }}
                  onCanPlay={() => setIsBuffering(false)}
                  onWaiting={() => setIsBuffering(true)}
                  onPlaying={() => {
                    setIsPlaying(true);
                    setIsBuffering(false);
                  }}
                  onPause={() => {
                    setIsPlaying(false);
                    setIsBuffering(false);
                  }}
                  onTimeUpdate={(e) => {
                    const t = e.currentTarget.currentTime;
                    setCurrentTime(t);
                    if (t >= PREVIEW_LIMIT_SECONDS) {
                      e.currentTarget.pause();
                      e.currentTarget.currentTime = PREVIEW_LIMIT_SECONDS;
                      setIsPlaying(false);
                      setPreviewEnded(true);
                    }
                  }}
                  onEnded={() => {
                    setIsPlaying(false);
                    setIsBuffering(false);
                    setPreviewEnded(true);
                  }}
                  className="w-full h-full max-h-[440px] sm:max-h-[490px] object-contain cursor-pointer rounded-xl bg-[#080D1C]"
                />

                {/* Smooth Buffering Spinner */}
                <AnimatePresence>
                  {isBuffering && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#080D1C]/35"
                    >
                      <Loader2 className="w-10 h-10 text-[#83D7EA] animate-spin" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Play / Replay Overlay */}
                <AnimatePresence>
                  {!isPlaying && !isBuffering && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#080D1C]/28"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                        onClick={previewEnded ? replayPreview : togglePlay}
                        aria-label={
                          previewEnded ? 'عيد أول 20 ثانية' : 'شغّل الفيديو'
                        }
                        className="pointer-events-auto inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#83D7EA] text-[#0B1226] font-bold text-sm shadow-xl cursor-pointer"
                      >
                        {previewEnded ? (
                          <>
                            <RotateCcw className="w-4 h-4" />
                            <span>عيد تاني</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5 fill-current" />
                            <span>شغّل</span>
                          </>
                        )}
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <div className="w-full px-12 py-6 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#83D7EA]/18 border border-[#83D7EA]/40 text-[#83D7EA] flex items-center justify-center">
                  <Film className="w-6 h-6" />
                </div>
                <p className="text-base font-semibold text-[#F0EFE0]">
                  {activeItem.title}
                </p>
                <p className="text-sm text-[#F0EFE0]/72">
                  الفيديو ما اشتغلش دلوقتي، جرّب تاني.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Right & Left Navigation Arrows */}
        {items.length > 1 && (
          <>
            <motion.button
              type="button"
              onClick={goPrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              aria-label="الفيديو اللي قبله"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0E1833]/90 border border-[#83D7EA]/55 text-[#F0EFE0] hover:bg-[#83D7EA] hover:text-[#0B1226] flex items-center justify-center transition-colors shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            <motion.button
              type="button"
              onClick={goNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              aria-label="الفيديو اللي بعده"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0E1833]/90 border border-[#83D7EA]/55 text-[#F0EFE0] hover:bg-[#83D7EA] hover:text-[#0B1226] flex items-center justify-center transition-colors shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </>
        )}
      </div>

      {/* Bottom Controls, Interactive Timeline Scrubber & Dots */}
      <div className="relative z-10 px-5 py-3.5 bg-[#304B8E] dark:bg-[#0E1833] border-t border-[#F0EFE0]/12 space-y-2.5">
        {activeItem.src && (
          <div
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label="تقديم أو تأخير الفيديو"
            aria-valuemin={0}
            aria-valuemax={Math.round(effectiveLimit)}
            aria-valuenow={Math.round(currentTime)}
            onClick={handleSeek}
            onKeyDown={(e) => {
              const el = videoRef.current;
              if (!el) return;
              if (e.key === 'ArrowRight') {
                e.stopPropagation();
                el.currentTime = Math.min(effectiveLimit, el.currentTime + 2);
              }
              if (e.key === 'ArrowLeft') {
                e.stopPropagation();
                el.currentTime = Math.max(0, el.currentTime - 2);
              }
            }}
            className="group/bar py-1.5 cursor-pointer"
          >
            <div className="h-2 group-hover/bar:h-2.5 w-full rounded-full bg-[#F0EFE0]/18 overflow-hidden transition-[height] duration-150">
              <div
                className="h-full bg-[#83D7EA] transition-[width] duration-75"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          {activeItem.src ? (
            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                aria-label={isPlaying ? 'وقّف' : 'شغّل'}
                className="p-2 rounded-lg bg-[#F0EFE0]/12 hover:bg-[#83D7EA] hover:text-[#0B1226] text-[#F0EFE0] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'شغّل الصوت' : 'اكتم الصوت'}
                className="p-2 rounded-lg bg-[#F0EFE0]/12 hover:bg-[#F0EFE0]/22 text-[#F0EFE0] transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </motion.button>

              <span
                dir="ltr"
                className="text-xs font-mono text-[#83D7EA] tabular-nums"
              >
                {formatSeconds(currentTime)} / {formatSeconds(effectiveLimit)}
              </span>
            </div>
          ) : (
            <span className="text-xs text-[#83D7EA]">
              {activeItem.durationNote}
            </span>
          )}

          {/* Dot Navigation */}
          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => {
                  setDirection(idx >= activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                aria-label={`افتح ${item.title}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-[#83D7EA]'
                    : 'w-2.5 bg-[#F0EFE0]/35 hover:bg-[#F0EFE0]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
