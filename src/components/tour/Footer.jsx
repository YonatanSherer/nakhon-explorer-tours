import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Compass } from 'lucide-react';

const navLinks = [
  { en: 'Home', th: 'หน้าแรก', href: '#home' },
  { en: 'Tours', th: 'ทัวร์', href: '#tours' },
  { en: 'Packages', th: 'แพ็กเกจ', href: '#packages' },
  { en: 'About', th: 'เกี่ยวกับเรา', href: '#about' },
  { en: 'Gallery', th: 'แกลเลอรี', href: '#gallery' },
  { en: 'Reviews', th: 'รีวิว', href: '#reviews' },
  { en: 'FAQ', th: 'คำถามที่พบบ่อย', href: '#faq' },
  { en: 'Contact', th: 'ติดต่อเรา', href: '#contact' },
];

export default function Footer() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                <Compass className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold">Nakhon Explorer Tours</h3>
            </div>
            <p className={`text-sm text-primary-foreground/60 leading-relaxed max-w-xs ${isTh ? 'font-thai' : ''}`}>
              {t(
                'Bilingual travel website demo for local tour businesses serving Thai and international customers.',
                'เว็บไซต์ท่องเที่ยวสองภาษา สำหรับตัวอย่างธุรกิจทัวร์ที่ให้บริการลูกค้าชาวไทยและชาวต่างชาติ'
              )}
            </p>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://wa.me/66000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a
                href="https://line.me/R/ti/p/@nakhonexplorer"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="LINE"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/70 ${isTh ? 'font-thai tracking-normal' : ''}`}>
              {t('Quick Links', 'ลิงก์ด่วน')}
            </h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`text-sm text-primary-foreground/50 hover:text-accent transition-colors ${isTh ? 'font-thai' : ''}`}
                >
                  {isTh ? link.th : link.en}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact quick */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/70 ${isTh ? 'font-thai tracking-normal' : ''}`}>
              {t('Contact', 'ติดต่อ')}
            </h4>
            <div className="space-y-2 text-sm text-primary-foreground/55">
              <p>LINE: @nakhonexplorer</p>
              <p>WhatsApp: +66 00 000 0000</p>
              <a href="mailto:hello@nakhonexplorerdemo.com" className="block hover:text-accent transition-colors">
                hello@nakhonexplorerdemo.com
              </a>
              <p className={isTh ? 'font-thai' : ''}>{t('Nakhon Si Thammarat, Thailand', 'นครศรีธรรมราช ประเทศไทย')}</p>
              <p className={isTh ? 'font-thai' : ''}>{t('Daily, 08:00–20:00', 'ทุกวัน 08:00–20:00')}</p>
            </div>
          </div>
        </div>

        {/* Demo Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className={`text-center text-xs text-primary-foreground/40 mb-2 ${isTh ? 'font-thai' : ''}`}>
            {t(
              'This is a fictional demo project created to showcase bilingual travel website design and development capabilities.',
              'เว็บไซต์นี้เป็นโปรเจกต์ตัวอย่างที่สร้างขึ้นเพื่อแสดงความสามารถด้านการออกแบบและพัฒนาเว็บไซต์ท่องเที่ยวสองภาษา'
            )}
          </p>
          <p className={`text-center text-xs text-primary-foreground/30 ${isTh ? 'font-thai' : ''}`}>
            {t(
              '© 2026 Nakhon Explorer Tours. Demo Project. Built as a portfolio example.',
              '© 2026 Nakhon Explorer Tours โปรเจกต์ตัวอย่าง สร้างขึ้นเพื่อใช้เป็นตัวอย่างผลงาน'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}