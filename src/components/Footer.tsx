import { useLanguage } from '@/contexts/LanguageContext';
import { Instagram, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-black/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-paraplay-orange/50 to-transparent opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-paraplay-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-gradient flex items-center justify-center shadow-md">
                <span className="font-heading font-black text-white text-lg">P</span>
              </div>
              <span className="font-heading font-bold text-foreground text-2xl">
                Para<span className="text-paraplay-orange">Play</span>
              </span>
            </div>
            <p className="text-foreground/60 text-sm font-light leading-relaxed mb-6">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com/paraplay" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center text-foreground/70 hover:text-paraplay-orange hover:border-paraplay-orange/50 hover:bg-paraplay-orange/10 transition-all duration-300">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="font-heading font-bold text-foreground text-lg mb-6 tracking-wide">Links</h4>
            <ul className="space-y-4">
              {['about', 'process', 'materials', 'testimonials'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="text-foreground/60 hover:text-paraplay-orange text-sm font-medium transition-colors flex items-center gap-1 group">
                    <span className="capitalize">{item}</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-foreground text-lg mb-6 tracking-wide">Contato</h4>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-paraplay-orange mt-1 shrink-0" size={20} />
                <p className="text-foreground/60 text-sm leading-relaxed">Goiânia, Goiás<br />Brasil</p>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-paraplay-orange mt-1 shrink-0" size={20} />
                <p className="text-foreground/60 text-sm leading-relaxed">+55 (62) 99999-9999</p>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-paraplay-orange mt-1 shrink-0" size={20} />
                <p className="text-foreground/60 text-sm leading-relaxed">contato@paraplay.com.br</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground/40 text-sm font-light">
            © {new Date().getFullYear()} ParaPlay. {t('footer.rights')}
          </p>
          <div className="flex gap-4 float-right">
            <span className="text-foreground/30 text-xs font-medium uppercase tracking-widest text-right block">Desenhado para Vencer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
