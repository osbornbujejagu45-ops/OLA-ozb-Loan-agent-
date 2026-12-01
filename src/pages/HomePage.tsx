import {
  ArrowRight,
  MessageCircle,
  Building2,
  UserCheck,
  Car,
  Anchor,
  Briefcase,
  BookOpen,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BLOG_ARTICLES } from '../data/articles';
import { SmartImage } from '../components/SmartImage';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { Language, PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface HomePageProps {
  t: Translations;
  language: Language;
  onNavigate: (route: PageRoute, options?: { articleId?: string; preselectedService?: string }) => void;
}

const SERVICE_ICONS = [Building2, UserCheck, Car, Anchor, Briefcase, BookOpen];

export function HomePage({ t, language, onNavigate }: HomePageProps) {
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION (Black Primary Canvas + Gold Highlights + 16:9 Visual) */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#E6C767] tracking-wide">
                {t.hero.kicker}
              </p>
              <h1
                className="font-semibold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                {t.hero.supporting}
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('opportunities')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/25 text-white rounded-md hover:border-[#D4AF37] hover:text-[#E6C767] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t.hero.whatsappCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-white/15 bg-[#141414]">
                <SmartImage
                  src={SITE_CONFIG.images.hero}
                  alt="OLA – OZB Loan Agent corporate financial advisory setting in Dar es Salaam"
                  className="w-full h-full object-cover"
                  fallbackTitle={SITE_CONFIG.businessName}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-neutral-200">
                  <span className="font-medium">{t.brand.tagline}</span>
                  <span className="text-[#E6C767] tabular-nums">{SITE_CONFIG.whatsappNumberDisplay}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Highlights Strip Below Hero Split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden border border-white/10">
            {t.hero.highlights.map((item) => (
              <div key={item.label} className="bg-[#111111] p-5 space-y-1">
                <p className="text-xs text-neutral-400">{item.label}</p>
                <p className="text-lg font-semibold text-[#E6C767] tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs text-neutral-400">{item.note}</p>
              </div>
            ))}
          </div>

          {/* Prominent Legal & Trust Disclaimer */}
          <div className="mt-8">
            <DisclaimerBanner disclaimer={t.disclaimer} variant="dark" />
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW (Crisp White Editorial Section) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#8C6D14]">
                {t.homeSections.servicesKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                {t.homeSections.servicesTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {t.homeSections.servicesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-[#8C6D14] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.homeSections.viewAllServices}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
            {t.servicesPage.services.map((service, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
              return (
                <div
                  key={service.code}
                  className="flex flex-col justify-between p-6 rounded-xl border border-neutral-200 bg-white hover:border-[#D4AF37] transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-medium text-[#8C6D14]">
                        {service.code}.
                      </span>
                      <Icon className="w-5 h-5 text-neutral-700" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {service.purpose}
                    </p>
                  </div>
                  <div className="pt-5 mt-5 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('apply', { preselectedService: service.id })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:text-[#8C6D14] transition-colors cursor-pointer"
                    >
                      <span>{t.servicesPage.inquireServiceBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FINANCING OPPORTUNITIES SPOTLIGHT (Black Surface with Gold Range Showcase) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#E6C767]">
                {t.homeSections.opportunitiesKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {t.homeSections.opportunitiesTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {t.homeSections.opportunitiesSubtitle}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#D4AF37]/40 bg-[#141414] p-6 space-y-2">
              <p className="text-xs font-medium text-neutral-400">
                {t.homeSections.rangeLabel}
              </p>
              <p className="text-xl sm:text-2xl font-mono font-semibold text-[#E6C767] tabular-nums">
                {t.homeSections.rangeValue}
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {t.homeSections.rangeFootnote}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.opportunitiesPage.categories.map((cat, idx) => (
              <div
                key={cat.id}
                className={`rounded-xl border border-white/10 bg-[#121212] p-6 flex flex-col justify-between ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-400">
                    <span>{cat.audience}</span>
                    <span className="font-mono text-[#E6C767] tabular-nums shrink-0">
                      {cat.typicalRange}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{cat.title}</h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {cat.summary}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('apply', { preselectedService: cat.id })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C767] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{t.opportunitiesPage.inquireCategoryBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigate('opportunities')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
            >
              <span>{t.homeSections.exploreOpportunitiesCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. WHO WE SERVE + HOW OLA WORKS (Crisp White Editorial Split) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Who We Serve */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold text-[#8C6D14]">
                {t.homeSections.whoWeServeKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                {t.homeSections.whoWeServeTitle}
              </h2>
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200 mt-4">
                <SmartImage
                  src={SITE_CONFIG.images.businessSme}
                  alt="Tanzanian business advisory consultation"
                  fallbackTitle={t.homeSections.whoWeServeTitle}
                />
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.homeSections.whoWeServeItems.map((group) => (
                <div
                  key={group.title}
                  className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-2"
                >
                  <h3 className="text-base font-semibold text-neutral-900">
                    {group.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {group.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How OLA Works (5 Steps Preview) */}
          <div className="pt-12 border-t border-neutral-200 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold text-[#8C6D14]">
                  {t.homeSections.processKicker}
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                  {t.homeSections.processTitle}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {t.homeSections.processSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-[#8C6D14] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.homeSections.learnProcessCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {t.howItWorksPage.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-5 rounded-xl border border-neutral-200 bg-white space-y-2.5"
                >
                  <span className="text-sm font-mono font-semibold text-[#8C6D14] tabular-nums">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-sm font-semibold text-neutral-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE OLA (Black Editorial Surface) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#E6C767]">
              {t.homeSections.whyOlaKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {t.homeSections.whyOlaTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.homeSections.whyOlaItems.map((reason, idx) => (
              <div
                key={reason.title}
                className="p-6 rounded-xl border border-white/10 bg-[#121212] space-y-3"
              >
                <span className="text-xs font-mono text-[#E6C767] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="text-base font-semibold text-white">{reason.title}</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LATEST FINANCIAL EDUCATION ARTICLES (White Canvas) */}
      <section className="bg-white text-neutral-900 py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#8C6D14]">
                {t.homeSections.blogKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                {t.homeSections.blogTitle}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {t.homeSections.blogSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-[#8C6D14] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.homeSections.viewAllArticles}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => {
              const content = article[language];
              const categoryName = t.blogPage.categories[article.category];
              return (
                <article
                  key={article.id}
                  className="flex flex-col rounded-xl border border-neutral-200 overflow-hidden bg-white hover:border-[#D4AF37] transition-colors"
                >
                  <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                    <SmartImage
                      src={article.image}
                      alt={content.title}
                      fallbackTitle={content.title}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                        <span className="font-medium text-[#8C6D14]">
                          {categoryName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.date} className="tabular-nums">
                          {article.date}
                        </time>
                      </div>
                      <h3 className="text-base font-semibold text-neutral-900 leading-snug">
                        {content.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {content.summary}
                      </p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('blog', { articleId: article.id })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:text-[#8C6D14] transition-colors cursor-pointer"
                      >
                        <span>{t.blogPage.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER INQUIRY CALL TO ACTION (Black + Gold Band) */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#121212] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold text-[#E6C767]">
                {t.homeSections.ctaKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {t.homeSections.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {t.homeSections.ctaBody}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('apply')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-wide bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.homeSections.ctaApplyBtn}
              </button>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold border border-white/25 text-white rounded-md hover:border-[#D4AF37] hover:text-[#E6C767] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{t.homeSections.ctaWhatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
