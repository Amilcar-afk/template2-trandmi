import { useState } from 'react';
import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const faqItems = [
  { q: 'What are the minimum order quantities?', a: 'Minimum order quantities vary by product category and territory. Reach out to our team with your requirements and we will prepare a thoughtful proposal tailored to you.' },
  { q: 'Which certifications does Trandmi hold?', a: 'Our manufacturing facilities hold ISO 22716 and GMP certification. All products are fully compliant with EU Cosmetic Regulation (EC) No 1223/2009. We test every batch with care.' },
  { q: 'How can I become an authorized distributor?', a: 'Submit a quote request with your company profile, existing distribution portfolio, and territory of interest. We review each application individually and respond within five business days.' },
  { q: 'What documentation accompanies each order?', a: 'Every shipment includes Certificates of Analysis, Safety Assessment reports, and complete ingredient disclosure — all compliant with EU regulations.' },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-primary-200/30">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
      >
        <span className="text-sm md:text-base font-medium text-foreground-800 pr-8 group-hover:text-primary-600 transition-colors">
          {q}
        </span>
        <span className={`w-5 h-5 flex-shrink-0 flex items-center justify-center transition-transform duration-400 ${isOpen ? 'rotate-45' : ''}`}>
          <i className="ri-add-line text-primary-500"></i>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-400 ${
          isOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}
      >
        <p className="text-sm font-light text-foreground-600 leading-relaxed pr-8">
          {a}
        </p>
      </div>
    </div>
  );
}

export default function Professional() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-44 md:pb-24 px-6 md:px-10 bg-background-50">
          <div className="max-w-[1100px] mx-auto">
            <p className="section-mark text-[11px] font-medium mb-3">{t('professional.title')}</p>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-medium text-foreground-900 leading-tight mb-6">
              {t('professional.title')}
            </h1>
            <p className="text-sm font-light text-foreground-500 max-w-xl leading-relaxed">
              {t('professional.subtitle')}
            </p>
          </div>
        </section>

        <section className="pb-16 md:pb-24 px-6 md:px-10 bg-background-50">
          <div className="max-w-[1100px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-background-100 rounded-2xl p-10 md:p-14 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-100/60 flex items-center justify-center mb-6">
                    <span className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-file-text-line text-primary-600"></i>
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-primary-500 mb-4">
                    {t('professional.brochure')}
                  </p>
                  <p className="text-sm font-light text-foreground-600 leading-relaxed max-w-sm">
                    {t('professional.brochureDesc')}
                  </p>
                </div>
                <button className="inline-flex items-center gap-3 mt-10 px-6 py-3 bg-primary-500 text-background-50 text-xs font-medium tracking-[0.08em] cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-colors w-fit">
                  {t('professional.download')}
                  <span className="w-3 h-3 flex items-center justify-center">
                    <i className="ri-download-line text-[10px]"></i>
                  </span>
                </button>
              </div>

              <div className="bg-background-100 rounded-2xl p-10 md:p-14 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-100/60 flex items-center justify-center mb-6">
                    <span className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-user-star-line text-primary-600"></i>
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-primary-500 mb-4">
                    Distributor Application
                  </p>
                  <p className="text-sm font-light text-foreground-600 leading-relaxed max-w-sm">
                    Interested in becoming an authorized Trandmi distributor? We would love to hear from you. Submit your company profile and we will respond within five business days.
                  </p>
                </div>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-3 mt-10 px-6 py-3 bg-primary-500 text-background-50 text-xs font-medium tracking-[0.08em] cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-colors w-fit"
                >
                  {t('nav.quote')}
                  <span className="w-3 h-3 flex items-center justify-center">
                    <i className="ri-arrow-right-line text-[10px]"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 px-6 md:px-10 bg-background-100">
          <div className="max-w-[800px] mx-auto">
            <div className="warm-divider mb-12"></div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-primary-500 mb-8">
              {t('professional.faq')}
            </p>
            {faqItems.map((item, idx) => (
              <FAQItem
                key={idx}
                q={item.q}
                a={item.a}
                isOpen={openFaq === idx}
                onToggle={() => setOpenFaq(openFaq === idx ? null : idx)}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}