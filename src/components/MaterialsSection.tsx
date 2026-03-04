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
    <section id="materials" className="py-32 bg-transparent relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-paraplay-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold font-heading tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {t('materials.tag')}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground leading-tight">
            {t('materials.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {materials.map((mat, i) => (
            <motion.div
              key={mat.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-3xl bg-secondary border border-black/5 hover:border-paraplay-blue/40 hover:shadow-md transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-paraplay-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-gradient flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-md">
                  <mat.icon className="text-white" size={26} />
                </div>
                <h3 className="font-heading font-bold text-foreground text-xl mb-3">{t(mat.titleKey)}</h3>
                <p className="text-foreground/60 font-light leading-relaxed">{t(mat.descKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MaterialsSection;
