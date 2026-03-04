import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Shield, Hammer, Package, Ruler, Ship, Cpu } from 'lucide-react';

const materials = [
  { titleKey: 'materials.aluminum.title', descKey: 'materials.aluminum.desc', icon: Shield },
  { titleKey: 'materials.iron.title', descKey: 'materials.iron.desc', icon: Hammer },
  { titleKey: 'materials.imported.title', descKey: 'materials.imported.desc', icon: Package },
  { titleKey: 'materials.design.title', descKey: 'materials.design.desc', icon: Ruler },
  { titleKey: 'materials.china.title', descKey: 'materials.china.desc', icon: Ship },
  { titleKey: 'materials.tech.title', descKey: 'materials.tech.desc', icon: Cpu },
];

const MaterialsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="materials" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold font-heading mb-4">
            {t('materials.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground">
            {t('materials.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((mat, i) => (
            <motion.div
              key={mat.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-shadow group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <mat.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="font-heading font-bold text-foreground text-lg mb-2">{t(mat.titleKey)}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{t(mat.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MaterialsSection;
