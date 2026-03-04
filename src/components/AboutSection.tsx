import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Users, Award, Globe, CheckCircle2 } from 'lucide-react';

const stats = [
  { numKey: 'about.stat1.number', labelKey: 'about.stat1.label', icon: Users },
  { numKey: 'about.stat2.number', labelKey: 'about.stat2.label', icon: Award },
  { numKey: 'about.stat3.number', labelKey: 'about.stat3.label', icon: Globe },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/80 to-transparent pointer-events-none" />
      <div className="absolute -left-40 top-40 w-80 h-80 bg-paraplay-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image & Stats Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5 group">
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
              <img
                src="/images/workshop.png"
                alt="ParaPlay workshop - Construção de cadeiras esportivas e estruturas de alto desempenho"
                className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Floating Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 bg-white/90 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-card border border-black/5 max-w-xs animate-float"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-paraplay-orange/10 flex items-center justify-center text-paraplay-orange">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-heading font-black text-foreground text-2xl">Exceção</h4>
                  <p className="text-foreground/60 text-sm font-medium">Design e Inovação</p>
                </div>
              </div>
              <p className="font-heading font-bold text-foreground/90 text-[15px] leading-tight">
                {t('phrase.4')}
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold font-heading tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {t('about.tag')}
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-heading font-black text-foreground mb-6 leading-[1.15]"
            >
              {t('about.title')}
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-6 text-foreground/70 mb-10 leading-relaxed text-lg font-light">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-start gap-3 p-5 rounded-2xl bg-white border border-black/5 shadow-sm mb-12">
              <CheckCircle2 className="text-paraplay-orange shrink-0 mt-0.5" size={24} />
              <p className="font-bold text-foreground text-lg italic">{t('about.p3')}</p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.numKey} className="text-center p-6 rounded-2xl bg-white border border-black/5 shadow-sm hover:border-paraplay-orange/50 hover:shadow-md transition-all duration-300 group">
                  <stat.icon className="mx-auto mb-4 text-foreground/40 group-hover:text-paraplay-orange transition-colors duration-300" size={32} />
                  <p className="text-3xl font-heading font-black text-foreground mb-1 group-hover:text-paraplay-blue transition-all">
                    {t(stat.numKey)}
                  </p>
                  <p className="text-sm text-foreground/60 font-medium tracking-wide uppercase">{t(stat.labelKey)}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
