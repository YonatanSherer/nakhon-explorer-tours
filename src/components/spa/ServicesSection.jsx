import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Flower2, Droplets, Footprints, Wind, Heart } from 'lucide-react';

const services = [
  {
    icon: Flower2,
    en: 'Traditional Thai Massage',
    th: 'นวดไทยแผนโบราณ',
    descEn: 'A classic full-body treatment focused on stretching, pressure points, and relaxation.',
    descTh: 'การนวดทั่วร่างกายที่ช่วยยืดกล้ามเนื้อ คลายจุดตึง และเพิ่มความผ่อนคลาย',
    duration: { en: '60 min', th: '60 นาที' },
    price: '฿600',
  },
  {
    icon: Droplets,
    en: 'Oil Massage',
    th: 'นวดน้ำมัน',
    descEn: 'A relaxing massage using smooth oil techniques to reduce stress and tension.',
    descTh: 'การนวดด้วยน้ำมันเพื่อช่วยลดความเครียด คลายกล้ามเนื้อ และให้ความรู้สึกผ่อนคลาย',
    duration: { en: '60 min', th: '60 นาที' },
    price: '฿600',
  },
  {
    icon: Footprints,
    en: 'Foot Massage',
    th: 'นวดเท้า',
    descEn: 'A focused treatment for tired feet and lower legs, ideal after travel or long days.',
    descTh: 'การนวดเท้าและขาส่วนล่าง เหมาะสำหรับผู้ที่เดินทางหรือยืนนาน',
    duration: { en: '60 min', th: '60 นาที' },
    price: '฿600',
  },
  {
    icon: Wind,
    en: 'Aromatherapy Massage',
    th: 'นวดอโรมาเธอราพี',
    descEn: 'A calming experience using gentle massage and relaxing scents.',
    descTh: 'การนวดเบา ๆ พร้อมกลิ่นหอมเพื่อช่วยให้ร่างกายและจิตใจผ่อนคลาย',
    duration: { en: '90 min', th: '90 นาที' },
    price: '฿900',
  },
  {
    icon: Heart,
    en: 'Couples Massage',
    th: 'นวดสำหรับคู่รัก',
    descEn: 'A shared spa experience for couples, friends, or family members.',
    descTh: 'ประสบการณ์สปาสำหรับคู่รัก เพื่อน หรือครอบครัวที่ต้องการผ่อนคลายร่วมกัน',
    duration: { en: '120 min', th: '120 นาที' },
    price: '฿1,200',
  },
];

export default function ServicesSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="services" className="py-24 md:py-32 relative">
      {/* Decorative */}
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
            {t('What We Offer', 'สิ่งที่เรามอบให้')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Our Services', 'บริการของเรา')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-card rounded-2xl p-8 border border-border/50 hover:border-accent/30 hover:shadow-xl transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/8 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors duration-500">
                <service.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors duration-500" />
              </div>

              <h3 className={`text-xl font-display font-semibold text-foreground mb-3 ${isTh ? 'font-thai text-lg' : ''}`}>
                {isTh ? service.th : service.en}
              </h3>

              <p className={`text-foreground/60 leading-relaxed mb-6 text-sm ${isTh ? 'font-thai' : ''}`}>
                {isTh ? service.descTh : service.descEn}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-border/40">
                <span className={`text-sm text-muted-foreground ${isTh ? 'font-thai' : ''}`}>
                  {isTh ? service.duration.th : service.duration.en}
                </span>
                <span className="text-lg font-display font-semibold text-accent">
                  {t('from ', 'เริ่มต้น ')}{service.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}