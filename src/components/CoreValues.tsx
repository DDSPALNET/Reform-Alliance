import React from 'react';
import {
  Handshake,
  ShieldCheck,
  Scale,
  Clock,
  MessageSquareHeart,
  HeartHandshake,
} from 'lucide-react';
import { CORE_VALUES, CoreValueItem } from '../data/content';

const ICON_MAP: Record<CoreValueItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Handshake,
  ShieldCheck,
  Scale,
  Clock,
  MessageSquareHeart,
  HeartHandshake,
};

export const CoreValues: React.FC = () => {
  return (
    <section
      id="core-values"
      className="bg-[#F5F7FA] py-16 sm:py-20 border-y border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
            Our Ethical Foundation
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111827] mt-2">
            Our Six Core Values
          </h2>
          <p className="text-base text-[#111827]/75 mt-3 leading-relaxed">
            Every chapter, directorate, and member of The Reform Alliance is anchored on six non-negotiable standards of conduct.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_VALUES.map((value) => {
            const Icon = ICON_MAP[value.iconName];
            return (
              <article
                key={value.id}
                className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-7 hover:border-[#0E2B48] transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-md bg-[#ECF4EF] text-[#1E6B38] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#856514] tabular-nums">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#111827] tracking-tight">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#111827]/80 mt-2 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
