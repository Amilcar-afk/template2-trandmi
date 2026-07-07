import { useTranslation } from 'react-i18next';

export default function Philosophy() {
  const { t } = useTranslation();

  const pillars = [
    {
      titleKey: 'home.philosophy.one.title',
      descKey: 'home.philosophy.one.desc',
      icon: 'ri-leaf-line',
    },
    {
      titleKey: 'home.philosophy.two.title',
      descKey: 'home.philosophy.two.desc',
      icon: 'ri-time-line',
    },
    {
      titleKey: 'home.philosophy.three.title',
      descKey: 'home.philosophy.three.desc',
      icon: 'ri-hand-heart-line',
    },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-background-100">
      <div className="max-w-[1100px] mx-auto">
        <p className="section-mark text-[11px] font-medium mb-2">
          {t('home.philosophy.title')}
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-400 mb-6">
          {t('home.philosophy.label')}
        </p>
        <div className="warm-divider mb-16"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="group">
              <div className="w-14 h-14 rounded-2xl bg-primary-100/60 flex items-center justify-center mb-6 group-hover:bg-primary-200/60 transition-colors duration-400">
                <span className="w-6 h-6 flex items-center justify-center">
                  <i className={`${pillar.icon} text-xl text-primary-600`}></i>
                </span>
              </div>
              <h3 className="font-heading text-lg md:text-xl font-medium text-foreground-900 mb-4">
                {t(pillar.titleKey)}
              </h3>
              <p className="text-sm font-light text-foreground-500 leading-relaxed">
                {t(pillar.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}