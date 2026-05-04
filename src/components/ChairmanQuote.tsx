import React from 'react';
import { motion } from 'framer-motion';
import chairmanImg from '@/assets/chairman-portrait.png';
import chairmanVision from '@/assets/chairman-vision.png';
import { useLanguage } from '@/contexts/LanguageContext';

const ChairmanQuote: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* decorative circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-white/5" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-12 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <div className="relative w-56 h-56 lg:w-64 lg:h-64">
              <div className="absolute inset-0 rounded-full bg-accent/30 blur-2xl" />
              <img
                src={chairmanImg}
                alt={t('chairman.name')}
                className="relative w-full h-full object-cover object-top rounded-full border-4 border-accent shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'}`}
          >
            <span className="text-accent text-7xl leading-none font-serif select-none">&ldquo;</span>
            <p className="text-white/90 text-lg md:text-xl font-medium leading-relaxed -mt-4 mb-6 uppercase tracking-wide">
              {t('chairman.quote')}
            </p>
            <div className={`flex items-center gap-4 justify-center ${isRTL ? 'lg:justify-end' : 'lg:justify-start'}`}>
              {!isRTL && <div className="h-px w-12 bg-accent" />}
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <p className="text-white font-bold text-base">{t('chairman.name')}</p>
                <p className="text-accent text-sm font-medium">{t('chairman.title')}</p>
              </div>
              {isRTL && <div className="h-px w-12 bg-accent" />}
            </div>
          </motion.div>
        </div>

        {/* Vision Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14"
        >
          <img
            src={chairmanVision}
            alt="CapitalMed Vision"
            className="w-full rounded-2xl shadow-2xl object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ChairmanQuote;
