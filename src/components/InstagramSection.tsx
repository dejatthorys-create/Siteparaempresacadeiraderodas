import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const InstagramSection = () => {
  const { t } = useLanguage();

  // Placeholder Instagram-style grid
  const posts = Array.from({ length: 6 }, (_, i) => i);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-paraplay-orange/10 text-paraplay-orange text-sm font-bold font-heading mb-4">
            {t('instagram.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground">
            {t('instagram.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {posts.map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="aspect-square rounded-2xl bg-muted flex items-center justify-center group cursor-pointer hover:bg-primary/10 transition-colors overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-paraplay-blue/20 to-paraplay-orange/20" />
              <Instagram className="text-muted-foreground group-hover:text-primary transition-colors z-10" size={32} />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-paraplay-dark/50 flex items-center justify-center">
                <Instagram className="text-primary-foreground" size={32} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://instagram.com/paraplay"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-gradient text-primary-foreground font-heading font-bold shadow-card hover:scale-105 transition-transform"
          >
            <Instagram size={20} />
            {t('instagram.cta')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
