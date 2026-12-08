import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenCheck,
  Compass,
  Users,
  FileText,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { ActivitySummary, WHAT_WE_DO_SUMMARY } from '../data/content';

const ACTIVITY_ICONS: Record<
  ActivitySummary['iconName'],
  React.ComponentType<{ className?: string }>
> = {
  BookOpenCheck,
  Compass,
  Users,
  FileText,
  Sparkles,
};

export const PillarCards: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
              What We Do
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111827] mt-2">
              Five Pillars of Citizen Action
            </h2>
            <p className="text-base text-[#111827]/75 mt-3 leading-relaxed">
              We translate civic conviction into structured national work across communities, institutions, and emerging leaders.
            </p>
          </div>

          <Link
            to="/pillars"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2B48] hover:text-[#1E6B38] whitespace-nowrap shrink-0"
          >
            <span>Explore All Six Pillars</span>
            <ArrowRight className="w-4 h-4 text-[#B58E31]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHAT_WE_DO_SUMMARY.map((item, index) => {
            const Icon = ACTIVITY_ICONS[item.iconName];
            const isWide = index === 0;
            return (
              <article
                key={item.id}
                className={`bg-[#F5F7FA] border border-neutral-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between hover:border-[#B58E31] transition-colors duration-150 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="w-11 h-11 rounded-md flex items-center justify-center mb-5 bg-white text-[#1E6B38] border border-neutral-200">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3
                    className={`font-display font-bold text-xl ${
                      isWide ? 'text-black' : 'text-[#111827]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base mt-2.5 leading-relaxed text-[#111827]/80 ${
                      isWide ? 'max-w-xl' : ''
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#B58E31]/25">
                  <Link
                    to={`/pillars#${item.pillarAnchor}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#856514] hover:text-[#0E2B48] border-b border-[#B58E31] pb-0.5 transition-colors"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-4 h-4 text-[#B58E31]" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
