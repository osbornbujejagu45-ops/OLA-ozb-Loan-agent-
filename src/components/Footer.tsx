import { MessageCircle, Mail, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  t: Translations;
}

export function Footer({ onNavigate, t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] text-neutral-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="text-lg font-semibold text-white tracking-tight">
                {SITE_CONFIG.businessName}
              </p>
              <p className="text-sm text-[#E6C767] mt-1">{t.brand.tagline}</p>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              {t.footer.description}
            </p>
            <div className="flex items-start gap-2.5 pt-1 text-xs text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.disclaimer.short}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.navigationTitle}
            </h2>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['home', t.nav.home],
                  ['about', t.nav.about],
                  ['opportunities', t.nav.opportunities],
                  ['how-it-works', t.nav.howItWorks],
                  ['education', t.nav.education],
                  ['blog', t.nav.blog],
                ] as Array<[PageRoute, string]>
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="text-neutral-400 hover:text-[#E6C767] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.servicesTitle}
            </h2>
            <ul className="space-y-2 text-sm">
              {t.servicesPage.services.slice(0, 5).map((service) => (
                <li key={service.code}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-left text-neutral-400 hover:text-[#E6C767] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.contactTitle}
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white hover:text-[#E6C767] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.whatsappNumberDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
              </a>

              <div className="space-y-0.5">
                <a
                  href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                  className="flex items-center gap-2 text-neutral-300 hover:text-[#E6C767] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.emailPlaceholder}</span>
                </a>
                {SITE_CONFIG.isEmailPlaceholder && (
                  <p className="text-xs text-neutral-500 pl-6">
                    {t.footer.emailNotice}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('apply')}
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors cursor-pointer"
                >
                  {t.footer.applyInquiry}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links Row + Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {year} {t.footer.copyright}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-neutral-400 hover:text-[#E6C767] underline underline-offset-4 cursor-pointer"
            >
              {t.footer.privacyPolicy}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-neutral-400 hover:text-[#E6C767] underline underline-offset-4 cursor-pointer"
            >
              {t.nav.contact}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {SITE_CONFIG.socialChannels.map((channel) =>
              channel.url ? (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-[#E6C767] transition-colors"
                >
                  {channel.label}
                </a>
              ) : (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer"
                  title={t.contactPage.socialPendingLabel}
                >
                  {channel.label}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
