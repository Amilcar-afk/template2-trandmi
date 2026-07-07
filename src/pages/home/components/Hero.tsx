import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative w-full h-screen min-h-[750px] flex items-center overflow-hidden">
      <img
        src="https://readdy.ai/api/search-image?query=Soft%20natural%20morning%20light%20falling%20across%20cream%20linen%20fabric%20with%20delicate%20water%20droplets%20and%20a%20single%20fresh%20green%20botanical%20leaf%2C%20warm%20beige%20and%20cream%20tones%2C%20gentle%20macro%20texture%20photography%2C%20calm%20and%20serene%20spa-like%20atmosphere%2C%20shallow%20depth%20of%20field%2C%20organic%20natural%20textures%2C%20minimalist%20wellness%20aesthetic%2C%20no%20text%2C%20no%20people%2C%20peaceful%20contemplative%20mood&width=1800&height=1200&seq=warm-hero-v3&orientation=landscape"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-800/40 via-secondary-800/25 to-secondary-800/50"></div>

      <div className="relative z-10 w-full px-6 md:px-10">
        <div className="max-w-[1100px] mx-auto">
          <div className="animate-breathe">
            <p className="text-[10px] md:text-xs font-medium tracking-[0.25em] text-primary-300 mb-8 md:mb-10 uppercase">
              Trandmi
            </p>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-medium leading-tight md:leading-tight text-background-50 mb-8 animate-soft-fade delay-200">
            {t('home.hero.tagline')}
          </h1>
          <p className="text-sm md:text-base font-light text-background-50/65 max-w-xl leading-relaxed mb-12 animate-soft-fade delay-400">
            {t('home.hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-5 animate-soft-fade delay-600">
            <Link
              to="/quote"
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-primary-500 text-background-50 text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-all duration-400"
            >
              {t('home.hero.cta')}
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-xs"></i>
              </span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-light text-background-50/55 hover:text-background-50/85 cursor-pointer whitespace-nowrap transition-colors duration-300 pt-3.5"
            >
              {t('home.hero.secondary')}
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-down-line text-xs"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-5 h-8 border border-background-50/25 rounded-full flex items-start justify-center p-1">
          <div className="w-0.5 h-2 bg-background-50/50 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}