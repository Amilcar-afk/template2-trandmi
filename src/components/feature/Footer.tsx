import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-secondary-800 text-background-50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-20 md:pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-10">
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="font-heading text-2xl font-semibold tracking-[0.08em] text-background-50 cursor-pointer"
            >
              Trandmi
            </Link>
            <p className="mt-5 text-sm font-light leading-relaxed text-background-50/60 max-w-xs">
              {t('footer.tagline')}
            </p>
            <div className="warm-divider-soft mt-6" style={{ background: 'oklch(0.55 0.13 45 / 0.18)' }}></div>
            <p className="mt-5 text-xs font-light text-background-50/45 tracking-wide">
              {t('footer.territories')}
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-background-50/35 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/laboratory" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('nav.laboratory')}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('nav.products')}
                </Link>
              </li>
              <li>
                <Link to="/distribution" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('nav.distribution')}
                </Link>
              </li>
              <li>
                <Link to="/professional" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('nav.professional')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-background-50/35 mb-6">
              Professional
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/quote" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('nav.quote')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-background-50/35 mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('footer.legal')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-background-50/55 hover:text-background-50 transition-colors cursor-pointer">
                  {t('footer.terms')}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <LanguageSwitcher scrolled={true} isHome={false} />
            </div>
          </div>
        </div>
      </div>

      <div className="warm-divider-soft" style={{ background: 'oklch(0.55 0.13 45 / 0.15)' }}></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] font-light text-background-50/35">
            {t('footer.copyright')}
          </p>
          <p className="text-[11px] font-light text-background-50/30 tracking-wide">
            Exclusive European Distribution
          </p>
        </div>
      </div>
    </footer>
  );
}