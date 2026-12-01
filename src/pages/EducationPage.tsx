import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { BlogCategoryId, PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface EducationPageProps {
  t: Translations;
  onNavigate: (route: PageRoute, options?: { blogCategory?: BlogCategoryId }) => void;
}

const PILLAR_CATEGORIES: Array<Exclude<BlogCategoryId, 'all'>> = [
  'understanding-loans',
  'business-financing',
  'import-duty',
];

export function EducationPage({ t, onNavigate }: EducationPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold text-[#E6C767]">
            {t.educationPage.kicker}
          </p>
          <h1
            className="font-semibold tracking-tight text-white max-w-3xl leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {t.educationPage.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {t.educationPage.subtitle}
          </p>
        </div>
      </section>

      {/* Education Pillars (White) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
            {t.educationPage.pillarsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.educationPage.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 sm:p-7 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono font-semibold text-[#8C6D14]">
                    0{idx + 1}.
                  </span>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('blog', { blogCategory: PILLAR_CATEGORIES[idx] })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:text-[#8C6D14] transition-colors cursor-pointer"
                >
                  <span>{pillar.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Black) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#E6C767]">
              {t.educationPage.faqKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {t.educationPage.faqTitle}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300">
              {t.educationPage.faqSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {t.educationPage.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-white/15 bg-[#121212] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <span className="text-base font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-neutral-300 leading-relaxed border-t border-white/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <DisclaimerBanner disclaimer={t.disclaimer} variant="dark" />
        </div>
      </section>
    </div>
  );
}
