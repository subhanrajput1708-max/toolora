import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';

export type ContactInquiryType = 'tool-suggestion' | 'bug-report' | 'feedback-support';

export const INQUIRY_OPTIONS: ReadonlyArray<{
  value: ContactInquiryType;
  label: string;
  subjectHint: string;
  messageHint: string;
}> = [
  {
    value: 'tool-suggestion',
    label: 'Tool Suggestion',
    subjectHint: 'e.g., Suggest a Margin or Timezone Tool',
    messageHint: 'Describe the utility you need and what inputs or outputs would help most...',
  },
  {
    value: 'bug-report',
    label: 'Bug Report',
    subjectHint: 'e.g., Formatting edge case in JSON Formatter',
    messageHint: 'Share the tool URL or name, what you entered, and what happened...',
  },
  {
    value: 'feedback-support',
    label: 'Feedback & Support',
    subjectHint: 'e.g., Question about using a calculator',
    messageHint: 'Write your question or general feedback here...',
  },
];

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  spam?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({
  compact = false,
  inquiryType: controlledInquiryType,
  onInquiryTypeChange,
}: {
  compact?: boolean;
  inquiryType?: ContactInquiryType;
  onInquiryTypeChange?: (next: ContactInquiryType) => void;
}) {
  const [internalInquiryType, setInternalInquiryType] =
    useState<ContactInquiryType>('tool-suggestion');
  const inquiryType = controlledInquiryType ?? internalInquiryType;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'prepared' | 'error'>('idle');
  const [preparedMailto, setPreparedMailto] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copiedFallback, setCopiedFallback] = useState(false);

  useEffect(() => {
    if (controlledInquiryType) {
      setInternalInquiryType(controlledInquiryType);
    }
  }, [controlledInquiryType]);

  const activeInquiry =
    INQUIRY_OPTIONS.find((item) => item.value === inquiryType) ?? INQUIRY_OPTIONS[0];

  const handleInquirySelect = (next: ContactInquiryType) => {
    setInternalInquiryType(next);
    onInquiryTypeChange?.(next);
    if (submitState === 'prepared') {
      setSubmitState('idle');
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (honeypot.trim().length > 0) {
      nextErrors.spam = 'Unable to prepare message.';
      return nextErrors;
    }
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2 || cleanName.length > 80) {
      nextErrors.fullName = 'Please enter your name (2–80 characters).';
    } else if (/https?:\/\/|www\./i.test(cleanName)) {
      nextErrors.fullName = 'Please enter a valid name without website links.';
    }

    if (!cleanEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 120) {
      nextErrors.email = 'Please enter a valid email address (for example, name@example.com).';
    }

    if (cleanSubject.length < 3 || cleanSubject.length > 120) {
      nextErrors.subject = 'Please enter a clear subject (3–120 characters).';
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
      nextErrors.message = 'Please write a message between 10 and 2,000 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setCopiedFallback(false);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('error');
      return;
    }

    const emailSubject = `[TooloraHub - ${activeInquiry.label}] ${subject.trim()}`;
    const emailBody = [
      `Inquiry Type: ${activeInquiry.label}`,
      `Name: ${fullName.trim()}`,
      `Reply-To Email: ${email.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${SITE_CONFIG.developer.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    const formattedSummary = `To: ${SITE_CONFIG.developer.email}\nSubject: ${emailSubject}\n\n${emailBody}`;

    setPreparedMailto(mailtoUrl);
    setPreparedSummary(formattedSummary);
    setSubmitState('prepared');

    // Trigger user's default email client without navigating away
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
  };

  const handleCopyFallback = async () => {
    const summary =
      preparedSummary ||
      `To: ${SITE_CONFIG.developer.email}\nSubject: [TooloraHub - ${activeInquiry.label}] ${subject.trim()}\nInquiry Type: ${activeInquiry.label}\nFrom: ${fullName.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedFallback(true);
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = summary;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(el);
        setCopiedFallback(ok);
      } catch {
        setCopiedFallback(false);
      }
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setHoneypot('');
    setErrors({});
    setSubmitState('idle');
    setPreparedMailto('');
    setPreparedSummary('');
    setCopiedFallback(false);
  };

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-xl border border-[#DCE5F0] p-6 sm:p-8 space-y-5 scroll-mt-24"
    >
      {/* Honeypot anti-spam trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-hp-confirm">Leave this field empty</label>
        <input
          id="contact-hp-confirm"
          name="hp_confirm"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Inquiry Type Selector */}
      <div>
        <span className="block text-sm font-medium text-[#12345A] mb-2">
          Inquiry Type <span className="text-[#B42318]">*</span>
        </span>
        <div
          role="radiogroup"
          aria-label="Select contact inquiry type"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
        >
          {INQUIRY_OPTIONS.map((option) => {
            const selected = inquiryType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleInquirySelect(option.value)}
                className={`h-10 px-3 rounded-lg border text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C6C9] ${
                  selected
                    ? 'bg-[#12345A] text-white border-[#12345A]'
                    : 'bg-[#FAFBFD] text-[#39506B] border-[#D4E0EE] hover:border-[#16C6C9] hover:text-[#12345A]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-full-name" className="block text-sm font-medium text-[#12345A] mb-1.5">
            Full Name <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-full-name"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="Your full name"
            required
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full h-11 px-3.5 rounded-lg border text-base sm:text-sm text-[#10243E] placeholder:text-[#506580] bg-[#FAFBFD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16C6C9]/40 ${
              errors.fullName ? 'border-[#B42318]' : 'border-[#D4E0EE] focus:border-[#16C6C9]'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#B32D2A]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#12345A] mb-1.5">
            Email Address <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={120}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@example.com"
            required
            aria-invalid={Boolean(errors.email)}
            className={`w-full h-11 px-3.5 rounded-lg border text-base sm:text-sm text-[#10243E] placeholder:text-[#506580] bg-[#FAFBFD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16C6C9]/40 ${
              errors.email ? 'border-[#B42318]' : 'border-[#D4E0EE] focus:border-[#16C6C9]'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#B32D2A]">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="contact-subject" className="block text-sm font-medium text-[#12345A]">
            Subject <span className="text-[#B42318]">*</span>
          </label>
          <span className="text-xs text-[#5B708B] tabular-nums">{subject.trim().length}/120</span>
        </div>
        <input
          id="contact-subject"
          type="text"
          maxLength={120}
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
          }}
          placeholder={activeInquiry.subjectHint}
          required
          aria-invalid={Boolean(errors.subject)}
          className={`w-full h-11 px-3.5 rounded-lg border text-base sm:text-sm text-[#10243E] placeholder:text-[#506580] bg-[#FAFBFD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16C6C9]/40 ${
            errors.subject ? 'border-[#B42318]' : 'border-[#D4E0EE] focus:border-[#16C6C9]'
          }`}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-[#B32D2A]">{errors.subject}</p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="contact-message" className="block text-sm font-medium text-[#12345A]">
            Message <span className="text-[#B42318]">*</span>
          </label>
          <span className="text-xs text-[#5B708B] tabular-nums">{message.trim().length}/2000</span>
        </div>
        <textarea
          id="contact-message"
          rows={compact ? 4 : 5}
          maxLength={2000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder={activeInquiry.messageHint}
          required
          aria-invalid={Boolean(errors.message)}
          className={`w-full p-3.5 rounded-lg border text-base sm:text-sm text-[#10243E] placeholder:text-[#506580] bg-[#FAFBFD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16C6C9]/40 ${
            errors.message ? 'border-[#B42318]' : 'border-[#D4E0EE] focus:border-[#16C6C9]'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#B32D2A]">{errors.message}</p>
        )}
      </div>

      {submitState === 'error' && Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {errors.spam || 'Please fix the highlighted fields above before submitting your message.'}
          </span>
        </div>
      )}

      {submitState === 'prepared' && (
        <div
          role="status"
          className="p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#065F46] space-y-2.5"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#059669]" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                Your {activeInquiry.label} email draft has been prepared.
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#047857]">
                Because TooloraHub is a static website without a backend mail server, submitting opens your device&apos;s email app addressed to {SITE_CONFIG.developer.email}. Send the draft there to complete delivery, or copy the message below if no email client opened.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={preparedMailto}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#065F46] text-white text-xs font-medium hover:bg-[#047857] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Open Email App Again
            </a>
            <button
              type="button"
              onClick={handleCopyFallback}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#6EE7B7] bg-white text-[#065F46] text-xs font-medium hover:bg-[#ECFDF5] transition-colors"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              {copiedFallback ? 'Copied Email & Message' : 'Copy Email & Message'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#A7F3D0] bg-transparent text-[#065F46] text-xs font-medium hover:bg-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              New Message
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-[#5B708B] leading-relaxed">
          Your message is validated locally on your device for your email app and is not stored on a third-party server.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C6C9]"
        >
          <Send className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
          <span>Prepare Email Message</span>
        </button>
      </div>
    </form>
  );
}
