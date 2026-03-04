import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonialsData = [
  {
    name: 'Carlos M.',
    role: { pt: 'Atleta Paralímpico', es: 'Atleta Paralímpico', en: 'Paralympic Athlete' },
    text: {
      pt: 'A ParaPlay transformou minha performance. Minha cadeira é perfeita para competição — leve, resistente e feita sob medida para mim.',
      es: 'ParaPlay transformó mi rendimiento. Mi silla es perfecta para competir — ligera, resistente y hecha a medida para mí.',
      en: 'ParaPlay transformed my performance. My chair is perfect for competition — lightweight, durable, and custom-made for me.',
    },
  },
  {
    name: 'Ana L.',
    role: { pt: 'Cliente - Chile', es: 'Cliente - Chile', en: 'Client - Chile' },
    text: {
      pt: 'Mesmo estando no Chile, todo o processo foi incrível. A videochamada permitiu que eu participasse de cada decisão. Recomendo a todos!',
      es: 'Incluso estando en Chile, todo el proceso fue increíble. La videollamada me permitió participar en cada decisión. ¡Lo recomiendo a todos!',
      en: 'Even from Chile, the whole process was incredible. Video calls allowed me to participate in every decision. I highly recommend them!',
    },
  },
  {
    name: 'Roberto S.',
    role: { pt: 'Usuário Diário', es: 'Usuario Diario', en: 'Daily User' },
    text: {
      pt: 'Precisava de uma cadeira para o dia a dia que fosse confortável e durável. A ParaPlay entendeu cada necessidade minha. Atendimento excepcional.',
      es: 'Necesitaba una silla para el día a día que fuera cómoda y durable. ParaPlay entendió cada necesidad mía. Atención excepcional.',
      en: 'I needed a daily use chair that was comfortable and durable. ParaPlay understood every single need. Exceptional service.',
    },
  },
];

const TestimonialsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="testimonials" className="py-32 bg-transparent relative overflow-hidden">
      {/* Abstract Background Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-paraplay-orange/5 rounded-full blur-[100px] pointer-events-none" />
      {/* Removed local background gradient to show global background */}

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paraplay-orange/10 border border-paraplay-orange/20 text-paraplay-orange text-sm font-bold font-heading tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-paraplay-orange" />
            {t('testimonials.tag')}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground leading-tight">
            {t('testimonials.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="bg-white border border-black/5 shadow-sm rounded-3xl p-8 relative group hover:border-paraplay-orange/30 hover:shadow-md transition-all duration-500"
            >
              <div className="absolute -top-6 -right-2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 transform group-hover:-translate-y-2 group-hover:scale-110">
                <Quote size={120} className="text-black" />
              </div>

              <Quote className="text-paraplay-orange/80 absolute top-8 right-8" size={32} />

              <div className="flex gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="text-paraplay-orange fill-paraplay-orange" size={18} />
                ))}
              </div>

              <p className="text-foreground/80 mb-8 leading-relaxed font-light italic relative z-10 h-32 overflow-hidden">
                "{testimonial.text[lang as keyof typeof testimonial.text] || testimonial.text.pt}"
              </p>

              <div className="mt-auto border-t border-black/5 pt-6 relative z-10">
                <p className="font-heading font-bold text-foreground text-lg">{testimonial.name}</p>
                <p className="text-paraplay-orange text-sm font-medium tracking-wide uppercase mt-1">
                  {testimonial.role[lang as keyof typeof testimonial.role] || testimonial.role.pt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
