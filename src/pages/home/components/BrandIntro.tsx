import { useTranslation } from 'react-i18next';

export default function BrandIntro() {
  const { t } = useTranslation();

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-background-50">
      <div className="max-w-[1100px] mx-auto">
        <p className="section-mark text-[11px] font-medium mb-2">
          {t('home.brand.number')}
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-400 mb-6">
          {t('home.brand.label')}
        </p>
        <div className="warm-divider mb-12"></div>

        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-medium text-foreground-900 leading-snug md:leading-snug mb-12 max-w-4xl">
          {t('home.brand.headline')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <p className="text-sm md:text-base font-light text-foreground-600 leading-relaxed">
            {t('home.brand.p1')}
          </p>
          <p className="text-sm md:text-base font-light text-foreground-600 leading-relaxed">
            {t('home.brand.p2')}
          </p>
        </div>
      </div>
    </section>
  );
}