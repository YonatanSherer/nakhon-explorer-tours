import React, { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Clock, Users, Banknote, Sparkles, MapPin, Landmark, TreePine, ChevronRight } from 'lucide-react';
import TourDetailModal from './TourDetailModal';

const tours = [
  {
    key: 'city',
    icon: MapPin,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    en: 'City & Local Life Tour',
    th: 'ทัวร์เมืองและวิถีชีวิตท้องถิ่น',
    descEn: 'Explore local streets, markets, viewpoints, and everyday life with a friendly local guide. Perfect for first-time visitors.',
    descTh: 'สำรวจย่านท้องถิ่น ตลาด จุดชมวิว และวิถีชีวิตประจำวันไปกับไกด์ท้องถิ่นที่เป็นกันเอง เหมาะสำหรับผู้มาเที่ยวครั้งแรก',
    durationEn: '3–4 hours',
    durationTh: '3–4 ชั่วโมง',
    groupEn: '1–6 people',
    groupTh: '1–6 คน',
    price: 'From ฿1,200 / group',
    priceTh: 'เริ่มต้น ฿1,200 / กลุ่ม',
    popular: false,
  },
  {
    key: 'temple',
    icon: Landmark,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    en: 'Temple & Culture Tour',
    th: 'ทัวร์วัดและวัฒนธรรม',
    descEn: 'Visit beautiful temples, learn about Thai traditions, and discover the cultural stories behind important local places.',
    descTh: 'เยี่ยมชมวัดสวยงาม เรียนรู้ประเพณีไทย และค้นพบเรื่องราวทางวัฒนธรรมของสถานที่สำคัญในท้องถิ่น',
    durationEn: 'Half day',
    durationTh: 'ครึ่งวัน',
    groupEn: '1–8 people',
    groupTh: '1–8 คน',
    price: 'From ฿1,800 / group',
    priceTh: 'เริ่มต้น ฿1,800 / กลุ่ม',
    popular: true,
  },
  {
    key: 'nature',
    icon: TreePine,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    en: 'Nature & Waterfall Tour',
    th: 'ทัวร์ธรรมชาติและน้ำตก',
    descEn: 'Enjoy fresh air, scenic nature, waterfalls, and peaceful local places away from busy tourist areas.',
    descTh: 'สัมผัสอากาศสดชื่น ธรรมชาติ น้ำตก และสถานที่เงียบสงบ ห่างจากความวุ่นวายของแหล่งท่องเที่ยวหลัก',
    durationEn: 'Full day',
    durationTh: 'เต็มวัน',
    groupEn: '1–6 people',
    groupTh: '1–6 คน',
    price: 'From ฿2,500 / group',
    priceTh: 'เริ่มต้น ฿2,500 / กลุ่ม',
    popular: false,
  },
];

const tourKeyToContactOption = {
  city: 'City & Local Life Tour',
  temple: 'Temple & Culture Tour',
  nature: 'Nature & Waterfall Tour',
};

export default function ToursSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';
  const [modalTour, setModalTour] = useState(null);

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBook = (tourKey) => {
    setModalTour(null);
    // Pre-select tour in contact form via a custom event
    const tourOption = tourKeyToContactOption[tourKey];
    window.dispatchEvent(new CustomEvent('selectTour', { detail: tourOption }));
    setTimeout(() => handleNavClick('#contact'), 100);
  };

  return (
    <>
      <section id="tours" className="py-24 md:py-32 relative">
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
              {t('Explore with Us', 'ออกเดินทางกับเรา')}
            </span>
            <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground mb-4 ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
              {t('Popular Tours', 'ทัวร์ยอดนิยม')}
            </h2>
            <p className={`text-foreground/60 max-w-xl mx-auto text-base ${isTh ? 'font-thai text-sm' : ''}`}>
              {t(
                'Choose a local experience designed for travelers who want to see more than the usual tourist spots.',
                'เลือกประสบการณ์ท้องถิ่นสำหรับนักเดินทางที่อยากเห็นมากกว่าสถานที่ท่องเที่ยวทั่วไป'
              )}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {tours.map((tour, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`group relative bg-card rounded-2xl p-8 border transition-all duration-500 flex flex-col ${
                  tour.popular
                    ? 'border-primary/30 shadow-xl hover:shadow-2xl'
                    : 'border-border/50 hover:border-primary/20 hover:shadow-xl'
                }`}
              >
                {tour.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-accent text-white text-xs font-semibold shadow-md ${isTh ? 'font-thai' : ''}`}>
                      <Sparkles className="w-3 h-3" />
                      {t('Most Popular', 'ยอดนิยม')}
                    </span>
                  </div>
                )}

                <div className={`w-14 h-14 rounded-2xl ${tour.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <tour.icon className={`w-7 h-7 ${tour.color}`} />
                </div>

                <h3 className={`text-xl font-display font-semibold text-foreground mb-3 ${isTh ? 'font-thai text-lg' : ''}`}>
                  {isTh ? tour.th : tour.en}
                </h3>

                <p className={`text-foreground/60 leading-relaxed mb-6 text-sm flex-1 ${isTh ? 'font-thai' : ''}`}>
                  {isTh ? tour.descTh : tour.descEn}
                </p>

                {/* Details */}
                <div className="space-y-2 mb-6 py-4 border-t border-b border-border/40">
                  <div className="flex items-center gap-2 text-sm text-foreground/60">
                    <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className={isTh ? 'font-thai' : ''}>
                      {isTh ? tour.durationTh : tour.durationEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground/60">
                    <Users className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className={isTh ? 'font-thai' : ''}>
                      {isTh ? tour.groupTh : tour.groupEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                    <Banknote className="w-4 h-4 flex-shrink-0" />
                    <span className={isTh ? 'font-thai' : ''}>
                      {isTh ? tour.priceTh : tour.price}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="space-y-2">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent('selectTour', { detail: tourKeyToContactOption[tour.key] }));
                      setTimeout(() => handleNavClick('#contact'), 100);
                    }}
                    className={`block w-full text-center py-3 rounded-full font-medium text-sm transition-all hover:-translate-y-0.5 ${
                      tour.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md'
                        : 'bg-primary/10 text-primary hover:bg-primary/15'
                    } ${isTh ? 'font-thai' : ''}`}
                  >
                    {t('Book This Tour', 'จองทัวร์นี้')}
                  </a>
                  <button
                    onClick={() => setModalTour(tour.key)}
                    className={`flex items-center justify-center gap-1.5 w-full py-2 text-sm text-foreground/50 hover:text-primary transition-colors ${isTh ? 'font-thai' : ''}`}
                  >
                    {t('View Tour Details', 'ดูรายละเอียดทัวร์')}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {modalTour && (
        <TourDetailModal
          tourKey={modalTour}
          onClose={() => setModalTour(null)}
          onBook={() => handleBook(modalTour)}
        />
      )}
    </>
  );
}