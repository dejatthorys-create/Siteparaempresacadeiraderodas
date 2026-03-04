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
    <section id="process" className="py-32 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-24"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paraplay-orange/10 border border-paraplay-orange/20 text-paraplay-orange text-sm font-bold font-heading tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-paraplay-orange" />
            {t('process.tag')}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground max-w-2xl mx-auto leading-tight">
            {t('process.title')}
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Glowing vertical line */}
          <div className="absolute left-[28px] md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-paraplay-orange/50 via-paraplay-orange/20 to-transparent md:-translate-x-0.5" />

          {steps.map((step, i) => (
            <motion.div
              key={step.titleKey}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative flex items-center sm:items-start md:items-center gap-6 md:gap-12 mb-16 last:mb-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
            >
              {/* Content Panel */}
              <div className={`flex-1 w-full pl-20 sm:pl-24 md:pl-0 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <div className={`bg-white border border-black/5 shadow-sm p-6 sm:p-8 rounded-3xl inline-block w-full md:w-[90%] lg:w-[80%] hover:shadow-md transition-shadow duration-300 ${i % 2 === 0 ? 'md:float-right' : 'md:float-left'}`}>
                  <h3 className="font-heading font-bold text-foreground text-xl mb-3 flex items-center md:inline-flex gap-3">
                    <span className="text-paraplay-orange font-black text-2xl opacity-50 block md:hidden">0{i + 1}</span>
                    {t(step.titleKey)}
                  </h3>
                  <p className="text-foreground/60 font-light leading-relaxed">{t(step.descKey)}</p>
                </div>
              </div>

              {/* Glowing Icon Circle */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full bg-white border-2 border-paraplay-orange flex items-center justify-center z-10 shadow-[0_4px_10px_rgba(255,100,20,0.15)] shrink-0">
                <step.icon className="text-paraplay-orange" size={24} />
              </div>

              {/* Number indicator for Desktop */}
              <div className={`hidden md:flex flex-1 ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <span className="text-8xl font-heading font-black text-black/5 select-none -translate-y-4">
                  0{i + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
