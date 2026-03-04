import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold font-heading mb-4">
            {t('contact.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground">
            {t('contact.title')}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-card">
              <div className="w-12 h-12 rounded-xl bg-blue-gradient flex items-center justify-center flex-shrink-0">
                <MapPin className="text-primary-foreground" size={20} />
              </div>
              <div>
                <p className="font-heading font-bold text-foreground">{t('contact.address')}</p>
                <p className="text-muted-foreground text-sm">Goiânia, Goiás, Brasil</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-card">
              <div className="w-12 h-12 rounded-xl bg-blue-gradient flex items-center justify-center flex-shrink-0">
                <Phone className="text-primary-foreground" size={20} />
              </div>
              <div>
                <p className="font-heading font-bold text-foreground">{t('contact.phone')}</p>
                <p className="text-muted-foreground text-sm">+55 (62) 99999-9999</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-card">
              <div className="w-12 h-12 rounded-xl bg-blue-gradient flex items-center justify-center flex-shrink-0">
                <Mail className="text-primary-foreground" size={20} />
              </div>
              <div>
                <p className="font-heading font-bold text-foreground">{t('contact.email')}</p>
                <p className="text-muted-foreground text-sm">contato@paraplay.com.br</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-card">
              <div className="w-12 h-12 rounded-xl bg-cta-gradient flex items-center justify-center flex-shrink-0">
                <MessageCircle className="text-secondary-foreground" size={20} />
              </div>
              <div>
                <p className="font-heading font-bold text-foreground">{t('contact.whatsapp')}</p>
                <p className="text-muted-foreground text-sm">+55 (62) 99999-9999</p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-card h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245942.98563678413!2d-49.46047!3d-16.686882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef13e4e2d9291%3A0xbdb256c91e70e2ba!2sGoi%C3%A2nia%2C%20GO%2C%20Brazil!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ParaPlay location - Goiânia"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
