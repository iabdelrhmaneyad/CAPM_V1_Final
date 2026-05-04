import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCMS } from '@/contexts/CMSContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Activity, BedDouble, Stethoscope, Users, Siren, Building2, Maximize } from 'lucide-react';

interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  labelKey: string;
  desc?: string;
  icon: React.ElementType;
}

const statsData: StatItem[] = [
  { value: 140, suffix: '+', labelKey: 'stats.area', desc: 'stats.area.desc', icon: Maximize },
  { value: 20000000, suffix: '', prefix: '+', labelKey: 'stats.patients', desc: 'stats.patients.reach', icon: Activity },
  { value: 4000, suffix: '+', labelKey: 'stats.beds', desc: 'stats.beds.desc', icon: BedDouble },
  { value: 700, suffix: '', labelKey: 'stats.icu', icon: Siren },
  { value: 15000, suffix: '+', labelKey: 'stats.providers', icon: Users },
  { value: 100, suffix: '', labelKey: 'stats.specialties', icon: Stethoscope },
];

const AnimatedCounter: React.FC<{ value: number; suffix?: string; prefix?: string; duration?: number }> = ({
  value, suffix = '', prefix = '', duration = 2,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    const startTime = Date.now();
    const updateCounter = () => {
      const progress = Math.min((Date.now() - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(updateCounter);
    };
    requestAnimationFrame(updateCounter);
  }, [isInView, value, duration]);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      const m = num / 1000000;
      return (m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)) + 'M';
    }
    if (num >= 1000) return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'K';
    return num.toLocaleString();
  };

  return <span ref={ref}>{prefix}{formatNumber(count)}{suffix}</span>;
};

const Stats: React.FC = () => {
  const { t } = useLanguage();
  const { getContent, isEditMode } = useCMS();
  const statsContent = getContent('home', 'stats');

  const getStatValue = (key: string, defaultValue: number): number => {
    if (statsContent?.content?.[key]) return parseInt(statsContent.content[key], 10) || defaultValue;
    return defaultValue;
  };

  return (
    <section className="py-20 bg-primary/5 border-y border-primary/15 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent rounded-full blur-[100px]" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
        >
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.labelKey}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                  />
                </div>
                {stat.desc ? (
                  <span className="text-muted-foreground text-xs leading-snug font-medium block">
                    {t(stat.desc)}
                  </span>
                ) : (
                  <span className="text-muted-foreground text-xs uppercase tracking-wider font-medium">
                    {t(stat.labelKey)}
                  </span>
                )}
                {isEditMode && <span className="text-xs text-accent mt-1 block">[Editable]</span>}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
