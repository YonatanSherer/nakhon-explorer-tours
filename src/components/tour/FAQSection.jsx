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
    qEn: 'Can I book a private tour?',
    aEn: 'Yes. The tours are designed for private and small groups, and the schedule can be adjusted based on your needs.',
    qTh: 'สามารถจองทัวร์ส่วนตัวได้ไหม?',
    aTh: 'ได้ ทัวร์ออกแบบมาสำหรับทัวร์ส่วนตัวและกลุ่มเล็ก โดยสามารถปรับเวลาและรูปแบบได้ตามความต้องการ',
  },
  {
    qEn: 'Do you support English-speaking tourists?',
    aEn: 'Yes. The website and service support both English and Thai communication.',
    qTh: 'รองรับนักท่องเที่ยวที่พูดภาษาอังกฤษไหม?',
    aTh: 'รองรับ เว็บไซต์และบริการสามารถสื่อสารได้ทั้งภาษาอังกฤษและภาษาไทย',
  },
  {
    qEn: 'How do I book a tour?',
    aEn: 'You can contact us through LINE, WhatsApp, phone, or email to check availability and confirm the details.',
    qTh: 'จองทัวร์อย่างไร?',
    aTh: 'สามารถติดต่อผ่าน LINE, WhatsApp โทรศัพท์ หรืออีเมล เพื่อตรวจสอบวันว่างและยืนยันรายละเอียด',
  },
  {
    qEn: 'Are the prices real?',
    aEn: 'The prices are placeholders because this is a demo project created for portfolio purposes.',
    qTh: 'ราคานี้เป็นราคาจริงหรือไม่?',
    aTh: 'ราคาเป็นข้อมูลตัวอย่าง เนื่องจากเว็บไซต์นี้เป็นโปรเจกต์ตัวอย่างสำหรับใช้แสดงผลงาน',
  },
  {
    qEn: 'Is this a real tour company?',
    aEn: 'No. This is a fictional demo website created to showcase bilingual travel website design and development.',
    qTh: 'นี่เป็นบริษัททัวร์จริงหรือไม่?',
    aTh: 'ไม่ใช่ เว็บไซต์นี้เป็นโปรเจกต์ตัวอย่างที่สร้างขึ้นเพื่อแสดงความสามารถด้านการออกแบบและพัฒนาเว็บไซต์ท่องเที่ยวสองภาษา',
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
            {t('Need Help?', 'ต้องการความช่วยเหลือ?')}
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
                className="bg-card rounded-xl border border-border/50 px-6 data-[state=open]:shadow-md data-[state=open]:border-primary/20 transition-all"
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