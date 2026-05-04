import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

import heroHospital from '@/assets/hero-hospital.jpg';
import adminBuilding from '@/assets/admin-building.png';
import hospitalInterior from '@/assets/hero-hospital-interior.jpg';
import hospitalAerial from '@/assets/hero-hospital-aerial.jpg';
import chairmanPortrait from '@/assets/chairman-portrait.png';
import campusAerial from '@/assets/campus-aerial-day2.jpeg';
import newsHks from '@/assets/news-ehcs-hks.jpg';
import newsDental from '@/assets/news-ehcs-dental.webp';
import newsArab from '@/assets/news-ehcs-arab.jpg';

const LatestNews: React.FC = () => {
    const { t, language } = useLanguage();

    const articles = [
        { id: 101, title: language === 'ar' ? 'د. حسن القلعة يشارك في قمة Arab Health 2025 في دبي' : 'Dr. Hassan El-Kalla at Arab Health 2025 Strategic Roundtable', excerpt: language === 'ar' ? 'شارك في مائدة مستديرة حول التحديات الاستراتيجية للرعاية الصحية بدعوة من Medtronic.' : 'Dr. El-Kalla participated in the Strategic Healthcare Challenges Roundtable in Dubai, invited by Medtronic.', date: language === 'ar' ? '١٦ فبراير ٢٠٢٥' : '16 Feb 2025', category: 'Partnerships', image: newsArab },
        { id: 102, title: language === 'ar' ? 'فريق HKS يزور مشروع كابيتال ميد' : 'HKS Visited the CapitalMed Project', excerpt: language === 'ar' ? 'قام المهندس علاء حسون من HKS بجولة ميدانية مع فريق EHCS في موقع المشروع.' : 'Architect Ala Hason, Regional Business Development Director at HKS, toured the CapitalMed site with the EHCS team.', date: language === 'ar' ? '١١ فبراير ٢٠٢٥' : '11 Feb 2025', category: 'Partnerships', image: newsHks },
        { id: 103, title: language === 'ar' ? 'فريق أسنان كابيتال ميد يزور معرض Planmeca في فنلندا' : 'CapitalMed Dental Team Visits Planmeca Showroom in Finland', excerpt: language === 'ar' ? 'تلقّى الفريق دعوة لزيارة معرض PLANMECA في فنلندا، حيث اطّلع على أحدث معدات طب الأسنان.' : 'The dental team visited the PLANMECA showroom in Finland, hosted by CONCEPT Co. and CEO Mr. Hikki.', date: language === 'ar' ? '١٦ يناير ٢٠٢٥' : '16 Jan 2025', category: 'Partnerships', image: newsDental },
    ];

    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <div className="text-center mb-12">
                    <p className="section-label">{t('misc.latestUpdates')}</p>
                    <h2 className="section-title">{t('news.hero.title')}</h2>
                    <p className="section-subtitle">{t('news.hero.subtitle')}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {articles.map((article, i) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="premium-card overflow-hidden p-0"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                            <div className="p-5">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{article.category}</span>
                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> {article.date}
                                    </span>
                                </div>
                                <h3 className="font-semibold text-base mb-2 line-clamp-2">{article.title}</h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link to="/news">
                        <Button variant="outline" size="lg" className="rounded-full px-8">
                            {t('news.readMore')} <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default LatestNews;
