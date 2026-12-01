import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface OpportunitiesPageProps {
  t: Translations;
  onNavigate: (route: PageRoute, options?: { preselectedService?: string }) => void;
}

const AMOUNT_TIERS = [
  { label: 'TSh 1,000,000 – TSh 10,000,000', value: 'TSh 5,000,000' },
  { label: 'TSh 10,000,000 – TSh 50,000,000', value: 'TSh 25,000,000' },
  { label: 'TSh 50,000,000 – TSh 250,000,000', value: 'TSh 100,000,000' },
  { label: 'TSh 250,000,000 – TSh 1,000,000,000', value: 'TSh 500,000,000' },
];

export function OpportunitiesPage({ t, onNavigate }: OpportunitiesPageProps) {
  const categories = t.opportunitiesPage.categories;
  const [selectedCatId, setSelectedCatId] = useState(categories[0]?.id || '');
  const [selectedTierIdx, setSelectedTierIdx] = useState(1);

  const activeCategory =
    categories.find((c) => c.id === selectedCatId) || categories[0];

  return (
    <div>
      {/* Dark Intro */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#E6C767]">
              {t.opportunitiesPage.kicker}
            </p>
            <h1
              className="font-semibold tracking-tight text-white leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              {t.opportunitiesPage.title}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {t.opportunitiesPage.subtitle}
            </p>
          </div>

          {/* Illustrative Range Banner */}
          <div className="rounded-xl border border-[#D4AF37]/45 bg-[#121212] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#E6C767]">
                {t.opportunitiesPage.rangeTitle}
              </p>
              <p className="text-2xl sm:text-3xl font-mono font-semibold text-white tabular-nums">
                {t.opportunitiesPage.rangeAmount}
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {t.opportunitiesPage.rangeCaveat}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('apply')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.nav.applyCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <DisclaimerBanner disclaimer={t.disclaimer} variant="dark" />
        </div>
      </section>

      {/* Categories Grid (Crisp White) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
            {t.opportunitiesPage.categoriesTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, idx) => (
              <div
                key={cat.id}
                className={`p-6 sm:p-8 rounded-xl border border-neutral-200 bg-white flex flex-col justify-between space-y-6 ${
                  idx === 0 ? 'md:col-span-2 bg-neutral-50' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                    <span>{cat.audience}</span>
                    <span className="font-mono font-semibold text-[#8C6D14] tabular-nums">
                      {cat.typicalRange}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900">{cat.title}</h3>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {cat.summary}
                  </p>
                  <p className="text-xs text-neutral-600 pt-1">
                    {cat.readinessFocus}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('apply', { preselectedService: cat.id })}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-[#E6C767] rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <span>{t.opportunitiesPage.inquireCategoryBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Educational Readiness Explorer (Black Section) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-[#121212] p-6 sm:p-10 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-semibold text-white">
                {t.opportunitiesPage.explorerTitle}
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {t.opportunitiesPage.explorerSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-[#E6C767]">
                    {t.opportunitiesPage.explorerCategoryLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => {
                      const active = cat.id === activeCategory.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedCatId(cat.id)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37]'
                              : 'bg-[#0A0A0A] text-neutral-300 border-white/15 hover:border-white/35'
                          }`}
                        >
                          {cat.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-[#E6C767]">
                    {t.opportunitiesPage.explorerAmountLabel}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {AMOUNT_TIERS.map((tier, idx) => {
                      const active = idx === selectedTierIdx;
                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() => setSelectedTierIdx(idx)}
                          className={`px-3.5 py-2.5 text-xs font-mono rounded-md border text-left transition-colors tabular-nums cursor-pointer ${
                            active
                              ? 'bg-[#D4AF37]/15 text-[#E6C767] border-[#D4AF37]'
                              : 'bg-[#0A0A0A] text-neutral-300 border-white/15 hover:border-white/35'
                          }`}
                        >
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#0A0A0A] p-6 space-y-4">
                <p className="text-xs font-semibold text-[#E6C767]">
                  {t.opportunitiesPage.explorerResultTitle}
                </p>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-white">
                    {activeCategory.title}
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 tabular-nums">
                    {AMOUNT_TIERS[selectedTierIdx].label}
                  </p>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {activeCategory.readinessFocus}
                </p>
                <div className="flex items-start gap-2 pt-2 text-xs text-neutral-400 border-t border-white/10">
                  <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.opportunitiesPage.explorerDisclaimer}</span>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('apply', { preselectedService: activeCategory.id })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
                  >
                    <span>{t.opportunitiesPage.inquireCategoryBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
