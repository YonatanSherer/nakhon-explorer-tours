import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const packages = [
  {
    en: 'Quick City Explorer',
    th: 'แพ็กเกจเที่ยวเมืองแบบสั้น',
    price: '฿1,200',
    priceLabel: '/ group',
    priceLabelTh: '/ กลุ่ม',
    popular: false,
    featuresEn: [
      '3-hour local city tour',
      'Market or old town stop',
      'Local viewpoint',
      'Great for first-time visitors',
    ],
    featuresTh: [
      'ทัวร์เมือง 3 ชั่วโมง',
      'แวะตลาดหรือย่านเมืองเก่า',
      'จุดชมวิวท้องถิ่น',
      'เหมาะสำหรับผู้มาเที่ยวครั้งแรก',
    ],
    btnEn: 'Choose Package',
    btnTh: 'เลือกแพ็กเกจนี้',
  },
  {
    en: 'Culture Half-Day Trip',
    th: 'แพ็กเกจวัฒนธรรมครึ่งวัน',
    price: '฿1,800',
    priceLabel: '/ group',
    priceLabelTh: '/ กลุ่ม',
    popular: true,
    badgeEn: 'Best Choice',
    badgeTh: 'แนะนำ',
    featuresEn: [
      'Temple and culture route',
      'Local guide',
      'Photo stops',
      'Flexible schedule',
    ],
    featuresTh: [
      'เส้นทางวัดและวัฒนธรรม',
      'ไกด์ท้องถิ่น',
      'จุดถ่ายรูป',
      'ปรับเวลาได้ยืดหยุ่น',
    ],
    btnEn: 'Choose Package',
    btnTh: 'เลือกแพ็กเกจนี้',
  },
  {
    en: 'Nature Full-Day Escape',
    th: 'แพ็กเกจธรรมชาติเต็มวัน',
    price: '฿2,500',
    priceLabel: '/ group',
    priceLabelTh: '/ กลุ่ม',
    popular: false,
    featuresEn: [
      'Waterfall or nature route',
      'Scenic local spots',
      'Comfortable travel pace',
      'Best for nature lovers',
    ],
    featuresTh: [
      'เส้นทางน้ำตกหรือธรรมชาติ',
      'จุดชมวิวและสถานที่ท้องถิ่น',
      'เดินทางในจังหวะสบาย ๆ',
      'เหมาะสำหรับคนรักธรรมชาติ',
    ],
    btnEn: 'Choose Package',
    btnTh: 'เลือกแพ็กเกจนี้',
  },
];

export default function PackagesSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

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
            {t('Ready to Go', 'พร้อมออกเดินทาง')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Tour Packages', 'แพ็กเกจทัวร์')}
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
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-accent text-white text-xs font-semibold shadow-md ${isTh ? 'font-thai' : ''}`}>
                    <Sparkles className="w-3 h-3" />
                    {isTh ? pkg.badgeTh : pkg.badgeEn}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-display font-semibold mb-3 ${isTh ? 'font-thai text-lg' : ''}`}>
                  {isTh ? pkg.th : pkg.en}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold">{pkg.price}</span>
                  <span className={`text-sm opacity-60 ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? pkg.priceLabelTh : pkg.priceLabel}
                  </span>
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
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className={`block w-full text-center py-3.5 rounded-full font-medium text-sm transition-all hover:-translate-y-0.5 ${
                  pkg.popular
                    ? 'bg-accent text-white hover:bg-accent/90 shadow-lg'
                    : 'bg-primary/10 text-primary hover:bg-primary/15'
                } ${isTh ? 'font-thai' : ''}`}
              >
                {isTh ? pkg.btnTh : pkg.btnEn}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}