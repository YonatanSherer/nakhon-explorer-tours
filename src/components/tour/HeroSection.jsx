import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { MapPin, Users, CalendarCheck } from 'lucide-react';

const HERO_IMG = 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/83e4cf0ca_generated_image.png';

export default function HeroSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  const trustItems = [
    { icon: MapPin, en: 'Local guides', th: 'ไกด์ท้องถิ่น' },
    { icon: Users, en: 'Private & small groups', th: 'ทัวร์ส่วนตัวและกลุ่มเล็ก' },
    { icon: CalendarCheck, en: 'Easy online booking', th: 'จองง่ายทางออนไลน์' },
  ];

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Nakhon Si Thammarat temple and landscape – Nakhon Explorer Tours"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        {/* Primary dark overlay – heavier on left/content side, lighter on right/scenic side */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/50 to-black/20" />
        {/* Bottom fade for trust indicators */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-24 right-16 w-96 h-96 bg-accent/6 rounded-full blur-3xl" />
      <div className="absolute bottom-24 left-8 w-72 h-72 bg-primary/6 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-44">
        <div className="max-w-2xl">
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Eyebrow label */}
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              <span className={`text-amber-200 text-xs font-semibold tracking-widest uppercase ${isTh ? 'font-thai tracking-normal' : ''}`}>
                {t('Nakhon Si Thammarat, Thailand', 'นครศรีธรรมราช ประเทศไทย')}
              </span>
            </div>

            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-semibold leading-tight text-white mb-5 drop-shadow-md ${isTh ? 'font-thai text-3xl sm:text-4xl md:text-5xl lg:text-6xl' : ''}`}>
              {t(
                <>Explore Nakhon<br /><span className="text-emerald-300 italic">Like a Local</span></>,
                <><span className="font-thai">เที่ยวนครศรีฯ</span><br /><span className="text-emerald-300 font-thai italic">แบบคนท้องถิ่น</span></>
              )}
            </h1>

            <p className={`text-base md:text-lg text-white/80 leading-relaxed mb-10 max-w-lg drop-shadow-sm ${isTh ? 'font-thai' : ''}`}>
              {t(
                'Private and small-group tours for temples, local culture, food, city life, and nature experiences in Southern Thailand.',
                'บริการทัวร์ส่วนตัวและทัวร์กลุ่มเล็ก พาเที่ยววัด วัฒนธรรม อาหาร วิถีชีวิตเมือง และธรรมชาติในภาคใต้ของไทย'
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12">
              <a
                href="#packages"
                onClick={(e) => { e.preventDefault(); handleNavClick('#packages'); }}
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-base hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${isTh ? 'font-thai' : ''}`}
              >
                {t('View Tour Packages', 'ดูแพ็กเกจทัวร์')}
              </a>
              <a
                href="https://line.me/R/ti/p/@nakhonexplorer"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/40 text-white font-medium text-base hover:bg-white/10 backdrop-blur-sm transition-all hover:-translate-y-0.5 ${isTh ? 'font-thai' : ''}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
                {t('Contact on LINE', 'ติดต่อทาง LINE')}
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-5 md:gap-8">
              {trustItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-emerald-300" />
                  </div>
                  <span className={`text-sm text-white/85 drop-shadow-sm ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? item.th : item.en}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <div className="w-px h-12 bg-foreground/40 animate-pulse" />
      </div>
    </section>
  );
}