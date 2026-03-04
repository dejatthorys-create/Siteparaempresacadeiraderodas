import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-paraplay-dark py-12 border-t border-primary/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-gradient flex items-center justify-center">
              <span className="font-heading font-black text-primary-foreground text-sm">P</span>
            </div>
            <span className="font-heading font-bold text-primary-foreground text-lg">
              Para<span className="text-paraplay-orange">Play</span>
            </span>
          </div>

          <p className="text-primary-foreground/40 text-sm font-body italic">
            {t('footer.tagline')}
          </p>

          <p className="text-primary-foreground/40 text-sm font-body">
            © {new Date().getFullYear()} ParaPlay. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
