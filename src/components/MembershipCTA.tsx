import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { MEMBERSHIP_BENEFITS } from '../data/content';

export const WhyJoinSection: React.FC = () => {
  return (
    <section className="bg-[#0E2B48] text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Citizenship In Action
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Why Join The Reform Alliance?
            </h2>
            <p className="text-base text-white/85 leading-relaxed">
              Membership is a structured commitment to personal growth, ethical public engagement, and disciplined national service across Nigeria.
            </p>
            <div className="pt-2">
              <Link
                to="/join"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
              >
                <span>BECOME A MEMBER TODAY</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MEMBERSHIP_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="bg-[#091D33] border border-white/15 rounded-lg p-4 sm:p-5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#CAA446] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-white/95 leading-snug">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export const MembershipCTA: React.FC = () => {
  return (
    <section className="bg-[#0E2B48] text-white py-16 sm:py-20 border-t border-[#091D33]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
          Call To Builders
        </p>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
          READY TO SERVE, TO SACRIFICE, TO LEARN, TO LEAD, AND TO BUILD?
        </h2>
        <p className="text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
          Step forward with integrity and discipline. Join fellow Nigerians across all 36 states and the FCT working to strengthen communities and public accountability.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/join"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
          >
            <span>BECOME A MEMBER TODAY</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/donate"
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-white/35 rounded-md hover:bg-white/10 transition-colors"
          >
            DONATE / SUPPORT US
          </Link>
        </div>
      </div>
    </section>
  );
};
