import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_INFO } from '../data/portfolio';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="كلم يوسف على واتساب"
          initial={{ opacity: 0, y: 20, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.88 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 sm:px-5 h-12 rounded-full bg-[#83D7EA] text-[#0B1226] dark:bg-[#83D7EA] dark:text-[#0B1226] font-bold text-sm shadow-[0_14px_34px_-10px_rgba(131,215,234,0.55)] border border-[#304B8E]/20 dark:border-[#F0EFE0]/25 hover:bg-[#4688BD] hover:text-[#F0EFE0] dark:hover:bg-[#F0EFE0] dark:hover:text-[#0B1226] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">ابعتلي واتساب</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
