import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    en: '"Very friendly guide and a beautiful local experience. We saw places we would never find alone."',
    th: '"ไกด์เป็นกันเองมาก และเป็นประสบการณ์ท้องถิ่นที่สวยงาม ได้ไปเห็นสถานที่ที่คงหาเองไม่เจอ"',
    nameEn: 'Emma',
    nameTh: 'เอ็มม่า',
    roleEn: 'Traveler',
    roleTh: 'นักเดินทาง',
    stars: 5,
    avatar: 'E',
    avatarColor: 'bg-rose-100 text-rose-600',
  },
  {
    en: '"The temple and culture tour was clear, comfortable, and well organized. Great for first-time visitors."',
    th: '"ทัวร์วัดและวัฒนธรรมเข้าใจง่าย เดินทางสบาย และจัดการดีมาก เหมาะสำหรับคนมาเที่ยวครั้งแรก"',
    nameEn: 'Daniel',
    nameTh: 'แดเนียล',
    roleEn: 'Tourist',
    roleTh: 'นักท่องเที่ยว',
    stars: 5,
    avatar: 'D',
    avatarColor: 'bg-sky-100 text-sky-600',
  },
  {
    en: '"Booking through LINE was simple. The nature trip was peaceful and perfect for our small group."',
    th: '"จองผ่าน LINE ง่ายมาก ทริปธรรมชาติสงบและเหมาะกับกลุ่มเล็กของเรามาก"',
    nameEn: 'Sofia',
    nameTh: 'โซเฟีย',
    roleEn: 'Small Group Traveler',
    roleTh: 'นักเดินทางกลุ่มเล็ก',
    stars: 5,
    avatar: 'S',
    avatarColor: 'bg-amber-100 text-amber-600',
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
            {t('Traveler Reviews', 'เสียงจากนักเดินทาง')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('What Travelers Say', 'เสียงจากนักเดินทาง')}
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
              className="bg-card rounded-2xl p-8 border border-border/50 hover:shadow-xl transition-all duration-500 relative flex flex-col"
            >
              <Quote className="w-8 h-8 text-accent/20 absolute top-6 right-6" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: review.stars }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className={`text-foreground/75 leading-relaxed mb-6 italic flex-1 ${isTh ? 'font-thai text-sm' : 'text-sm'}`}>
                <span lang={isTh ? 'th' : 'en'}>
                  {isTh ? review.th : review.en}
                </span>
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                <div className={`w-10 h-10 rounded-full ${review.avatarColor} flex items-center justify-center`}>
                  <span className="text-sm font-bold">{review.avatar}</span>
                </div>
                <div>
                  <p className={`font-semibold text-foreground text-sm ${isTh ? 'font-thai' : ''}`}>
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