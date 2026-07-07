import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function FinalCTA() {
  const { t } = useTranslation();

  return (
    <section className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden bg-accent-700">
      <img
        src="https://readdy.ai/api/search-image?query=Soft%20abstract%20warm%20gradient%20background%20with%20muted%20sage%20green%20and%20cream%20tones%2C%20gentle%20organic%20flowing%20shapes%20suggesting%20botanical%20textures%2C%20calm%20peaceful%20atmosphere%2C%20subtle%20natural%20light%20effect%2C%20minimalist%20spa-like%20backdrop%2C%20warm%20earthy%20palette%2C%20no%20objects%2C%20no%20text%2C%20serene%20and%20grounded%20aesthetic&width=1800&height=900&seq=warm-cta-v3&orientation=landscape"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-top opacity-40"
      />
      <div className="absolute inset-0 bg-accent-700/70"></div>

      <div className="relative z-10 max-w-[700px] mx-auto text-center">
        <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-medium text-background-50 leading-tight mb-6">
          {t('home.cta.title')}
        </h2>
        <p className="text-sm md:text-base font-light text-background-50/65 leading-relaxed mb-12 max-w-lg mx-auto">
          {t('home.cta.subtitle')}
        </p>
        <Link
          to="/quote"
          className="inline-flex items-center gap-3 px-10 py-4 bg-primary-500 text-background-50 text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-all duration-400"
        >
          {t('home.cta.button')}
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-line text-xs"></i>
          </span>
        </Link>
      </div>
    </section>
  );
}