import { MouseEvent, useState } from 'react';
import {
  ArrowUpLeft,
  Check,
  Clapperboard,
  Film,
  Sparkles,
  Tv,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, ServiceItem } from '../data/portfolio';

const SERVICE_ICONS = {
  'short-form': Clapperboard,
  'youtube-content': Tv,
  'audio-captions': Volume2,
} as const;

const EASE_TIMELINE = [0.22, 1, 0.36, 1] as const;

interface ServicesSectionProps {
  onRequestService?: (serviceTitle: string) => void;
}

function AnimatedServiceCard({
  service,
  idx,
  onRequestService,
}: {
  service: ServiceItem;
  idx: number;
  onRequestService?: (serviceTitle: string) => void;
}) {
  const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Film;
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: idx * 0.11,
        ease: EASE_TIMELINE,
      }}
      whileHover={{ y: -8 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative rounded-2xl border border-[#304B8E]/15 dark:border-[#83D7EA]/18 bg-[#F0EFE0] md:bg-[#F0EFE0]/92 dark:bg-[#121D3A] md:dark:bg-[#121D3A]/90 md:backdrop-blur-sm p-6 sm:p-9 min-h-[260px] overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-300 hover:border-[#4688BD]/75 dark:hover:border-[#83D7EA]/60 hover:shadow-[0_24px_48px_-22px_rgba(48,75,142,0.34)] dark:hover:shadow-[0_24px_56px_-22px_rgba(0,0,0,0.75)]"
    >
      {/* Subtle cursor-following cyan glow (desktop pointers only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(131,215,234,0.22), transparent 70%)`,
        }}
      />

      {/* Top Accent Sweep Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-0 h-[3px] bg-gradient-to-l from-[#304B8E] via-[#4688BD] to-[#83D7EA] dark:from-[#83D7EA] dark:via-[#4688BD] dark:to-[#83D7EA]/40 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <motion.div
            whileHover={{ rotate: -6, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            className="w-14 h-14 rounded-2xl bg-[#304B8E] text-[#83D7EA] dark:bg-[#83D7EA]/16 dark:border dark:border-[#83D7EA]/35 dark:text-[#83D7EA] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#4688BD] group-hover:text-[#F0EFE0] dark:group-hover:bg-[#83D7EA] dark:group-hover:text-[#0B1226] shadow-sm"
          >
            <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          </motion.div>

          <span className="font-display font-bold text-3xl text-[#4688BD]/55 dark:text-[#83D7EA]/40 tabular-nums transition-all duration-300 group-hover:text-[#304B8E] dark:group-hover:text-[#83D7EA] group-hover:-translate-x-1">
            {service.index}
          </span>
        </div>

        <h3 className="mt-7 font-display font-bold text-2xl sm:text-[1.65rem] text-[#304B8E] dark:text-[#F0EFE0]">
          {service.title}
        </h3>

        <p className="mt-3 text-base sm:text-lg text-[#304B8E]/82 dark:text-[#F0EFE0]/76 leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[#304B8E]/12 dark:border-[#83D7EA]/14 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-medium text-[#4688BD] dark:text-[#83D7EA] flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          {service.focusAreas.map((area) => (
            <span key={area} className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 shrink-0" />
              <span>{area}</span>
            </span>
          ))}
        </div>

        {onRequestService && (
          <button
            type="button"
            onClick={() => onRequestService(service.title)}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#304B8E] dark:text-[#F0EFE0] hover:text-[#4688BD] dark:hover:text-[#83D7EA] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>اطلب زيّه</span>
            <ArrowUpLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        )}
      </div>
    </motion.article>
  );
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-16 sm:py-22 lg:py-24 border-b border-[#304B8E]/12 dark:border-[#83D7EA]/12"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_TIMELINE }}
          className="max-w-xl mb-10"
        >
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4688BD] dark:text-[#83D7EA] mb-2">
            <Sparkles className="w-4 h-4" />
            <span>خدماتي</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight text-[#304B8E] dark:text-[#F0EFE0]">
            أقدر أعملّك إيه؟
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <AnimatedServiceCard
              key={service.id}
              service={service}
              idx={idx}
              onRequestService={onRequestService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
