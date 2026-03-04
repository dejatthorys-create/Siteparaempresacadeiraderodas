import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, X, Wrench, Armchair, Dumbbell, Globe, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { key: 'whatsapp.repair', icon: Wrench, msg: 'Olá! Gostaria de informações sobre reparação.' },
  { key: 'whatsapp.new', icon: Armchair, msg: 'Olá! Gostaria de uma cadeira personalizada.' },
  { key: 'whatsapp.athlete', icon: Dumbbell, msg: 'Olá! Sou atleta e preciso de informações.' },
  { key: 'whatsapp.export', icon: Globe, msg: 'Hello! I need information about export.' },
  { key: 'whatsapp.videocall', icon: Video, msg: 'Olá! Gostaria de agendar uma videochamada.' },
];

const WHATSAPP_NUMBER = '5562999999999';

const WhatsAppButton = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const handleOption = (msg: string) => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    setOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 bg-card rounded-2xl shadow-lg border border-border overflow-hidden w-72"
          >
            <div className="bg-blue-gradient p-4">
              <p className="font-heading font-bold text-primary-foreground text-sm">{t('whatsapp.title')}</p>
            </div>
            <div className="p-2">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleOption(item.msg)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left"
                >
                  <item.icon className="text-paraplay-orange flex-shrink-0" size={18} />
                  <span className="text-sm font-medium text-foreground">{t(item.key)}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="w-16 h-16 rounded-full bg-cta-gradient flex items-center justify-center shadow-cta animate-pulse-glow hover:scale-110 transition-transform"
      >
        {open ? (
          <X className="text-secondary-foreground" size={28} />
        ) : (
          <MessageCircle className="text-secondary-foreground" size={28} />
        )}
      </button>
    </div>
  );
};

export default WhatsAppButton;
