import React, { useEffect, useState } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import {
  ContactFormValues,
  TVC_CONTACT_EMAIL,
  buildInquiryMailtoUrl,
  isOtherOption,
  resolveSelectedOption,
  validateContactForm,
} from '../utils/portfolioLogic';
import { Language, UI_COPY } from '../data/translations';
import { SocialLinks } from './SocialLinks';

interface SubmittedBrief extends ContactFormValues {
  id: string;
  submittedAt: string;
  mailtoUrl: string;
  resolvedProjectType: string;
}

interface ContactSectionProps {
  lang: Language;
  preselectedProjectTitle?: string | null;
  onClearPreselected?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  preselectedProjectTitle,
  onClearPreselected,
}) => {
  const t = UI_COPY[lang].contact;

  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    organization: '',
    email: '',
    phone: '',
    projectType: UI_COPY[lang].contact.projectTypeOptions[0],
    customProjectType: '',
    budgetRange: UI_COPY[lang].contact.budgetOptions[0],
    customBudgetRange: '',
    message: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submittedBriefs, setSubmittedBriefs] = useState<SubmittedBrief[]>([]);
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedBrief | null>(
    null
  );

  // Sync select values cleanly when language switches
  useEffect(() => {
    const prevLang: Language = lang === 'es' ? 'en' : 'es';
    const prevProjectIdx = (
      UI_COPY[prevLang].contact.projectTypeOptions as readonly string[]
    ).indexOf(formValues.projectType);
    const prevBudgetIdx = (
      UI_COPY[prevLang].contact.budgetOptions as readonly string[]
    ).indexOf(formValues.budgetRange);

    if (prevProjectIdx !== -1 || prevBudgetIdx !== -1) {
      setFormValues((prev) => ({
        ...prev,
        projectType:
          prevProjectIdx !== -1
            ? UI_COPY[lang].contact.projectTypeOptions[prevProjectIdx]
            : prev.projectType,
        budgetRange:
          prevBudgetIdx !== -1
            ? UI_COPY[lang].contact.budgetOptions[prevBudgetIdx]
            : prev.budgetRange,
      }));
    }
  }, [lang]);

  useEffect(() => {
    if (preselectedProjectTitle) {
      setFormValues((prev) => ({
        ...prev,
        message: UI_COPY[lang].contact.preselectedTemplate(
          preselectedProjectTitle
        ),
      }));
    }
  }, [preselectedProjectTitle, lang]);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formValues, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const mailtoUrl = buildInquiryMailtoUrl(formValues, lang);
    const resolvedProjectType = resolveSelectedOption(
      formValues.projectType,
      formValues.customProjectType
    );

    const newBrief: SubmittedBrief = {
      ...formValues,
      id: `TVC-${100 + submittedBriefs.length + 1}`,
      submittedAt: new Date().toLocaleTimeString(
        lang === 'en' ? 'en-US' : 'es-AR',
        {
          hour: '2-digit',
          minute: '2-digit',
        }
      ),
      mailtoUrl,
      resolvedProjectType,
    };

    setSubmittedBriefs((prev) => [newBrief, ...prev]);
    setLastSubmitted(newBrief);
    setErrors({});

    const mailLink = document.createElement('a');
    mailLink.href = mailtoUrl;
    mailLink.style.display = 'none';
    document.body.appendChild(mailLink);
    mailLink.click();
    document.body.removeChild(mailLink);

    setFormValues({
      name: '',
      organization: '',
      email: '',
      phone: '',
      projectType: t.projectTypeOptions[0],
      customProjectType: '',
      budgetRange: t.budgetOptions[0],
      customBudgetRange: '',
      message: '',
    });
    if (onClearPreselected) onClearPreselected();
  };

  const showCustomProjectType = isOtherOption(formValues.projectType);
  const showCustomBudgetRange = isOtherOption(formValues.budgetRange);

  return (
    <section
      id="contacto"
      className="py-20 sm:py-24 bg-[#03B16C] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info + Social Media Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-block px-3 py-1 rounded bg-[#5D117B] text-white font-mono text-xs font-bold uppercase tracking-wider mb-4">
                {t.badge}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wider uppercase leading-tight">
                {t.heading}
              </h2>
              <p className="mt-4 text-base text-white/90 leading-relaxed">
                {t.lead}
              </p>
            </div>

            {/* Official Email Channel & Location */}
            <div className="space-y-4 pt-4 border-t border-white/20">
              <a
                href={`mailto:${TVC_CONTACT_EMAIL}`}
                className="flex items-center gap-4 p-5 rounded-xl bg-black/15 hover:bg-black/25 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-white text-[#03B16C] flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/75">
                    {t.emailLabel}
                  </span>
                  <span className="font-sans text-lg sm:text-xl font-bold">
                    {TVC_CONTACT_EMAIL}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3 text-sm text-white/85 pt-2">
                <MapPin className="w-4 h-4 text-[#D4FF33] shrink-0" />
                <span>{t.location}</span>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="space-y-3 pt-4 border-t border-white/20">
              <span className="block text-xs font-mono uppercase tracking-wider text-white/80">
                {t.socialHeading}
              </span>
              <SocialLinks variant="contact" />
            </div>
          </div>

          {/* Right Column: Commercial Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1B13] text-[#0D1F17] dark:text-white shadow-xl border border-white/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D1F17] dark:text-white">
                    {t.formHeading}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
                    {t.formLeadBefore}
                    <strong>{TVC_CONTACT_EMAIL}</strong>.
                  </p>
                </div>
                {preselectedProjectTitle && (
                  <span className="text-xs font-mono text-[#03B16C] dark:text-[#07C845]">
                    {t.refPrefix} {preselectedProjectTitle}
                  </span>
                )}
              </div>

              {lastSubmitted && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl bg-[#F0F7F4] dark:bg-[#132E21] border border-[#03B16C] dark:border-[#07C845] text-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#03B16C] dark:text-[#07C845] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <p className="font-bold text-[#0D1F17] dark:text-white">
                        {t.confirmTitle} {TVC_CONTACT_EMAIL} (
                        {lastSubmitted.id})
                      </p>
                      <p className="text-neutral-700 dark:text-neutral-200">
                        {t.confirmThanks}{' '}
                        <strong>{lastSubmitted.name}</strong> (
                        {lastSubmitted.organization}). {t.confirmAbout}{' '}
                        <strong>{lastSubmitted.resolvedProjectType}</strong>{' '}
                        {t.confirmDirectedTo}{' '}
                        <strong>{TVC_CONTACT_EMAIL}</strong>.
                      </p>
                      <a
                        href={lastSubmitted.mailtoUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#03B16C] dark:text-[#07C845] underline"
                      >
                        {t.confirmReopen} ({TVC_CONTACT_EMAIL})
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.orgLabel}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={formValues.organization}
                      onChange={(e) =>
                        handleChange('organization', e.target.value)
                      }
                      placeholder={t.orgPlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                    />
                    {errors.organization && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.organization}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.emailInputLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formValues.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formValues.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.projectTypeLabel}
                    </label>
                    <select
                      id="contact-project-type"
                      value={formValues.projectType}
                      onChange={(e) =>
                        handleChange('projectType', e.target.value)
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                    >
                      {t.projectTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    {showCustomProjectType && (
                      <div className="mt-2.5">
                        <label
                          htmlFor="contact-custom-project-type"
                          className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-1"
                        >
                          {t.customProjectTypeLabel}
                        </label>
                        <input
                          id="contact-custom-project-type"
                          type="text"
                          value={formValues.customProjectType || ''}
                          onChange={(e) =>
                            handleChange('customProjectType', e.target.value)
                          }
                          placeholder={t.customProjectTypePlaceholder}
                          className="w-full px-3.5 py-2 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-[#03B16C]/50 dark:border-[#07C845]/50 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                        />
                        {errors.customProjectType && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.customProjectType}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.budgetLabel}
                    </label>
                    <select
                      id="contact-budget"
                      value={formValues.budgetRange}
                      onChange={(e) =>
                        handleChange('budgetRange', e.target.value)
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                    >
                      {t.budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    {showCustomBudgetRange && (
                      <div className="mt-2.5">
                        <label
                          htmlFor="contact-custom-budget"
                          className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-1"
                        >
                          {t.customBudgetLabel}
                        </label>
                        <input
                          id="contact-custom-budget"
                          type="text"
                          value={formValues.customBudgetRange || ''}
                          onChange={(e) =>
                            handleChange('customBudgetRange', e.target.value)
                          }
                          placeholder={t.customBudgetPlaceholder}
                          className="w-full px-3.5 py-2 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-[#03B16C]/50 dark:border-[#07C845]/50 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                        />
                        {errors.customBudgetRange && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.customBudgetRange}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formValues.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F6F9F7] dark:bg-[#07120D] border border-neutral-300 dark:border-white/15 text-sm text-[#0D1F17] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#03B16C]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.requiredNote}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#03B16C] hover:bg-[#07C845] text-white hover:text-[#07120D] font-display text-sm font-bold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.submitCta}</span>
                  </button>
                </div>
              </form>

              {/* Submitted Briefs Log in Current Session */}
              {submittedBriefs.length > 0 && (
                <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-white/10">
                  <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                    {t.sessionLogTitle} ({submittedBriefs.length})
                  </p>
                  <div className="space-y-2">
                    {submittedBriefs.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 text-xs p-2.5 rounded-lg bg-[#F6F9F7] dark:bg-[#07120D]"
                      >
                        <span className="font-mono font-semibold text-[#03B16C] dark:text-[#07C845]">
                          {item.id} · {item.organization}
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-300">
                          {item.resolvedProjectType} · {item.submittedAt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
