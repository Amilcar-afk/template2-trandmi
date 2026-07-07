import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Distribution() {
  const { t } = useTranslation();

  const territories = [
    { name: t('distribution.france'), code: 'FR' },
    { name: t('distribution.germany'), code: 'DE' },
    { name: t('distribution.italy'), code: 'IT' },
    { name: t('distribution.belgium'), code: 'BE' },
  ];

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-44 md:pb-24 px-6 md:px-10 bg-background-50">
          <div className="max-w-[1100px] mx-auto">
            <p className="section-mark text-[11px] font-medium mb-3">{t('distribution.title')}</p>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-medium text-foreground-900 leading-tight mb-6">
              {t('distribution.title')}
            </h1>
            <div className="warm-divider mb-12"></div>
          </div>

          <div className="max-w-[1100px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <h2 className="font-heading text-xl md:text-2xl font-medium text-foreground-900 mb-6">
                  {t('distribution.subtitle')}
                </h2>
                <p className="text-sm md:text-base font-light text-foreground-600 leading-relaxed">
                  {t('distribution.desc')}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground-400 mb-6">
                  {t('distribution.territories')}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {territories.map((tItem) => (
                    <div key={tItem.code} className="bg-background-100 rounded-2xl p-6 md:p-8 hover:bg-background-200/70 transition-colors duration-300">
                      <span className="block text-[10px] font-semibold tracking-[0.2em] text-primary-500 mb-3">
                        {tItem.code}
                      </span>
                      <span className="block font-heading text-lg md:text-xl font-medium text-foreground-900">
                        {tItem.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 px-6 md:px-10 bg-accent-100/60">
          <div className="max-w-[800px] mx-auto text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent-600 mb-6">
              Partner Profile
            </p>
            <p className="font-heading text-xl md:text-2xl font-medium text-foreground-800 leading-relaxed mb-10">
              We work with professional distributors active in cosmetics, capable of thoughtful volume, and committed to representing Trandmi with the care our formulations deserve.
            </p>
            <div className="warm-divider w-24 mx-auto mb-10"></div>
            <p className="text-sm font-light text-foreground-500 max-w-md mx-auto leading-relaxed mb-10">
              Individual inquiries from discerning establishments are welcomed on a case-by-case basis. We do not accept unsolicited retail distribution proposals.
            </p>
            <Link
              to="/quote"
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-primary-500 text-background-50 text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-all duration-400"
            >
              {t('nav.quote')}
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-xs"></i>
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}