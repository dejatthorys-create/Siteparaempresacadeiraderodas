import { useState, useEffect } from 'react';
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/80 backdrop-blur-xl border-b border-black/5 py-4 shadow-sm'
        : 'bg-transparent py-6'
        }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group" aria-label="ParaPlay Home">
          <div className="w-11 h-11 rounded-xl bg-blue-gradient flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow duration-300">
            <span className="font-heading font-black text-white text-xl">P</span>
          </div>
          <span className="font-heading font-extrabold text-foreground text-2xl tracking-tight transition-transform duration-300 group-hover:scale-105 origin-left">
            Para<span className="text-paraplay-orange">Play</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm font-heading font-medium text-foreground/70 hover:text-paraplay-blue transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-paraplay-orange after:transition-all after:duration-300 hover:after:w-full"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        {/* Controls: Language + Mobile toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center glass-panel rounded-full p-1" role="group" aria-label="Language selection">
            <button
              onClick={() => setLang('pt')}
              aria-pressed={lang === 'pt'}
              className={`px-4 py-1.5 rounded-full text-xs font-bold font-heading transition-all duration-300 ${lang === 'pt' ? 'bg-paraplay-orange text-white shadow-md' : 'text-foreground/60 hover:text-foreground'
                }`}
            >
              PT
            </button>
            <button
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`px-4 py-1.5 rounded-full text-xs font-bold font-heading transition-all duration-300 ${lang === 'es' ? 'bg-paraplay-orange text-white shadow-md' : 'text-foreground/60 hover:text-foreground'
                }`}
            >
              ES
            </button>
          </div>

          <button
            className="lg:hidden text-foreground hover:text-paraplay-orange transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white/95 backdrop-blur-md border-t border-black/5 mt-4 origin-top shadow-lg"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  className="text-lg font-heading font-medium text-foreground/80 hover:text-paraplay-orange hover:translate-x-2 transition-all py-2"
                >
                  {t(item.key)}
                </motion.a>
              ))}
              <div className="flex items-center gap-2 pt-4 border-t border-black/10 mt-2 sm:hidden">
                <span className="text-foreground/60 text-sm font-heading">Idioma:</span>
                <button
                  onClick={() => { setLang('pt'); setMobileOpen(false); }}
                  className={`px-3 py-1 rounded-md text-sm font-bold transition-colors ${lang === 'pt' ? 'bg-paraplay-orange text-white' : 'text-foreground/60'}`}
                >
                  PT
                </button>
                <button
                  onClick={() => { setLang('es'); setMobileOpen(false); }}
                  className={`px-3 py-1 rounded-md text-sm font-bold transition-colors ${lang === 'es' ? 'bg-paraplay-orange text-white' : 'text-foreground/60'}`}
                >
                  ES
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
