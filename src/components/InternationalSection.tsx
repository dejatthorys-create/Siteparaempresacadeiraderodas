import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Globe, Ship, Truck, Video } from 'lucide-react';

const items = [
  { key: 'international.export', icon: Globe },
  { key: 'international.import', icon: Ship },
  { key: 'international.logistics', icon: Truck },
  { key: 'international.remote', icon: Video },
];

const InternationalSection = () => {
  const { t } = useLanguage();

  return (
    <section id="international" className="py-32 bg-transparent relative overflow-hidden">
      {/* Background removed to show global background */}

      <div className="container mx-auto px-6 lg:px-8 relative z-30">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paraplay-orange/10 border border-paraplay-orange/20 text-paraplay-orange text-sm font-bold font-heading tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-paraplay-orange" />
            {t('international.tag')}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground leading-tight">
            {t('international.title')}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {items.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center p-8 rounded-3xl bg-white border border-black/5 shadow-sm group hover:shadow-md hover:border-paraplay-orange/30 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-black/5 flex items-center justify-center mb-6 group-hover:bg-paraplay-orange/10 transition-colors duration-300">
                <item.icon className="text-foreground/60 group-hover:text-paraplay-orange transition-colors duration-300" size={32} />
              </div>
              <p className="text-foreground font-heading font-bold text-lg">{t(item.key)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-full bg-cta-gradient text-white font-heading font-bold text-lg shadow-cta hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10">{t('international.cta')}</span>
            <Globe size={20} className="relative z-10 group-hover:rotate-12 transition-transform duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InternationalSection;
