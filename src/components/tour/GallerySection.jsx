import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/83e4cf0ca_generated_image.png',
    altEn: 'Nakhon Si Thammarat temple landscape',
    altTh: 'วัดและทิวทัศน์นครศรีธรรมราช',
  },
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/728e9de8e_generated_image.png',
    altEn: 'Ancient Buddhist temple with golden chedi',
    altTh: 'วัดพระมหาธาตุ เจดีย์ทอง',
  },
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/b10c52cb6_generated_image.png',
    altEn: 'Local market and canal boat tour',
    altTh: 'ตลาดท้องถิ่นและล่องเรือคลอง',
  },
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/ac4141f37_generated_image.png',
    altEn: 'Tropical waterfall in Southern Thailand jungle',
    altTh: 'น้ำตกในป่าเขตร้อนภาคใต้',
  },
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/8a5fcb693_generated_image.png',
    altEn: 'Local Thai street food market',
    altTh: 'ตลาดอาหารริมถนนท้องถิ่น',
  },
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/c3e0d9cda_generated_image.png',
    altEn: 'Mountain viewpoint panorama',
    altTh: 'จุดชมวิวบนยอดเขา',
  },
  {
    src: 'https://media.base44.com/images/public/6a25cefa329f883ac654937d/d03692ce9_generated_image.png',
    altEn: 'Old town heritage streets',
    altTh: 'ย่านเมืองเก่ามรดกวัฒนธรรม',
  },
];

export default function GallerySection() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';

  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/40 relative">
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
            {t('The Journey', 'ประสบการณ์การเดินทาง')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Explore the Experience', 'บรรยากาศการเดินทาง')}
          </h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`overflow-hidden rounded-2xl ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              } ${i === 4 ? 'col-span-2' : ''}`}
            >
              <div className={`relative group cursor-pointer ${
                i === 0 ? 'aspect-square' : i === 4 ? 'aspect-video' : 'aspect-square'
              }`}>
                <img
                  src={img.src}
                  alt={isTh ? img.altTh : img.altEn}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  style={{ objectFit: 'cover' }}
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/15 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className={`text-xs text-white/90 font-medium bg-black/40 rounded-full px-3 py-1 backdrop-blur-sm ${isTh ? 'font-thai' : ''}`}>
                    {isTh ? img.altTh : img.altEn}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}