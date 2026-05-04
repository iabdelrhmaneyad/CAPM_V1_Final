import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ChevronLeft, ChevronRight, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import heroImage1 from '@/assets/campus-aerial-day.jpeg';
import heroImage3 from '@/assets/campus-aerial-night.jpeg';
import heroImage4 from '@/assets/campus-gardens.jpeg';
import heroImage5 from '@/assets/campus-plaza.jpeg';

const heroSlides = [
  { image: heroImage1 },
  { image: heroImage3 },
  { image: heroImage4 },
  { image: heroImage5 },
];

const OPENING_DATE = new Date('2026-07-01T00:00:00');

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const Hero: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });
  const countdown = useCountdown(OPENING_DATE);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-end overflow-hidden sm:items-center"
    >
      {/* Background - smooth crossfade with blur */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <motion.img
            key={index}
            src={slide.image}
            alt="CapitalMed"
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
            initial={false}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(193,100%,10%)]/80 via-[hsl(193,100%,18%)]/55 to-[hsl(193,90%,24%)]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(193,100%,8%)]/50 to-transparent" />
        {/* Cyan glow accent */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_40%,hsl(193_100%_50%_/_0.12)_0%,transparent_70%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container pb-24 pt-48 sm:pt-48 md:pb-12 lg:pt-48">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* LEFT: Main Hero Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-3 text-lg font-bold uppercase tracking-[0.25em] text-[#55c7d8] sm:mb-4 sm:text-xl md:text-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
            >
              {t('hero.smartCity')}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-4 font-brand text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:mb-5 sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {t('hero.title')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mb-4 text-lg font-light text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:mb-5 sm:text-xl md:text-2xl"
            >
              {t('hero.tagline')}
            </motion.p>



            {/* Opening Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mb-8 sm:mb-10"
            >
              <p className="text-white/80 text-base sm:text-lg lg:text-xl uppercase tracking-[0.2em] mb-4 font-semibold">
                {isRTL ? 'العد التنازلي للافتتاح — ١ يوليو ٢٠٢٦' : 'Opening Countdown — July 1, 2026'}
              </p>
              <div className="flex gap-3 sm:gap-6">
                {[
                  { value: pad(countdown.days), label: isRTL ? 'يوم' : 'Days' },
                  { value: pad(countdown.hours), label: isRTL ? 'ساعة' : 'Hours' },
                  { value: pad(countdown.minutes), label: isRTL ? 'دقيقة' : 'Minutes' },
                  { value: pad(countdown.seconds), label: isRTL ? 'ثانية' : 'Seconds' },
                ].map((unit) => (
                  <div key={unit.label} className="flex flex-col items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 sm:px-6 sm:py-4 min-w-[80px] sm:min-w-[120px] shadow-lg">
                    <span className="text-white font-bold text-3xl sm:text-5xl md:text-6xl leading-none tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                      {unit.value}
                    </span>
                    <span className="text-white/80 text-[10px] sm:text-xs uppercase tracking-widest mt-2 font-semibold">{unit.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link to="/location" className="w-full sm:w-auto">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-[8px] px-8 h-12 text-sm font-semibold w-full sm:w-auto">
                  <MapPin className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {t('nav.location')}
                </Button>
              </Link>
              <Link to="/about" className="w-full sm:w-auto">
                <Button size="lg" className="bg-white/10 text-white hover:bg-primary hover:text-primary-foreground rounded-[8px] px-8 h-12 text-sm font-semibold border border-white/30 hover:border-primary w-full sm:w-auto backdrop-blur-sm transition-all duration-200">
                  {t('hero.cta.learn')}
                </Button>
              </Link>
            </motion.div>

          </div>

          {/* RIGHT: We Are Hiring Announcement Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:flex"
          >
            <Link to="/careers" className="w-full group">
              <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/60 via-secondary/50 to-primary/60 backdrop-blur-xl p-10 xl:p-14 flex flex-col items-center justify-center text-center min-h-[520px] shadow-[0_0_60px_hsl(var(--primary)/0.25)] group-hover:shadow-[0_0_90px_hsl(var(--primary)/0.4)] transition-all duration-500 cursor-pointer">
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,hsl(var(--primary)/0.18),transparent_70%)]" />

                {/* Live badge */}
                <div className="relative mb-8 flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-5 py-2">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-accent animate-pulse shadow-[0_0_10px_hsl(var(--accent)/0.8)]" />
                  <span className="text-accent text-xs font-bold uppercase tracking-[0.25em]">{t('hero.hiring.badge')}</span>
                </div>

                {/* Icon */}
                <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-accent/15 border border-accent/30 shadow-[0_0_30px_hsl(var(--accent)/0.2)]">
                  <Briefcase className="w-12 h-12 text-accent" />
                </div>

                {/* Headline */}
                <h2 className="relative font-brand text-4xl xl:text-5xl font-bold text-white leading-tight mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  {t('hero.hiring.title1')}<br />
                  <span className="text-accent">{t('hero.hiring.title2')}</span>
                </h2>

                <p className="relative text-white/80 text-base xl:text-lg leading-relaxed mb-4 max-w-xs">
                  {t('hero.hiring.desc')}
                </p>
                <p className="relative text-white/60 text-sm mb-10">
                  {t('hero.hiring.roles')}
                </p>

                {/* CTA */}
                <div className="relative inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg px-10 py-4 rounded-2xl transition-all duration-300 group-hover:scale-105 shadow-[0_0_30px_hsl(var(--accent)/0.5)] group-hover:shadow-[0_0_45px_hsl(var(--accent)/0.7)] uppercase tracking-wide">
                  <Briefcase className="w-5 h-5" />
                  {t('hero.hiring.cta')}
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-accent-foreground/40 animate-pulse" />
                </div>

                <p className="relative mt-6 text-white/40 text-xs">
                  careers@capitalmed.com.eg
                </p>
              </div>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Slide Navigation */}
      <div className="hero-carousel-controls absolute inset-x-0 bottom-2 z-20 px-4 pb-0 sm:bottom-1 sm:px-6 sm:pb-6">
        <button onClick={prevSlide} className="hero-carousel-arrow">
          {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
        <div className="hero-carousel-track">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`hero-carousel-indicator ${index === currentSlide ? 'hero-carousel-indicator--active' : 'hero-carousel-indicator--idle'
                }`}
            />
          ))}
        </div>
        <button onClick={nextSlide} className="hero-carousel-arrow">
          {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </section>
  );
};

export default Hero;
