import { ArrowRight, CheckCircle2, Lock, Scale } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface HowItWorksPageProps {
  t: Translations;
  onNavigate: (route: PageRoute) => void;
}

export function HowItWorksPage({ t, onNavigate }: HowItWorksPageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold text-[#E6C767]">
            {t.howItWorksPage.kicker}
          </p>
          <h1
            className="font-semibold tracking-tight text-white max-w-3xl leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {t.howItWorksPage.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {t.howItWorksPage.subtitle}
          </p>
        </div>
      </section>

      {/* 5-Step Process (White) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            {t.howItWorksPage.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 rounded-xl border border-neutral-200 bg-white items-start"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0A0A0A] text-[#E6C767] font-mono text-sm font-semibold tabular-nums">
                    {step.stepNumber}
                  </span>
                </div>
                <div className="md:col-span-6 space-y-2">
                  <h2 className="text-lg sm:text-xl font-semibold text-neutral-900">
                    {step.title}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="md:col-span-4 md:border-l md:border-neutral-200 md:pl-6 text-sm text-neutral-600 leading-relaxed">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Final Decision Notice */}
          <div className="rounded-xl border border-neutral-300 bg-neutral-50 p-6 sm:p-8 flex items-start gap-4">
            <Scale className="w-6 h-6 text-[#8C6D14] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold text-neutral-900">
                {t.howItWorksPage.decisionNoticeTitle}
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                {t.howItWorksPage.decisionNoticeText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Readiness Checklist (Black) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  {t.howItWorksPage.checklistTitle}
                </h2>
                <p className="text-sm text-neutral-300">
                  {t.howItWorksPage.checklistSubtitle}
                </p>
              </div>

              <ul className="space-y-3">
                {t.howItWorksPage.checklistItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-lg border border-white/10 bg-[#121212] text-sm text-neutral-200"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-xl border border-[#D4AF37]/35 bg-[#121212] space-y-3">
                <div className="flex items-center gap-2 text-[#E6C767]">
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs font-semibold">{t.disclaimer.label}</span>
                </div>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  {t.howItWorksPage.securityWarning}
                </p>
              </div>

              <DisclaimerBanner disclaimer={t.disclaimer} variant="dark" />

              <button
                type="button"
                onClick={() => onNavigate('apply')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
              >
                <span>{t.howItWorksPage.startInquiryBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
