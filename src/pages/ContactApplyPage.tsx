import { MessageCircle, Mail, Phone, ExternalLink, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { InquiryForm } from '../components/InquiryForm';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import type { Language, PageRoute } from '../types';
import type { Translations } from '../i18n/translations';

interface ContactApplyPageProps {
  t: Translations;
  language: Language;
  mode: 'contact' | 'apply';
  preselectedService?: string;
  onNavigate: (route: PageRoute) => void;
}

export function ContactApplyPage({
  t,
  language,
  mode,
  preselectedService,
  onNavigate,
}: ContactApplyPageProps) {
  return (
    <div>
      {/* Dark Header */}
      <section className="bg-[#0A0A0A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold text-[#E6C767]">
            {t.contactPage.kicker}
          </p>
          <h1
            className="font-semibold tracking-tight text-white max-w-3xl leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {mode === 'apply' ? t.inquiryForm.title : t.contactPage.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {mode === 'apply' ? t.inquiryForm.subtitle : t.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content Split: Inquiry Form + Direct Channels */}
      <section className="bg-neutral-50 text-neutral-900 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inquiry Form Column */}
            <div className="lg:col-span-7">
              <InquiryForm
                t={t}
                language={language}
                preselectedFinancingType={preselectedService}
                onNavigate={onNavigate}
              />
            </div>

            {/* Direct Contact & Social Channels Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0A0A0A] text-white rounded-xl border border-white/10 p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#E6C767]">
                    {SITE_CONFIG.businessName}
                  </p>
                  <h2 className="text-xl font-semibold text-white">
                    {t.contactPage.directChannelsTitle}
                  </h2>
                </div>

                {/* WhatsApp & Phone */}
                <div className="p-4 rounded-lg border border-white/15 bg-[#121212] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#E6C767]">
                      {t.contactPage.whatsappLabel}
                    </span>
                    <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <p className="text-lg font-mono font-semibold text-white tabular-nums">
                    {SITE_CONFIG.whatsappNumberDisplay}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {t.contactPage.whatsappDesc}
                  </p>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.contactPage.whatsappBtn}</span>
                  </a>
                </div>

                {/* Configurable Email */}
                <div className="p-4 rounded-lg border border-white/15 bg-[#121212] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#E6C767]">
                      {t.contactPage.emailLabel}
                    </span>
                    <Mail className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-white break-all">
                    {SITE_CONFIG.emailPlaceholder}
                  </p>
                  {SITE_CONFIG.isEmailPlaceholder && (
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {t.contactPage.emailPlaceholderNotice}
                    </p>
                  )}
                  <a
                    href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold border border-white/20 text-white rounded-md hover:border-[#D4AF37] hover:text-[#E6C767] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.contactPage.emailBtn}</span>
                  </a>
                </div>

                {/* Editable Social Media Placeholders */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {t.contactPage.socialTitle}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {t.contactPage.socialSubtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SITE_CONFIG.socialChannels.map((channel) =>
                      channel.url ? (
                        <a
                          key={channel.id}
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-md border border-white/15 bg-[#141414] text-xs font-medium text-white hover:border-[#D4AF37] hover:text-[#E6C767] transition-colors"
                        >
                          <span>{channel.label}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <div
                          key={channel.id}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-md border border-white/10 bg-[#121212] text-xs text-neutral-400"
                          title={t.contactPage.socialPendingLabel}
                        >
                          <span className="font-medium text-neutral-300">
                            {channel.label}
                          </span>
                          <Clock className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              <DisclaimerBanner disclaimer={t.disclaimer} variant="light" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
