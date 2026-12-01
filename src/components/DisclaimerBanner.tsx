import { ShieldCheck } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface DisclaimerBannerProps {
  disclaimer: Translations['disclaimer'];
  variant?: 'dark' | 'light';
}

export function DisclaimerBanner({ disclaimer, variant = 'dark' }: DisclaimerBannerProps) {
  const isDark = variant === 'dark';

  return (
    <div
      role="note"
      aria-label={disclaimer.label}
      className={`rounded-lg border p-5 sm:p-6 ${
        isDark
          ? 'bg-[#121212] border-[#D4AF37]/35 text-neutral-200'
          : 'bg-neutral-50 border-neutral-300 text-neutral-800'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <ShieldCheck
          className={`w-5 h-5 shrink-0 mt-0.5 ${
            isDark ? 'text-[#D4AF37]' : 'text-[#9A7B1C]'
          }`}
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p
            className={`text-xs font-semibold tracking-wide ${
              isDark ? 'text-[#E6C767]' : 'text-[#8C6D14]'
            }`}
          >
            {disclaimer.label}
          </p>
          <p
            className={`text-sm leading-relaxed ${
              isDark ? 'text-neutral-300' : 'text-neutral-700'
            }`}
          >
            {disclaimer.text}
          </p>
        </div>
      </div>
    </div>
  );
}
