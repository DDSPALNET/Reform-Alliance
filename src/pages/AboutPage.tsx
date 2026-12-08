import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  Check,
  X,
  Building2,
  UserCircle2,
  ArrowRight,
} from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import {
  DIRECTORATES,
  MEDIA_ASSETS,
  SECRETARIAT_LEADERSHIP,
} from '../data/content';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About Us — The Reform Alliance"
        description="Learn about The Reform Alliance's vision, mission, story, leadership structure, and directorates across Nigeria."
      />

      {/* Editorial Page Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              About The Reform Alliance
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              A School for Leadership. A Family for Nation-Builders.
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              The Reform Alliance is a civic and leadership platform dedicated to empowering communities, promoting accountability, and inspiring positive change through unity, leadership, and active citizens&apos; engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are + Feature Visual */}
      <section className="bg-white py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                  Who We Are
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
                  Our Story &amp; Conviction
                </h2>
              </div>
              <div className="space-y-4 text-base text-[#111827]/85 leading-relaxed">
                <p>
                  The Reform Alliance was born out of a simple conviction — Nigeria will not change until Nigerians change.
                </p>
                <p>
                  We saw a gap between complaint and commitment, between criticism and contribution.
                </p>
                <p className="font-medium text-[#1E6B38]">
                  We decided to build a platform where citizens don&apos;t just talk about reform, they become the reform.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <figure className="w-full flex flex-col">
                <div className="flex-1 rounded-lg overflow-hidden border border-neutral-200 bg-[#F5F7FA] aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
                  <MediaImage
                    src={MEDIA_ASSETS.aboutDialogue}
                    alt="Nigerian civic dialogue with citizens from diverse communities"
                    fallbackTitle="Civic Leadership Dialogue"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-neutral-500 mt-2.5">
                  Community dialogue and civic education sessions unite citizens around measurable local solutions.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F5F7FA] py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-white border border-neutral-200 rounded-lg p-7 sm:p-9 space-y-4">
              <p className="text-xs font-bold tracking-widest uppercase text-[#856514]">
                01 · Our Vision
              </p>
              <h2 className="font-display font-bold text-2xl text-[#111827]">
                A Just, Accountable, Inclusive Society
              </h2>
              <p className="text-base text-[#111827]/80 leading-relaxed">
                To build a just, accountable, prosperous, and inclusive society where ethical leadership, active citizenship, and good governance drive sustainable national development.
              </p>
            </article>

            <article className="bg-white border border-neutral-200 rounded-lg p-7 sm:p-9 space-y-4">
              <p className="text-xs font-bold tracking-widest uppercase text-[#1E6B38]">
                02 · Our Mission
              </p>
              <h2 className="font-display font-bold text-2xl text-[#111827]">
                Informed Participation &amp; Collective Action
              </h2>
              <p className="text-base text-[#111827]/80 leading-relaxed">
                To promote democratic values, encourage informed political participation, advocate for transparency and accountability, empower citizens through civic education, and inspire collective action toward lasting social, economic, and political reforms for the benefit of all.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* What We Are Not / What We Are */}
      <section className="bg-white py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
              Identity &amp; Boundaries
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
              Clarity of Purpose
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-7 sm:p-8">
              <h3 className="font-display font-bold text-xl text-[#111827] mb-5">
                What We Are Not
              </h3>
              <ul className="space-y-3.5">
                {[
                  'We are not a political party.',
                  'We are not a gossip group.',
                  'We are not a social club.',
                  'We are not for personal business or personal ambition.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#111827]/85">
                    <span className="w-6 h-6 rounded-md bg-white border border-neutral-300 text-[#111827] flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0E2B48] text-white border border-[#091D33] rounded-lg p-7 sm:p-8">
              <h3 className="font-display font-bold text-xl text-white mb-5">
                What We Are
              </h3>
              <ul className="space-y-3.5">
                {[
                  'A movement for reform.',
                  'A school for leadership.',
                  'A family for nation-builders.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-white/95">
                    <span className="w-6 h-6 rounded-md bg-[#B58E31] text-[#111827] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Organisational & Leadership Structure */}
      <section className="bg-[#F5F7FA] py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Hierarchy */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                  Governance Architecture
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
                  Leadership Structure
                </h2>
                <p className="text-sm sm:text-base text-[#111827]/75 mt-2 leading-relaxed">
                  Disciplined coordination from the national centre down to every Local Government Area and Ward.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="bg-[#0E2B48] text-white rounded-lg p-5 border border-[#091D33] flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-[#CAA446] shrink-0" />
                  <div>
                    <p className="font-display font-bold text-base">
                      Central Secretariat
                    </p>
                    <p className="text-xs text-white/80">
                      National strategy, policy, compliance &amp; directorate coordination
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-5 h-5 text-[#B58E31]" />
                </div>

                <div className="bg-white rounded-lg p-5 border border-neutral-200">
                  <p className="font-display font-bold text-base text-[#111827]">
                    State Coordinators
                  </p>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Coordinating state-level chapters across all 36 States and FCT
                  </p>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-5 h-5 text-[#B58E31]" />
                </div>

                <div className="bg-white rounded-lg p-5 border border-neutral-200">
                  <p className="font-display font-bold text-base text-[#111827]">
                    LGA / Ward Coordinators
                  </p>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Grassroots civic education, community outreach, and ward member support
                  </p>
                </div>
              </div>
            </div>

            {/* 8 Directorates */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                  Operational Arms
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
                  Eight Functional Directorates
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DIRECTORATES.map((dir, idx) => (
                  <div
                    key={dir.name}
                    className="bg-white border border-neutral-200 rounded-lg p-5"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="font-display font-bold text-base text-[#0E2B48]">
                        {dir.name}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#856514] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#111827]/75 leading-relaxed">
                      {dir.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Secretariat Leadership Directory (Editable Placeholders) */}
          <div className="pt-6 border-t border-neutral-200 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                  Editable Secretariat Directory
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
                  Secretariat Leadership Directory
                </h2>
                <p className="text-sm text-neutral-600 mt-1.5 max-w-2xl">
                  Official names, photographs, and state designations are maintained by the Central Secretariat. Placeholder cards below prevent unverified names or titles from appearing publicly.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SECRETARIAT_LEADERSHIP.map((leader) => (
                <article
                  key={leader.id}
                  className="bg-white border border-neutral-200 rounded-lg overflow-hidden"
                >
                  <div className="h-44 bg-[#ECF4EF] flex flex-col items-center justify-center border-b border-neutral-200 p-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#0E2B48] text-white font-display font-bold text-lg flex items-center justify-center border-2 border-[#B58E31] mb-2">
                      {leader.initials}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#1E6B38] font-medium">
                      <UserCircle2 className="w-3.5 h-3.5" />
                      <span>Portrait Placeholder · Verified Photo Pending</span>
                    </span>
                  </div>

                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-semibold text-[#856514]">
                      {leader.directorate}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#111827]">
                      {leader.fullName}
                    </h3>
                    <p className="text-sm text-[#111827]/75">
                      {leader.officialRole}
                    </p>
                    <p className="text-xs text-neutral-500 pt-1">
                      State: {leader.state}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827]">
            Explore Our Six Operational Pillars
          </h2>
          <p className="text-base text-neutral-600 max-w-xl mx-auto">
            See how The Reform Alliance puts its vision and values into structured action across communities in Nigeria.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-1">
            <Link
              to="/pillars"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors"
            >
              <span>View Our Pillars</span>
              <ArrowRight className="w-4 h-4 text-[#CAA446]" />
            </Link>
            <Link
              to="/join"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
            >
              Become a Member
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
