import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const packages = [
  {
    en: 'Relax Package',
    th: 'แพ็กเกจผ่อนคลาย',
    price: '฿600',
    popular: false,
    featuresEn: [
      '60-minute Thai or oil massage',
      'Herbal tea',
      'Great for first-time visitors',
    ],
    featuresTh: [
      'นวดไทยหรือนวดน้ำมัน 60 นาที',
      'ชาสมุนไพร',
      'เหมาะสำหรับลูกค้าที่มาใช้บริการครั้งแรก',
    ],
  },
  {
    en: 'Deep Relax Package',
    th: 'แพ็กเกจผ่อนคลายลึก',
    price: '฿1,100',
    popular: true,
    featuresEn: [
      '90-minute aromatherapy massage',
      'Foot massage add-on',
      'Best for stress relief',
    ],
    featuresTh: [
      'นวดอโรมาเธอราพี 90 นาที',
      'เสริมบริการนวดเท้า',
      'เหมาะสำหรับการคลายความเครียด',
    ],
  },
  {
    en: 'Premium Wellness Package',
    th: 'แพ็กเกจพรีเมียมเวลเนส',
    price: '฿1,600',
    popular: false,
    featuresEn: [
      '120-minute full-body treatment',
      'Aromatherapy + foot massage',
      'Best full spa experience',
    ],
    featuresTh: [
      'ทรีตเมนต์ทั่วร่างกาย 120 นาที',
      'อโรมาเธอราพี + นวดเท้า',
      'ประสบการณ์สปาแบบครบถ้วน',
    ],
  },
];

export default function PackagesSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="packages" className="py-24 md:py-32 bg-secondary/40 relative">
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
            {t('Special Offers', 'ข้อเสนอพิเศษ')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Popular Packages', 'แพ็กเกจยอดนิยม')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 transition-all duration-500 ${
                pkg.popular
                  ? 'bg-primary text-primary-foreground shadow-2xl md:scale-105 md:-my-4'
                  : 'bg-card border border-border/50 hover:shadow-xl'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-accent text-white text-xs font-semibold ${isTh ? 'font-thai' : ''}`}>
                    <Sparkles className="w-3 h-3" />
                    {t('Most Popular', 'ยอดนิยม')}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-display font-semibold mb-2 ${isTh ? 'font-thai text-lg' : ''}`}>
                  {isTh ? pkg.th : pkg.en}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold">{pkg.price}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {(isTh ? pkg.featuresTh : pkg.featuresEn).map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.popular ? 'text-accent' : 'text-primary'}`} />
                    <span className={`text-sm leading-relaxed ${pkg.popular ? 'text-primary-foreground/90' : 'text-foreground/70'} ${isTh ? 'font-thai' : ''}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`block w-full text-center py-3.5 rounded-full font-medium text-sm transition-all hover:-translate-y-0.5 ${
                  pkg.popular
                    ? 'bg-accent text-white hover:bg-accent/90 shadow-lg'
                    : 'bg-primary/10 text-primary hover:bg-primary/15'
                } ${isTh ? 'font-thai' : ''}`}
              >
                {t('Book This Package', 'จองแพ็กเกจนี้')}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}