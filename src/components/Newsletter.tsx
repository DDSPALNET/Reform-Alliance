import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Info, Loader2 } from 'lucide-react';
import { subscribeToNewsletter } from '../services/siteForms';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'duplicate' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setFeedback({
        type: 'error',
        message: 'Please enter your email address.',
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address (for example, name@domain.com).',
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const result = await subscribeToNewsletter(trimmed);
    setIsSubmitting(false);

    if (result.status === 'success') {
      setFeedback({ type: 'success', message: result.message });
      setEmail('');
    } else if (result.status === 'duplicate') {
      setFeedback({ type: 'duplicate', message: result.message });
    } else {
      setFeedback({ type: 'error', message: result.message });
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#F5F7FA] py-14 sm:py-16 border-t border-neutral-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
          Stay Informed
        </p>
        <h2
          id="newsletter-heading"
          className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2"
        >
          GET REFORM UPDATES.
        </h2>
        <p className="text-sm sm:text-base text-[#111827]/75 mt-2.5 max-w-xl mx-auto leading-relaxed">
          Receive verified civic education briefs, policy insights, programme announcements, and Secretariat updates directly in your inbox.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email Address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 min-h-[48px] px-4 py-3 text-sm bg-white border border-neutral-300 rounded-md text-[#111827] placeholder:text-neutral-400 focus:border-[#0E2B48] focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-[48px] px-6 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Subscribing...</span>
              </>
            ) : (
              <span>Subscribe</span>
            )}
          </button>
        </form>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 max-w-lg mx-auto p-3.5 rounded-md border text-left text-xs sm:text-sm flex items-start gap-2.5 ${
              feedback.type === 'success'
                ? 'bg-[#ECF4EF] border-[#1E6B38]/30 text-[#1E6B38]'
                : feedback.type === 'duplicate'
                ? 'bg-[#FDF8EC] border-[#B58E31]/60 text-[#111827]'
                : 'bg-neutral-100 border-neutral-300 text-[#111827]'
            }`}
          >
            {feedback.type === 'success' && (
              <CheckCircle2 className="w-4 h-4 text-[#1E6B38] shrink-0 mt-0.5" />
            )}
            {feedback.type === 'duplicate' && (
              <Info className="w-4 h-4 text-[#856514] shrink-0 mt-0.5" />
            )}
            {feedback.type === 'error' && (
              <AlertCircle className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </div>
    </section>
  );
};
