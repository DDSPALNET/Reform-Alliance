import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy — The Reform Alliance"
        description="Privacy Policy governing membership data, newsletter subscriptions, and Secretariat enquiries at The Reform Alliance."
      />

      <section className="bg-[#0E2B48] text-white py-12 sm:py-16 border-b border-[#091D33]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
            Legal &amp; Governance
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/80">
            Last Updated: 2026 · {SITE_CONFIG.organisationName}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#111827]/85 leading-relaxed">
          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              1. Commitment to Member &amp; Visitor Privacy
            </h2>
            <p>
              The Reform Alliance respects the privacy and dignity of every citizen, member, and visitor who engages with our digital platforms. We collect only information strictly necessary for movement administration, civic education updates, and Secretariat correspondence.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              2. Membership Information Protection
            </h2>
            <p>
              Membership details—including names, state, local government area, ward, profession, and skills—are never displayed publicly on this website. Membership details shared via email, telephone, or WhatsApp are reviewed solely by authorised Secretariat coordinators.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              3. Newsletter &amp; Contact Enquiries
            </h2>
            <p>
              Email addresses submitted through our Reform Updates newsletter are used solely to distribute verified announcements, policy briefs, and programme schedules. Information provided via our Contact Us form is reviewed exclusively by relevant Secretariat directorates to respond to your enquiry.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              4. Data Security &amp; Confidentiality
            </h2>
            <p>
              We do not sell, rent, or trade member or visitor records to third parties, political campaigns, or commercial advertisers. Direct correspondence sent to our official email, telephone, or WhatsApp channels is handled under strict confidentiality standards.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              5. Your Rights &amp; Secretariat Contact
            </h2>
            <p>
              You may request access to, correction of, or removal of your personal information from our communication lists at any time by emailing{' '}
              <a
                href={`mailto:${SITE_CONFIG.emails.general}`}
                className="text-[#0E2B48] font-semibold underline"
              >
                {SITE_CONFIG.emails.general}
              </a>{' '}
              or{' '}
              <a
                href={`mailto:${SITE_CONFIG.emails.membership}`}
                className="text-[#0E2B48] font-semibold underline"
              >
                {SITE_CONFIG.emails.membership}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex flex-wrap gap-4 text-sm">
            <Link to="/terms" className="text-[#0E2B48] font-semibold underline">
              Read Terms of Membership
            </Link>
            <Link to="/contact" className="text-[#0E2B48] font-semibold underline">
              Contact the Secretariat
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
