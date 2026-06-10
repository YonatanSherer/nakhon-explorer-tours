import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Compass, CalendarDays, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Compass,
    stepNum: '01',
    titleEn: 'Choose Your Experience',
    titleTh: 'เลือกประสบการณ์ของคุณ',
    descEn: 'Select the tour and service package that best match your interests, schedule, and group size.',
    descTh: 'เลือกทัวร์และแพ็กเกจบริการที่เหมาะกับความสนใจ เวลา และจำนวนผู้เดินทางของคุณ',
  },
  {
    icon: CalendarDays,
    stepNum: '02',
    titleEn: 'Send Your Trip Details',
    titleTh: 'ส่งรายละเอียดทริป',
    descEn: 'Tell us your preferred date, number of travelers, pickup needs, and any special requests.',
    descTh: 'แจ้งวันที่ต้องการเดินทาง จำนวนผู้เดินทาง จุดรับ และคำขอพิเศษของคุณ',
  },
  {
    icon: CheckCircle,
    stepNum: '03',
    titleEn: 'Confirm and Explore',
    titleTh: 'ยืนยันและออกเดินทาง',
    descEn: 'Review the proposed itinerary, confirm the details, and get ready to explore Nakhon Si Thammarat.',
    descTh: 'ตรวจสอบแผนการเดินทาง ยืนยันรายละเอียด และเตรียมพร้อมออกสำรวจนครศรีธรรมราช',
  },
];

export default function HowItWorksSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="how-it-works" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 ${isTh ? 'font-thai tracking-normal' : ''}`}>
            {t('Simple Process', 'ขั้นตอนง่าย ๆ')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('How Booking Works', 'ขั้นตอนการจอง')}
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connecting line – desktop only */}
          <div className="hidden md:block absolute top-12 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-border via-primary/30 to-border" aria-hidden="true" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.55, delay: i * 0.15 }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Icon circle */}
              <div className="relative mb-6 z-10">
                <div className="w-24 h-24 rounded-full bg-background border-2 border-border/60 flex items-center justify-center shadow-md group-hover:border-primary transition-colors">
                  <div className="w-16 h-16 rounded-full bg-primary/8 flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                {/* Step number badge */}
                <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  {i + 1}
                </span>
              </div>

              <h3 className={`font-display text-xl font-semibold text-foreground mb-3 ${isTh ? 'font-thai text-lg' : ''}`}>
                {isTh ? step.titleTh : step.titleEn}
              </h3>

              <p className={`text-foreground/60 text-sm leading-relaxed max-w-xs ${isTh ? 'font-thai' : ''}`}>
                {isTh ? step.descTh : step.descEn}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-center mt-14"
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-medium text-base hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${isTh ? 'font-thai' : ''}`}
          >
            {t('Start Planning Your Tour', 'เริ่มวางแผนทริปของคุณ')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}