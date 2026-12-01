import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  LockKeyhole,
  MessageCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type {
  InquiryFormData,
  InquirySuccessResponse,
  Language,
  PageRoute,
} from '../types';
import type { Translations } from '../i18n/translations';

interface InquiryFormProps {
  t: Translations;
  language: Language;
  preselectedFinancingType?: string;
  onNavigate: (route: PageRoute) => void;
}

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  phone: '',
  email: '',
  region: '',
  financingType: '',
  amountRequested: '',
  employmentStatus: '',
  explanation: '',
  preferredContact: 'WhatsApp',
  consent: false,
};

export function InquiryForm({
  t,
  language,
  preselectedFinancingType,
  onNavigate,
}: InquiryFormProps) {
  const [form, setForm] = useState<InquiryFormData>(() => ({
    ...INITIAL_FORM,
    financingType: preselectedFinancingType || '',
    preferredContact: t.inquiryForm.contactMethods[0] || 'WhatsApp',
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    response: InquirySuccessResponse;
    submittedData: InquiryFormData;
  } | null>(null);

  useEffect(() => {
    if (preselectedFinancingType) {
      setForm((prev) => ({ ...prev, financingType: preselectedFinancingType }));
    }
  }, [preselectedFinancingType]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormData, string>> = {};
    const v = t.inquiryForm.validationErrors;

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = v.fullName;
    }

    const cleanDigits = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanDigits)) {
      nextErrors.phone = v.phone;
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = v.email;
    }

    if (!form.region) {
      nextErrors.region = v.region;
    }

    if (!form.financingType) {
      nextErrors.financingType = v.financingType;
    }

    if (!form.amountRequested.trim()) {
      nextErrors.amountRequested = v.amountRequested;
    }

    if (!form.employmentStatus) {
      nextErrors.employmentStatus = v.employmentStatus;
    }

    if (form.explanation.trim().length < 10) {
      nextErrors.explanation = v.explanation;
    }

    if (!form.preferredContact) {
      nextErrors.preferredContact = v.preferredContact;
    }

    if (!form.consent) {
      nextErrors.consent = v.consent;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        setSubmitError(data.message || t.inquiryForm.serverErrorFallback);
        return;
      }

      setReceipt({
        response: data as InquirySuccessResponse,
        submittedData: { ...form },
      });
    } catch {
      setSubmitError(t.inquiryForm.serverErrorFallback);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (receipt) {
    const { response, submittedData } = receipt;
    const whatsappSummary = encodeURIComponent(
      `Hello OLA – OZB Loan Agent,\nRef: ${response.referenceId}\nName: ${submittedData.fullName}\nPhone: ${submittedData.phone}\nRegion: ${submittedData.region}\nCategory: ${submittedData.financingType}\nAmount: ${submittedData.amountRequested}\nStatus: ${submittedData.employmentStatus}\nDetails: ${submittedData.explanation}`
    );

    return (
      <div className="bg-white text-neutral-900 rounded-xl border border-neutral-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 pb-6 border-b border-neutral-200">
          <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-700" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900">
              {t.inquiryForm.confirmation.title}
            </h3>
            <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
              {t.inquiryForm.confirmation.subtitle}
            </p>
          </div>
        </div>

        <div className="py-6 space-y-5">
          <div className="bg-neutral-950 text-white rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-neutral-400">
                {t.inquiryForm.confirmation.referenceLabel}
              </p>
              <p className="text-lg sm:text-xl font-mono font-semibold text-[#E6C767] tabular-nums mt-0.5">
                {response.referenceId}
              </p>
            </div>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {t.inquiryForm.confirmation.whatsappFollowUpBtn}
            </a>
          </div>

          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 space-y-2.5 text-sm">
            <p className="font-semibold text-neutral-900">
              {t.inquiryForm.confirmation.summaryTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-neutral-700">
              <p>
                <span className="text-neutral-500">{t.inquiryForm.fields.fullName.label}:</span>{' '}
                {submittedData.fullName}
              </p>
              <p>
                <span className="text-neutral-500">{t.inquiryForm.fields.phone.label}:</span>{' '}
                <span className="tabular-nums">{submittedData.phone}</span>
              </p>
              <p>
                <span className="text-neutral-500">{t.inquiryForm.fields.region.label}:</span>{' '}
                {submittedData.region}
              </p>
              <p>
                <span className="text-neutral-500">
                  {t.inquiryForm.fields.financingType.label}:
                </span>{' '}
                {submittedData.financingType}
              </p>
              <p>
                <span className="text-neutral-500">
                  {t.inquiryForm.fields.amountRequested.label}:
                </span>{' '}
                <span className="tabular-nums">{submittedData.amountRequested}</span>
              </p>
              <p>
                <span className="text-neutral-500">
                  {t.inquiryForm.fields.preferredContact.label}:
                </span>{' '}
                {submittedData.preferredContact}
              </p>
            </div>
          </div>

          <p className="text-xs text-neutral-600 leading-relaxed">
            {response.forwardedToWebhook
              ? t.inquiryForm.confirmation.storageNoteWebhook
              : t.inquiryForm.confirmation.storageNoteLocal}
          </p>

          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              setForm({
                ...INITIAL_FORM,
                preferredContact: t.inquiryForm.contactMethods[0] || 'WhatsApp',
              });
              setErrors({});
            }}
            className="px-4 py-2 text-xs font-semibold border border-neutral-300 text-neutral-800 rounded-md hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            {t.inquiryForm.confirmation.newInquiryBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white text-neutral-900 rounded-xl border border-neutral-200 p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="space-y-2 border-b border-neutral-200 pb-5">
        <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900">
          {t.inquiryForm.title}
        </h3>
        <p className="text-sm text-neutral-600 leading-relaxed">
          {t.inquiryForm.subtitle}
        </p>
        <div className="flex items-start gap-2.5 pt-2 text-xs text-neutral-700 bg-neutral-100 rounded-md p-3 border border-neutral-200">
          <LockKeyhole className="w-4 h-4 text-[#8C6D14] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.inquiryForm.securityBanner}</span>
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label htmlFor="ola-fullname" className="block text-sm font-medium text-neutral-800 mb-1.5">
            {t.inquiryForm.fields.fullName.label} <span className="text-red-600">*</span>
          </label>
          <input
            id="ola-fullname"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder={t.inquiryForm.fields.fullName.placeholder}
            aria-invalid={Boolean(errors.fullName)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-[#B59024] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="ola-phone" className="block text-sm font-medium text-neutral-800 mb-1.5">
            {t.inquiryForm.fields.phone.label} <span className="text-red-600">*</span>
          </label>
          <input
            id="ola-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={t.inquiryForm.fields.phone.placeholder}
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-[#B59024] focus:outline-none tabular-nums"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        {/* Email (Optional) */}
        <div>
          <label htmlFor="ola-email" className="block text-sm font-medium text-neutral-800 mb-1.5">
            {t.inquiryForm.fields.email.label}{' '}
            <span className="text-xs font-normal text-neutral-500">
              {t.inquiryForm.fields.email.optional}
            </span>
          </label>
          <input
            id="ola-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={t.inquiryForm.fields.email.placeholder}
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-[#B59024] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        {/* Region */}
        <div>
          <label htmlFor="ola-region" className="block text-sm font-medium text-neutral-800 mb-1.5">
            {t.inquiryForm.fields.region.label} <span className="text-red-600">*</span>
          </label>
          <select
            id="ola-region"
            value={form.region}
            onChange={(e) => setForm({ ...form, region: e.target.value })}
            aria-invalid={Boolean(errors.region)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 focus:border-[#B59024] focus:outline-none"
          >
            <option value="">{t.inquiryForm.fields.region.placeholder}</option>
            {SITE_CONFIG.tanzaniaRegions.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
          {errors.region && <p className="mt-1 text-xs text-red-600">{errors.region}</p>}
        </div>

        {/* Financing Type */}
        <div>
          <label
            htmlFor="ola-financing-type"
            className="block text-sm font-medium text-neutral-800 mb-1.5"
          >
            {t.inquiryForm.fields.financingType.label} <span className="text-red-600">*</span>
          </label>
          <select
            id="ola-financing-type"
            value={form.financingType}
            onChange={(e) => setForm({ ...form, financingType: e.target.value })}
            aria-invalid={Boolean(errors.financingType)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 focus:border-[#B59024] focus:outline-none"
          >
            <option value="">{t.inquiryForm.fields.financingType.placeholder}</option>
            {t.inquiryForm.financingOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.financingType && (
            <p className="mt-1 text-xs text-red-600">{errors.financingType}</p>
          )}
        </div>

        {/* Amount Requested */}
        <div>
          <label htmlFor="ola-amount" className="block text-sm font-medium text-neutral-800 mb-1.5">
            {t.inquiryForm.fields.amountRequested.label} <span className="text-red-600">*</span>
          </label>
          <input
            id="ola-amount"
            type="text"
            value={form.amountRequested}
            onChange={(e) => setForm({ ...form, amountRequested: e.target.value })}
            placeholder={t.inquiryForm.fields.amountRequested.placeholder}
            aria-invalid={Boolean(errors.amountRequested)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-[#B59024] focus:outline-none tabular-nums"
          />
          {errors.amountRequested && (
            <p className="mt-1 text-xs text-red-600">{errors.amountRequested}</p>
          )}
        </div>

        {/* Employment or Business Status */}
        <div className="sm:col-span-2">
          <label
            htmlFor="ola-employment"
            className="block text-sm font-medium text-neutral-800 mb-1.5"
          >
            {t.inquiryForm.fields.employmentStatus.label} <span className="text-red-600">*</span>
          </label>
          <select
            id="ola-employment"
            value={form.employmentStatus}
            onChange={(e) => setForm({ ...form, employmentStatus: e.target.value })}
            aria-invalid={Boolean(errors.employmentStatus)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 focus:border-[#B59024] focus:outline-none"
          >
            <option value="">{t.inquiryForm.fields.employmentStatus.placeholder}</option>
            {t.inquiryForm.employmentOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.employmentStatus && (
            <p className="mt-1 text-xs text-red-600">{errors.employmentStatus}</p>
          )}
        </div>

        {/* Brief Explanation */}
        <div className="sm:col-span-2">
          <label
            htmlFor="ola-explanation"
            className="block text-sm font-medium text-neutral-800 mb-1.5"
          >
            {t.inquiryForm.fields.explanation.label} <span className="text-red-600">*</span>
          </label>
          <textarea
            id="ola-explanation"
            rows={4}
            value={form.explanation}
            onChange={(e) => setForm({ ...form, explanation: e.target.value })}
            placeholder={t.inquiryForm.fields.explanation.placeholder}
            aria-invalid={Boolean(errors.explanation)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-[#B59024] focus:outline-none"
          />
          {errors.explanation && (
            <p className="mt-1 text-xs text-red-600">{errors.explanation}</p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <div className="sm:col-span-2">
          <span className="block text-sm font-medium text-neutral-800 mb-2">
            {t.inquiryForm.fields.preferredContact.label} <span className="text-red-600">*</span>
          </span>
          <div className="flex flex-wrap gap-2.5">
            {t.inquiryForm.contactMethods.map((method) => {
              const selected = form.preferredContact === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => setForm({ ...form, preferredContact: method })}
                  aria-pressed={selected}
                  className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0A0A0A] text-[#E6C767] border-[#0A0A0A]'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500'
                  }`}
                >
                  {method}
                </button>
              );
            })}
          </div>
          {errors.preferredContact && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredContact}</p>
          )}
        </div>

        {/* Consent Checkbox */}
        <div className="sm:col-span-2 pt-1">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-neutral-300 text-[#B59024] focus:ring-[#D4AF37]"
            />
            <span className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
              {t.inquiryForm.fields.consent.label}{' '}
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="text-[#8C6D14] underline underline-offset-2 font-medium hover:text-[#0A0A0A] cursor-pointer"
              >
                {t.inquiryForm.fields.consent.privacyLink}
              </button>
              .
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent}</p>}
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-md hover:bg-[#E6C767] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? t.inquiryForm.submittingBtn : t.inquiryForm.submitBtn}
        </button>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 hover:text-[#8C6D14] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#8C6D14]" aria-hidden="true" />
          <span>WhatsApp: {SITE_CONFIG.whatsappNumberDisplay}</span>
        </a>
      </div>
    </form>
  );
}
