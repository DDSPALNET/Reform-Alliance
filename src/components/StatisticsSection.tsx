import React from 'react';
import { HOME_STATISTICS, StatItem } from '../data/content';

interface StatisticsSectionProps {
  stats?: StatItem[];
}

export const StatisticsSection: React.FC<StatisticsSectionProps> = ({
  stats = HOME_STATISTICS,
}) => {
  return (
    <section
      aria-label="National Reach and Movement Figures"
      className="bg-[#F5F7FA] border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0E2B48] tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <h2 className="font-display font-bold text-base sm:text-lg text-[#111827] mt-2">
                  {stat.label}
                </h2>
                <p className="text-sm text-[#111827]/75 mt-1.5 leading-relaxed">
                  {stat.context}
                </p>
              </div>

              {stat.requiresVerification && stat.verificationNote && (
                <p className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500">
                  Verification notice: {stat.verificationNote}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
