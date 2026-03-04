import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonialsData = [
  {
    name: 'Carlos M.',
    role: { pt: 'Atleta Paralímpico', es: 'Atleta Paralímpico' },
    text: {
      pt: 'A ParaPlay transformou minha performance. Minha cadeira é perfeita para competição — leve, resistente e feita sob medida para mim.',
      es: 'ParaPlay transformó mi rendimiento. Mi silla es perfecta para competir — ligera, resistente y hecha a medida para mí.',
    },
  },
  {
    name: 'Ana L.',
    role: { pt: 'Cliente - Chile', es: 'Cliente - Chile' },
    text: {
      pt: 'Mesmo estando no Chile, todo o processo foi incrível. A videochamada permitiu que eu participasse de cada decisão. Recomendo a todos!',
      es: 'Incluso estando en Chile, todo el proceso fue increíble. La videollamada me permitió participar en cada decisión. ¡Lo recomiendo a todos!',
    },
  },
  {
    name: 'Roberto S.',
    role: { pt: 'Usuário Diário', es: 'Usuario Diario' },
    text: {
      pt: 'Precisava de uma cadeira para o dia a dia que fosse confortável e durável. A ParaPlay entendeu cada necessidade minha. Atendimento excepcional.',
      es: 'Necesitaba una silla para el día a día que fuera cómoda y durable. ParaPlay entendió cada necesidad mía. Atención excepcional.',
    },
  },
];

const TestimonialsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="testimonials" className="py-24 bg-hero-gradient relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-paraplay-orange/20 text-paraplay-orange text-sm font-bold font-heading mb-4 border border-paraplay-orange/30">
            {t('testimonials.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black text-primary-foreground">
            {t('testimonials.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-8 backdrop-blur-sm relative"
            >
              <Quote className="text-paraplay-orange/30 absolute top-6 right-6" size={40} />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="text-paraplay-orange fill-paraplay-orange" size={16} />
                ))}
              </div>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed italic">
                "{testimonial.text[lang]}"
              </p>
              <div>
                <p className="font-heading font-bold text-primary-foreground">{testimonial.name}</p>
                <p className="text-paraplay-orange text-sm font-medium">{testimonial.role[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
