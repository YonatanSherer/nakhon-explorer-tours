import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Sparkles, Users, MessageCircle } from 'lucide-react';

const ABOUT_IMG = 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/ab7df51e7_generated_d9cdadd9.png';

const values = [
  {
    icon: Sparkles,
    en: 'Clean and comfortable treatment rooms',
    th: 'ห้องทรีตเมนต์สะอาดและสะดวกสบาย',
  },
  {
    icon: Users,
    en: 'Skilled and friendly therapists',
    th: 'นักบำบัดมีประสบการณ์และเป็นมิตร',
  },
  {
    icon: MessageCircle,
    en: 'Simple booking by WhatsApp or LINE',
    th: 'จองง่ายผ่าน WhatsApp หรือ LINE',
  },
];

export default function AboutSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Decorative mist */}
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-[60px_8px_60px_8px] overflow-hidden aspect-square shadow-2xl">
              <img
                src={ABOUT_IMG}
                alt="Spa atmosphere with zen stones"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            <span className={`inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 ${isTh ? 'font-thai tracking-normal' : ''}`}>
              {t('Our Story', 'เรื่องราวของเรา')}
            </span>
            <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground mb-6 ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
              {t('About Siam Wellness Spa', 'เกี่ยวกับ Siam Wellness Spa')}
            </h2>

            <p className={`text-foreground/65 leading-relaxed mb-8 text-base md:text-lg ${isTh ? 'font-thai text-base' : ''}`}>
              {t(
                'Siam Wellness Spa is a calm and professional wellness space offering traditional Thai massage and modern relaxation treatments. Our goal is to help every guest feel relaxed, refreshed, and cared for from the moment they arrive.',
                'Siam Wellness Spa คือพื้นที่เพื่อสุขภาพและการผ่อนคลายที่ให้บริการนวดไทยและทรีตเมนต์สมัยใหม่ในบรรยากาศสงบ สะอาด และเป็นมืออาชีพ เป้าหมายของเราคือช่วยให้ลูกค้าทุกคนรู้สึกผ่อนคลาย สดชื่น และได้รับการดูแลอย่างอบอุ่นตั้งแต่ก้าวแรกที่เข้ามา'
              )}
            </p>

            <div className="space-y-4">
              {values.map((v, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0">
                    <v.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`text-foreground/75 ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? v.th : v.en}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}