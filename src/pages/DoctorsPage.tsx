import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, UserPlus, GraduationCap, Globe, Award, Heart, Brain, Baby, Bone, FlaskConical, ArrowRight, Mail, Briefcase } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const DoctorsPage: React.FC = () => {
  const { isRTL } = useLanguage();

  const txt = (en: string, ar: string, fr: string) =>
    isRTL ? ar : (typeof window !== 'undefined' && document.documentElement.lang === 'fr') ? fr : en;

  const specialties = [
    { icon: GraduationCap, name: txt('OB/GYN', 'طب النساء والولادة', 'Gynécologie-Obstétrique') },
    { icon: Stethoscope, name: txt('Internal Medicine', 'الطب الباطني', 'Médecine interne') },
    { icon: Baby, name: txt('Pediatrics', 'طب الأطفال', 'Pédiatrie') },
    { icon: Heart, name: txt('Cardiology', 'أمراض القلب', 'Cardiologie') },
    { icon: Brain, name: txt('Neurology & Neurosurgery', 'الأعصاب والمخ', 'Neurologie') },
    { icon: Bone, name: txt('Orthopedics', 'العظام', 'Orthopédie') },
    { icon: FlaskConical, name: txt('Oncology', 'الأورام', 'Oncologie') },
    { icon: Globe, name: txt('General Surgery', 'الجراحة العامة', 'Chirurgie Générale') },
  ];

  const benefits = [
    { icon: Globe, title: txt('International Standards', 'معايير دولية', 'Normes internationales'), desc: txt('JCI-accredited facilities with the latest medical technology.', 'مرافق معتمدة JCI مع أحدث التقنيات الطبية.', 'Établissements accrédités JCI avec les dernières technologies.') },
    { icon: GraduationCap, title: txt('Academic Partnership', 'شراكة أكاديمية', 'Partenariat académique'), desc: txt("Integrated with Badr University's Faculty of Medicine for research and training.", 'متكامل مع كلية الطب بجامعة بدر للبحث والتدريب.', "Intégré à la Faculté de Médecine de l'Université de Badr.") },
    { icon: Award, title: txt('Competitive Compensation', 'تعويض تنافسي', 'Rémunération compétitive'), desc: txt('Market-leading packages for senior and junior consultants.', 'حزم رواتب رائدة في السوق للاستشاريين.', 'Packages compétitifs pour consultants seniors et juniors.') },
    { icon: Briefcase, title: txt('Career Growth', 'نمو مهني', 'Évolution de carrière'), desc: txt('Clear pathways to senior and leadership positions within CapitalMed.', 'مسارات واضحة للمناصب القيادية في كابيتال ميد.', 'Parcours clairs vers des postes de direction au sein de CapitalMed.') },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">

      {/* Hero */}
      <section className="page-hero">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            {txt('JOIN OUR MEDICAL TEAM', 'انضم إلى فريقنا الطبي', 'REJOIGNEZ NOTRE ÉQUIPE MÉDICALE')}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4">
            {txt('Get On Board', 'ابدأ معنا', 'Rejoignez-Nous')}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            {txt(
              "CapitalMed is building Egypt's most advanced medical team. We are actively recruiting elite consultants and specialists across all disciplines ahead of our 2026 opening.",
              'تبني كابيتال ميد أكثر الفرق الطبية تطوراً في مصر. نبحث عن استشاريين ومتخصصين متميزين عبر جميع التخصصات.',
              "CapitalMed constitue l'équipe médicale la plus avancée d'Égypte. Nous recrutons des consultants et spécialistes d'élite dans toutes les disciplines."
            )}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="mailto:careers@capitalmed.com.eg">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 rounded-[8px]">
                <Mail className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {txt('Apply Now', 'تقدم الآن', 'Postulez maintenant')}
              </Button>
            </a>
            <Link to="/careers">
              <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary px-8 rounded-[8px] transition-colors">
                {txt('View All Openings', 'عرض جميع الوظائف', 'Voir tous les postes')}
                <ArrowRight className={`w-4 h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Recruiting for these specialties */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label">{txt('NOW RECRUITING', 'نوظف الآن', 'RECRUTEMENT EN COURS')}</p>
            <h2 className="section-title mb-3">
              {txt('Open Specialties for 2026 Launch', 'التخصصات المفتوحة لانطلاقة 2026', 'Spécialités ouvertes pour le lancement 2026')}
            </h2>
            <p className="section-subtitle max-w-xl mx-auto">
              {txt(
                'We are seeking board-certified consultants and specialists to join CapitalMed before our official opening.',
                'نبحث عن استشاريين ومتخصصين معتمدين للانضمام إلى كابيتال ميد قبل افتتاحنا الرسمي.',
                'Nous recherchons des consultants et spécialistes certifiés pour rejoindre CapitalMed avant notre ouverture officielle.'
              )}
            </p>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {specialties.map((spec, i) => {
              const Icon = spec.icon;
              return (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
                  className="premium-card p-5 flex items-center gap-3 cursor-default">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{spec.name}</span>
                </motion.div>
              );
            })}
          </motion.div>
          <p className="text-center text-muted-foreground text-sm mt-6">
            {txt('+ Many more specialties across all institutes', '+ وتخصصات أخرى كثيرة عبر جميع المعاهد', '+ De nombreuses autres spécialités dans tous les instituts')}
          </p>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label">{txt('WHY CAPITALMED', 'لماذا كابيتال ميد', 'POURQUOI CAPITALMED')}</p>
            <h2 className="section-title">
              {txt('A Platform for Excellence', 'منصة للتميز الطبي', 'Une plateforme pour l\'excellence')}
            </h2>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div key={i} variants={fadeUp} className="premium-card p-6 flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{b.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="premium-card p-10 md:p-14 text-center max-w-3xl mx-auto">
            <UserPlus className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              {txt('Ready to Shape the Future of Healthcare?', 'هل أنت مستعد لتشكيل مستقبل الرعاية الصحية؟', 'Prêt à façonner l\'avenir de la santé ?')}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              {txt(
                'Send your CV and credentials to our medical recruitment team. We will be in touch within 3 business days.',
                'أرسل سيرتك الذاتية وبيانات اعتمادك إلى فريق التوظيف الطبي لدينا. سنتواصل معك خلال 3 أيام عمل.',
                'Envoyez votre CV et vos accréditations à notre équipe de recrutement médical. Nous vous contacterons dans les 3 jours ouvrables.'
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="mailto:careers@capitalmed.com.eg">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 rounded-[8px]">
                  <Mail className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  careers@capitalmed.com.eg
                </Button>
              </a>
              <Link to="/careers">
                <Button size="lg" variant="outline" className="px-8 rounded-[8px]">
                  {txt('Browse All Positions', 'تصفح جميع الوظائف', 'Voir tous les postes')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </motion.div>
  );
};

export default DoctorsPage;
