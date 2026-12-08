import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';
import { MEMBERSHIP_CONTENT } from '../data/content';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Terms of Membership & Caveat — The Reform Alliance"
        description="Terms of Membership, code of conduct, confidentiality requirements, and civic positioning of The Reform Alliance."
      />

      <section className="bg-[#0E2B48] text-white py-12 sm:py-16 border-b border-[#091D33]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
            Membership Governance
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Terms of Membership &amp; Membership Caveat
          </h1>
          <p className="text-sm text-white/80">
            Official Standards of Conduct · {SITE_CONFIG.organisationName}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#111827]/85 leading-relaxed">
          <div className="p-5 rounded-lg bg-[#F5F7FA] border border-neutral-200 space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0E2B48]">
              Membership Caveat
            </h2>
            <p>
              The Reform Alliance is a civic, leadership, and national development movement. We are not a political party, a gossip group, a social club, or a vehicle for personal business or personal ambition. Membership confers civic duties and community service responsibilities rather than partisan privileges or financial gain.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              1. Core Conduct &amp; Values Compliance
            </h2>
            <p>
              All members must uphold our six core values at all times: Unity (no tribalism, religious bigotry, or sectionalism), Integrity (no lies, propaganda, or character assassination), Accountability, Discipline (respecting leadership, decisions, and time), Respect (disagreeing with ideas, not persons), and Service.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              2. Financial, Effort &amp; Intellectual Commitment
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              {MEMBERSHIP_CONTENT.commitments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              3. Confidentiality &amp; Verified Information Rule
            </h2>
            <p>
              Members shall not leak internal Secretariat or chapter discussions to unauthorised external channels. All public claims, budget trackers, and civic reports shared under the Alliance banner must be strictly verified before dissemination.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              4. Official Membership Pledge
            </h2>
            <blockquote className="p-5 rounded-md bg-[#0E2B48] border border-[#B58E31]/60 text-white font-display font-medium leading-relaxed">
              &ldquo;{MEMBERSHIP_CONTENT.pledge}&rdquo;
            </blockquote>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex flex-wrap gap-4 text-sm">
            <Link to="/join" className="text-[#0E2B48] font-semibold underline">
              Proceed to Membership Registration
            </Link>
            <Link
              to="/privacy-policy"
              className="text-[#0E2B48] font-semibold underline"
            >
              Read Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
