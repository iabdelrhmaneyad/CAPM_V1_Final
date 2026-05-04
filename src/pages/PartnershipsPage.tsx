import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Microscope, Stethoscope, Cpu, Landmark, Activity, Building2, Barcode, Award, BookOpen, Zap, Thermometer, Radio } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

const partnerLogos = Array.from({ length: 20 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return new URL(`../assets/partner-logo-${n}.png`, import.meta.url).href;
});

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const partners = [
  { name: 'Johns Hopkins Medicine', country: 'USA', type: 'Academic', focus: 'Medical Research', key: true },
  { name: 'German Heart Center', country: 'Germany', type: 'Clinical', focus: 'Cardiology', key: true },
  { name: 'Mayo Clinic', country: 'USA', type: 'Research', focus: 'Multi-specialty', key: true },
  { name: 'NHS Foundation Trust', country: 'UK', type: 'Healthcare', focus: 'Public Health', key: false },
  { name: 'Charité Berlin', country: 'Germany', type: 'Academic', focus: 'Medical Education', key: false },
  { name: 'Singapore General Hospital', country: 'Singapore', type: 'Clinical', focus: 'Multi-specialty', key: false },
  { name: 'Cleveland Clinic', country: 'USA', type: 'Clinical', focus: 'Heart Care', key: false },
  { name: 'Karolinska Institute', country: 'Sweden', type: 'Research', focus: 'Research', key: false },
];

const PartnershipsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const isAr = language === 'ar';
  const areas = [
    { icon: Stethoscope, title: t('partnerships.areas.clinical'), desc: t('partnerships.areas.clinical.desc') },
    { icon: Microscope, title: t('partnerships.areas.research'), desc: t('partnerships.areas.research.desc') },
    { icon: GraduationCap, title: t('partnerships.areas.education'), desc: t('partnerships.areas.education.desc') },
    { icon: Cpu, title: t('partnerships.areas.technology'), desc: t('partnerships.areas.technology.desc') },
  ];

  const brandEntities = [
    { icon: Landmark, color: 'from-accent to-[hsl(40,85%,35%)]', name: isAr ? 'القلعة فينتشرز' : 'ElKalaa Ventures', desc: isAr ? 'مجموعة صناعات في الصحة والتعليم والاستثمار' : 'Group of industries in health, education & investment' },
    { icon: Activity, color: 'from-[hsl(193,100%,38%)] to-[hsl(193,100%,26%)]', name: isAr ? 'الشركة المصرية لخدمات الرعاية الصحية' : 'EHCS', desc: isAr ? 'الشركة المالكة لمشروع كابيتال ميد' : 'Egyptians for Health Care Services — Owner of CAPITALMED' },
    { icon: GraduationCap, color: 'from-[hsl(193,100%,32%)] to-[hsl(193,100%,22%)]', name: isAr ? 'جامعة بدر بالقاهرة' : 'BUC – Badr University in Cairo', desc: isAr ? 'جامعة بدر — مدينة بدر، القاهرة' : 'Badr University in Cairo' },
    { icon: Building2, color: 'from-secondary to-[hsl(193,100%,22%)]', name: 'CIRA', desc: isAr ? 'القاهرة للاستثمار والتطوير العقاري' : 'Cairo for Investment and Real Estate' },
    { icon: Barcode, color: 'from-[hsl(193,100%,42%)] to-[hsl(193,100%,30%)]', name: 'GS1 Egypt', desc: isAr ? 'جي إس وان مصر — المعايير العالمية' : 'GS1 Egypt — Global Standards' },
    { icon: Award, color: 'from-primary to-[hsl(193,100%,30%)]', name: isAr ? 'الجمعية المصرية للجودة في الرعاية الصحية' : 'Egyptian Society for Quality in Health Care', desc: isAr ? 'ESQua — الجودة في الرعاية الصحية' : 'ESQua – Quality in Health Care' },
    { icon: BookOpen, color: 'from-accent to-[hsl(40,85%,33%)]', name: isAr ? 'مؤسسة المستقبل للتعليم والتدريب' : 'Futures Foundation', desc: isAr ? 'للتعليم والتدريب والتنمية' : 'Education Training & Development' },
    { icon: Zap, color: 'from-[hsl(220,80%,45%)] to-[hsl(220,80%,30%)]', name: 'Johnson Controls', desc: isAr ? 'أنظمة البناء الذكي والبنية التحتية' : 'Smart Building Systems & Infrastructure' },
    { icon: Thermometer, color: 'from-[hsl(193,100%,35%)] to-[hsl(193,100%,22%)]', name: 'Tabreed', desc: isAr ? 'خدمات التبريد المركزي والطاقة' : 'District Cooling & Energy Services' },
    { icon: Radio, color: 'from-[hsl(210,70%,40%)] to-[hsl(210,70%,25%)]', name: 'Siemens', desc: isAr ? 'التقنيات الطبية والبنية التحتية الرقمية' : 'Medical Technologies & Digital Infrastructure' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">

      <main>
        <section className="page-hero">
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-3">{t('partnerships.hero.label')}</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4">{t('partnerships.hero.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/90 max-w-2xl mx-auto mb-8">{t('partnerships.hero.subtitle')}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex justify-center gap-10">
              {[{ n: '15+', l: t('partnerships.stats.partners') }, { n: '8', l: t('partnerships.stats.countries') }, { n: '4', l: t('partnerships.stats.continents') }].map((s, i) => (
                <div key={i} className="text-center"><p className="text-2xl font-bold text-white">{s.n}</p><p className="text-xs text-white/80">{s.l}</p></div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="section-title">{t('partnerships.areas.title')}</h2>
            <p className="section-subtitle">{t('partnerships.areas.subtitle')}</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {areas.map((area, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -3 }} className="premium-card p-6 text-center">
                <area.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-sm mb-2">{area.title}</h3>
                <p className="text-xs text-muted-foreground">{area.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Brand Architecture Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="section-label">{isAr ? 'الهيكل المؤسسي' : 'Corporate Structure'}</p>
            <h2 className="section-title">{isAr ? 'هيكل العلامة التجارية' : 'Brand Architecture'}</h2>
            <p className="section-subtitle">
              {isAr
                ? 'مجموعة صناعات في الصحة والتعليم والاستثمار، برئاسة د. حسن القلعة'
                : 'A group of industries in health, education & investment, headed by Dr. Hassan Al-Kalla'}
            </p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {brandEntities.map((entity, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -3 }} className="premium-card p-6 flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${entity.color} flex items-center justify-center shrink-0`}>
                  <entity.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{entity.name}</h3>
                  <p className="text-xs text-muted-foreground">{entity.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="section-title">{t('partnerships.global.title')}</h2>
            <p className="section-subtitle">{t('partnerships.global.subtitle')}</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {partners.map((partner, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -3 }} className="premium-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-xs">{partner.type}</Badge>
                  {partner.key && <span className="text-[10px] text-accent font-medium">{t('partnerships.keyPartner')}</span>}
                </div>
                <h3 className="font-semibold text-sm mb-1">{partner.name}</h3>
                <p className="text-xs text-muted-foreground mb-1">{partner.country}</p>
                <p className="text-xs text-primary">{partner.focus}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Partner Logos Grid */}
        <section className="py-20 bg-muted/40">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <p className="section-label">{isAr ? 'شركاؤنا' : 'Our Partners'}</p>
              <h2 className="section-title">{isAr ? 'شبكة الشركاء' : 'Partner Network'}</h2>
            </motion.div>
            <div className="relative overflow-hidden py-10">
              <div className="flex w-full">
                <motion.div 
                  className="flex gap-8 shrink-0 px-4"
                  animate={{ x: [0, "-50%"] }}
                  transition={{
                    duration: 40,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  {[...partnerLogos, ...partnerLogos, ...partnerLogos].map((src, i) => (
                    <div 
                      key={i} 
                      className="premium-card flex items-center justify-center p-6 w-48 h-28 shrink-0 bg-white shadow-sm"
                    >
                      <img
                        src={src}
                        alt={`Partner Logo ${i}`}
                        className="max-h-14 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
              {/* Fade edges */}
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-muted/40 to-transparent z-10"></div>
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-muted/40 to-transparent z-10"></div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-primary/5 border border-primary/15 rounded-xl p-8 text-center max-w-3xl mx-auto">
              <h3 className="text-lg font-bold mb-3">{isAr ? 'تواصل معنا للشراكات' : 'Partner With Us'}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {isAr ? 'لمناقشة فرص الشراكة، يرجى التواصل مع فريق الشراكات الخاص بنا.' : 'To discuss partnership opportunities, please reach out to our partnerships team.'}
              </p>
              <a href="mailto:partnerships@capitalmed.com.eg" className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
                <Building2 className="w-4 h-4" />
                partnerships@capitalmed.com.eg
              </a>
            </motion.div>
          </div>
        </section>
      </main>

    </motion.div>
  );
};

export default PartnershipsPage;
