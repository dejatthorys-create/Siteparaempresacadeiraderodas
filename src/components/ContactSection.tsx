import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-32 bg-transparent relative overflow-hidden">
      {/* Decorative gradient blob removed to show background */}

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold font-heading tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {t('contact.tag')}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground leading-tight">
            {t('contact.title')}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <a
              href="https://maps.google.com/?q=Goiânia,Goiás,Brasil"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-2xl bg-white border border-black/5 hover:border-paraplay-orange/40 transition-all duration-300 hover:shadow-md"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-gradient flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                <MapPin className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <p className="font-heading font-bold text-foreground text-xl mb-1 flex items-center gap-2">
                  {t('contact.address')}
                  <ArrowUpRight size={16} className="text-foreground/30 group-hover:text-paraplay-orange transition-colors" />
                </p>
                <p className="text-foreground/60 font-body">Goiânia, Goiás, Brasil</p>
              </div>
            </a>

            <a
              href="tel:+5562900000000"
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-2xl bg-white border border-black/5 hover:border-paraplay-orange/40 transition-all duration-300 hover:shadow-md"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-gradient flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                <Phone className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <p className="font-heading font-bold text-foreground text-xl mb-1 flex items-center gap-2">
                  {t('contact.phone')}
                  <ArrowUpRight size={16} className="text-foreground/30 group-hover:text-paraplay-orange transition-colors" />
                </p>
                <p className="text-foreground/60 font-body">+55 (62) 99999-9999</p>
              </div>
            </a>

            <a
              href="mailto:contato@paraplay.com.br"
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-2xl bg-white border border-black/5 hover:border-paraplay-orange/40 transition-all duration-300 hover:shadow-md"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-gradient flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                <Mail className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <p className="font-heading font-bold text-foreground text-xl mb-1 flex items-center gap-2">
                  {t('contact.email')}
                  <ArrowUpRight size={16} className="text-foreground/30 group-hover:text-paraplay-orange transition-colors" />
                </p>
                <p className="text-foreground/60 font-body">contato@paraplay.com.br</p>
              </div>
            </a>

            <a
              href="https://wa.me/5562999999999?text=Ol%C3%A1"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-2xl bg-white border border-black/5 relative overflow-hidden transition-all duration-300 hover:shadow-cta"
            >
              <div className="absolute inset-0 bg-cta-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              <div className="w-14 h-14 rounded-2xl bg-cta-gradient flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300 relative z-10">
                <MessageCircle className="text-white" size={24} />
              </div>
              <div className="flex-1 relative z-10">
                <p className="font-heading font-bold text-foreground text-xl mb-1 flex items-center gap-2">
                  {t('contact.whatsapp')}
                  <ArrowUpRight size={16} className="text-foreground/30 group-hover:text-paraplay-orange transition-colors" />
                </p>
                <p className="text-foreground/70 font-body font-medium">+55 (62) 99999-9999</p>
              </div>
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-card ring-1 ring-black/5 h-[450px] lg:h-auto relative group"
          >
            {/* Map Overlay to keep it darker / integrated */}
            <div className="absolute inset-0 pointer-events-none z-10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245942.98563678413!2d-49.46047!3d-16.686882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef13e4e2d9291%3A0xbdb256c91e70e2ba!2sGoi%C3%A2nia%2C%20GO%2C%20Brazil!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ParaPlay location - Goiânia"
              className="w-full h-full object-cover transition-all duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
