import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, GraduationCap, Heart, Stethoscope, FlaskConical, Building2, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';

const CareersPage: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const txt = (en: string, ar: string, fr: string) => isAr ? ar : isFr ? fr : en;

  const departments = [
    { icon: Stethoscope, name: txt('Medical & Clinical', 'الطبي والسريري', 'Médical & Clinique') },
    { icon: Heart, name: txt('Nursing', 'التمريض', 'Soins infirmiers') },
    { icon: FlaskConical, name: txt('Research & Innovation', 'البحث والابتكار', 'Recherche & Innovation') },
    { icon: Building2, name: txt('Administrative', 'الإداري', 'Administratif') },
    { icon: GraduationCap, name: txt('Education & Training', 'التعليم والتدريب', 'Éducation & Formation') },
    { icon: Users, name: txt('Support Services', 'خدمات الدعم', 'Services de soutien') },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">

      <main>
        <section className="page-hero">
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              {t('misc.joinTeam')}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('careers.hero.title')}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/90 max-w-2xl mx-auto">
              {t('careers.hero.subtitle')}
            </motion.p>
          </div>
        </section>

        {/* Join Our Network Form Section */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className={`grid lg:grid-cols-3 gap-12 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
              
              <div className="lg:col-span-2">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className={isRTL ? 'text-right' : 'text-left'}>
                  <h2 className="text-3xl font-bold mb-4">
                    {isAr ? 'انضم إلى شبكتنا من محترفي الرعاية الصحية المتميزين' : 'Join Our Network of World-Class Healthcare Professionals'}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {isAr ? 'شكراً لاهتمامك بمدينة كابيتال ميد الطبية. نحن متحمسون للتواصل مع المتخصصين المهرة والشغوفين مثلك. يرجى إكمال النموذج أدناه لتصبح جزءاً من شبكتنا العالمية واستكشاف الفرص للمساهمة في مستقبل الرعاية الصحية.' : 'Thank you for your interest in Capitalmed Healthcare City. We are excited to connect with passionate, skilled healthcare professionals like you. Please complete the form below to become part of our global network and explore opportunities to contribute to the future of healthcare.'}
                  </p>
                </motion.div>

                <motion.form 
                   initial={{ opacity: 0 }} 
                   animate={{ opacity: 1 }} 
                   transition={{ delay: 0.2 }} 
                   className={`space-y-8 bg-card border rounded-2xl p-6 md:p-8 shadow-sm ${isRTL ? 'text-right' : 'text-left'}`}
                   onSubmit={(e) => {
                     e.preventDefault();
                     window.location.href = 'mailto:careers@capitalmed.com.eg?subject=Network Application - CapitalMed';
                   }}
                >
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-2">{t('careers.form.section1')}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.name')}</label>
                        <Input placeholder={isAr ? 'الاسم الكامل' : 'Full Name'} required />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.email')}</label>
                        <Input type="email" placeholder="example@email.com" required />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.phone')}</label>
                        <Input type="tel" placeholder="+20..." required />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.nationality')}</label>
                        <Input placeholder={isAr ? 'مثال: مصري' : 'e.g. Egyptian'} />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.residence')}</label>
                        <Input placeholder={isAr ? 'مثال: مصر' : 'e.g. Egypt'} />
                      </div>
                    </div>
                  </div>

                  {/* Professional Details */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-2">{t('careers.form.section2')}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.position')}</label>
                        <Input placeholder={isAr ? 'المسمى الوظيفي' : 'e.g. Senior Cardiologist'} />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.expertise')}</label>
                        <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                          <option value="">{isAr ? 'اختر التخصص' : 'Select Specialty'}</option>
                          <option value="cardiology">{t('services.cardiology.title')}</option>
                          <option value="neurology">{t('services.neurology.title')}</option>
                          <option value="oncology">{t('services.oncology.title')}</option>
                          <option value="pediatrics">{t('services.pediatrics.title')}</option>
                          <option value="surgery">{t('services.surgery.title')}</option>
                          <option value="nursing">{isAr ? 'التمريض' : 'Nursing'}</option>
                          <option value="other">{isAr ? 'آخر' : 'Other'}</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.years')}</label>
                        <Input type="number" min="0" placeholder="e.g. 5" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.languages')}</label>
                        <Input placeholder={isAr ? 'مثال: العربية، الإنجليزية' : 'e.g. English, Arabic, French'} />
                      </div>
                    </div>
                  </div>

                  {/* Education & Certifications */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-2">{t('careers.form.section3')}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.degree')}</label>
                        <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                          <option value="">{isAr ? 'اختر الدرجة' : 'Select Degree'}</option>
                          <option value="bachelors">{isAr ? 'بكالوريوس' : 'Bachelor\'s'}</option>
                          <option value="masters">{isAr ? 'ماجستير' : 'Master\'s'}</option>
                          <option value="phd">{isAr ? 'دكتوراه' : 'PhD / Doctorate'}</option>
                          <option value="md">{isAr ? 'دكتور في الطب' : 'MD'}</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.certs')}</label>
                        <Input placeholder="e.g. Board Certified, JCI" />
                      </div>
                    </div>
                  </div>

                  {/* Interest in Capitalmed */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-2">{t('careers.form.section4')}</h3>
                    <label className="text-sm font-medium mb-2 block">{t('careers.form.interest.label')}</label>
                    <div className="space-y-2">
                      {[
                        { en: 'Full-time opportunities', ar: 'فرص دوام كامل' },
                        { en: 'Part-time roles', ar: 'أدوار دوام جزئي' },
                        { en: 'Remote/Telemedicine opportunities', ar: 'فرص عمل عن بعد / الطب الاتصالي' },
                        { en: 'Research collaborations', ar: 'تعاون بحثي' },
                        { en: 'Training/Workshops', ar: 'تدريب / ورش عمل' }
                      ].map((opt) => (
                        <label key={opt.en} className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
                          {isAr ? opt.ar : opt.en}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Uploads */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-2">{t('careers.form.section5')}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.cv')}</label>
                        <Input type="file" accept=".pdf,.doc,.docx" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">{t('careers.form.license')}</label>
                        <Input type="file" accept=".pdf,.jpg,.png" />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-2">{t('careers.form.section6')}</h3>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="radio" name="comm" value="email" defaultChecked className="text-primary focus:ring-primary" />
                        {isAr ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="radio" name="comm" value="phone" className="text-primary focus:ring-primary" />
                        {isAr ? 'الهاتف' : 'Phone'}
                      </label>
                    </div>
                  </div>

                  <Button 
                    type="submit"
                    size="lg" 
                    className="w-full sm:w-auto rounded-[8px] bg-accent hover:bg-accent/90 text-accent-foreground mt-4"
                  >
                    {t('careers.form.submit')}
                  </Button>
                </motion.form>
              </div>

              {/* Sidebar: Why Work at Capitalmed */}
              <div className="lg:col-span-1">
                <motion.div initial={{ opacity: 0, x: isRTL ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className={`sticky top-24 bg-primary/5 border border-primary/10 rounded-2xl p-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-xl font-bold mb-6 text-primary">{t('careers.why.title')}</h3>
                  <div className="space-y-6">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className={`flex gap-3 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                        <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-accent text-xs font-bold">{i}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-1">{t(`careers.why.${i}.t`)}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{t(`careers.why.${i}.d`)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-primary/10">
                    <p className="text-sm font-medium mb-2">{isAr ? 'لديك أسئلة؟' : 'Have questions?'}</p>
                    <a href="mailto:careers@capitalmed.com.eg" className={`text-sm text-primary hover:underline flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Send className="w-4 h-4" /> careers@capitalmed.com.eg
                    </a>
                  </div>
                </motion.div>
              </div>
              
            </div>
          </div>
        </section>

        {/* Section 2: Careers & Opportunities in Capmed */}
        <section className="py-14 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4">
                {txt('Careers & Opportunities in CapitalMed', 'الوظائف والفرص في كابيتال ميد', 'Carrières et opportunités à CapitalMed')}
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {txt(
                  'Ready to make a difference? Explore our open roles and become part of a visionary healthcare community.',
                  'هل أنت مستعد لإحداث فرق؟ استكشف أدوارنا المفتوحة وكن جزءاً من مجتمع رعاية صحية ذو رؤية.',
                  'Prêt à faire la différence ? Explorez nos postes ouverts et faites partie d\'une communauté de soins de santé visionnaire.'
                )}
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {departments.map((dept, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="premium-card p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <dept.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-sm">{dept.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

    </motion.div>
  );
};

export default CareersPage;
