import { useState, useEffect } from 'react';
import {
  Clapperboard,
  Film,
  Home,
  Menu,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  Tv,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import type { ThemeMode } from '../App';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const SECTION_LINKS = [
  { label: 'الرئيسية', id: 'home', Icon: Home },
  { label: 'خدماتي', id: 'services', Icon: Clapperboard },
  { label: 'أعمالي', id: 'projects', Icon: Film },
  { label: 'قناتي', id: 'content', Icon: Tv },
  { label: 'ليه أنا', id: 'why-me', Icon: Sparkles },
];

export function Navbar({
  onNavigateSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...SECTION_LINKS.map((l) => l.id), 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F0EFE0] md:bg-[#F0EFE0]/92 dark:bg-[#0B1226] md:dark:bg-[#0B1226]/90 md:backdrop-blur-md border-b border-[#304B8E]/12 dark:border-[#83D7EA]/15'
          : 'bg-[#F0EFE0] md:bg-[#F0EFE0]/85 dark:bg-[#0B1226] md:dark:bg-[#0B1226]/80 md:backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="h-[2px] bg-[#4688BD] dark:bg-[#83D7EA] origin-right"
        style={{ scaleX }}
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Custom Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => handleSectionClick('home')}
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="يوسف — الرئيسية"
        >
          <BrandLogo size="sm" />
        </button>

        {/* Zone 2: Clean single-line text + icon navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium"
        >
          {SECTION_LINKS.map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSectionClick(id)}
                className={`relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#304B8E] dark:text-[#83D7EA] font-semibold'
                    : 'text-[#304B8E]/72 hover:text-[#304B8E] dark:text-[#F0EFE0]/72 dark:hover:text-[#F0EFE0]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive
                      ? 'text-[#4688BD] dark:text-[#83D7EA]'
                      : 'text-[#304B8E]/50 dark:text-[#F0EFE0]/50'
                  }`}
                />
                <span>{label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#4688BD] dark:bg-[#83D7EA]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'حوّل للوضع النهاري' : 'حوّل للوضع الليلي'}
            title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#304B8E]/15 bg-[#304B8E]/[0.05] text-[#304B8E] hover:bg-[#304B8E]/12 dark:border-[#83D7EA]/25 dark:bg-[#121D3A] dark:text-[#83D7EA] dark:hover:bg-[#1B2B52] transition-colors cursor-pointer shrink-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="inline-flex"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSectionClick('contact')}
            className="hidden lg:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#304B8E] bg-[#83D7EA] hover:bg-[#83D7EA]/85 dark:text-[#0B1226] dark:bg-[#83D7EA] dark:hover:bg-[#F0EFE0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>كلمني</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#304B8E]/15 text-[#304B8E] hover:bg-[#304B8E]/5 dark:border-[#83D7EA]/25 dark:text-[#F0EFE0] dark:hover:bg-[#121D3A] transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'اقفل القائمة' : 'افتح القائمة'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="قائمة الموبايل"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-[#F0EFE0] dark:bg-[#0B1226] border-t border-[#304B8E]/12 dark:border-[#83D7EA]/15 px-5 py-5"
          >
            <div className="flex flex-col gap-1">
              {SECTION_LINKS.map(({ id, label, Icon }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSectionClick(id)}
                    className={`px-3 py-3 rounded-lg text-base font-medium text-right inline-flex items-center gap-2.5 transition-colors ${
                      isActive
                        ? 'bg-[#83D7EA]/35 text-[#304B8E] dark:bg-[#83D7EA]/18 dark:text-[#83D7EA] font-semibold'
                        : 'text-[#304B8E]/80 hover:bg-[#304B8E]/5 hover:text-[#304B8E] dark:text-[#F0EFE0]/80 dark:hover:bg-[#121D3A] dark:hover:text-[#F0EFE0]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#4688BD] dark:text-[#83D7EA]" />
                    <span>{label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleSectionClick('contact')}
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-base font-semibold bg-[#304B8E] text-[#F0EFE0] hover:bg-[#304B8E]/90 dark:bg-[#83D7EA] dark:text-[#0B1226] dark:hover:bg-[#F0EFE0] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>كلمني</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
