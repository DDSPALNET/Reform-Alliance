import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import { HeroSlideBanner } from '../components/HeroSlideBanner';
import { HeroSection } from '../components/HeroSection';
import { StatisticsSection } from '../components/StatisticsSection';
import { CoreValues } from '../components/CoreValues';
import { PillarCards } from '../components/PillarCards';
import { WhyJoinSection, MembershipCTA } from '../components/MembershipCTA';
import { NewsCards } from '../components/NewsCards';
import { BlogHomeSection } from '../components/BlogHomeSection';
import { Newsletter } from '../components/Newsletter';
import { MEDIA_ASSETS } from '../data/content';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="The Reform Alliance — Reform Begins With Us"
        description="A Nigerian civic and leadership movement dedicated to empowering communities, promoting accountability, and inspiring positive change. Together, we reform. Together, we rise."
      />

      {/* A. Top Featured Slide Banner */}
      <HeroSlideBanner />

      {/* B. Hero Section */}
      <HeroSection />

      {/* C. National Reach / Impact Statistics */}
      <StatisticsSection />

      {/* D. About Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                Who We Are
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#111827] leading-tight">
                WE ARE NOT A GOSSIP GROUP. WE ARE NOT A SOCIAL CLUB. WE ARE A MOVEMENT FOR REFORM.
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-[#111827]/80 leading-relaxed">
                <p className="font-semibold text-[#1E6B38]">
                  We believe reform begins with character. With commitment. With action.
                </p>
                <p>
                  The Reform Alliance exists to build a culture of responsible citizenship, ethical leadership, accountability, and collective action.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors"
                >
                  <span>READ OUR STORY</span>
                  <ArrowRight className="w-4 h-4 text-[#CAA446]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-lg overflow-hidden border border-neutral-200 bg-[#F5F7FA] aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
                <MediaImage
                  src={MEDIA_ASSETS.aboutDialogue}
                  alt="Nigerian community leaders and citizens engaged in a civic townhall dialogue"
                  fallbackTitle="Civic Dialogue & Community Engagement"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Our Six Core Values */}
      <CoreValues />

      {/* F. What We Do */}
      <PillarCards />

      {/* G. Why Join The Reform Alliance? */}
      <WhyJoinSection />

      {/* H. Editorial Quote Section */}
      <section className="bg-[#F5F7FA] py-16 sm:py-20 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="border-y border-[#B58E31]/40 py-10 sm:py-12 space-y-4">
            <blockquote className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111827] leading-snug">
              &ldquo;We don&apos;t want spectators. We want builders.&rdquo;
            </blockquote>
            <p className="text-sm font-semibold tracking-wider uppercase text-[#0E2B48]">
              — The Reform Alliance Secretariat
            </p>
          </div>
        </div>
      </section>

      {/* I. Latest News */}
      <NewsCards />

      {/* I2. From Our Blog */}
      <BlogHomeSection />

      {/* J. Final Homepage CTA */}
      <MembershipCTA />

      {/* K. Newsletter */}
      <Newsletter />
    </>
  );
};
