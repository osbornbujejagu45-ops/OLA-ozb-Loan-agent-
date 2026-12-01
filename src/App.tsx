import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { EducationPage } from './pages/EducationPage';
import { BlogPage } from './pages/BlogPage';
import { ContactApplyPage } from './pages/ContactApplyPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ROUTE_SEO, TRANSLATIONS } from './i18n/translations';
import type { BlogCategoryId, Language, PageRoute } from './types';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'services',
  'opportunities',
  'how-it-works',
  'education',
  'blog',
  'contact',
  'apply',
  'privacy',
];

function parseRouteFromHash(): { route: PageRoute; articleId: string | null } {
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!rawHash) {
    return { route: 'home', articleId: null };
  }
  const [segment, subSegment] = rawHash.split('/');
  if (segment === 'blog' && subSegment) {
    return { route: 'blog', articleId: subSegment };
  }
  if (VALID_ROUTES.includes(segment as PageRoute)) {
    return { route: segment as PageRoute, articleId: null };
  }
  return { route: 'home', articleId: null };
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash().route);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    () => parseRouteFromHash().articleId
  );
  const [blogCategory, setBlogCategory] = useState<BlogCategoryId>('all');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  const t = TRANSLATIONS[language];

  // Sync HTML document lang, title, and meta description per route and language
  useEffect(() => {
    document.documentElement.lang = language;
    const seo = ROUTE_SEO[language][route];
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', seo.description);
    }
  }, [language, route]);

  // Listen to browser hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteFromHash();
      setRoute(parsed.route);
      setActiveArticleId(parsed.articleId);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback(
    (
      nextRoute: PageRoute,
      options?: {
        articleId?: string;
        preselectedService?: string;
        blogCategory?: BlogCategoryId;
      }
    ) => {
      setRoute(nextRoute);
      if (options?.preselectedService) {
        setPreselectedService(options.preselectedService);
      } else if (nextRoute !== 'apply' && nextRoute !== 'contact') {
        setPreselectedService(undefined);
      }

      if (options?.blogCategory) {
        setBlogCategory(options.blogCategory);
      }

      if (nextRoute === 'blog' && options?.articleId) {
        setActiveArticleId(options.articleId);
        window.location.hash = `#/blog/${options.articleId}`;
      } else {
        setActiveArticleId(null);
        window.location.hash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleSelectArticle = useCallback((id: string | null) => {
    setActiveArticleId(id);
    window.location.hash = id ? `#/blog/${id}` : '#/blog';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <Header
        currentRoute={route}
        onNavigate={(r) => handleNavigate(r)}
        language={language}
        onToggleLanguage={setLanguage}
        t={t}
      />

      <main id="main-content" className="flex-1">
        {route === 'home' && (
          <HomePage t={t} language={language} onNavigate={handleNavigate} />
        )}
        {route === 'about' && <AboutPage t={t} onNavigate={handleNavigate} />}
        {route === 'services' && <ServicesPage t={t} onNavigate={handleNavigate} />}
        {route === 'opportunities' && (
          <OpportunitiesPage t={t} onNavigate={handleNavigate} />
        )}
        {route === 'how-it-works' && (
          <HowItWorksPage t={t} onNavigate={handleNavigate} />
        )}
        {route === 'education' && (
          <EducationPage t={t} onNavigate={handleNavigate} />
        )}
        {route === 'blog' && (
          <BlogPage
            t={t}
            language={language}
            selectedCategory={blogCategory}
            onSelectCategory={setBlogCategory}
            activeArticleId={activeArticleId}
            onSelectArticle={handleSelectArticle}
            onNavigate={handleNavigate}
          />
        )}
        {(route === 'contact' || route === 'apply') && (
          <ContactApplyPage
            t={t}
            language={language}
            mode={route}
            preselectedService={preselectedService}
            onNavigate={handleNavigate}
          />
        )}
        {route === 'privacy' && (
          <PrivacyPolicyPage t={t} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={(r) => handleNavigate(r)} t={t} />
    </div>
  );
}
