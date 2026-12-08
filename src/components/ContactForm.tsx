import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { NIGERIAN_STATES } from '../data/content';
import { SITE_CONFIG } from '../config/siteConfig';
import { validateContactEnquiry } from '../services/siteForms';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  subject: string;
  message: string;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionStatus, setSubmissionStatus] = useState<{
    status: 'ready' | 'spam-blocked' | 'error';
    message: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!values.phone.trim() || values.phone.trim().length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.state) {
      next.state = 'Please select your State or FCT.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please enter a clear subject for your message.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = validateContactEnquiry(values);
    setSubmissionStatus(result);
  };

  const buildMessageBody = () =>
    [
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `State: ${values.state}`,
      `Subject: ${values.subject}`,
      '',
      values.message,
    ].join('\n');

  const buildMailtoHref = () =>
    `mailto:${SITE_CONFIG.emails.general}?subject=${encodeURIComponent(
      values.subject || 'Website Enquiry — The Reform Alliance'
    )}&body=${encodeURIComponent(buildMessageBody())}`;

  const buildWhatsappHref = () =>
    `${SITE_CONFIG.whatsapp.url}?text=${encodeURIComponent(
      `The Reform Alliance Enquiry\n\n${buildMessageBody()}`
    )}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111827]">
          Send a Message to the Secretariat
        </h2>
        <p className="text-sm text-neutral-600 mt-1">
          All fields marked with an asterisk (*) are required.
        </p>
      </div>

      {/* Honeypot field for automated spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_hp">Leave this field empty</label>
        <input
          id="website_hp"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#111827] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
          />
          {errors.fullName && (
            <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[#111827] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
          />
          {errors.email && (
            <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-[#111827] mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+234 ..."
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
          />
          {errors.phone && (
            <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="state"
            className="block text-sm font-semibold text-[#111827] mb-1.5"
          >
            State / FCT *
          </label>
          <select
            id="state"
            name="state"
            value={values.state}
            onChange={handleChange}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
          >
            <option value="">Select State or FCT</option>
            {NIGERIAN_STATES.map((stateName) => (
              <option key={stateName} value={stateName}>
                {stateName}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
              <span>{errors.state}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-semibold text-[#111827] mb-1.5"
        >
          Subject *
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
          placeholder="General enquiry, chapter coordination, press request..."
          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
        />
        {errors.subject && (
          <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
            <span>{errors.subject}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-[#111827] mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="How would you like to reach The Reform Alliance Secretariat?"
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
        />
        {errors.message && (
          <p className="text-xs text-[#111827] font-medium mt-1 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-[#856514]" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto min-h-[48px] px-7 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors inline-flex items-center justify-center gap-2"
      >
        <span>Prepare &amp; Send Message</span>
      </button>

      {submissionStatus && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 rounded-md border text-sm space-y-3 ${
            submissionStatus.status === 'ready'
              ? 'bg-[#ECF4EF] border-[#1E6B38]/30 text-[#1E6B38]'
              : 'bg-[#F5F7FA] border-neutral-300 text-[#111827]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {submissionStatus.status === 'ready' ? (
              <CheckCircle2 className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="w-5 h-5 text-[#856514] shrink-0 mt-0.5" />
            )}
            <p className="leading-relaxed">{submissionStatus.message}</p>
          </div>

          {submissionStatus.status === 'ready' && (
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send via Email</span>
              </a>
              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#1E6B38] text-[#1E6B38] bg-white rounded-md hover:bg-[#ECF4EF] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.phone.telUrl}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-300 text-[#111827] bg-white rounded-md hover:border-[#0E2B48] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0E2B48]" />
                <span>Call {SITE_CONFIG.phone.displayNumber}</span>
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
};
