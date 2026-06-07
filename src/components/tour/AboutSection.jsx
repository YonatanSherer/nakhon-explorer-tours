import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Heart, Languages, MessageCircle } from 'lucide-react';

const ABOUT_IMG = 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/40805dcd7_generated_image.png';

const values = [
  {
    icon: Heart,
    en: 'Friendly local-style experiences',
    th: 'ประสบการณ์เที่ยวแบบท้องถิ่นที่เป็นกันเอง',
  },
  {
    icon: Languages,
    en: 'English and Thai communication',
    th: 'สื่อสารได้ทั้งภาษาไทยและอังกฤษ',
  },
  {
    icon: MessageCircle,
    en: 'Easy booking through LINE or WhatsApp',
    th: 'จองง่ายผ่าน LINE หรือ WhatsApp',
  },
];

export default function AboutSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Decorative blobs */}
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-80 h-80 bg-accent/6 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />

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
                alt="Local tour experience in Nakhon Si Thammarat"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 bg-card rounded-2xl shadow-xl p-5 border border-border/50">
              <div className="text-3xl font-display font-bold text-primary mb-0.5">100%</div>
              <div className={`text-xs text-muted-foreground ${isTh ? 'font-thai' : ''}`}>
                {t('Local experience', 'ประสบการณ์แท้จากท้องถิ่น')}
              </div>
            </div>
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
              {t('About Nakhon Explorer Tours', 'เกี่ยวกับ Nakhon Explorer Tours')}
            </h2>

            <p className={`text-foreground/65 leading-relaxed mb-8 text-base md:text-lg ${isTh ? 'font-thai text-base' : ''}`}>
              {t(
                'Nakhon Explorer Tours helps travelers discover Nakhon Si Thammarat through friendly local-style experiences. From temples and culture to markets, viewpoints, waterfalls, and hidden local places, the tours are designed for visitors who want an easy, warm, and memorable way to explore Southern Thailand.',
                'Nakhon Explorer Tours ช่วยให้นักเดินทางได้รู้จักนครศรีธรรมราชผ่านประสบการณ์ท่องเที่ยวแบบท้องถิ่นที่เป็นกันเอง ตั้งแต่วัดและวัฒนธรรม ตลาด จุดชมวิว น้ำตก ไปจนถึงสถานที่น่าสนใจที่ซ่อนอยู่ในชุมชน เหมาะสำหรับผู้ที่ต้องการเที่ยวภาคใต้ของไทยอย่างสะดวก อบอุ่น และน่าจดจำ'
              )}
            </p>

            <div className="space-y-4">
              {values.map((v, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/60 hover:bg-secondary transition-colors duration-200">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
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