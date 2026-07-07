import { useTranslation } from 'react-i18next';
import { testimonials } from '@/mocks/testimonials';

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-background-100">
      <div className="max-w-[1100px] mx-auto">
        <p className="section-mark text-[11px] font-medium mb-2">
          {t('home.testimonials.number')}
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-400 mb-6">
          {t('home.testimonials.label')}
        </p>
        <div className="warm-divider mb-12"></div>

        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-medium text-foreground-900 leading-snug mb-16 max-w-2xl">
          {t('home.testimonials.title')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-background-50 rounded-2xl p-8 md:p-10 flex flex-col"
            >
              <blockquote className="font-heading text-base md:text-lg font-medium italic text-foreground-700 leading-relaxed mb-8 flex-1">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="warm-divider-soft mb-5"></div>
              <div>
                <p className="text-sm font-medium text-foreground-900">{item.name}</p>
                <p className="text-xs font-light text-foreground-500 mt-1">
                  {item.role}, {item.institute}
                </p>
                <p className="text-[11px] font-light text-foreground-400 mt-2 tracking-wider">
                  {item.country}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}