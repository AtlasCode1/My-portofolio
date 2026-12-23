/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContentSection } from './components/ContentSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AmbientBackground } from './components/AmbientBackground';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export type ThemeMode = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('yousef-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('yousef-theme', theme);
    } catch {
      // Storage unavailable
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigateToSection = useCallback((sectionId?: string) => {
    const targetId = sectionId || 'home';
    window.history.replaceState(null, '', `#${targetId}`);

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleRequestService = useCallback(
    (serviceTitle: string) => {
      setPrefilledSubject(serviceTitle);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F0EFE0] text-[#304B8E] dark:bg-[#0B1226] dark:text-[#F0EFE0] transition-colors duration-300 flex flex-col overflow-x-clip">
        <AmbientBackground />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#304B8E] focus:text-[#F0EFE0] dark:focus:bg-[#83D7EA] dark:focus:text-[#0B1226] focus:text-sm focus:font-semibold"
        >
          انط على المحتوى الرئيسي
        </a>

        <Navbar
          onNavigateSection={navigateToSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="relative z-10 flex-1">
          <HeroSection />
          <ServicesSection onRequestService={handleRequestService} />
          <ProjectsSection />
          <ContentSection />
          <AboutSection />
          <ContactSection prefilledSubject={prefilledSubject} />
        </main>

        <div className="relative z-10">
          <Footer onNavigateSection={navigateToSection} />
        </div>

        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
