import React, { useState } from 'react';
import {
  ShieldCheck,
  BookOpenCheck,
  Users,
  FileSearch,
  Mail,
  MessageCircle,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const DonationSection: React.FC = () => {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState<number>(
    SITE_CONFIG.donation.presetAmounts[1]
  );
  const [customAmount, setCustomAmount] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');
  const [showSupportOptions, setShowSupportOptions] = useState(false);

  const effectiveAmount = customAmount.trim()
    ? Number(customAmount)
    : selectedAmount;

  const formattedAmount =
    Number.isFinite(effectiveAmount) && effectiveAmount > 0
      ? `${SITE_CONFIG.donation.currencySymbol}${effectiveAmount.toLocaleString()}`
      : '—';

  const supportLabel = frequency === 'monthly' ? 'Monthly' : 'One-Time';

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setAmountError('');

    if (
      !Number.isFinite(effectiveAmount) ||
      effectiveAmount < SITE_CONFIG.donation.minimumAmount
    ) {
      setAmountError(
        `Please select or enter an amount of at least ${SITE_CONFIG.donation.currencySymbol}${SITE_CONFIG.donation.minimumAmount.toLocaleString()}.`
      );
      return;
    }

    setShowSupportOptions(true);
  };

  const mailtoSupportHref = `mailto:${SITE_CONFIG.emails.general}?subject=${encodeURIComponent(
    `${supportLabel} Support Pledge (${formattedAmount}) — The Reform Alliance`
  )}&body=${encodeURIComponent(
    `Hello The Reform Alliance Secretariat,\n\nI would like to make a ${supportLabel.toLowerCase()} contribution of ${formattedAmount} to support civic education, leadership development, and community programmes.\n\nPlease share the official Secretariat remittance details.\n\nName: \nPhone: \nState: `
  )}`;

  const whatsappSupportHref = `${SITE_CONFIG.whatsapp.url}?text=${encodeURIComponent(
    `Hello The Reform Alliance Secretariat, I would like to pledge a ${supportLabel.toLowerCase()} contribution of ${formattedAmount} to support the movement.`
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left: Donation Impact Explanation */}
      <div className="lg:col-span-6 space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
            Stewardship &amp; Purpose
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827]">
            How Your Support Advances Reform
          </h2>
          <p className="text-base text-[#111827]/80 leading-relaxed">
            Your support helps advance civic education, leadership development, community service, research, and programmes that promote responsible citizenship and national development.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-5 flex items-start gap-4">
            <BookOpenCheck className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-base text-[#111827]">
                Civic Education &amp; Voter Literacy Materials
              </h3>
              <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                Funding community guides on constitutional rights, budget tracking, and non-partisan voter awareness.
              </p>
            </div>
          </div>

          <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-5 flex items-start gap-4">
            <Users className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-base text-[#111827]">
                Leadership Bootcamps &amp; Community Service Days
              </h3>
              <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                Supporting ward-level clean-ups, school outreach, youth and women mentorship, and regional training hubs.
              </p>
            </div>
          </div>

          <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-5 flex items-start gap-4">
            <FileSearch className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-base text-[#111827]">
                Independent Policy Research &amp; Scorecards
              </h3>
              <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                Enabling field verification for initiatives such as the Kwara Goldmines Thesis and state-level governance briefs.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg border border-[#1E6B38]/25 bg-[#ECF4EF] flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#111827]/85 leading-relaxed">
            <strong>Transparency Standard:</strong> Support contributions and programme sponsorships are coordinated directly with the Secretariat Finance Desk via official email, telephone, or WhatsApp verification.
          </p>
        </div>
      </div>

      {/* Right: Interactive Support Selector */}
      <div className="lg:col-span-6">
        <form
          onSubmit={handleProceed}
          noValidate
          className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div>
            <h3 className="font-display font-bold text-xl text-[#111827]">
              Pledge Your Support
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Select your contribution type and amount to contact the Secretariat Support Desk directly.
            </p>
          </div>

          {/* Support Frequency Toggle */}
          <div>
            <span className="block text-sm font-semibold text-[#111827] mb-2">
              Support Type
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F5F7FA] rounded-md border border-neutral-200">
              <button
                type="button"
                onClick={() => {
                  setFrequency('one-time');
                  setShowSupportOptions(false);
                }}
                className={`min-h-[42px] text-sm font-semibold rounded transition-colors ${
                  frequency === 'one-time'
                    ? 'bg-[#1E6B38] text-white'
                    : 'text-[#111827]/75 hover:text-[#111827]'
                }`}
              >
                One-time support
              </button>
              <button
                type="button"
                onClick={() => {
                  setFrequency('monthly');
                  setShowSupportOptions(false);
                }}
                className={`min-h-[42px] text-sm font-semibold rounded transition-colors ${
                  frequency === 'monthly'
                    ? 'bg-[#1E6B38] text-white'
                    : 'text-[#111827]/75 hover:text-[#111827]'
                }`}
              >
                Monthly support
              </button>
            </div>
          </div>

          {/* Preset Amounts */}
          <div>
            <span className="block text-sm font-semibold text-[#111827] mb-2">
              Select Amount ({SITE_CONFIG.donation.currency})
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {SITE_CONFIG.donation.presetAmounts.map((amount) => {
                const isSelected = !customAmount.trim() && selectedAmount === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                      setAmountError('');
                      setShowSupportOptions(false);
                    }}
                    className={`min-h-[44px] px-3 py-2 text-sm font-mono font-medium tabular-nums rounded-md border transition-colors ${
                      isSelected
                        ? 'bg-[#ECF4EF] border-[#1E6B38] text-[#1E6B38] font-semibold'
                        : 'bg-white border-neutral-300 text-[#111827] hover:border-[#0E2B48]'
                    }`}
                  >
                    {SITE_CONFIG.donation.currencySymbol}
                    {amount.toLocaleString()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <label
              htmlFor="custom-donation-amount"
              className="block text-sm font-semibold text-[#111827] mb-1.5"
            >
              Or Enter Custom Amount ({SITE_CONFIG.donation.currencySymbol})
            </label>
            <input
              id="custom-donation-amount"
              type="number"
              min={SITE_CONFIG.donation.minimumAmount}
              step={100}
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setAmountError('');
                setShowSupportOptions(false);
              }}
              placeholder="e.g. 15000"
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-neutral-300 rounded-md focus:border-[#0E2B48] focus:outline-none"
            />
            {amountError && (
              <p className="text-xs text-[#111827] font-medium mt-1.5">
                {amountError}
              </p>
            )}
          </div>

          {/* Summary */}
          <div className="p-4 rounded-md bg-[#F5F7FA] border border-neutral-200 flex items-center justify-between text-sm">
            <span className="text-neutral-600">
              Selected {supportLabel} Contribution
            </span>
            <span className="font-mono font-bold text-base text-[#0E2B48] tabular-nums">
              {formattedAmount}
            </span>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Proceed to Support Desk</span>
          </button>

          {showSupportOptions && (
            <div
              role="status"
              aria-live="polite"
              className="p-4 rounded-md bg-[#ECF4EF] border border-[#1E6B38]/30 text-sm text-[#111827] space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold text-[#1E6B38]">
                    {supportLabel} Support Pledge: {formattedAmount}
                  </p>
                  <p className="text-xs sm:text-sm text-[#111827]/80 leading-relaxed">
                    Connect with our Secretariat directly via email, WhatsApp, or telephone to receive verified remittance instructions.
                  </p>
                </div>
              </div>
              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={mailtoSupportHref}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Secretariat</span>
                </a>
                <a
                  href={whatsappSupportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white border border-[#1E6B38] text-[#1E6B38] rounded-md hover:bg-[#F5F7FA] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={SITE_CONFIG.phone.telUrl}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white border border-neutral-300 text-[#111827] rounded-md hover:border-[#0E2B48] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0E2B48]" />
                  <span>Call {SITE_CONFIG.phone.displayNumber}</span>
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
