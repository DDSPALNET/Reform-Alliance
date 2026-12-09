import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/content';
import { MediaImage } from './BrandMark';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-[#0E2B48] text-white overflow-hidden border-b border-[#091D33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#CAA446]">
              Together, we reform. Together, we rise.
            </p>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight text-white">
              REFORM BEGINS WITH US.
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              The Reform Alliance is a civic and leadership movement dedicated to empowering communities, promoting accountability, and inspiring positive change through unity, leadership, and active citizens&apos; engagement.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/join"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors whitespace-nowrap"
              >
                <span>JOIN THE MOVEMENT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white border border-white/35 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                LEARN ABOUT US
              </Link>

              <Link
                to="/donate"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#CAA446] border border-[#B58E31]/70 rounded-md hover:bg-[#B58E31]/15 transition-colors whitespace-nowrap"
              >
                DONATE / SUPPORT US
              </Link>
            </div>
          </div>

          {/* Right Documentary Visual Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-lg overflow-hidden border border-white/15 bg-[#091D33] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <MediaImage
                src={MEDIA_ASSETS.heroCivicLeaders}
                alt="Diverse young Nigerian civic leaders and community builders collaborating around a table"
                fallbackTitle="The Reform Alliance — Nigerian Civic Leadership"
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wider uppercase text-[#CAA446]">
                  Civic Leadership &amp; National Development
                </p>
                <p className="text-sm sm:text-base font-medium text-white mt-1 max-w-md">
                  Building a culture of responsible citizenship, discipline, and verified public accountability across Nigeria.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
