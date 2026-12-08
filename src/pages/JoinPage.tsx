import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';
import { MEMBERSHIP_CONTENT } from '../data/content';

export const JoinPage: React.FC = () => {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Writing / Research',
  ]);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const hasFormUrl = Boolean(SITE_CONFIG.membershipFormUrl);

  const introTemplateText = [
    'THE REFORM ALLIANCE — MEMBER INTRODUCTION',
    'Full Name: ',
    'State: ',
    'LGA: ',
    'Ward: ',
    'Town: ',
    'Age Range: ',
    'Profession: ',
    `Skills You Can Offer: ${
      selectedSkills.length > 0 ? selectedSkills.join(', ') : ''
    }`,
    'Why You Joined: ',
    'What You Want to Contribute: ',
    'Who Referred You: ',
  ].join('\n');

  const handleCopyIntroFormat = async () => {
    try {
      await navigator.clipboard.writeText(introTemplateText);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2500);
    } catch {
      setCopiedTemplate(false);
    }
  };

  const membershipEmailHref = `mailto:${SITE_CONFIG.emails.membership}?subject=${encodeURIComponent(
    'Membership Application — The Reform Alliance'
  )}&body=${encodeURIComponent(introTemplateText)}`;

  const membershipWhatsappHref = `${SITE_CONFIG.whatsapp.url}?text=${encodeURIComponent(
    introTemplateText
  )}`;

  return (
    <>
      <SEOHead
        title="Join Us / Membership — The Reform Alliance"
        description="Become a builder, not a spectator. Follow the three steps to join The Reform Alliance and commit to national development."
      />

      {/* Hero Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Membership Registration
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight uppercase">
              {MEMBERSHIP_CONTENT.headline}
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              {MEMBERSHIP_CONTENT.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Three Steps to Join */}
      <section className="bg-white py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
              Onboarding Process
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
              Three Steps to Join
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {MEMBERSHIP_CONTENT.steps.map((item) => (
              <article
                key={item.step}
                className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-6 sm:p-7 space-y-3"
              >
                <p className="font-mono text-xs font-semibold text-[#856514]">
                  {item.step}
                </p>
                <h3 className="font-display font-bold text-xl text-[#111827]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#111827]/75 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment & Skills */}
      <section className="bg-[#F5F7FA] py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Membership Commitment */}
          <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-lg p-7 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                Member Expectations
              </p>
              <h2 className="font-display font-bold text-2xl text-[#111827] mt-2">
                Membership Commitment
              </h2>
              <p className="text-sm text-neutral-600 mt-1.5">
                By joining, you commit to:
              </p>
            </div>

            <ul className="space-y-3.5">
              {MEMBERSHIP_CONTENT.commitments.map((commitment) => (
                <li
                  key={commitment}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#111827]/85 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                  <span>{commitment}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Selectable Skills We Need */}
          <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-lg p-7 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                Contribute Your Expertise
              </p>
              <h2 className="font-display font-bold text-2xl text-[#111827] mt-2">
                Skills We Need
              </h2>
              <p className="text-sm text-neutral-600 mt-1.5">
                Select the skills you can offer to pre-populate your introduction format below.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {MEMBERSHIP_CONTENT.skillsList.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    aria-pressed={active}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                      active
                        ? 'bg-[#1E6B38] text-white border-[#1E6B38]'
                        : 'bg-[#F5F7FA] text-[#111827] border-neutral-200 hover:border-[#0E2B48]'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Format & Membership Pledge */}
      <section className="bg-white py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Introduction Format */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                  Step 2 Requirement
                </p>
                <h2 className="font-display font-bold text-2xl text-[#111827] mt-1">
                  Membership Introduction Format
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCopyIntroFormat}
                className="min-h-[40px] px-3.5 py-2 text-xs font-semibold border border-[#1E6B38] text-[#1E6B38] rounded-md hover:bg-[#ECF4EF] transition-colors inline-flex items-center gap-1.5"
              >
                {copiedTemplate ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied Format</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Template</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed">
              Send your registration details directly to our Membership Desk via email or WhatsApp using these 11 required details:
            </p>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#F5F7FA] border border-neutral-200 rounded-lg p-5">
              {MEMBERSHIP_CONTENT.introductionFields.map((field, index) => (
                <li
                  key={field}
                  className="text-sm text-[#111827] flex items-center gap-2"
                >
                  <span className="font-mono text-xs text-[#1E6B38] font-semibold tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span>{field}</span>
                </li>
              ))}
            </ol>

            {selectedSkills.length > 0 && (
              <p className="text-xs text-[#1E6B38]">
                Selected skills included in copied template:{' '}
                <span className="font-semibold">{selectedSkills.join(', ')}</span>
              </p>
            )}
          </div>

          {/* Highlighted Membership Pledge + Registration Action */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#0E2B48] text-white rounded-lg p-7 sm:p-9 border border-[#B58E31]/60 space-y-4">
              <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
                Official Membership Pledge
              </p>
              <blockquote className="font-display font-medium text-lg sm:text-xl leading-relaxed text-white">
                &ldquo;{MEMBERSHIP_CONTENT.pledge}&rdquo;
              </blockquote>
            </div>

            {/* Direct Membership Registration Box */}
            <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-4">
              <h3 className="font-display font-bold text-xl text-[#111827]">
                Complete Your Membership Registration
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Submit your introduction details directly to the Membership Desk by email, WhatsApp, or telephone. Your selected skills are automatically pre-filled in your message.
              </p>

              {hasFormUrl && (
                <a
                  href={SITE_CONFIG.membershipFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-6 py-3.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>FILL MEMBERSHIP FORM</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={membershipEmailHref}
                  className="flex-1 min-h-[48px] px-5 py-3 text-xs sm:text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Apply via Email</span>
                </a>
                <a
                  href={membershipWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[48px] px-5 py-3 text-xs sm:text-sm font-bold bg-[#1E6B38] text-white rounded-md hover:bg-[#16522B] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Apply on WhatsApp</span>
                </a>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-600">
                <a
                  href={`mailto:${SITE_CONFIG.emails.membership}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0E2B48] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{SITE_CONFIG.emails.membership}</span>
                </a>
                <a
                  href={SITE_CONFIG.phone.telUrl}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0E2B48] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{SITE_CONFIG.phone.displayNumber}</span>
                </a>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="p-5 rounded-lg border border-[#1E6B38]/25 bg-[#ECF4EF] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm text-[#111827]/85 leading-relaxed">
                <p className="font-semibold text-[#1E6B38]">
                  Membership Privacy &amp; Data Protection Notice
                </p>
                <p>
                  Membership information is never publicly displayed on this website. Only details required for Secretariat administration are collected through the official registration form. Read our{' '}
                  <Link to="/privacy-policy" className="underline font-semibold">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link to="/terms" className="underline font-semibold">
                    Terms of Membership
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
