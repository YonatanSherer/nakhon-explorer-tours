import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    qEn: 'Do I need to book in advance?',
    aEn: 'Booking in advance is recommended, but same-day appointments may be available.',
    qTh: 'ต้องจองล่วงหน้าหรือไม่?',
    aTh: 'แนะนำให้จองล่วงหน้า แต่บางวันอาจมีคิวว่างสำหรับการจองภายในวันเดียวกัน',
  },
  {
    qEn: 'Can I book through WhatsApp or LINE?',
    aEn: 'Yes, visitors can contact the spa through WhatsApp or LINE.',
    qTh: 'สามารถจองผ่าน WhatsApp หรือ LINE ได้ไหม?',
    aTh: 'ได้ ลูกค้าสามารถติดต่อและจองผ่าน WhatsApp หรือ LINE ได้',
  },
  {
    qEn: 'What should I wear for a Thai massage?',
    aEn: 'Comfortable clothing is recommended. The spa may provide suitable clothing when needed.',
    qTh: 'ควรแต่งตัวอย่างไรสำหรับการนวดไทย?',
    aTh: 'แนะนำให้สวมเสื้อผ้าที่สบาย และทางสปาอาจมีชุดที่เหมาะสมให้เปลี่ยนตามความจำเป็น',
  },
  {
    qEn: 'Do you offer treatments for couples?',
    aEn: 'Yes, couples massage packages are available.',
    qTh: 'มีบริการนวดสำหรับคู่รักไหม?',
    aTh: 'มี เรามีแพ็กเกจนวดสำหรับคู่รัก เพื่อน หรือครอบครัว',
  },
  {
    qEn: 'Is this a real business?',
    aEn: 'This is a demo project created to showcase business website design and development capabilities.',
    qTh: 'นี่เป็นธุรกิจจริงหรือไม่?',
    aTh: 'เว็บไซต์นี้เป็นโปรเจกต์ตัวอย่างที่สร้างขึ้นเพื่อแสดงความสามารถด้านการออกแบบและพัฒนาเว็บไซต์ธุรกิจ',
  },
];

export default function FAQSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="faq" className="py-24 md:py-32 bg-secondary/40 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 ${isTh ? 'font-thai tracking-normal' : ''}`}>
            {t('Questions', 'คำถาม')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Frequently Asked Questions', 'คำถามที่พบบ่อย')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card rounded-xl border border-border/50 px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className={`text-left py-5 hover:no-underline text-foreground font-medium ${isTh ? 'font-thai text-sm' : 'text-sm md:text-base'}`}>
                  <span lang={isTh ? 'th' : 'en'}>
                    {isTh ? faq.qTh : faq.qEn}
                  </span>
                </AccordionTrigger>
                <AccordionContent className={`pb-5 text-foreground/65 leading-relaxed ${isTh ? 'font-thai text-sm' : 'text-sm'}`}>
                  <span lang={isTh ? 'th' : 'en'}>
                    {isTh ? faq.aTh : faq.aEn}
                  </span>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}