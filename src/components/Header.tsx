import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.materials', href: '#materials' },
  { key: 'nav.process', href: '#process' },
  { key: 'nav.international', href: '#international' },
  { key: 'nav.testimonials', href: '#testimonials' },
  { key: 'nav.contact', href: '#contact' },
];

const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paraplay-dark/95 backdrop-blur-md border-b border-primary/10">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-blue-gradient flex items-center justify-center">
            <span className="font-heading font-black text-primary-foreground text-lg">P</span>
          </div>
          <span className="font-heading font-bold text-primary-foreground text-xl tracking-tight">
            Para<span className="text-paraplay-orange">Play</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-primary-foreground/70 hover:text-paraplay-orange transition-colors"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        {/* Language + Mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-primary/20 rounded-full p-0.5">
            <button
              onClick={() => setLang('pt')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'pt' ? 'bg-paraplay-orange text-secondary-foreground' : 'text-primary-foreground/60'
              }`}
            >
              PT
            </button>
            <button
              onClick={() => setLang('es')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'es' ? 'bg-paraplay-orange text-secondary-foreground' : 'text-primary-foreground/60'
              }`}
            >
              ES
            </button>
          </div>

          <button
            className="lg:hidden text-primary-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-paraplay-dark/98 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-3">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-primary-foreground/70 hover:text-paraplay-orange transition-colors py-2"
                >
                  {t(item.key)}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
