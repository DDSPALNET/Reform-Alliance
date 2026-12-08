import React from 'react';
import { SEOHead } from '../components/BrandMark';
import { DonationSection } from '../components/DonationSection';

export const DonatePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Donate / Support Us — The Reform Alliance"
        description="Support The Reform Alliance's civic education, leadership development, community service, and policy research across Nigeria."
      />

      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Invest In Civic Renewal
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight uppercase">
              SUPPORT THE MOVEMENT. INVEST IN REFORM.
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Your support helps advance civic education, leadership development, community service, research, and programmes that promote responsible citizenship and national development.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DonationSection />
        </div>
      </section>
    </>
  );
};
