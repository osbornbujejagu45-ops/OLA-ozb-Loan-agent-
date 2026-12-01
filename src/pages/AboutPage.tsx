import { Check, ShieldAlert, Compass, Target, Globe2 } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { SmartImage } from '../components/SmartImage';
import { SITE_CONFIG } from '../config/site';
import type { PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface AboutPageProps {
  t: Translations;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ t, onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Dark Header Section */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-semibold text-[#E6C767]">{t.about.kicker}</p>
          <h1
            className="font-semibold tracking-tight text-white max-w-3xl leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {t.about.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {t.about.lead}
          </p>
          <div className="pt-2">
            <DisclaimerBanner disclaimer={t.disclaimer} variant="dark" />
          </div>
        </div>
      </section>

      {/* Independent Business Model (White Editorial) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                {t.about.modelTitle}
              </h2>
              {t.about.modelParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base text-neutral-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden border border-neutral-200">
                <SmartImage
                  src={SITE_CONFIG.images.businessSme}
                  alt="Independent loan facilitation advisory session"
                  fallbackTitle={t.about.modelTitle}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 bg-neutral-50 space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900">
                {t.about.whatWeDoTitle}
              </h3>
              <ul className="space-y-3">
                {t.about.whatWeDoList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                    <Check
                      className="w-4 h-4 text-[#8C6D14] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 bg-white space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900">
                {t.about.whatWeDoNotTitle}
              </h3>
              <ul className="space-y-3">
                {t.about.whatWeDoNotList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                    <ShieldAlert
                      className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision (Black & Gold) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-xl border border-[#D4AF37]/35 bg-[#121212] space-y-3">
            <div className="flex items-center gap-2.5 text-[#E6C767]">
              <Target className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-sm font-semibold">{t.about.missionLabel}</h2>
            </div>
            <p className="text-lg sm:text-xl font-medium text-white leading-relaxed">
              {t.about.missionText}
            </p>
          </div>

          <div className="p-8 rounded-xl border border-white/15 bg-[#121212] space-y-3">
            <div className="flex items-center gap-2.5 text-[#E6C767]">
              <Compass className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-sm font-semibold">{t.about.visionLabel}</h2>
            </div>
            <p className="text-lg sm:text-xl font-medium text-white leading-relaxed">
              {t.about.visionText}
            </p>
          </div>
        </div>
      </section>

      {/* 6 Core Values & Pan-African Horizon (White) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
              {t.about.valuesTitle}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              {t.about.valuesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.about.values.map((val, idx) => (
              <div
                key={val.name}
                className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-2.5"
              >
                <span className="text-xs font-mono font-semibold text-[#8C6D14]">
                  0{idx + 1}.
                </span>
                <h3 className="text-lg font-semibold text-neutral-900">{val.name}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#0A0A0A] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-[#E6C767]">
                <Globe2 className="w-5 h-5" aria-hidden="true" />
                <h3 className="text-lg font-semibold">{t.about.expansionTitle}</h3>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {t.about.expansionText}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('apply')}
              className="px-5 py-3 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.applyCta}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
