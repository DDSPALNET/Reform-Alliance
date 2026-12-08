import React from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { EventRecord } from '../data/content';
import { MediaImage } from './BrandMark';

interface EventCardsProps {
  events: EventRecord[];
  onSelectEvent: (event: EventRecord) => void;
}

export const EventCards: React.FC<EventCardsProps> = ({
  events,
  onSelectEvent,
}) => {
  if (events.length === 0) {
    return (
      <div className="bg-[#F5F7FA] border border-neutral-200 rounded-lg p-10 text-center">
        <p className="font-display font-bold text-lg text-[#111827]">
          No events match this filter yet.
        </p>
        <p className="text-sm text-neutral-600 mt-1.5">
          Select another programme category or check back when the Secretariat publishes new dates.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {events.map((event) => (
        <article
          key={event.id}
          className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#0E2B48] transition-colors duration-150"
        >
          <div>
            <div className="aspect-[4/3] bg-[#F5F7FA] overflow-hidden">
              <MediaImage
                src={event.image}
                alt={event.imageAlt}
                fallbackTitle={event.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                <span className="text-[#1E6B38] font-semibold">
                  {event.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {event.status === 'upcoming' ? 'Upcoming Programme' : 'Past / Archive'}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-[#111827] mt-2.5 leading-snug">
                {event.title}
              </h3>

              <p className="text-sm text-[#111827]/75 mt-2.5 leading-relaxed">
                {event.description}
              </p>

              <dl className="mt-4 pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-600">
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-[#B58E31] shrink-0 mt-0.5" />
                  <dd className="font-medium text-[#111827]">{event.dateDisplay}</dd>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#1E6B38] shrink-0 mt-0.5" />
                  <dd>{event.venueOrPlatform}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="px-6 pb-6 pt-2">
            <button
              type="button"
              onClick={() => onSelectEvent(event)}
              className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#0E2B48] bg-[#F5F7FA] border border-neutral-200 rounded-md hover:bg-[#0E2B48] hover:text-white hover:border-[#0E2B48] transition-colors"
            >
              <span>
                {event.status === 'upcoming'
                  ? 'View Details & Registration'
                  : 'View Event Report'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};
