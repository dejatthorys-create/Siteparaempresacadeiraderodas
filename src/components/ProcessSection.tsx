import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { MessageCircle, Video, ClipboardCheck, Wrench, CheckCircle } from 'lucide-react';

const steps = [
  { titleKey: 'process.step1.title', descKey: 'process.step1.desc', icon: MessageCircle },
  { titleKey: 'process.step2.title', descKey: 'process.step2.desc', icon: Video },
  { titleKey: 'process.step3.title', descKey: 'process.step3.desc', icon: ClipboardCheck },
  { titleKey: 'process.step4.title', descKey: 'process.step4.desc', icon: Wrench },
  { titleKey: 'process.step5.title', descKey: 'process.step5.desc', icon: CheckCircle },
];

const ProcessSection = () => {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-paraplay-orange/10 text-paraplay-orange text-sm font-bold font-heading mb-4">
            {t('process.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground max-w-2xl mx-auto">
            {t('process.title')}
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

          {steps.map((step, i) => (
            <motion.div
              key={step.titleKey}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`flex-1 ml-20 md:ml-0 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                <h3 className="font-heading font-bold text-foreground text-lg mb-1">{t(step.titleKey)}</h3>
                <p className="text-muted-foreground text-sm">{t(step.descKey)}</p>
              </div>

              {/* Icon circle */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-blue-gradient flex items-center justify-center z-10 shadow-card">
                <step.icon className="text-primary-foreground" size={18} />
              </div>

              {/* Spacer for the other side */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
