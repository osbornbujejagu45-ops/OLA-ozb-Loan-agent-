import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/articles';
import { SmartImage } from '../components/SmartImage';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { BlogCategoryId, Language, PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface BlogPageProps {
  t: Translations;
  language: Language;
  selectedCategory: BlogCategoryId;
  onSelectCategory: (cat: BlogCategoryId) => void;
  activeArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  onNavigate: (route: PageRoute) => void;
}

const CATEGORY_ORDER: Array<Exclude<BlogCategoryId, 'all'>> = [
  'understanding-loans',
  'business-financing',
  'employee-loans',
  'car-importation',
  'import-duty',
  'sme-education',
  'financial-planning',
];

export function BlogPage({
  t,
  language,
  selectedCategory,
  onSelectCategory,
  activeArticleId,
  onSelectArticle,
  onNavigate,
}: BlogPageProps) {
  const activeArticle = activeArticleId
    ? BLOG_ARTICLES.find((a) => a.id === activeArticleId) || null
    : null;

  if (activeArticle) {
    const content = activeArticle[language];
    const catLabel = t.blogPage.categories[activeArticle.category];

    return (
      <div>
        <section className="bg-[#0A0A0A] text-white py-12 sm:py-16 border-b border-white/10">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#E6C767] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.blogPage.backToBlog}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
              <span className="text-[#E6C767] font-medium">{catLabel}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={activeArticle.date} className="tabular-nums">
                {activeArticle.date}
              </time>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {activeArticle.readTimeMinutes} {t.blogPage.minRead}
              </span>
            </div>

            <h1
              className="font-semibold tracking-tight text-white leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
            >
              {content.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {content.summary}
            </p>
          </div>
        </section>

        <section className="bg-white text-neutral-900 py-12 sm:py-16">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-neutral-200">
              <SmartImage
                src={activeArticle.image}
                alt={content.title}
                fallbackTitle={content.title}
              />
            </div>

            <div className="space-y-5">
              {content.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] text-neutral-800 leading-[1.75]"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-semibold text-neutral-900">
                {t.blogPage.keyTakeawaysTitle}
              </h2>
              <ul className="space-y-2.5">
                {content.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-neutral-700"
                  >
                    <Check
                      className="w-4 h-4 text-[#8C6D14] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <DisclaimerBanner disclaimer={t.disclaimer} variant="light" />

            <div className="rounded-xl bg-[#0A0A0A] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <h3 className="text-lg font-semibold text-white">
                  {t.blogPage.articleCtaTitle}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {t.blogPage.articleCtaText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('apply')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.blogPage.articleCtaBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filteredArticles =
    selectedCategory === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold text-[#E6C767]">{t.blogPage.kicker}</p>
          <h1
            className="font-semibold tracking-tight text-white max-w-3xl leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {t.blogPage.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {t.blogPage.subtitle}
          </p>
        </div>
      </section>

      {/* Filter Tabs & Articles Grid */}
      <section className="bg-white text-neutral-900 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Article Categories"
            className="flex flex-wrap gap-2 pb-6 border-b border-neutral-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0A0A0A] text-[#E6C767] border-[#0A0A0A]'
                  : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
              }`}
            >
              {t.blogPage.allCategories}
            </button>
            {CATEGORY_ORDER.map((catId) => {
              const active = selectedCategory === catId;
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(catId)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0A] text-[#E6C767] border-[#0A0A0A]'
                      : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {t.blogPage.categories[catId]}
                </button>
              );
            })}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-10 rounded-xl border border-neutral-200 text-center text-sm text-neutral-600">
              {t.blogPage.emptyCategory}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => {
                const content = article[language];
                const catName = t.blogPage.categories[article.category];
                return (
                  <article
                    key={article.id}
                    className="flex flex-col rounded-xl border border-neutral-200 bg-white overflow-hidden hover:border-[#D4AF37] transition-colors"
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
                            {catName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={article.date} className="tabular-nums">
                            {article.date}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {article.readTimeMinutes} {t.blogPage.minRead}
                          </span>
                        </div>
                        <h2 className="text-lg font-semibold text-neutral-900 leading-snug">
                          {content.title}
                        </h2>
                        <p className="text-sm text-neutral-600 leading-relaxed">
                          {content.summary}
                        </p>
                      </div>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectArticle(article.id)}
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
          )}

          <p className="text-xs text-neutral-500 pt-2">
            {t.blogPage.extensibilityNote}
          </p>
        </div>
      </section>
    </div>
  );
}
