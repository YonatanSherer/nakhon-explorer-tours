import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    en: '"Very relaxing experience. The place was clean, calm, and easy to book."',
    th: '"ประสบการณ์ที่ผ่อนคลายมาก สถานที่สะอาด บรรยากาศสงบ และจองคิวง่าย"',
    nameEn: 'Emma',
    nameTh: 'เอ็มม่า',
    roleEn: 'Tourist',
    roleTh: 'นักท่องเที่ยว',
    stars: 5,
  },
  {
    en: '"Professional therapists and a peaceful atmosphere. Highly recommended."',
    th: '"นักบำบัดมืออาชีพและบรรยากาศเงียบสงบ แนะนำมากค่ะ"',
    nameEn: 'Daniel',
    nameTh: 'แดเนียล',
    roleEn: 'Local Customer',
    roleTh: 'ลูกค้าในพื้นที่',
    stars: 5,
  },
  {
    en: '"Perfect after a long day of travel. I booked through WhatsApp and it was very easy."',
    th: '"เหมาะมากหลังจากเดินทางมาทั้งวัน จองผ่าน WhatsApp ได้ง่ายมาก"',
    nameEn: 'Sofia',
    nameTh: 'โซเฟีย',
    roleEn: 'Traveler',
    roleTh: 'นักเดินทาง',
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="reviews" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 ${isTh ? 'font-thai tracking-normal' : ''}`}>
            {t('Testimonials', 'คำรับรอง')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('What Customers Say', 'เสียงจากลูกค้า')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card rounded-2xl p-8 border border-border/50 hover:shadow-lg transition-all duration-500 relative"
            >
              <Quote className="w-8 h-8 text-accent/20 absolute top-6 right-6" />
              
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: review.stars }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className={`text-foreground/75 leading-relaxed mb-6 italic ${isTh ? 'font-thai text-sm' : 'text-sm'}`}>
                <span lang={isTh ? 'th' : 'en'}>
                  {isTh ? review.th : review.en}
                </span>
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {(isTh ? review.nameTh : review.nameEn).charAt(0)}
                  </span>
                </div>
                <div>
                  <p className={`font-medium text-foreground text-sm ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? review.nameTh : review.nameEn}
                  </p>
                  <p className={`text-xs text-muted-foreground ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? review.roleTh : review.roleEn}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}