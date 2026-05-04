import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

import heroHospital from '@/assets/hero-hospital.jpg';
import adminBuilding from '@/assets/admin-building.png';
import hospitalInterior from '@/assets/hero-hospital-interior.jpg';
import hospitalAerial from '@/assets/hero-hospital-aerial.jpg';
import ecosystem from '@/assets/ecosystem-2.png';
import chairmanPortrait from '@/assets/chairman-portrait.png';
import campusAerial from '@/assets/campus-aerial-day2.jpeg';
import newsHks from '@/assets/news-ehcs-hks.jpg';
import newsDental from '@/assets/news-ehcs-dental.webp';
import newsArab from '@/assets/news-ehcs-arab.jpg';
import newsJohnson from '@/assets/news-ehcs-johnson.jpg';
import newsTabreed from '@/assets/news-ehcs-tabreed.jpg';
import newsIfc from '@/assets/news-ehcs-ifc.jpg';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };

const NewsPage: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categories = [
    { key: 'All', label: t('news.categories.all') },
    { key: 'Announcements', label: t('news.categories.announcements') },
    { key: 'Partnerships', label: t('news.categories.partnerships') },
    { key: 'Clinical', label: t('news.categories.clinical') },
    { key: 'Medical Tourism', label: t('news.categories.tourism') },
    { key: 'Community', label: t('news.categories.community') },
  ];

  const ehcsArticles = [
    {
      id: 101, category: 'Partnerships', date: '16 Feb 2025', author: 'EHCS', image: newsArab,
      title: 'Dr. Hassan El-Kalla at Arab Health 2025 Strategic Roundtable',
      excerpt: 'Dr. El-Kalla participated in the Strategic Healthcare Challenges Roundtable in Dubai, invited by Medtronic.',
      fullContent: 'Dr. Hassan El-Kalla participated in the "Strategic Healthcare Challenges Roundtable" at Arab Health 2025 in Dubai, following a special invitation from Medtronic. This important event brought together senior executives and CEOs from hospitals across the EurAsia region, providing a platform to discuss key healthcare challenges and explore how Medtronic can help transform healthcare delivery in emerging markets. Additionally, Dr. Hassan met with the HKS team to discuss the continuation of the mutual successful collaboration on the Mega Project CAPITALMED HealthCare City.',
    },
    {
      id: 102, category: 'Partnerships', date: '11 Feb 2025', author: 'EHCS', image: newsHks,
      title: 'HKS Visited the CapitalMed Project',
      excerpt: 'Architect Ala Hason, Regional Business Development Director at HKS, toured the CapitalMed site with the EHCS team.',
      fullContent: 'Architect Ala Hason, the Regional Business Development Director and Principal at HKS, visited the CapitalMed Project and enjoyed a tour with the EHCS team. It is a great opportunity for fruitful collaboration and insight sharing between HKS and EHCS.',
    },
    {
      id: 103, category: 'Partnerships', date: '16 Jan 2025', author: 'EHCS', image: newsDental,
      title: 'CapitalMed Dental Team Visits Planmeca Showroom in Finland',
      excerpt: 'The dental team visited the PLANMECA showroom in Finland, hosted by CONCEPT Co. and CEO Mr. Hikki.',
      fullContent: 'CapitalMed Dental team representatives were offered a kind invitation from CONCEPT Co. to visit PLANMECA showroom in Finland. The team were personally welcomed by Mr. Hikki, the company\'s owner and CEO. The visit was both informative and productive. The company demonstrated its expertise in advanced dental equipment manufacturing, with a clear focus on maintaining high standards and quality control in manufacturing. Most products meet CapMed standards and align with the image we aim to achieve for CapitalMed.',
    },
    {
      id: 104, category: 'Partnerships', date: '23 Feb 2023', author: 'EHCS', image: newsJohnson,
      title: 'Johnson Controls Signs Agreement with EHCS to Power CapitalMed',
      excerpt: 'Johnson Controls Arabia (Egypt) signs a deal to power the largest Medical City in the Middle East with smart building solutions.',
      fullContent: 'Johnson Controls Arabia (Egypt) signed an agreement with Egyptians for Healthcare Services (EHCS) to power the largest Medical City in the Middle East — CapitalMed — with cutting-edge integrated smart building management solutions to maximize the safety, comfort, efficiency, and sustainability of operations within the smart city.',
    },
    {
      id: 105, category: 'Partnerships', date: '14 Sep 2022', author: 'EHCS', image: newsTabreed,
      title: 'EHCS Joins Forces with Tabreed for District Energy Services',
      excerpt: 'EHCS signed two agreements with Tabreed to design and operate a district cooling and heating plant for CapitalMed.',
      fullContent: 'The private healthcare developer, Egyptians for Health Care Services (EHCS), signed on 13 September 2022 two agreements with Tabreed, the UAE-headquartered District Energy company, to be accountable for the design, engineering, procurement and construction of a district cooling and heating plant and the related distribution network for CapitalMed Healthcare City. EHCS invited Tabreed to build, own and operate a bespoke district energy plant via a lease agreement and 30-year service provision agreement.',
    },
    {
      id: 106, category: 'Partnerships', date: '28 Jun 2022', author: 'EHCS', image: newsIfc,
      title: 'IFC Partners with EHCS to Support Construction of CapitalMed',
      excerpt: 'IFC partnered with EHCS to support the construction and operation of CapitalMed, a sprawling medical hub near Cairo.',
      fullContent: 'IFC today partnered with private healthcare developer Egyptians for Health Care Services (EHCS) to support the construction and operation of CapitalMed, a sprawling medical hub on the outskirts of Cairo. IFC will advise EHCS on designing, structuring, budgeting, and managing the project while identifying strategic investors. Upon full completion, CapitalMed will feature more than 4,000 beds, 700 ICUs, and 70 operating rooms. The center is designed to help bolster Egypt\'s healthcare system, which faces a shortage of hospital beds, especially in critical care units.',
    },
  ];

  const articles = language === 'ar'
    ? [
      ...ehcsArticles.map(a => ({ ...a,
        title: [
          'د. حسن القلعة يشارك في قمة Arab Health 2025 في دبي',
          'فريق HKS يزور مشروع كابيتال ميد',
          'فريق أسنان كابيتال ميد يزور معرض Planmeca في فنلندا',
          'جونسون كونترولز توقّع اتفاقية مع EHCS لتشغيل كابيتال ميد',
          'EHCS تتحد مع Tabreed لتقديم خدمات الطاقة المنطقية',
          'IFC تتشارك مع EHCS لدعم إنشاء كابيتال ميد',
        ][ehcsArticles.indexOf(a)],
        excerpt: [
          'شارك في مائدة مستديرة حول التحديات الاستراتيجية للرعاية الصحية بدعوة من Medtronic.',
          'قام المهندس علاء حسون من HKS بجولة ميدانية مع فريق EHCS في موقع المشروع.',
          'تلقّى الفريق دعوة لزيارة معرض PLANMECA في فنلندا واطّلع على أحدث معدات طب الأسنان.',
          'وقّعت جونسون كونترولز اتفاقية لتشغيل أكبر مدينة طبية في الشرق الأوسط بحلول المباني الذكية.',
          'وقّعت EHCS اتفاقيتين مع Tabreed لتصميم وتشغيل محطة تبريد وتدفئة لكابيتال ميد.',
          'تشركت IFC مع EHCS لدعم تشييد وتشغيل مدينة كابيتال ميد الطبية قرب القاهرة.',
        ][ehcsArticles.indexOf(a)],
        author: 'EHCS',
      })),
      {
        id: 1, title: 'كابيتال ميد تعلن عن إطلاق المرحلة الأولى', category: 'Announcements', excerpt: 'المستشفى الجامعي يستقبل أول مرضاه.', date: '٧ يناير ٢٠٢٦', author: 'الاتصالات المؤسسية', image: heroHospital,
        fullContent: 'يسعدنا الإعلان عن أن المستشفى الجامعي في كابيتال ميد قد استقبل أول مرضاه في إنجاز تاريخي. تضم المرحلة الأولى مستشفى بسعة 500 سرير مجهزة بأحدث التقنيات الطبية، ومركز أبحاث متكامل، ومرافق تعليمية للطلاب والأطباء المقيمين. يمثل هذا الإنجاز نقطة تحول في تقديم الرعاية الصحية في مصر والمنطقة.'
      },
      {
        id: 2, title: 'شراكة استراتيجية مع ميونخ هيلث', category: 'Partnerships', excerpt: 'اتفاقية تاريخية لإنشاء مركز تميز.', date: '٥ يناير ٢٠٢٦', author: 'د. أيمن', image: adminBuilding,
        fullContent: 'أبرمت كابيتال ميد اتفاقية شراكة استراتيجية مع مؤسسة ميونخ هيلث الألمانية لإنشاء مركز تميز في الجراحة الروبوتية. تشمل الاتفاقية تبادل الخبرات الطبية وبرامج تدريب مشتركة وتطوير بروتوكولات علاجية متقدمة تتوافق مع أعلى المعايير الدولية.'
      },
      {
        id: 3, title: 'وحدة القلب المتقدمة تحسن النتائج', category: 'Clinical', excerpt: 'تحسن بنسبة ١٥٪ في أوقات التعافي.', date: '٢٨ ديسمبر ٢٠٢٥', author: 'قسم القلب', image: hospitalInterior,
        fullContent: 'حققت وحدة القلب المتقدمة في كابيتال ميد تحسناً ملحوظاً بنسبة 15% في أوقات التعافي للمرضى بفضل استخدام أحدث تقنيات القسطرة والتدخل الجراحي طفيف التوغل. يعتمد القسم على فريق من أمهر أطباء القلب مع أجهزة تشخيص متطورة لضمان أفضل النتائج للمرضى.'
      },
      {
        id: 4, title: 'إطلاق برنامج السياحة العلاجية', category: 'Medical Tourism', excerpt: 'باقات كونسيرج جديدة لمرضى الخليج.', date: '٢٠ ديسمبر ٢٠٢٥', author: 'العلاقات الدولية', image: hospitalAerial,
        fullContent: 'أطلقت كابيتال ميد برنامج السياحة العلاجية الشامل الذي يتضمن باقات كونسيرج متكاملة مصممة خصيصاً لمرضى دول الخليج. يشمل البرنامج خدمات النقل من وإلى المطار، إقامة فندقية فاخرة، مرافقة طبية مستمرة، وتنسيق كامل للمواعيد والإجراءات الطبية.'
      },
      {
        id: 5, title: 'نجاح حملة الفحص الصحي المجتمعي', category: 'Community', excerpt: 'أكثر من ٢٠٠٠ مقيم حصلوا على فحوصات مجانية.', date: '١٥ ديسمبر ٢٠٢٥', author: 'صحة المجتمع', image: ecosystem,
        fullContent: 'نثمن نجاح حملة الفحص الصحي المجتمعي التي أجرتها كابيتال ميد والتي استفاد منها أكثر من 2000 مقيم في المناطق المحيطة. شملت الحملة فحوصات شاملة للضغط والسكري وأمراض القلب والعيون، مع توفير استشارات طبية مجانية وتوعية صحية للمجتمع المحلي.'
      },
    ]
    : [
      ...ehcsArticles,
      {
        id: 1, title: 'CAPITALMED Announces Phase 1 Launch', category: 'Announcements', excerpt: 'The University Hospital welcomes its first patients.', date: '07 Jan 2026', author: 'Corporate Communications', image: heroHospital,
        fullContent: 'We are thrilled to announce that the CapitalMed University Hospital has welcomed its first patients in a historic milestone. Phase 1 features a 500-bed hospital equipped with cutting-edge medical technology, an integrated research center, and educational facilities for students and resident physicians. This achievement represents a turning point in healthcare delivery across Egypt and the region.'
      },
      {
        id: 2, title: 'Strategic Partnership with Munich Health', category: 'Partnerships', excerpt: 'A landmark agreement for robotic surgery training.', date: '05 Jan 2026', author: 'Dr. Ayman', image: adminBuilding,
        fullContent: 'CapitalMed has signed a strategic partnership agreement with Munich Health (Germany) to establish a Center of Excellence in Robotic Surgery. The agreement includes medical expertise exchange, joint training programs, and the development of advanced treatment protocols aligned with the highest international standards.'
      },
      {
        id: 3, title: 'Advanced Cardiology Unit Improves Outcomes', category: 'Clinical', excerpt: '15% improvement in recovery times.', date: '28 Dec 2025', author: 'Cardiology Dept', image: hospitalInterior,
        fullContent: 'The Advanced Cardiology Unit at CapitalMed has achieved a remarkable 15% improvement in patient recovery times thanks to the latest catheterization and minimally invasive surgical techniques. The department relies on a team of top cardiologists with state-of-the-art diagnostic equipment to ensure the best patient outcomes.'
      },
      {
        id: 4, title: 'Medical Tourism Program for GCC', category: 'Medical Tourism', excerpt: 'New door-to-door concierge packages available.', date: '20 Dec 2025', author: 'International Relations', image: hospitalAerial,
        fullContent: 'CapitalMed has launched a comprehensive Medical Tourism Program featuring integrated concierge packages designed specifically for GCC patients. The program includes airport transfers, luxury hotel accommodation, continuous medical accompaniment, and full coordination of all appointments and medical procedures.'
      },
      {
        id: 5, title: 'Community Health Screening Success', category: 'Community', excerpt: 'Over 2,000 residents received free screenings.', date: '15 Dec 2025', author: 'Community Health', image: ecosystem,
        fullContent: 'We celebrate the success of the community health screening campaign conducted by CapitalMed, benefiting over 2,000 residents in the surrounding areas. The campaign included comprehensive screenings for blood pressure, diabetes, heart disease, and eye conditions, along with free medical consultations and health awareness for the local community.'
      },
    ];

  const filtered = activeCategory === 'All' ? articles : articles.filter(a => a.category === activeCategory);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">

      <main>
        <section className="page-hero">
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-3">{t('misc.latestUpdates')}</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4">{t('news.hero.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/90">{t('news.hero.subtitle')}</motion.p>
          </div>
        </section>
        <section className="container mx-auto px-6 py-10">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map(cat => (
              <Button key={cat.key} variant={activeCategory === cat.key ? 'default' : 'outline'} size="sm"
                onClick={() => setActiveCategory(cat.key)} className="rounded-[8px] text-xs">{cat.label}</Button>
            ))}
          </div>
          <motion.div key={activeCategory} variants={stagger} initial="hidden" animate="visible" className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {filtered.map((article) => (
              <motion.article key={article.id} variants={fadeUp} whileHover={expandedId !== article.id ? { y: -3 } : {}}
                layout className="premium-card overflow-hidden p-0">
                <div className="h-48 relative overflow-hidden group">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'}`}>
                    <Badge variant="secondary" className="bg-white/90 backdrop-blur text-foreground shadow-sm">
                      {categories.find(c => c.key === article.category)?.label || article.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{article.date}</span>
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{article.title}</h3>
                  <p className="text-muted-foreground text-xs mb-3">{article.excerpt}</p>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {expandedId === article.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border pt-3 mb-3">
                          <p className="text-sm text-foreground leading-relaxed">{article.fullContent}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1"><User className="w-3 h-3" />{article.author}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                      onClick={() => setExpandedId(expandedId === article.id ? null : article.id)}
                    >
                      {expandedId === article.id ? (
                        <>{language === 'ar' ? 'إغلاق' : 'Close'} <X className="w-3 h-3 ml-1" /></>
                      ) : (
                        <>{t('news.readMore')} <ChevronDown className="w-3 h-3 ml-1" /></>
                      )}
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="premium-card p-8 text-center max-w-lg mx-auto">
            <h2 className="text-xl font-bold mb-3">{t('news.newsletter.title')}</h2>
            <p className="text-muted-foreground text-sm mb-5">
              {language === 'ar'
                ? 'للتحديثات والأخبار، تواصل معنا مباشرة عبر البريد الإلكتروني.'
                : 'For updates and news, contact us directly by email.'}
            </p>
            <a href="mailto:info@capitalmed.com.eg?subject=CapitalMed%20News%20Updates">
              <Button className="rounded-[8px]">info@capitalmed.com.eg</Button>
            </a>
          </motion.div>
        </section>
      </main>

    </motion.div>
  );
};

export default NewsPage;
