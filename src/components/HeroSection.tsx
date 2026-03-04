import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Video, MessageCircle, ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-transparent pt-24 pb-16">
      {/* Background Media & Overlays */}
      {/* Overlays removed to show global background */}

      {/* Main Content */}
      <div className="container relative z-10 px-6 lg:px-8 mx-auto flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-black/5 text-paraplay-blue text-xs sm:text-sm font-bold font-heading uppercase tracking-widest shadow-sm">
              <span className="w-2 h-2 rounded-full bg-paraplay-orange animate-pulse" />
              Mobilidade Esportiva de Alta Performance
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-black text-foreground leading-[1.1] mb-8 tracking-tight"
          >
            {t('hero.title')}{' '}
            <span className="text-gradient-orange inline-block">Sem Limites.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-foreground/70 mb-12 max-w-2xl font-body leading-relaxed font-light"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
          >
            <a
              href="https://wa.me/5562999999999?text=Ol%C3%A1!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20as%20cadeiras%20esportivas."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-cta-gradient text-white font-heading font-bold text-lg shadow-cta hover:shadow-[0_12px_40px_-8px_rgba(255,100,20,0.7)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto min-w-[240px]"
            >
              <MessageCircle size={22} className="group-hover:animate-bounce" />
              {t('hero.cta.whatsapp')}
            </a>

            <a
              href="#about"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white border border-black/5 text-foreground font-heading font-bold text-lg hover:bg-gray-50 hover:shadow-md transition-all duration-300 w-full sm:w-auto min-w-[240px]"
            >
              <Video size={22} className="text-paraplay-blue group-hover:scale-110 transition-transform" />
              {t('hero.cta.video')}
              <ArrowRight size={18} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
