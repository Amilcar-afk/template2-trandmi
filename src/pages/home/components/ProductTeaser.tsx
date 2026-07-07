import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const featuredProducts = [
  {
    name: 'Advanced Repair Serum',
    category: 'Serum',
    description: 'A concentrated peptide complex for deep dermal regeneration, crafted with patience for sensitive and compromised skin.',
    url: 'https://readdy.ai/api/search-image?query=Warm%20natural%20light%20product%20photography%20of%20an%20elegant%20glass%20serum%20bottle%20with%20dropper%20on%20cream%20linen%20fabric%2C%20soft%20botanical%20green%20leaf%20placed%20beside%20it%2C%20gentle%20morning%20sunlight%20casting%20soft%20shadows%2C%20warm%20beige%20and%20cream%20tones%2C%20calm%20considered%20aesthetic%2C%20minimalist%20composition%2C%20no%20text%2C%20no%20people%2C%20peaceful%20atmosphere&width=800&height=1000&seq=warm-teaser-01&orientation=portrait',
  },
  {
    name: 'Brightening C-Complex',
    category: 'Serum',
    description: 'Stabilised vitamin C with glutathione — a gentle, effective formula for luminous, even-toned skin.',
    url: 'https://readdy.ai/api/search-image?query=Soft%20natural%20lighting%20on%20a%20premium%20white%20skincare%20pump%20bottle%20resting%20on%20warm%20stone%20surface%2C%20fresh%20green%20sprig%20and%20water%20droplets%20nearby%2C%20cream%20background%20with%20gentle%20warm%20tones%2C%20botanical%20skincare%20product%20photography%2C%20calm%20serene%20composition%2C%20minimalist%20aesthetic%2C%20no%20text%2C%20no%20people%2C%20spa-like%20atmosphere&width=600&height=750&seq=warm-teaser-02&orientation=portrait',
  },
  {
    name: 'Hydra-Plumping Moisturizer',
    category: 'Moisturizer',
    description: 'A multi-weight hyaluronic acid blend with nurturing ceramides for deep, lasting hydration.',
    url: 'https://readdy.ai/api/search-image?query=Warm%20daylight%20falling%20on%20a%20simple%20white%20moisturizer%20jar%20with%20wooden%20lid%2C%20placed%20on%20natural%20linen%20beside%20a%20small%20terracotta%20vessel%2C%20soft%20cream%20and%20beige%20palette%2C%20botanical%20spa%20photography%2C%20gentle%20shadows%2C%20calm%20natural%20wellness%20aesthetic%2C%20minimal%20composition%2C%20no%20text%2C%20no%20people&width=600&height=750&seq=warm-teaser-03&orientation=portrait',
  },
  {
    name: 'Pro-Peptide Concentrate',
    category: 'Serum · Pro',
    description: 'Professional-grade peptide complex at elevated concentration for clinic protocols.',
    url: 'https://readdy.ai/api/search-image?query=Soft%20daylight%20on%20a%20premium%20dark%20amber%20glass%20serum%20bottle%20with%20elegant%20wooden%20cap%2C%20resting%20on%20warm%20terracotta%20fabric%2C%20dried%20botanical%20grasses%20beside%20it%2C%20natural%20apothecary%20aesthetic%2C%20warm%20earth%20tones%2C%20professional%20skincare%20still%20life%2C%20calm%20considered%20composition%2C%20no%20text%2C%20no%20people&width=600&height=750&seq=warm-teaser-04&orientation=portrait',
  },
];

export default function ProductTeaser() {
  const { t } = useTranslation();

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-background-50">
      <div className="max-w-[1200px] mx-auto">
        <p className="section-mark text-[11px] font-medium mb-2">
          {t('home.products.number')}
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-400 mb-6">
          {t('home.products.label')}
        </p>
        <div className="warm-divider mb-12"></div>

        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-medium text-foreground-900 leading-snug md:leading-snug mb-5 max-w-3xl">
          {t('home.products.title')}
        </h2>
        <p className="text-sm md:text-base font-light text-foreground-500 max-w-xl leading-relaxed mb-16">
          {t('home.products.subtitle')}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-background-100">
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-5">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-500 mb-2">
                  {item.category}
                </span>
                <h3 className="font-heading text-base md:text-lg font-medium text-foreground-900 mb-1.5">
                  {item.name}
                </h3>
                <p className="text-xs font-light text-foreground-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex items-center gap-6">
          <div className="warm-divider flex-1"></div>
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
      </div>
    </section>
  );
}