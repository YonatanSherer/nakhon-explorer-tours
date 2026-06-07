import React, { useState, useEffect } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Menu, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { en: 'Home', th: 'หน้าแรก', href: '#home' },
  { en: 'Tours', th: 'ทัวร์', href: '#tours' },
  { en: 'Packages', th: 'แพ็กเกจ', href: '#packages' },
  { en: 'About', th: 'เกี่ยวกับเรา', href: '#about' },
  { en: 'Gallery', th: 'แกลเลอรี', href: '#gallery' },
  { en: 'Reviews', th: 'รีวิว', href: '#reviews' },
  { en: 'FAQ', th: 'คำถามที่พบบ่อย', href: '#faq' },
  { en: 'Contact', th: 'ติดต่อเรา', href: '#contact' },
];

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/92 backdrop-blur-md shadow-sm border-b border-border/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <Compass className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg md:text-xl font-semibold text-primary tracking-wide leading-tight">
                Nakhon Explorer
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className={`px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors rounded-lg hover:bg-primary/5 ${
                    lang === 'th' ? 'font-thai' : ''
                  }`}
                >
                  {lang === 'en' ? item.en : item.th}
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Language Toggle */}
              <button
                onClick={() => setLang(lang === 'en' ? 'th' : 'en')}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-border/60 text-xs font-medium hover:bg-secondary transition-colors"
                aria-label="Switch language"
              >
                <span className={lang === 'en' ? 'text-primary font-semibold' : 'text-muted-foreground'}>EN</span>
                <span className="text-border">/</span>
                <span className={`${lang === 'th' ? 'text-primary font-semibold' : 'text-muted-foreground'} font-thai`}>ไทย</span>
              </button>

              {/* Book CTA */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className={`hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-all shadow-sm hover:shadow-md ${
                  lang === 'th' ? 'font-thai' : ''
                }`}
              >
                {t('Book a Tour', 'จองทัวร์')}
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-foreground/70 hover:text-primary transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg pt-20 lg:hidden"
          >
            <nav className="flex flex-col items-center gap-2 px-6 py-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className={`w-full text-center py-3 text-lg font-medium text-foreground/80 hover:text-primary transition-colors rounded-xl hover:bg-primary/5 ${
                    lang === 'th' ? 'font-thai' : ''
                  }`}
                >
                  {lang === 'en' ? item.en : item.th}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className={`mt-4 w-full text-center px-6 py-3.5 rounded-full bg-accent text-white text-lg font-medium hover:bg-accent/90 transition-all ${
                  lang === 'th' ? 'font-thai' : ''
                }`}
              >
                {t('Book a Tour', 'จองทัวร์')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}