import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Users, Award, Globe } from 'lucide-react';

const stats = [
  { numKey: 'about.stat1.number', labelKey: 'about.stat1.label', icon: Users },
  { numKey: 'about.stat2.number', labelKey: 'about.stat2.label', icon: Award },
  { numKey: 'about.stat3.number', labelKey: 'about.stat3.label', icon: Globe },
];

const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card">
              <img
                src="/images/workshop.webp"
                alt="ParaPlay workshop - fabricação de cadeiras de rodas"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-cta-gradient rounded-2xl p-6 shadow-cta">
              <p className="font-heading font-bold text-secondary-foreground text-lg">
                {t('phrase.4')}
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold font-heading mb-4">
              {t('about.tag')}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground mb-6 leading-tight">
              {t('about.title')}
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">{t('about.p1')}</p>
            <p className="text-muted-foreground mb-4 leading-relaxed">{t('about.p2')}</p>
            <p className="font-bold text-primary italic mb-8">{t('about.p3')}</p>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.numKey} className="text-center p-4 rounded-xl bg-muted">
                  <stat.icon className="mx-auto mb-2 text-paraplay-orange" size={24} />
                  <p className="text-2xl font-heading font-black text-primary">{t(stat.numKey)}</p>
                  <p className="text-xs text-muted-foreground font-medium">{t(stat.labelKey)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
