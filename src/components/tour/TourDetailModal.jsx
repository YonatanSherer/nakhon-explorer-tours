import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Users, Languages, MapPin, Check, X as XIcon, AlertCircle } from 'lucide-react';

const tourDetails = [
  {
    key: 'city',
    titleEn: 'City & Local Life Tour',
    titleTh: 'ทัวร์เมืองและวิถีชีวิตท้องถิ่น',
    overviewEn: 'Discover the everyday character of Nakhon Si Thammarat through local streets, markets, viewpoints, and community areas with a friendly guide.',
    overviewTh: 'สัมผัสเสน่ห์ในชีวิตประจำวันของนครศรีธรรมราช ผ่านย่านท้องถิ่น ตลาด จุดชมวิว และชุมชนต่าง ๆ พร้อมไกด์ที่เป็นกันเอง',
    itineraryEn: [
      'Meet the guide at the agreed meeting point',
      'Explore a local market or old-town area',
      'Visit a local viewpoint or cultural stop',
      'Discover local food, streets, and community life',
      'Finish at an agreed central location',
    ],
    itineraryTh: [
      'พบไกด์ที่จุดนัดหมาย',
      'สำรวจตลาดท้องถิ่นหรือย่านเมืองเก่า',
      'เยี่ยมชมจุดชมวิวหรือสถานที่ทางวัฒนธรรม',
      'สัมผัสอาหาร ถนน และวิถีชีวิตในชุมชน',
      'สิ้นสุดทัวร์ที่จุดกลางเมืองตามที่ตกลงกัน',
    ],
    durationEn: 'Approximately 3–4 hours',
    durationTh: 'ประมาณ 3–4 ชั่วโมง',
    groupEn: '1–6 people',
    groupTh: '1–6 คน',
    meetingEn: 'Central meeting point; hotel pickup may be available depending on package',
    meetingTh: 'จุดนัดหมายกลางเมือง รับที่โรงแรมได้ขึ้นอยู่กับแพ็กเกจที่เลือก',
    includedEn: ['Local guide', 'Planned walking or local sightseeing route', 'Help with local recommendations'],
    includedTh: ['ไกด์ท้องถิ่น', 'เส้นทางเดินหรือชมสถานที่ท้องถิ่นที่วางแผนไว้', 'คำแนะนำสถานที่ท้องถิ่น'],
    excludedEn: ['Food and drinks unless specified', 'Entrance fees', 'Transportation unless included in package', 'Personal expenses'],
    excludedTh: ['อาหารและเครื่องดื่ม (ยกเว้นกรณีระบุไว้)', 'ค่าเข้าชมสถานที่', 'ค่าพาหนะ (ยกเว้นกรณีรวมในแพ็กเกจ)', 'ค่าใช้จ่ายส่วนตัว'],
    noteEn: null,
    noteTh: null,
  },
  {
    key: 'temple',
    titleEn: 'Temple & Culture Tour',
    titleTh: 'ทัวร์วัดและวัฒนธรรม',
    overviewEn: 'Explore important temples and cultural places while learning about local traditions, architecture, and stories.',
    overviewTh: 'สำรวจวัดและสถานที่ทางวัฒนธรรมที่สำคัญ พร้อมเรียนรู้เกี่ยวกับประเพณี สถาปัตยกรรม และเรื่องราวในท้องถิ่น',
    itineraryEn: [
      'Meet the guide or arrange pickup',
      'Visit a major temple or cultural landmark',
      'Learn about local customs and respectful temple etiquette',
      'Stop for photographs and local stories',
      'Visit an additional cultural or community location',
    ],
    itineraryTh: [
      'พบไกด์หรือรับจากจุดที่ตกลงกัน',
      'เยี่ยมชมวัดหรือสถานที่สำคัญทางวัฒนธรรม',
      'เรียนรู้เกี่ยวกับประเพณีและมารยาทในการเข้าวัด',
      'แวะถ่ายรูปและฟังเรื่องราวท้องถิ่น',
      'เยี่ยมชมสถานที่ทางวัฒนธรรมหรือชุมชนเพิ่มเติม',
    ],
    durationEn: 'Approximately half a day',
    durationTh: 'ประมาณครึ่งวัน',
    groupEn: '1–8 people',
    groupTh: '1–8 คน',
    meetingEn: 'Agreed meeting point or optional pickup depending on package',
    meetingTh: 'จุดนัดหมายที่ตกลงกัน หรือรับที่จุดอื่นขึ้นอยู่กับแพ็กเกจ',
    includedEn: ['Local guide', 'Cultural explanations', 'Flexible photo stops'],
    includedTh: ['ไกด์ท้องถิ่น', 'คำอธิบายเชิงวัฒนธรรม', 'จุดถ่ายรูปที่ยืดหยุ่น'],
    excludedEn: ['Temple donations or entrance fees', 'Meals and drinks', 'Transportation unless included in package', 'Personal expenses'],
    excludedTh: ['ค่าบริจาควัดหรือค่าเข้าชม', 'อาหารและเครื่องดื่ม', 'ค่าพาหนะ (ยกเว้นกรณีรวมในแพ็กเกจ)', 'ค่าใช้จ่ายส่วนตัว'],
    noteEn: 'Visitors should wear respectful clothing suitable for temple visits.',
    noteTh: 'ผู้เข้าร่วมควรสวมเสื้อผ้าที่สุภาพและเหมาะสมสำหรับการเข้าชมวัด',
  },
  {
    key: 'nature',
    titleEn: 'Nature & Waterfall Tour',
    titleTh: 'ทัวร์ธรรมชาติและน้ำตก',
    overviewEn: 'Enjoy a scenic day surrounded by nature, waterfalls, viewpoints, and peaceful places outside the busiest tourist areas.',
    overviewTh: 'ใช้เวลาท่ามกลางธรรมชาติ น้ำตก จุดชมวิว และสถานที่เงียบสงบที่อยู่นอกแหล่งท่องเที่ยวที่พลุกพล่าน',
    itineraryEn: [
      'Morning meeting or pickup',
      'Travel to a selected nature area',
      'Visit a waterfall or scenic local attraction',
      'Take time for photographs and a comfortable nature walk',
      'Stop at a viewpoint or local rest area',
      'Return to the agreed location',
    ],
    itineraryTh: [
      'พบกันหรือรับในช่วงเช้า',
      'เดินทางไปยังพื้นที่ธรรมชาติที่เลือกไว้',
      'เยี่ยมชมน้ำตกหรือสถานที่ท่องเที่ยวธรรมชาติ',
      'ถ่ายรูปและเดินชมธรรมชาติในจังหวะสบาย ๆ',
      'แวะจุดชมวิวหรือจุดพักในท้องถิ่น',
      'เดินทางกลับไปยังจุดที่ตกลงกัน',
    ],
    durationEn: 'Approximately one full day',
    durationTh: 'ประมาณหนึ่งวันเต็ม',
    groupEn: '1–6 people',
    groupTh: '1–6 คน',
    meetingEn: 'Depends on the selected package and location',
    meetingTh: 'ขึ้นอยู่กับแพ็กเกจและสถานที่ที่เลือก',
    includedEn: ['Local guide', 'Planned nature route', 'Flexible rest and photo stops'],
    includedTh: ['ไกด์ท้องถิ่น', 'เส้นทางธรรมชาติที่วางแผนไว้', 'จุดพักและถ่ายรูปที่ยืดหยุ่น'],
    excludedEn: ['Meals and drinks unless specified', 'Attraction or national park fees', 'Transportation unless included in package', 'Personal expenses'],
    excludedTh: ['อาหารและเครื่องดื่ม (ยกเว้นกรณีระบุไว้)', 'ค่าเข้าชมหรือค่าอุทยานแห่งชาติ', 'ค่าพาหนะ (ยกเว้นกรณีรวมในแพ็กเกจ)', 'ค่าใช้จ่ายส่วนตัว'],
    noteEn: 'The route may change because of weather, accessibility, or local conditions. Visitors should wear suitable footwear and bring water and sun protection.',
    noteTh: 'เส้นทางอาจเปลี่ยนแปลงตามสภาพอากาศ การเดินทาง หรือสภาพพื้นที่ ผู้เข้าร่วมควรสวมรองเท้าที่เหมาะสม และเตรียมน้ำดื่มกับอุปกรณ์ป้องกันแสงแดด',
  },
];

