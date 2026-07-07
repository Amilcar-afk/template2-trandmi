import { useState } from 'react';
import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import { useTranslation } from 'react-i18next';
import { get_form_url } from '@/hooks/useFormUrl';

export default function Quote() {
  const { t } = useTranslation();
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const honeypot = formData.get('company_alt') as string;
    if (honeypot && honeypot.trim() !== '') {
      setFormStatus('success');
      return;
    }

    formData.delete('company_alt');

    const formUrl = await get_form_url('Trandmi Quote Request');
    if (!formUrl) {
      setFormError('Something went wrong. Please try again later.');
      setFormStatus('error');
      return;
    }

    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      params.append(key, value as string);
    });

    try {
      const response = await fetch(formUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });
      const responseText = await response.text();
      let parsed: any = {};
      try { parsed = JSON.parse(responseText); } catch { /* use empty object */ }

      if (response.ok && parsed?.code === 'OK') {
        setFormStatus('success');
        form.reset();
      } else {
        setFormError(parsed?.meta?.message || parsed?.message || 'Something went wrong. Please try again.');
        setFormStatus('error');
      }
    } catch {
      setFormError('Network error. Please check your connection and try again.');
      setFormStatus('error');
    }
  };

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-20 md:pt-44 md:pb-32 px-6 md:px-10 bg-background-50">
          <div className="max-w-[1100px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="section-mark text-[11px] font-medium mb-3">{t('quote.title')}</p>
                <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-medium text-foreground-900 leading-tight mb-6">
                  {t('quote.title')}
                </h1>
                <p className="text-sm font-light text-foreground-500 max-w-sm leading-relaxed mb-10">
                  {t('quote.subtitle')}
                </p>
                <div className="warm-divider mb-12 hidden lg:block"></div>
              </div>

              <div className="lg:col-span-7">
                {formStatus === 'success' ? (
                  <div className="bg-background-100 rounded-2xl p-12 md:p-16">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100/60 flex items-center justify-center mb-6">
                      <span className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-check-line text-primary-600 text-lg"></i>
                      </span>
                    </div>
                    <p className="font-heading text-2xl font-medium text-foreground-900 mb-2">
                      {t('quote.success')}
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    data-readdy-form
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                      <div>
                        <label className="block text-xs font-medium text-foreground-600 mb-2">
                          {t('quote.company')}
                        </label>
                        <input
                          type="text"
                          name="company"
                          required
                          className="w-full bg-transparent border border-primary-200/40 rounded-xl px-4 py-3 text-sm font-light text-foreground-900 placeholder-foreground-300 outline-none focus:border-primary-400/60 focus:ring-1 focus:ring-primary-200/40 transition-all"
                          placeholder="Your company name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-foreground-600 mb-2">
                          {t('quote.country')}
                        </label>
                        <select
                          name="country"
                          required
                          className="w-full bg-transparent border border-primary-200/40 rounded-xl px-4 py-3 text-sm font-light text-foreground-900 outline-none focus:border-primary-400/60 focus:ring-1 focus:ring-primary-200/40 transition-all cursor-pointer"
                        >
                          <option value="">Select country</option>
                          <option value="FR">{t('distribution.france')}</option>
                          <option value="DE">{t('distribution.germany')}</option>
                          <option value="IT">{t('distribution.italy')}</option>
                          <option value="BE">{t('distribution.belgium')}</option>
                          <option value="OTHER">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground-600 mb-2">
                        {t('quote.role')}
                      </label>
                      <select
                        name="role"
                        required
                        className="w-full bg-transparent border border-primary-200/40 rounded-xl px-4 py-3 text-sm font-light text-foreground-900 outline-none focus:border-primary-400/60 focus:ring-1 focus:ring-primary-200/40 transition-all cursor-pointer"
                      >
                        <option value="">Select role</option>
                        <option value="clinic">Clinic / Medical Institute</option>
                        <option value="distributor">Professional Distributor</option>
                        <option value="spa">Spa / Wellness Centre</option>
                        <option value="other">Other Professional</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground-600 mb-2">
                        {t('quote.products')}
                      </label>
                      <textarea
                        name="products"
                        rows={3}
                        className="w-full bg-transparent border border-primary-200/40 rounded-xl px-4 py-3 text-sm font-light text-foreground-900 placeholder-foreground-300 outline-none focus:border-primary-400/60 focus:ring-1 focus:ring-primary-200/40 transition-all resize-none"
                        placeholder="Which products are you interested in?"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground-600 mb-2">
                        {t('quote.volume')}
                      </label>
                      <input
                        type="text"
                        name="volume"
                        className="w-full bg-transparent border border-primary-200/40 rounded-xl px-4 py-3 text-sm font-light text-foreground-900 placeholder-foreground-300 outline-none focus:border-primary-400/60 focus:ring-1 focus:ring-primary-200/40 transition-all"
                        placeholder="e.g. 100-500 units per month"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground-600 mb-2">
                        {t('quote.message')}
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        maxLength={500}
                        className="w-full bg-transparent border border-primary-200/40 rounded-xl px-4 py-3 text-sm font-light text-foreground-900 placeholder-foreground-300 outline-none focus:border-primary-400/60 focus:ring-1 focus:ring-primary-200/40 transition-all resize-none"
                        placeholder="Tell us about your needs..."
                      ></textarea>
                      <p className="text-[10px] font-light text-foreground-400 mt-2">500 character limit</p>
                    </div>

                    <input
                      type="text"
                      name="company_alt"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      readOnly
                      className="form-honeypot"
                    />

                    {formStatus === 'error' && (
                      <p className="text-xs font-light text-red-600">{formError}</p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-10 py-4 bg-primary-500 text-background-50 text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap rounded-full hover:bg-primary-600 transition-all duration-400"
                    >
                      {t('quote.submit')}
                      <span className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-arrow-right-line text-xs"></i>
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}