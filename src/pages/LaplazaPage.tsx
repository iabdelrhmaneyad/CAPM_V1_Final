import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Building2, MapPin, Stethoscope, Users, Clock, Phone, HeartPulse, Shield, Bed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const LaplazaPage: React.FC = () => {
    const { t, isRTL } = useLanguage();

    const features = [
        { icon: Stethoscope, titleEn: 'Multi-Specialty Care', titleAr: 'رعاية متعددة التخصصات', titleFr: 'Soins multi-spécialités', descEn: 'Comprehensive medical services across all major specialties under one roof.', descAr: 'خدمات طبية شاملة عبر جميع التخصصات الرئيسية تحت سقف واحد.', descFr: 'Des services médicaux complets dans toutes les grandes spécialités sous un même toit.' },
        { icon: Bed, titleEn: 'Inpatient & ICU', titleAr: 'رعاية داخلية و ICU', titleFr: 'Hospitalisation & Réanimation', descEn: '250 beds, including 55 ICU and 15 emergency beds.', descAr: '٢٥٠ سريراً تشمل ٥٥ عناية مركزة و ١٥ سرير طوارئ.', descFr: '250 lits, dont 55 USI et 15 lits d\'urgence.' },
        { icon: Clock, titleEn: 'Outpatient Clinics', titleAr: 'العيادات الخارجية', titleFr: 'Cliniques externes', descEn: '36 state-of-the-art outpatient clinics providing specialized medical care.', descAr: '٣٦ عيادة خارجية متطورة تقدم رعاية طبية متخصصة.', descFr: '36 cliniques externes de pointe offrant des soins médicaux spécialisés.' },
        { icon: HeartPulse, titleEn: 'Advanced Surgery', titleAr: 'جراحة متقدمة', titleFr: 'Chirurgie avancée', descEn: '5 fully equipped operating rooms for complex surgical procedures.', descAr: '٥ غرف عمليات مجهزة بالكامل للإجراءات الجراحية المعقدة.', descFr: '5 salles d\'opération entièrement équipées pour des procédures chirurgicales complexes.' },
        { icon: Shield, titleEn: 'Diagnostics & Support', titleAr: 'التشخيص والدعم', titleFr: 'Diagnostics et support', descEn: 'Comprehensive diagnostics, imaging center, and 24/7 pharmacy services.', descAr: 'تشخيص شامل، مركز تصوير، وخدمات صيدلية على مدار الساعة.', descFr: 'Diagnostics complets, centre d\'imagerie et services de pharmacie 24h/24.' },
    ];

    const getLocalized = (en: string, ar: string, fr: string) => {
        return isRTL ? ar : t('nav.laplaza').startsWith('Hôpital') ? fr : en;
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="page-hero">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                        className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                        Phase 1 — Launching Q4 2025
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-brand text-4xl md:text-5xl font-bold text-white mb-4">
                        La Plaza Hospital
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-white/90 max-w-2xl mx-auto">
                        {getLocalized(
                            'Phase One of CapitalMed — an advanced outpatient and emergency care facility integrated with Badr University\'s Faculty of Medicine.',
                            'المرحلة الأولى من كابيتال ميد — منشأة متقدمة للعيادات الخارجية والطوارئ متكاملة مع كلية الطب بجامعة بدر.',
                            'Phase Un de CapitalMed — une installation avancée de soins ambulatoires et d\'urgence intégrée à la Faculté de Médecine de l\'Université de Badr.'
                        )}
                    </motion.p>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="section-label">
                                {getLocalized('Phase One: La Plaza & University Hospital Complex', 'المرحلة الأولى: مجمع لابلازا والمستشفى الجامعي', 'Phase Un : La Plaza & Complexe Hospitalier Universitaire')}
                            </p>
                            <h2 className="section-title mb-5">
                                {getLocalized('The Foundation of an Integrated Healthcare Ecosystem', 'أساس نظام رعاية صحية متكامل', "Le fondement d'un écosystème de santé intégré")}
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                {getLocalized(
                                    "CapitalMed's first phase lays the foundation for its integrated healthcare ecosystem. This stage focuses on delivering immediate, high-quality care through advanced clinical infrastructure, while activating the city's academic and operational core. Phase One includes both La Plaza — a state-of-the-art outpatient and emergency care facility — and the University Hospital Complex, designed to meet global medical and educational standards. Together, they represent the first step in bringing CapitalMed's vision to life.",
                                    'تضع المرحلة الأولى من كابيتال ميد الأساس لنظام رعاية صحية متكامل. تشتمل على لابلازا — منشأة متطورة للعيادات الخارجية والطوارئ — ومجمع المستشفى الجامعي، مصممان وفق المعايير العالمية الطبية والتعليمية.',
                                    "La première phase de CapitalMed pose les bases de son écosystème de santé intégré. Elle comprend La Plaza — une installation ambulatoire et d'urgence de pointe — et le Complexe Hospitalier Universitaire, conçu pour répondre aux normes médicales et éducatives mondiales."
                                )}
                            </p>
                        </motion.div>
                    </div>

                    {/* Stats */}
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-16">
                        {[
                            { value: '250', labelEn: 'Hospital Beds', labelAr: 'سرير', labelFr: 'Lits d\'hôpital' },
                            { value: '55', labelEn: 'ICU Beds', labelAr: 'سرير عناية مركزة', labelFr: 'Lits USI' },
                            { value: '15', labelEn: 'Emergency Beds', labelAr: 'سرير طوارئ', labelFr: 'Lits urgences' },
                            { value: '5', labelEn: 'Operating Rooms', labelAr: 'غرفة عمليات', labelFr: 'Salles d\'opération' },
                            { value: '36', labelEn: 'Outpatient Clinics', labelAr: 'عيادة خارجية', labelFr: 'Cliniques externes' },
                            { value: '4,000', labelEn: 'Built-up Area (m²)', labelAr: 'المساحة المبنية (م٢)', labelFr: 'Surface construite (m²)' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                className="premium-card text-center p-6"
                            >
                                <div className="stat-number text-primary">{stat.value}</div>
                                <div className="text-muted-foreground text-sm">
                                    {getLocalized(stat.labelEn, stat.labelAr, stat.labelFr)}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section >

            {/* Features Grid */}
            < section className="py-20 bg-muted/30" >
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <p className="section-label">
                            {getLocalized('What We Offer', 'ما نقدمه', 'Ce que nous offrons')}
                        </p>
                        <h2 className="section-title mb-4">
                            {getLocalized('Our Services', 'خدماتنا', 'Nos services')}
                        </h2>
                        <p className="section-subtitle">
                            {getLocalized(
                                'Comprehensive healthcare services tailored to meet the needs of our community.',
                                'خدمات رعاية صحية شاملة مصممة لتلبية احتياجات مجتمعنا.',
                                'Des services de santé complets adaptés aux besoins de notre communauté.'
                            )}
                        </p>
                    </div>
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ y: -4, boxShadow: '0 12px 24px -4px rgba(0,40,100,0.08)' }}
                                className="premium-card p-6 cursor-pointer"
                            >
                                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors duration-300">
                                    <feature.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {getLocalized(feature.titleEn, feature.titleAr, feature.titleFr)}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {getLocalized(feature.descEn, feature.descAr, feature.descFr)}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section >

            {/* Location & Contact */}
            < section className="py-20" >
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="premium-card p-8 md:p-12">
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <p className="section-label">
                                        {getLocalized('Get In Touch', 'تواصل معنا', 'Contactez-nous')}
                                    </p>
                                    <h2 className="section-title text-2xl md:text-3xl mb-4">
                                        {getLocalized('Visit Laplaza Hospital', 'زوروا مستشفى لابلازا', 'Visitez l\'Hôpital Laplaza')}
                                    </h2>
                                    <div className="space-y-4 text-muted-foreground">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                            <span>{getLocalized('CAPITALMED Healthcare City, Badr City, New Cairo, Egypt', 'كابيتال ميد سيتي الصحية، مدينة بدر، القاهرة الجديدة، مصر', 'CAPITALMED Healthcare City, Badr City, Nouveau Caire, Égypte')}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                                            <span dir="ltr">+20 100 478 8999</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                                            <span>{getLocalized('Open Daily 8AM–10PM', 'مفتوح يومياً ٨ص–١٠م', 'Ouvert tous les jours 8h–22h')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <Link to="/doctors">
                                        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                            {t('hero.cta.doctor')}
                                        </Button>
                                    </Link>
                                    <Link to="/contact">
                                        <Button variant="outline" className="w-full">
                                            {t('contact.title')}
                                        </Button>
                                    </Link>

                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section >
        </motion.div >
    );
};

export default LaplazaPage;
