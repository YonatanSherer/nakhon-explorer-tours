import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';

const galleryImages = [
  { src: 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/d7648cf55_generated_edf7a8f0.png', alt: 'Massage treatment room' },
  { src: 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/1662d6609_generated_d4f8112f.png', alt: 'Spa products and towels' },
  { src: 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/358b809a1_generated_904e4ac2.png', alt: 'Massage therapy' },
  { src: 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/f41628999_generated_5790d2e4.png', alt: 'Spa reception' },
  { src: 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/23315304d_generated_fd464ba9.png', alt: 'Herbal compress' },
  { src: 'https://media.base44.com/images/public/6a25b3ef235d2a357d228568/4f7477eef_generated_c87434de.png', alt: 'Relaxation lounge' },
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
            {t('Our Space', 'พื้นที่ของเรา')}
          </span>
          <h2 className={`font-display text-3xl md:text-5xl font-semibold text-foreground ${isTh ? 'font-thai text-2xl md:text-4xl' : ''}`}>
            {t('Spa Atmosphere', 'บรรยากาศภายในสปา')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`overflow-hidden rounded-2xl ${
                i === 0 ? 'md:row-span-2 md:col-span-1' : ''
              } ${i === 5 ? 'md:col-span-1' : ''}`}
            >
              <div className={`relative group cursor-pointer ${i === 0 ? 'aspect-[3/4] md:aspect-auto md:h-full' : 'aspect-square'}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}