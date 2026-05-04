import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const HotlineBar: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section className="bg-primary/5 border-y border-primary/10">
      <div className="container mx-auto px-6">
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{t('nav.contact')}</p>
              <a href={`tel:${t('contact.phone').replace(/\s/g, '')}`} className="text-xl font-bold text-primary hover:text-primary/80 transition-colors inline-block" dir="ltr">
                {t('contact.phone')}
              </a>
            </div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-border" />
          <div className={`flex items-center gap-2 text-sm text-muted-foreground ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Mail className="w-4 h-4" />
            <a href="mailto:info@capitalmed.com.eg" className="hover:text-primary transition-colors">info@capitalmed.com.eg</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotlineBar;
