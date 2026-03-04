import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Instagram, ArrowRight } from 'lucide-react';

const InstagramSection = () => {
  const { t } = useLanguage();

  // Keep it 6 posts for now
  const posts = Array.from({ length: 6 }, (_, i) => i);

  return (
    <section className="py-32 bg-transparent relative overflow-hidden text-foreground">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-paraplay-blue/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paraplay-orange/10 border border-paraplay-orange/20 text-paraplay-orange text-sm font-bold font-heading tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-paraplay-orange animate-pulse" />
            {t('instagram.tag')}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black leading-tight max-w-2xl mx-auto">
            {t('instagram.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-16">
          {posts.map((_, i) => (
            <motion.a
              href="https://instagram.com/paraplay"
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="aspect-square rounded-3xl bg-white border border-black/5 shadow-sm flex items-center justify-center group cursor-pointer hover:border-paraplay-orange/30 hover:shadow-md transition-all duration-500 overflow-hidden relative"
            >
              {/* Instagram Gradient Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />

              <Instagram className="text-foreground/30 group-hover:text-paraplay-blue transition-colors duration-500 z-10 transform group-hover:scale-110" size={40} />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://instagram.com/paraplay"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white border border-black/5 shadow-sm text-foreground font-heading font-bold text-lg hover:bg-gray-50 hover:border-black/10 hover:shadow-md transition-all duration-300"
          >
            <Instagram size={20} className="text-paraplay-orange" />
            <span>{t('instagram.cta')}</span>
            <ArrowRight size={18} className="text-foreground/50 group-hover:text-paraplay-orange group-hover:translate-x-1 transition-all duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramSection;