export default function TourDetailModal({ tourKey, onClose, onBook }) {
  const { lang, t } = useLang();
  const isTh = lang === 'th';
  const detail = tourDetails.find(d => d.key === tourKey);
  if (!detail) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="bg-background rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background border-b border-border/50 px-6 py-4 flex items-start justify-between gap-4 rounded-t-2xl">
            <h2 className={`font-display text-xl font-semibold text-foreground leading-tight ${isTh ? 'font-thai text-lg' : ''}`}>
              {isTh ? detail.titleTh : detail.titleEn}
            </h2>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary hover:bg-muted flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-foreground/60" />
            </button>
          </div>

          <div className="px-6 py-6 space-y-6">
            {/* Overview */}
            <p className={`text-foreground/70 leading-relaxed ${isTh ? 'font-thai text-sm' : 'text-sm'}`}>
              {isTh ? detail.overviewTh : detail.overviewEn}
            </p>

            {/* Key details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-secondary/60">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-foreground/50">{t('Duration', 'ระยะเวลา')}</p>
                  <p className={`text-sm font-medium text-foreground ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? detail.durationTh : detail.durationEn}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-secondary/60">
                <Users className="w-4 h-4 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-foreground/50">{t('Group Size', 'จำนวนคน')}</p>
                  <p className={`text-sm font-medium text-foreground ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? detail.groupTh : detail.groupEn}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-secondary/60">
                <Languages className="w-4 h-4 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-foreground/50">{t('Languages', 'ภาษา')}</p>
                  <p className={`text-sm font-medium text-foreground ${isTh ? 'font-thai' : ''}`}>
                    {t('English & Thai', 'ไทย และ อังกฤษ')}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-secondary/60">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-foreground/50">{t('Meeting / Pickup', 'จุดนัดหมาย')}</p>
                  <p className={`text-sm font-medium text-foreground leading-snug ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? detail.meetingTh : detail.meetingEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Example itinerary */}
            <div>
              <h3 className={`font-display font-semibold text-foreground mb-3 ${isTh ? 'font-thai' : ''}`}>
                {t('Example Itinerary', 'ตัวอย่างแผนการเดินทาง')}
              </h3>
              <ol className="space-y-2">
                {(isTh ? detail.itineraryTh : detail.itineraryEn).map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className={`text-sm text-foreground/70 leading-relaxed ${isTh ? 'font-thai' : ''}`}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Included / Not Included */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className={`font-display font-semibold text-foreground mb-3 ${isTh ? 'font-thai' : ''}`}>
                  {t('What\'s Included', 'สิ่งที่รวมในบริการ')}
                </h3>
                <ul className="space-y-2">
                  {(isTh ? detail.includedTh : detail.includedEn).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className={`text-sm text-foreground/70 ${isTh ? 'font-thai' : ''}`}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={`font-display font-semibold text-foreground mb-3 ${isTh ? 'font-thai' : ''}`}>
                  {t('Not Included', 'ไม่รวมในบริการ')}
                </h3>
                <ul className="space-y-2">
                  {(isTh ? detail.excludedTh : detail.excludedEn).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XIcon className="w-4 h-4 text-destructive/60 flex-shrink-0 mt-0.5" />
                      <span className={`text-sm text-foreground/70 ${isTh ? 'font-thai' : ''}`}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Important note */}
            {detail.noteEn && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200/60">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className={`text-sm text-amber-800 leading-relaxed ${isTh ? 'font-thai' : ''}`}>
                  {isTh ? detail.noteTh : detail.noteEn}
                </p>
              </div>
            )}

            {/* Price disclaimer */}
            <p className={`text-xs text-foreground/40 leading-relaxed border-t border-border/40 pt-4 ${isTh ? 'font-thai' : ''}`}>
              {t(
                'All routes, details, inclusions, and prices shown on this demo website are examples and do not represent a real commercial offer.',
                'เส้นทาง รายละเอียด สิ่งที่รวมในบริการ และราคาทั้งหมดบนเว็บไซต์ตัวอย่างนี้เป็นข้อมูลสมมติ และไม่ใช่ข้อเสนอเชิงพาณิชย์จริง'
              )}
            </p>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-background border-t border-border/50 px-6 py-4 rounded-b-2xl">
            <button
              onClick={onBook}
              className={`w-full py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all hover:-translate-y-0.5 shadow-md ${isTh ? 'font-thai' : ''}`}
            >
              {t('Book This Tour', 'จองทัวร์นี้')}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}