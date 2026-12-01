import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, PageRoute } from '../types';
import type { Translations } from '../i18n/translations';
import { SITE_CONFIG } from '../config/site';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  t: Translations;
}

export function Header({
  currentRoute,
  onNavigate,
  language,
  onToggleLanguage,
  t,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ route: PageRoute; label: string }> = [
    { route: 'home', label: t.nav.home },
    { route: 'about', label: t.nav.about },
    { route: 'services', label: t.nav.services },
    { route: 'opportunities', label: t.nav.opportunities },
    { route: 'how-it-works', label: t.nav.howItWorks },
    { route: 'education', label: t.nav.education },
    { route: 'blog', label: t.nav.blog },
    { route: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Clean single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer"
          aria-label={SITE_CONFIG.businessName}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2.5"
              y="2.5"
              width="19"
              height="19"
              rx="3"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <path
              d="M6.5 14.5C8.5 10.5 15.5 10.5 17.5 14.5"
              stroke="#D4AF37"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="12" cy="8.5" r="1.5" fill="#D4AF37" />
          </svg>
          <span className="font-semibold text-base sm:text-lg tracking-tight text-white group-hover:text-[#E6C767] transition-colors whitespace-nowrap">
            OLA <span className="text-[#D4AF37]">–</span> OZB
          </span>
        </button>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-4 2xl:gap-5"
        >
          {navItems.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#E6C767]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + Primary Gold CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center bg-[#141414] border border-white/15 rounded-md p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                language === 'en'
                  ? 'bg-[#D4AF37] text-[#0A0A0A]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('sw')}
              aria-pressed={language === 'sw'}
              className={`px-2 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                language === 'sw'
                  ? 'bg-[#D4AF37] text-[#0A0A0A]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              SW
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('apply')}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold tracking-wide bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.applyCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-neutral-200 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0A0A0A] px-4 sm:px-6 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37]/15 text-[#E6C767] border border-[#D4AF37]/35'
                      : 'text-neutral-200 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('apply')}
              className="w-full sm:w-auto px-5 py-3 text-xs font-semibold tracking-wide bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
            >
              {t.nav.applyCta}
            </button>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 text-xs font-semibold border border-white/20 text-white rounded-md hover:border-[#D4AF37] hover:text-[#E6C767] transition-colors"
            >
              {t.hero.whatsappCta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
