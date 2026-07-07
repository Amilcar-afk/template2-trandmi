import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const catalogProducts = [
  {
    name: 'Advanced Repair Serum',
    category: 'Serum',
    description: 'A concentrated peptide complex for deep dermal regeneration, crafted with patience for sensitive and compromised skin.',
    url: 'https://readdy.ai/api/search-image?query=Warm%20natural%20light%20product%20photography%20of%20an%20elegant%20glass%20serum%20bottle%20with%20dropper%20on%20cream%20linen%20fabric%2C%20soft%20botanical%20green%20leaf%20placed%20beside%20it%2C%20gentle%20morning%20sunlight%20casting%20soft%20shadows%2C%20warm%20beige%20and%20cream%20tones%2C%20calm%20considered%20aesthetic%2C%20minimalist%20composition%2C%20no%20text%2C%20no%20people%2C%20peaceful%20atmosphere&width=800&height=1000&seq=warm-cat-01&orientation=portrait',
  },
  {
    name: 'Brightening C-Complex',
    category: 'Serum',
    description: 'Stabilised vitamin C with glutathione — a gentle, effective formula for luminous, even-toned skin.',
    url: 'https://readdy.ai/api/search-image?query=Soft%20natural%20lighting%20on%20a%20premium%20white%20skincare%20pump%20bottle%20resting%20on%20warm%20stone%20surface%2C%20fresh%20green%20sprig%20and%20water%20droplets%20nearby%2C%20cream%20background%20with%20gentle%20warm%20tones%2C%20botanical%20skincare%20product%20photography%2C%20calm%20serene%20composition%2C%20minimalist%20aesthetic%2C%20no%20text%2C%20no%20people%2C%20spa-like%20atmosphere&width=800&height=1000&seq=warm-cat-02&orientation=portrait',
  },
  {
    name: 'Hydra-Plumping Moisturizer',
    category: 'Moisturizer',
    description: 'A multi-weight hyaluronic acid blend with nurturing ceramides for deep, lasting hydration that feels like care.',
    url: 'https://readdy.ai/api/search-image?query=Warm%20daylight%20falling%20on%20a%20simple%20white%20moisturizer%20jar%20with%20wooden%20lid%2C%20placed%20on%20natural%20linen%20beside%20a%20small%20terracotta%20vessel%2C%20soft%20cream%20and%20beige%20palette%2C%20botanical%20spa%20photography%2C%20gentle%20shadows%2C%20calm%20natural%20wellness%20aesthetic%2C%20minimal%20composition%2C%20no%20text%2C%20no%20people&width=800&height=1000&seq=warm-cat-03&orientation=portrait',
  },
  {
    name: 'Retinol Renewal 0.5%',
    category: 'Treatment',
    description: 'Microencapsulated retinol for gradual release — effective renewal delivered with gentleness and consideration.',
    url: 'https://readdy.ai/api/search-image?query=Gentle%20morning%20light%20on%20an%20amber%20glass%20bottle%20with%20pump%20dispenser%20resting%20on%20warm%20beige%20linen%2C%20dried%20botanical%20stem%20beside%20it%2C%20soft%20natural%20shadows%2C%20calm%20apothecary%20aesthetic%2C%20warm%20earth%20tones%2C%20minimalist%20skincare%20still%20life%2C%20no%20text%2C%20no%20people%2C%20serene%20composition&width=800&height=1000&seq=warm-cat-04&orientation=portrait',
  },
  {
    name: 'Barrier Defense Cream',
    category: 'Moisturizer',
    description: 'A ceramide-rich formula with nurturing prebiotics to strengthen and comfort the skin barrier.',
    url: 'https://readdy.ai/api/search-image?query=Soft%20diffused%20daylight%20on%20a%20minimalist%20cream%20tube%20in%20warm%20off-white%20tones%2C%20resting%20on%20natural%20stone%20surface%20with%20a%20small%20green%20succulent%20plant%2C%20calm%20spa%20photography%2C%20warm%20neutral%20palette%2C%20botanical%20skincare%20aesthetic%2C%20gentle%20shadows%2C%20no%20text%2C%20no%20people%2C%20peaceful%20wellness%20mood&width=800&height=1000&seq=warm-cat-05&orientation=portrait',
  },
  {
    name: 'Eye Contour Lift',
    category: 'Eye Care',
    description: 'Peptide and caffeine complex for the delicate eye area — gentle firming with a soothing touch.',
    url: 'https://readdy.ai/api/search-image?query=Natural%20morning%20light%20on%20a%20compact%20eye%20cream%20tube%20with%20wooden%20cap%20detail%2C%20placed%20on%20cream%20linen%20with%20dried%20lavender%20sprig%2C%20soft%20warm%20tones%2C%20botanical%20skincare%20photography%2C%20calm%20considered%20composition%2C%20gentle%20shadows%2C%20no%20text%2C%20no%20people%2C%20peaceful%20wellness%20aesthetic&width=800&height=1000&seq=warm-cat-06&orientation=portrait',
  },
  {
    name: 'Purifying Enzyme Cleanser',
    category: 'Cleanser',
    description: 'Gentle enzymatic exfoliation with papaya and pineapple — daily renewal that feels like a fresh start.',
    url: 'https://readdy.ai/api/search-image?query=Warm%20natural%20light%20on%20a%20simple%20cream%20cleanser%20tube%20beside%20fresh%20green%20leaves%20and%20a%20water%20droplet%2C%20soft%20beige%20stone%20surface%2C%20botanical%20skincare%20still%20life%2C%20calm%20spa%20atmosphere%2C%20gentle%20shadows%2C%20minimalist%20wellness%20photography%2C%20no%20text%2C%20no%20people%2C%20serene%20natural%20mood&width=800&height=1000&seq=warm-cat-07&orientation=portrait',
  },
  {
    name: 'SPF50+ UV Defense Fluid',
    category: 'Sun Protection',
    description: 'Ultra-light mineral hybrid sunscreen with DNA repair enzymes — daily protection that feels weightless and thoughtful.',
    url: 'https://readdy.ai/api/search-image?query=Soft%20morning%20sunlight%20on%20a%20slim%20warm-toned%20sunscreen%20tube%2C%20placed%20on%20cream%20stone%20surface%20with%20a%20small%20green%20botanical%20sprig%2C%20gentle%20natural%20shadows%2C%20calm%20skincare%20photography%2C%20warm%20neutral%20palette%2C%20minimalist%20wellness%20aesthetic%2C%20no%20text%2C%20no%20people%2C%20peaceful%20mood&width=800&height=1000&seq=warm-cat-08&orientation=portrait',
  },
];

