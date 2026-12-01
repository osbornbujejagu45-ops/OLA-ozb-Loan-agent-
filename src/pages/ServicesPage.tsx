import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SmartImage } from '../components/SmartImage';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface ServicesPageProps {
  t: Translations;
  onNavigate: (route: PageRoute, options?: { preselectedService?: string }) => void;
}

export function ServicesPage({ t, onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold text-[#E6C767]">
            {t.servicesPage.kicker}
          </p>
          <h1
            className="font-semibold tracking-tight text-white max-w-3xl leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {t.servicesPage.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {t.servicesPage.subtitle}
          </p>
          <div className="pt-2">
            <DisclaimerBanner disclaimer={t.disclaimer} variant="dark" />
          </div>
        </div>
      </section>

      {/* Services A - F Alternating Layout */}
      <section className="bg-white text-neutral-900 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {t.servicesPage.services.map((service, index) => {
            const imageSrc = SITE_CONFIG.images[service.imageKey];
            const isEven = index % 2 === 1;

            return (
              <div
                key={service.code}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-neutral-200 bg-white overflow-hidden"
              >
                <div
                  className={`lg:col-span-5 min-h-[240px] ${
                    isEven ? 'lg:order-2' : ''
                  }`}
                >
                  <SmartImage
                    src={imageSrc}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={service.title}
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
                    isEven ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#0A0A0A] text-[#E6C767] text-xs font-mono font-semibold">
                        {service.code}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900">
                        {service.title}
                      </h2>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#8C6D14]">
                        {t.servicesPage.purposeLabel}
                      </p>
                      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                        {service.purpose}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#8C6D14]">
                        {t.servicesPage.assistanceLabel}
                      </p>
                      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                        {service.howOlaAssists}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-500 pt-1">
                      {service.typicalPreparation}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('apply', { preselectedService: service.id })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
                    >
                      <span>{t.servicesPage.inquireServiceBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
