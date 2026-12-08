import { SITE_CONFIG } from '../config/siteConfig';

const NEWSLETTER_STORAGE_KEY = 'tra_newsletter_subscribers_v1';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface NewsletterResult {
  status: 'success' | 'duplicate' | 'error';
  message: string;
}

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationResult {
  status: 'ready' | 'spam-blocked' | 'error';
  message: string;
}

function readSubscribers(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export async function subscribeToNewsletter(
  email: string
): Promise<NewsletterResult> {
  const normalized = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(normalized)) {
    return {
      status: 'error',
      message: 'Please enter a valid email address.',
    };
  }

  const existing = readSubscribers();
  if (existing.includes(normalized)) {
    return {
      status: 'duplicate',
      message:
        'This email address is already registered for Reform Updates on this browser.',
    };
  }

  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(
        NEWSLETTER_STORAGE_KEY,
        JSON.stringify([...existing, normalized])
      );
    }
  } catch {
    // Ignore storage quota issues cleanly
  }

  return {
    status: 'success',
    message: `Thank you. ${normalized} has been noted for Reform Updates. You may also reach the Secretariat directly at ${SITE_CONFIG.emails.general}.`,
  };
}

export function validateContactEnquiry(
  payload: ContactEnquiryPayload
): ContactValidationResult {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      status: 'spam-blocked',
      message: 'Submission rejected by automated spam protection.',
    };
  }

  if (
    !payload.fullName.trim() ||
    !EMAIL_REGEX.test(payload.email.trim()) ||
    !payload.phone.trim() ||
    !payload.state.trim() ||
    !payload.subject.trim() ||
    !payload.message.trim()
  ) {
    return {
      status: 'error',
      message: 'Please complete all required fields before proceeding.',
    };
  }

  return {
    status: 'ready',
    message:
      'Your enquiry details are ready. Choose Email, Phone, or WhatsApp below to send your message directly to The Reform Alliance Secretariat.',
  };
}