const proProducts = [
  {
    name: 'Pro-Peptide Concentrate',
    category: 'Serum',
    description: 'Professional-grade peptide complex at elevated concentration for visible firming and restructuring.',
    url: 'https://readdy.ai/api/search-image?query=Soft%20daylight%20on%20a%20premium%20dark%20amber%20glass%20serum%20bottle%20with%20elegant%20wooden%20cap%2C%20resting%20on%20warm%20terracotta%20fabric%2C%20dried%20botanical%20grasses%20beside%20it%2C%20natural%20apothecary%20aesthetic%2C%20warm%20earth%20tones%2C%20professional%20skincare%20still%20life%2C%20calm%20considered%20composition%2C%20no%20text%2C%20no%20people&width=900&height=1100&seq=warm-pro-cat-01&orientation=portrait',
  },
  {
    name: 'Pro-Retinal Intensive',
    category: 'Treatment',
    description: 'High-potency retinaldehyde formula for accelerated cellular turnover — designed with care for professional use.',
    url: 'https://readdy.ai/api/search-image?query=Gentle%20diffused%20light%20on%20a%20dark%20amber%20glass%20bottle%20with%20warm%20wooden%20cap%2C%20placed%20on%20natural%20linen%20with%20eucalyptus%20sprig%2C%20soft%20earth%20tones%2C%20botanical%20apothecary%20photography%2C%20warm%20beige%20and%20brown%20palette%2C%20calm%20professional%20aesthetic%2C%20no%20text%2C%20no%20people%2C%20serene%20composition&width=900&height=1100&seq=warm-pro-cat-02&orientation=portrait',
  },
  {
    name: 'Pro-Cellular Repair Mask',
    category: 'Mask',
    description: 'Intensive biocellulose mask infused with growth factors and peptides — a moment of deep care for post-procedure skin.',
    url: 'https://readdy.ai/api/search-image?query=Warm%20natural%20light%20on%20premium%20mask%20product%20packaging%20in%20warm%20cream%20and%20muted%20green%20tones%2C%20resting%20on%20soft%20linen%20with%20fresh%20botanical%20leaf%2C%20calm%20spa%20aesthetic%2C%20gentle%20shadows%2C%20natural%20wellness%20photography%2C%20serene%20composition%2C%20no%20text%2C%20no%20people%2C%20peaceful%20mood&width=900&height=1100&seq=warm-pro-cat-03&orientation=portrait',
  },
];

