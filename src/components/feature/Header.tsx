import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isHome = location.pathname === '/';

  const navLinks = [
    { to: '/laboratory', label: t('nav.laboratory') },
    { to: '/products', label: t('nav.products') },
    { to: '/distribution', label: t('nav.distribution') },
    { to: '/professional', label: t('nav.professional') },
  ];

  const textColor = !scrolled && isHome ? 'text-background-50' : 'text-foreground-800';
  const mutedColor = !scrolled && isHome ? 'text-background-50/70 hover:text-background-50' : 'text-foreground-400 hover:text-foreground-800';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background-50/95 backdrop-blur-md border-b border-primary-200/30'
          : 'bg-transparent'
      }`}
    >
      <div className="px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            className={`font-heading text-xl md:text-2xl font-semibold tracking-[0.08em] whitespace-nowrap cursor-pointer ${textColor}`}
          >
            Trandmi
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs font-medium tracking-[0.08em] whitespace-nowrap cursor-pointer transition-colors duration-300 ${
                  location.pathname === link.to
                    ? !scrolled && isHome ? 'text-background-50' : 'text-primary-600'
                    : mutedColor
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <LanguageSwitcher scrolled={scrolled} isHome={isHome} />
            <Link
              to="/quote"
              className={`inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium tracking-[0.06em] cursor-pointer whitespace-nowrap rounded-full transition-all duration-300 ${
                !scrolled && isHome
                  ? 'bg-background-50/15 text-background-50 hover:bg-background-50/25'
                  : 'bg-primary-500 text-background-50 hover:bg-primary-600'
              }`}
            >
              {t('nav.quote')}
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-line text-[10px]"></i>
              </span>
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
            aria-label="Toggle menu"
          >
            <i className={`text-lg ${mobileOpen ? 'ri-close-line' : 'ri-menu-line'} ${textColor}`}></i>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-background-50 z-40 flex flex-col">
          <nav className="flex flex-col px-8 pt-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`py-4 text-sm font-medium tracking-[0.06em] cursor-pointer transition-colors border-b border-primary-200/30 ${
                  location.pathname === link.to
                    ? 'text-primary-600'
                    : 'text-foreground-600 hover:text-foreground-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-8 pt-8">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary-500 text-background-50 text-sm font-medium tracking-[0.06em] cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-colors"
            >
              {t('nav.quote')}
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-line text-[10px]"></i>
              </span>
            </Link>
          </div>
          <div className="px-8 pt-10 mt-4">
            <LanguageSwitcher scrolled={true} isHome={false} />
          </div>
        </div>
      )}
    </header>
  );
}