import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEOHead } from '../components/BrandMark';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="bg-[#F5F7FA] py-20 sm:py-28">
      <SEOHead
        title="Page Not Found — The Reform Alliance"
        description="The page you requested could not be found on The Reform Alliance website."
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="font-mono text-sm font-semibold text-[#856514]">404</p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#111827]">
          Page Not Found
        </h1>
        <p className="text-base text-neutral-600 leading-relaxed">
          The page you are looking for does not exist or may have been moved. Return to our homepage or explore our core movement pages below.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#0E2B48] text-white rounded-md hover:bg-[#091D33] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/join"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
          >
            Join Us
          </Link>
        </div>
      </div>
    </section>
  );
};
