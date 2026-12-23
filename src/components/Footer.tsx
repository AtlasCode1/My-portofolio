import { ArrowUp, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#304B8E]/15 dark:border-[#83D7EA]/15 bg-[#F0EFE0]/90 dark:bg-[#080D1C]/90 backdrop-blur-sm py-10 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col items-start gap-1.5">
          <BrandLogo size="sm" />
          <p className="text-xs text-[#304B8E]/68 dark:text-[#F0EFE0]/60">
            &copy; {year} &middot; مونتاج وصناعة محتوى
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-sm text-[#304B8E]/78 dark:text-[#F0EFE0]/72">
          <button
            type="button"
            onClick={() => onNavigateSection('services')}
            className="hover:text-[#304B8E] dark:hover:text-[#83D7EA] transition-colors cursor-pointer"
          >
            خدماتي
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('projects')}
            className="hover:text-[#304B8E] dark:hover:text-[#83D7EA] transition-colors cursor-pointer"
          >
            أعمالي
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('content')}
            className="hover:text-[#304B8E] dark:hover:text-[#83D7EA] transition-colors cursor-pointer"
          >
            قناتي
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('why-me')}
            className="hover:text-[#304B8E] dark:hover:text-[#83D7EA] transition-colors cursor-pointer"
          >
            ليه أنا
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="inline-flex items-center gap-1.5 font-medium text-[#4688BD] dark:text-[#83D7EA] hover:text-[#304B8E] dark:hover:text-[#F0EFE0] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>واتساب</span>
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-semibold text-[#304B8E] dark:text-[#F0EFE0] hover:text-[#4688BD] dark:hover:text-[#83D7EA] transition-colors cursor-pointer"
            aria-label="اطلع لفوق"
          >
            <span>فوق</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
