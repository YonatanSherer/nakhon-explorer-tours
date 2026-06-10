import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const packages = [
  {
    en: 'Essential Explorer',
    th: 'แพ็กเกจ Essential Explorer',
    price: '฿1,200',
    priceLabel: '/ group',
    priceLabelTh: '/ กลุ่ม',
    popular: false,
    featuresEn: [
      'Friendly local guide',
      'Pre-planned tour route',
      'English and Thai communication',
      'Meeting-point pickup',
      'Ideal for independent travelers',
    ],
    featuresTh: [
      'ไกด์ท้องถิ่นที่เป็นกันเอง',
      'เส้นทางทัวร์ที่วางแผนไว้แล้ว',
      'สื่อสารได้ทั้งภาษาไทยและอังกฤษ',
      'พบกันที่จุดนัดหมาย',
      'เหมาะสำหรับนักเดินทางที่เดินทางด้วยตนเอง',
    ],
    btnEn: 'Choose Essential',
    btnTh: 'เลือกแพ็กเกจนี้',
  },
  {
    en: 'Comfort Explorer',
    th: 'แพ็กเกจ Comfort Explorer',
    price: '฿2,400',
    priceLabel: '/ group',
    priceLabelTh: '/ กลุ่ม',
    popular: true,
    badgeEn: 'Best Choice',
    badgeTh: 'แนะนำ',
    featuresEn: [
      'Friendly local guide',
      'Private local transportation',
      'Flexible pickup location',
      'Planned photo and rest stops',
      'Flexible itinerary adjustments',
    ],
    featuresTh: [
      'ไกด์ท้องถิ่นที่เป็นกันเอง',
      'รถรับส่งส่วนตัวในพื้นที่',
      'เลือกจุดรับได้อย่างยืดหยุ่น',
      'มีจุดพักและจุดถ่ายรูปตามแผน',
      'ปรับเส้นทางได้ตามความเหมาะสม',
    ],
    btnEn: 'Choose Comfort',
    btnTh: 'เลือกแพ็กเกจนี้',
  },
  {
    en: 'Complete Day Explorer',
    th: 'แพ็กเกจ Complete Day Explorer',
    price: '฿3,500',
    priceLabel: '/ group',
    priceLabelTh: '/ กลุ่ม',
    popular: false,
    featuresEn: [
      'Full-day private local experience',
      'Local guide and private transportation',
      'Hotel pickup and return',
      'Flexible itinerary',
      'Selected local refreshment or snack',
      'Best for families and small groups',
    ],
    featuresTh: [
      'ทัวร์ส่วนตัวเต็มวัน',
      'ไกด์ท้องถิ่นพร้อมรถรับส่งส่วนตัว',
      'รับและส่งที่โรงแรม',
      'ปรับแผนการเดินทางได้',
      'มีเครื่องดื่มหรือของว่างท้องถิ่นที่เลือกไว้',
      'เหมาะสำหรับครอบครัวและกลุ่มเล็ก',
    ],
    btnEn: 'Choose Complete',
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
          className="text-center mb-6"
        >
          <span className={`inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 ${isTh ? 'font-thai tracking-normal' : ''}`}>
            {t('Service Levels', 'ระดับบริการ')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground mb-4 ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Tour Packages', 'แพ็กเกจทัวร์')}
          </h2>
          <p className={`text-foreground/60 max-w-2xl mx-auto text-base mb-12 ${isTh ? 'font-thai text-sm' : ''}`}>
            {t(
              'Choose the level of service that best fits your trip, from a simple guided experience to a complete private day tour.',
              'เลือกระดับบริการที่เหมาะกับทริปของคุณ ตั้งแต่บริการไกด์แบบเรียบง่ายไปจนถึงทัวร์ส่วนตัวเต็มวันแบบครบถ้วน'
            )}
          </p>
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
                  <span className="text-3xl font-display font-bold">{t('From', 'เริ่มต้น')}</span>
                  <span className="text-4xl font-display font-bold ml-1">{pkg.price}</span>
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

        {/* Disclaimer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`text-center text-xs text-foreground/40 mt-10 max-w-2xl mx-auto leading-relaxed ${isTh ? 'font-thai' : ''}`}
        >
          {t(
            'Tour entrance fees, meals, and additional activities may vary depending on the selected itinerary. All prices shown are demo placeholders.',
            'ค่าเข้าชมสถานที่ อาหาร และกิจกรรมเพิ่มเติมอาจแตกต่างกันตามเส้นทางที่เลือก ราคาทั้งหมดเป็นข้อมูลตัวอย่างสำหรับเว็บไซต์สาธิต'
          )}
        </motion.p>
      </div>
    </section>
  );
}