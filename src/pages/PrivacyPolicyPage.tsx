import { ArrowLeft } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface PrivacyPolicyPageProps {
  t: Translations;
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPolicyPage({ t, onNavigate }: PrivacyPolicyPageProps) {
  return (
    <div>
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#E6C767]">
            {t.privacyPage.kicker}
          </p>
          <h1
            className="font-semibold tracking-tight text-white leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            {t.privacyPage.title}
          </h1>
          <p className="text-xs text-neutral-400">{t.privacyPage.lastUpdated}</p>
        </div>
      </section>

      <section className="bg-white text-neutral-900 py-14 sm:py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-8">
            {t.privacyPage.sections.map((section) => (
              <div
                key={section.heading}
                className="space-y-3 pb-6 border-b border-neutral-200 last:border-b-0"
              >
                <h2 className="text-lg sm:text-xl font-semibold text-neutral-900">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-neutral-700 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <DisclaimerBanner disclaimer={t.disclaimer} variant="light" />

          <div>
            <button
              type="button"
              onClick={() => onNavigate('apply')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-[#E6C767] rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.applyCta}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
