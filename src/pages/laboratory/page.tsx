import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Laboratory() {
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-44 md:pb-24 px-6 md:px-10 bg-background-50">
          <div className="max-w-[1100px] mx-auto">
            <p className="section-mark text-[11px] font-medium mb-3">{t('laboratory.title')}</p>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-medium text-foreground-900 leading-tight mb-6">
              {t('laboratory.title')}
            </h1>
            <p className="text-sm md:text-base font-light text-foreground-500 max-w-2xl leading-relaxed mb-8">
              {t('laboratory.subtitle')}
            </p>
            <div className="warm-divider mb-12"></div>
            <p className="text-sm md:text-base font-light text-foreground-600 max-w-3xl leading-relaxed">
              {t('laboratory.desc')}
            </p>
          </div>
        </section>

        <section className="relative py-24 md:py-36 px-6 md:px-10 overflow-hidden bg-accent-600">
          <img
            src="https://readdy.ai/api/search-image?query=Soft%20natural%20light%20in%20a%20modern%20minimalist%20laboratory%20interior%20with%20warm%20wooden%20elements%20and%20botanical%20plants%2C%20clean%20glass%20surfaces%20with%20gentle%20reflections%2C%20calm%20organic%20aesthetic%2C%20warm%20beige%20and%20cream%20tones%20with%20touches%20of%20green%20from%20plants%2C%20peaceful%20workspace%20atmosphere%2C%20no%20people%2C%20serene%20architectural%20composition%2C%20spa-like%20laboratory%20setting&width=1800&height=900&seq=warm-lab-hero&orientation=landscape"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-accent-600/75"></div>

          <div className="relative z-10 max-w-[1100px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-background-50/15 flex items-center justify-center mb-6">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-flask-line text-xl text-background-50/90"></i>
                  </span>
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-medium text-background-50 mb-4">
                  Research & Development
                </h3>
                <div className="warm-divider-soft mb-5" style={{ background: 'oklch(0.985 0.006 85 / 0.2)' }}></div>
                <p className="text-sm font-light text-background-50/70 leading-relaxed">
                  Our Seoul research centre operates at the frontier of dermo-cosmetic innovation — combining advanced biotechnology with Korea&apos;s deep botanical knowledge. Every discovery is tested with patience.
                </p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-background-50/15 flex items-center justify-center mb-6">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-shield-check-line text-xl text-background-50/90"></i>
                  </span>
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-medium text-background-50 mb-4">
                  Certifications
                </h3>
                <div className="warm-divider-soft mb-5" style={{ background: 'oklch(0.985 0.006 85 / 0.2)' }}></div>
                <p className="text-sm font-light text-background-50/70 leading-relaxed">
                  ISO 22716 and GMP certified manufacturing. Full compliance with EU Cosmetic Regulation (EC) No 1223/2009. Every batch is tested and documented with care.
                </p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-background-50/15 flex items-center justify-center mb-6">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-settings-3-line text-xl text-background-50/90"></i>
                  </span>
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-medium text-background-50 mb-4">
                  Manufacturing
                </h3>
                <div className="warm-divider-soft mb-5" style={{ background: 'oklch(0.985 0.006 85 / 0.2)' }}></div>
                <p className="text-sm font-light text-background-50/70 leading-relaxed">
                  End-to-end control from molecular research to final production. We own every stage of the process — no outsourcing, no compromise on quality or care.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 px-6 md:px-10 bg-background-50">
          <div className="max-w-[700px] mx-auto text-center">
            <div className="warm-divider mb-10 w-24 mx-auto"></div>
            <p className="font-heading text-xl md:text-2xl font-medium italic text-foreground-700 mb-8">
              &ldquo;We do not rush. Every formulation is given the time it needs to become what it should be.&rdquo;
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-primary-600 hover:text-primary-700 cursor-pointer whitespace-nowrap transition-colors"
            >
              {t('home.products.viewAll')}
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-line text-[10px]"></i>
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}