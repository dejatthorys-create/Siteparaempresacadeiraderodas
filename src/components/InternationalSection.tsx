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
    <section id="international" className="py-24 bg-hero-gradient relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/international.webp')" }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-paraplay-orange/20 text-paraplay-orange text-sm font-bold font-heading mb-4 border border-paraplay-orange/30">
            {t('international.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black text-primary-foreground">
            {t('international.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {items.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm"
            >
              <item.icon className="mx-auto mb-4 text-paraplay-orange" size={32} />
              <p className="text-primary-foreground font-heading font-bold">{t(item.key)}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-cta-gradient text-secondary-foreground font-heading font-bold text-lg shadow-cta hover:scale-105 transition-transform"
          >
            {t('international.cta')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default InternationalSection;
