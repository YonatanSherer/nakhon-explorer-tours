import React, { useState, useEffect } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const LINE_SVG = (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
);

const WA_SVG = (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
);

export default function ContactSection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';
  const [formData, setFormData] = useState({ name: '', contact: '', tour: '', date: '', people: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Listen for tour pre-selection from tour cards / modal
  useEffect(() => {
    const handler = (e) => {
      setFormData(prev => ({ ...prev, tour: e.detail }));
    };
    window.addEventListener('selectTour', handler);
    return () => window.removeEventListener('selectTour', handler);
  }, []);

  const contactInfo = [
    { icon: Phone, labelEn: 'Phone', labelTh: 'โทร', value: '+66 00 000 0000', href: 'tel:+66000000000' },
    { icon: Mail, labelEn: 'Email', labelTh: 'อีเมล', value: 'hello@nakhonexplorerdemo.com', href: 'mailto:hello@nakhonexplorerdemo.com' },
    { icon: MapPin, labelEn: 'Address', labelTh: 'ที่อยู่', valueEn: 'Nakhon Si Thammarat, Thailand', valueTh: 'นครศรีธรรมราช ประเทศไทย', href: null },
    { icon: Clock, labelEn: 'Opening Hours', labelTh: 'เวลาเปิดทำการ', valueEn: 'Daily, 08:00–20:00', valueTh: 'ทุกวัน 08:00–20:00', href: null },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const tourOptions = [
    { en: 'City & Local Life Tour', th: 'ทัวร์เมืองและวิถีชีวิตท้องถิ่น' },
    { en: 'Temple & Culture Tour', th: 'ทัวร์วัดและวัฒนธรรม' },
    { en: 'Nature & Waterfall Tour', th: 'ทัวร์ธรรมชาติและน้ำตก' },
    { en: 'Not sure yet', th: 'ยังไม่แน่ใจ' },
  ];

  const inputClass = `w-full px-4 py-3 rounded-xl border border-border/60 bg-background text-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all ${isTh ? 'font-thai' : ''}`;
  const labelClass = `block text-xs font-medium text-foreground/60 mb-1.5 ${isTh ? 'font-thai' : ''}`;

  return (
    <section id="contact" className="py-24 md:py-32 relative">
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
            {t('Let\'s Plan Together', 'วางแผนด้วยกัน')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground mb-4 ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Plan Your Local Tour', 'วางแผนทริปท้องถิ่นของคุณ')}
          </h2>
          <p className={`text-foreground/60 max-w-xl mx-auto text-sm ${isTh ? 'font-thai' : ''}`}>
            {t(
              'Tell us your travel date, group size, and the type of experience you want. We will help you choose the right tour.',
              'แจ้งวันเดินทาง จำนวนคน และรูปแบบทริปที่คุณสนใจ แล้วเราจะช่วยแนะนำทัวร์ที่เหมาะกับคุณ'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Contact Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6 }}
            className="bg-primary rounded-3xl p-8 text-primary-foreground flex flex-col gap-6"
          >
            <div>
              <h3 className={`font-display text-xl font-semibold mb-6 ${isTh ? 'font-thai' : ''}`}>
                {t('Contact & Booking', 'ติดต่อและจองทัวร์')}
              </h3>

              {/* Quick Action Buttons */}
              <div className="space-y-2.5 mb-6">
                <a
                  href="https://line.me/R/ti/p/@nakhonexplorer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 w-full px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/22 transition-all text-primary-foreground font-medium ${isTh ? 'font-thai' : ''}`}
                >
                  {LINE_SVG}
                  <div>
                    <div className="text-sm font-semibold">{t('Contact on LINE', 'ติดต่อทาง LINE')}</div>
                    <div className="text-xs opacity-60">@nakhonexplorer</div>
                  </div>
                </a>
                <a
                  href="https://wa.me/66000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 w-full px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/22 transition-all text-primary-foreground font-medium ${isTh ? 'font-thai' : ''}`}
                >
                  {WA_SVG}
                  <div>
                    <div className="text-sm font-semibold">{t('Message on WhatsApp', 'ส่งข้อความ WhatsApp')}</div>
                    <div className="text-xs opacity-60">+66 00 000 0000</div>
                  </div>
                </a>
                <a
                  href="mailto:hello@nakhonexplorerdemo.com"
                  className={`flex items-center gap-3 w-full px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/22 transition-all text-primary-foreground font-medium ${isTh ? 'font-thai' : ''}`}
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span className={`text-sm font-semibold ${isTh ? 'font-thai' : ''}`}>{t('Send Email', 'ส่งอีเมล')}</span>
                </a>
                <a
                  href="tel:+66000000000"
                  className={`flex items-center gap-3 w-full px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/22 transition-all text-primary-foreground font-medium ${isTh ? 'font-thai' : ''}`}
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span className={`text-sm font-semibold ${isTh ? 'font-thai' : ''}`}>{t('Call Us', 'โทรหาเรา')}</span>
                </a>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3.5 pt-5 border-t border-white/12 flex-1">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <item.icon className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                  <div>
                    <p className={`text-xs text-primary-foreground/50 mb-0.5 ${isTh ? 'font-thai' : ''}`}>
                      {isTh ? item.labelTh : item.labelEn}
                    </p>
                    {item.href ? (
                      <a href={item.href} className={`text-sm hover:text-accent transition-colors ${isTh ? 'font-thai' : ''}`}>
                        {item.value}
                      </a>
                    ) : (
                      <p className={`text-sm ${isTh ? 'font-thai' : ''}`}>
                        {isTh ? (item.valueTh || item.value) : (item.valueEn || item.value)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className={`text-xs text-primary-foreground/35 pt-4 border-t border-white/12 ${isTh ? 'font-thai' : ''}`}>
              {t(
                'This is a demo project. Contact details are placeholders.',
                'นี่คือเว็บไซต์ตัวอย่าง รายละเอียดการติดต่อเป็นข้อมูลสมมติ'
              )}
            </p>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="bg-card rounded-3xl p-8 border border-border/50 h-full">
              <h3 className={`font-display text-xl font-semibold text-foreground mb-6 ${isTh ? 'font-thai' : ''}`}>
                {t('Booking Inquiry', 'ส่งคำถามและจอง')}
              </h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle className="w-16 h-16 text-primary mb-4" />
                  <h4 className={`font-display text-xl font-semibold text-foreground mb-3 ${isTh ? 'font-thai' : ''}`}>
                    {t('Thank you!', 'ขอบคุณครับ/ค่ะ')}
                  </h4>
                  <p className={`text-foreground/60 text-sm max-w-sm leading-relaxed ${isTh ? 'font-thai' : ''}`}>
                    {t(
                      'This is a demo form. In a real website, your inquiry would be sent to the tour provider.',
                      'นี่คือฟอร์มตัวอย่าง หากเป็นเว็บไซต์จริง ข้อมูลของคุณจะถูกส่งไปยังผู้ให้บริการทัวร์'
                    )}
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', contact: '', tour: '', date: '', people: '', message: '' }); }}
                    className={`mt-6 px-6 py-2.5 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/15 transition-colors ${isTh ? 'font-thai' : ''}`}
                  >
                    {t('Send another inquiry', 'ส่งคำถามใหม่')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>{t('Name', 'ชื่อ')} *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t('Your name', 'ชื่อของคุณ')}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>{t('Email or Phone', 'อีเมลหรือเบอร์โทร')} *</label>
                      <input
                        type="text"
                        required
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        placeholder={t('email@example.com or +66...', 'อีเมล หรือ เบอร์โทร')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>{t('Preferred Tour', 'ทัวร์ที่สนใจ')}</label>
                      <select
                        value={formData.tour}
                        onChange={(e) => setFormData({ ...formData, tour: e.target.value })}
                        className={inputClass}
                      >
                        <option value="">{t('Select a tour...', 'เลือกทัวร์...')}</option>
                        {tourOptions.map((opt, i) => (
                          <option key={i} value={opt.en}>{isTh ? opt.th : opt.en}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>{t('Travel Date', 'วันที่ต้องการเดินทาง')}</label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>{t('Number of People', 'จำนวนคน')}</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={formData.people}
                      onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                      placeholder={t('e.g. 2', 'เช่น 2')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>{t('Message', 'ข้อความเพิ่มเติม')}</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t('Tell us more about your trip, preferences, or questions...', 'บอกเล่าเพิ่มเติมเกี่ยวกับทริป ความสนใจ หรือคำถามของคุณ...')}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-full bg-accent text-white font-medium text-sm hover:bg-accent/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed ${isTh ? 'font-thai' : ''}`}
                  >
                    {submitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {t('Send Inquiry', 'ส่งคำถาม')}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 rounded-3xl overflow-hidden border border-border/50 h-64 md:h-80"
        >
          <iframe
            title="Nakhon Si Thammarat Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=99.9198%2C8.3800%2C100.0598%2C8.5000&layer=mapnik&marker=8.43261%2C99.96267"
            className="w-full h-full"
            style={{ border: 0, filter: 'saturate(0.8) contrast(0.95)' }}
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}