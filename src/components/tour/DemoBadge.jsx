import React, { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { X, Compass } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function DemoBadge() {
  const { lang, t } = useLang();
  const isTh = lang === 'th';
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      {/* Badge */}
      <button
        onClick={() => setExpanded(true)}
        className={`fixed bottom-4 left-4 z-50 px-4 py-2 rounded-full bg-foreground/80 backdrop-blur-md text-background text-xs font-medium shadow-lg hover:bg-foreground/90 transition-all cursor-pointer ${isTh ? 'font-thai' : ''}`}
      >
        {t('Demo Project', 'โปรเจกต์ตัวอย่าง')}
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setExpanded(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-background rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setExpanded(false)}
                className="absolute top-4 right-4 text-foreground/50 hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Compass className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {t('Demo Project', 'โปรเจกต์ตัวอย่าง')}
                </h3>
                <p className="text-sm text-foreground/55 font-semibold mb-4">Nakhon Explorer Tours</p>
                <p className="text-sm text-foreground/65 leading-relaxed mb-4">
                  This is a fictional demo project created to showcase bilingual travel website design and development capabilities.
                </p>
                <p className="text-sm text-foreground/65 leading-relaxed font-thai" lang="th">
                  เว็บไซต์นี้เป็นโปรเจกต์ตัวอย่างที่สร้างขึ้นเพื่อแสดงความสามารถด้านการออกแบบและพัฒนาเว็บไซต์ท่องเที่ยวสองภาษา
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}