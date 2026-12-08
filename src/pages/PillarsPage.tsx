import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  Download,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import {
  KWARA_GOLDMINES_RESEARCH,
  MEDIA_ASSETS,
  PROGRAMMES,
  SIX_PILLARS,
} from '../data/content';

export const PillarsPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="What We Do & Our Pillars — The Reform Alliance"
        description="Discover The Reform Alliance's six pillars, the Kwara Goldmines Thesis research project, and our five national programmes."
      />

      {/* Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              What We Do
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Six Pillars Driving Civic Renewal
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Every activity of The Reform Alliance falls within six disciplined operational pillars designed to educate citizens, build ethical leadership, and strengthen public accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Six Pillars Grid */}
      <section className="bg-white py-14 sm:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SIX_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                id={pillar.id}
                className="bg-[#F5F7FA] border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between scroll-mt-24"
              >
                <div>
                  {pillar.image && (
                    <div className="aspect-[16/9] overflow-hidden bg-neutral-200 border-b border-neutral-200">
                      <MediaImage
                        src={pillar.image}
                        alt={pillar.imageAlt || pillar.title}
                        fallbackTitle={pillar.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-8 space-y-4">
                    <p className="font-mono text-xs font-semibold text-[#856514]">
                      {pillar.number}
                    </p>
                    <h2 className="font-display font-bold text-2xl text-[#111827]">
                      {pillar.title}
                    </h2>
                    <p className="text-base text-[#111827]/85 leading-relaxed">
                      {pillar.summary}
                    </p>

                    <ul className="pt-2 space-y-2 border-t border-neutral-200">
                      {pillar.focusAreas.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-start gap-2.5 text-sm text-[#111827]/80"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#1E6B38] shrink-0 mt-0.5" />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Research Project: Kwara Goldmines Thesis */}
      <section
        id="kwara-goldmines"
        className="bg-[#F5F7FA] py-14 sm:py-20 border-b border-neutral-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-[#0E2B48] text-white p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
                    {KWARA_GOLDMINES_RESEARCH.subtitle}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    {KWARA_GOLDMINES_RESEARCH.title}
                  </h2>
                  <div className="aspect-[4/3] rounded-md overflow-hidden border border-white/20">
                    <MediaImage
                      src={MEDIA_ASSETS.newsKwaraGovernance}
                      alt="Policy researchers and community stakeholders reviewing regional governance maps"
                      fallbackTitle="Kwara Goldmines Thesis"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <Link
                  to={`/news/${KWARA_GOLDMINES_RESEARCH.relatedArticleSlug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#CAA446] hover:text-white transition-colors"
                >
                  <span>Read Related Policy Insight Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 space-y-7">
                <div className="p-4 rounded-md bg-[#FDF8EC] border border-[#B58E31]/60 flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#856514] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#111827]/85 leading-relaxed">
                    <strong>Editable Research Slot:</strong> The Policy &amp; Research Directorate updates this section directly with verified field findings and approved downloadable briefs. No unverified findings are published.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#111827]">
                    Research Introduction
                  </h3>
                  <p className="text-sm sm:text-base text-[#111827]/80 leading-relaxed">
                    {KWARA_GOLDMINES_RESEARCH.introductionPlaceholder}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#111827]">
                    Verified Research Findings
                  </h3>
                  <p className="text-sm sm:text-base text-[#111827]/80 leading-relaxed">
                    {KWARA_GOLDMINES_RESEARCH.findingsPlaceholder}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {KWARA_GOLDMINES_RESEARCH.methodologyAreas.map((area) => (
                      <li
                        key={area}
                        className="text-xs sm:text-sm text-[#111827]/80 bg-[#F5F7FA] border border-neutral-200 rounded p-3"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-2 border-t border-neutral-200">
                  <h3 className="font-display font-bold text-lg text-[#111827]">
                    Downloadable Documents &amp; Publications
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {KWARA_GOLDMINES_RESEARCH.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="border border-neutral-200 rounded-md p-4 bg-[#F5F7FA] flex flex-col justify-between gap-3"
                      >
                        <div className="flex items-start gap-2.5">
                          <FileText className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-[#111827]">
                              {doc.title}
                            </p>
                            <p className="text-xs text-neutral-600 mt-1">
                              {doc.description}
                            </p>
                          </div>
                        </div>

                        {doc.downloadUrl ? (
                          <a
                            href={doc.downloadUrl}
                            download
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E2B48] hover:underline"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download {doc.format}</span>
                          </a>
                        ) : (
                          <span className="text-xs font-mono text-neutral-500">
                            {doc.format} · {doc.status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Programmes */}
      <section id="programmes" className="bg-white py-14 sm:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                Consistent Civic Execution
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] mt-2">
                Our Programmes
              </h2>
            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2B48] hover:text-[#1E6B38]"
            >
              <span>Go to Events Portal</span>
              <ArrowRight className="w-4 h-4 text-[#B58E31]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PROGRAMMES.map((programme) => (
              <article
                key={programme.id}
                className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#0E2B48] transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#F5F7FA] overflow-hidden">
                    <MediaImage
                      src={programme.image}
                      alt={programme.imageAlt}
                      fallbackTitle={programme.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-[#1E6B38]">
                      {programme.cadence}
                    </p>
                    <h3 className="font-display font-bold text-xl text-[#111827] mt-2">
                      {programme.title}
                    </h3>
                    <p className="text-sm text-[#111827]/75 mt-2.5 leading-relaxed">
                      {programme.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-neutral-100">
                  <Link
                    to={`/events?category=${encodeURIComponent(programme.category)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#856514] hover:text-[#0E2B48]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 text-[#B58E31]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