function CatalogHeader() {
  const { t } = useTranslation();
  return (
    <section className="pt-32 pb-16 md:pt-44 md:pb-24 px-6 md:px-10 bg-background-50">
      <div className="max-w-[1200px] mx-auto">
        <p className="section-mark text-[11px] font-medium mb-3">{t('products.title')}</p>
        <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-medium text-foreground-900 leading-tight mb-6">
          {t('products.title')}
        </h1>
        <p className="text-sm md:text-base font-light text-foreground-500 max-w-2xl leading-relaxed mb-8">
          {t('products.subtitle')}
        </p>
        <div className="warm-divider mb-8"></div>
        <p className="inline-block text-[11px] font-light text-foreground-400 italic">
          {t('products.disclaimer')}
        </p>
      </div>
    </section>
  );
}

function CatalogGrid() {
  return (
    <section className="pb-20 md:pb-28 px-6 md:px-10 bg-background-50">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {catalogProducts.map((product, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-background-100">
                <img
                  src={product.url}
                  alt={product.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-5">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-500 mb-2">
                  {product.category}
                </span>
                <h3 className="font-heading text-base md:text-lg font-medium text-foreground-900 mb-1.5">
                  {product.name}
                </h3>
                <p className="text-xs font-light text-foreground-500 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkincareProSection() {
  const { t } = useTranslation();

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-accent-100/50">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16">
          <p className="section-mark text-[11px] font-medium mb-2 text-accent-700">
            {t('products.skincarePro')}
          </p>
          <div className="warm-divider mb-8" style={{ background: 'oklch(0.45 0.08 160 / 0.25)' }}></div>
          <p className="text-sm md:text-base font-light text-foreground-600 leading-relaxed max-w-xl">
            {t('products.skincareProDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {proProducts.map((product, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-background-50">
                <img
                  src={product.url}
                  alt={product.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-6">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-600 mb-2">
                  {product.category}
                </span>
                <h3 className="font-heading text-xl font-medium text-foreground-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-xs font-light text-foreground-500 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteCTA() {
  const { t } = useTranslation();

  return (
    <section className="py-20 md:py-28 px-6 md:px-10 bg-background-50">
      <div className="max-w-[700px] mx-auto text-center">
        <div className="warm-divider mb-10 w-24 mx-auto"></div>
        <h2 className="font-heading text-2xl md:text-4xl font-medium text-foreground-900 mb-6">
          {t('home.cta.title')}
        </h2>
        <p className="text-sm font-light text-foreground-500 leading-relaxed mb-10 max-w-md mx-auto">
          {t('home.cta.subtitle')}
        </p>
        <Link
          to="/quote"
          className="inline-flex items-center gap-3 px-8 py-3.5 bg-primary-500 text-background-50 text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-all duration-400"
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

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main>
        <CatalogHeader />
        <CatalogGrid />
        <SkincareProSection />
        <QuoteCTA />
      </main>
      <Footer />
    </>
  );
}