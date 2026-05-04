import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import hospitalPhase1 from '@/assets/hospital-exterior.jpeg';
import hospitalPhase2 from '@/assets/campus-street-view.jpeg';
import ecosystem3 from '@/assets/campus-aerial-day.jpeg';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

const DevelopmentPhasesPage: React.FC = () => {
  const { t, language } = useLanguage();
  const stats = [{ value: 'EGP 1.4B', label: t('dev.stats.investment') }, { value: '140 Acres', label: t('dev.stats.area') }, { value: '4,000+', label: t('dev.stats.beds') }, { value: '2030', label: t('dev.stats.completion') }];
  const phases = [
    { number: 1, title: t('dev.phase1.title'), period: t('dev.phase1.period'), status: t('dev.phase1.status'), desc: t('dev.phase1.desc'), image: hospitalPhase1, items: language === 'ar' ? ['مستشفى لا بلازا — ٢٢٠ سرير، ٤ غرف عمليات', 'مجمع المستشفى الجامعي — ٥٣٢ سرير', '١٠٨ وحدة عناية مركزة، ٢٣ غرفة عمليات', 'معايير JCI وارتباط بكلية طب جامعة بدر'] : ['La Plaza Hospital — 220 beds, 4 ORs, 36 clinics', 'University Hospital Complex — 532 beds', '108 ICUs, 23 Operating Rooms, 36 emergency beds', 'JCI-certified, integrated with Badr University Faculty of Medicine'], statusType: 'inProgress' as const },
    { number: 2, title: t('dev.phase2.title'), period: t('dev.phase2.period'), status: t('dev.phase2.status'), desc: t('dev.phase2.desc'), image: hospitalPhase2, items: language === 'ar' ? ['معهد القلب والجهاز التنفسي', 'معهد الأورام', 'معهد علم الأعصاب والجراحة', 'معهد الزرع ومعهد الصحة السلوكية والنفسية'] : ['Cardio Pulmonary Institute', 'Oncology Institute', 'Neurology & Neurosurgery Institute', 'Transplant & Behavioral Health Institutes'], statusType: 'inProgress' as const },
    { number: 3, title: t('dev.phase3.title'), period: t('dev.phase3.period'), status: t('dev.phase3.status'), desc: t('dev.phase3.desc'), image: ecosystem3, items: language === 'ar' ? ['معهد المرأة والأطفال', 'مركز إعادة التأهيل والعافية', 'مجمع الفندق والسكن', 'منطقة التجزئة وأسلوب الحياة'] : ['Women & Children Institute', 'Rehab & Wellness Center', 'Hotel & Residential Complex', 'Retail & Lifestyle Zone'], statusType: 'planned' as const },
  ];
  const milestones = language === 'ar' ? [{ year: '٢٠٢١', event: 'تأسيس EHCS — حجر الأساس لمشروع كابيتال ميد' }, { year: '٢٠٢٢', event: 'اعتماد تصميم HKS ومعايير JCI' }, { year: '٢٠٢٣', event: 'انطلاق أعمال البناء في مدينة بدر' }, { year: '٢٠٢٥', event: 'إطلاق المرحلة الأولى — مستشفى لا بلازا (الربع الرابع)' }, { year: '٢٠٣٠', event: 'تشغيل المدينة الطبية بالكامل' }] : [{ year: '2021', event: 'EHCS established — CapitalMed groundbreaking' }, { year: '2022', event: 'HKS design finalized, JCI standards adopted' }, { year: '2023', event: 'Construction begins in Badr City' }, { year: '2025', event: 'Phase One launch — La Plaza Hospital & UHC (Q4)' }, { year: '2030', event: 'Full Healthcare City Operational' }];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">

      <main>
        <section className="page-hero">
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-5">
              <span className="inline-flex items-center gap-1.5 bg-blue-500/90 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Coming Soon
              </span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
              <p className="text-accent text-sm font-medium mb-1">70%</p>
              <Progress value={70} className="max-w-xs mx-auto mb-1 [&>div]:bg-accent" />
              <p className="text-xs text-white/80">{t('dev.hero.progress')}</p>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4">{t('dev.hero.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/90 max-w-2xl mx-auto mb-8">{t('dev.hero.subtitle')}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="flex justify-center gap-8 flex-wrap">
              {stats.map((s, i) => (<div key={i} className="text-center"><p className="text-2xl font-bold text-white">{s.value}</p><p className="text-xs text-white/80">{s.label}</p></div>))}
            </motion.div>
          </div>
        </section>
        <section className="container mx-auto px-6 py-20">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="section-title text-center mb-12">{t('dev.phases.title')}</motion.h2>
          <div className="space-y-6 max-w-3xl mx-auto mb-20">
            {phases.map((phase, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2 }} className="premium-card overflow-hidden p-0">
                <img src={phase.image} alt={phase.title} className="w-full h-44 object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">{phase.number}</div>
                    <h3 className="text-xl font-bold">{phase.title}</h3>
                    <Badge variant={phase.statusType === 'completed' ? 'default' : phase.statusType === 'inProgress' ? 'default' : 'outline'} className={`text-xs ${phase.statusType === 'inProgress' ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : ''}`}>{phase.status}</Badge>
                  </div>
                  <p className="text-accent text-sm font-medium mb-2">{phase.period}</p>
                  <p className="text-muted-foreground text-sm mb-3">{phase.desc}</p>
                  <ul className="grid grid-cols-2 gap-2">{phase.items.map((item, j) => (<li key={j} className="text-xs text-muted-foreground flex items-center gap-2">{phase.statusType === 'completed' ? <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> : <Clock className="w-3.5 h-3.5 text-muted-foreground" />}{item}</li>))}</ul>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="section-title text-center mb-10">{t('dev.milestones.title')}</motion.h2>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap justify-center gap-4">
            {milestones.map((m, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -3 }} className="premium-card p-5 text-center min-w-[140px]">
                <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center mx-auto mb-2">
                  <Calendar className="w-5 h-5 text-accent" />
                </div>
                <p className="text-xl font-bold text-primary">{m.year}</p>
                <p className="text-xs text-muted-foreground">{m.event}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>

    </motion.div>
  );
};

export default DevelopmentPhasesPage;
