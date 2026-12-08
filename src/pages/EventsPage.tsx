import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, X, Info, ExternalLink } from 'lucide-react';
import { SEOHead, MediaImage } from '../components/BrandMark';
import { EventCards } from '../components/EventCards';
import {
  EVENTS_LIST,
  EventCategory,
  EventRecord,
} from '../data/content';

const EVENT_CATEGORIES: Array<'All' | EventCategory> = [
  'All',
  'Civic Dialogue',
  'Leadership Bootcamp',
  'Voter Education',
  'Community Service',
  'Reform Youth Summit',
];

export const EventsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category');

  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'past'>(
    'all'
  );
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventCategory>(
    EVENT_CATEGORIES.includes(initialCat as EventCategory)
      ? (initialCat as EventCategory)
      : 'All'
  );
  const [selectedEvent, setSelectedEvent] = useState<EventRecord | null>(null);

  useEffect(() => {
    if (
      initialCat &&
      EVENT_CATEGORIES.includes(initialCat as EventCategory)
    ) {
      setCategoryFilter(initialCat as EventCategory);
    }
  }, [initialCat]);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedEvent]);

  const filteredEvents = useMemo(() => {
    return EVENTS_LIST.filter((evt) => {
      const matchesStatus =
        statusFilter === 'all' || evt.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'All' || evt.category === categoryFilter;
      return matchesStatus && matchesCategory;
    });
  }, [statusFilter, categoryFilter]);

  return (
    <>
      <SEOHead
        title="Events & Programmes — The Reform Alliance"
        description="Explore upcoming and past civic dialogues, leadership bootcamps, voter education drives, community service days, and the Reform Youth Summit."
      />

      {/* Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Calendar &amp; Archives
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Events &amp; Programmes
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Structured civic convenings, leadership cohorts, and local community service initiatives coordinated across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* Secretariat Notice */}
      <section className="bg-[#F5F7FA] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start gap-3 text-xs sm:text-sm text-[#111827]/85">
            <Info className="w-4 h-4 text-[#1E6B38] shrink-0 mt-0.5" />
            <p>
              <strong>Secretariat Verification Standard:</strong> Confirmed event dates, venues, and official registration links are published here by the Secretariat CMS as each programme is scheduled. No placeholder dates are invented.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Event Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-neutral-200">
            {/* Status Segmented Tabs */}
            <div className="inline-flex p-1 bg-[#F5F7FA] border border-neutral-200 rounded-md self-start">
              {(
                [
                  { id: 'all', label: 'All Events' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'past', label: 'Past & Reports' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`min-h-[38px] px-4 py-1.5 text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap ${
                    statusFilter === tab.id
                      ? 'bg-[#1E6B38] text-white'
                      : 'text-[#111827]/75 hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {EVENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryFilter(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    categoryFilter === category
                      ? 'bg-[#ECF4EF] border-[#1E6B38] text-[#1E6B38]'
                      : 'bg-white border-neutral-200 text-[#111827]/75 hover:border-[#0E2B48]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <EventCards
            events={filteredEvents}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
          />
        </div>
      </section>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
        >
          <div
            className="fixed inset-0 bg-[#111827]/65 backdrop-blur-xs"
            onClick={() => setSelectedEvent(null)}
          />
          <div className="relative w-full max-w-2xl bg-white rounded-lg border border-neutral-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="relative aspect-[16/9] bg-[#F5F7FA]">
              <MediaImage
                src={selectedEvent.image}
                alt={selectedEvent.imageAlt}
                fallbackTitle={selectedEvent.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event details"
                className="absolute top-3 right-3 w-10 h-10 rounded-md bg-white/95 text-[#111827] flex items-center justify-center shadow hover:bg-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                <span className="text-[#1E6B38] font-semibold">
                  {selectedEvent.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {selectedEvent.status === 'upcoming'
                    ? 'Upcoming Programme'
                    : 'Past Event Archive'}
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl text-[#111827]">
                {selectedEvent.title}
              </h2>

              <p className="text-sm sm:text-base text-[#111827]/80 leading-relaxed">
                {selectedEvent.description}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-md bg-[#F5F7FA] border border-neutral-200 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#B58E31] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-neutral-500 text-xs">Date &amp; Time</dt>
                    <dd className="font-semibold text-[#111827] mt-0.5">
                      {selectedEvent.dateDisplay}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1E6B38] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-neutral-500 text-xs">
                      Venue / Meeting Format
                    </dt>
                    <dd className="font-semibold text-[#111827] mt-0.5">
                      {selectedEvent.venueOrPlatform}
                    </dd>
                  </div>
                </div>
              </dl>

              {selectedEvent.reportSummary && (
                <div className="p-4 rounded-md bg-[#ECF4EF] border border-[#1E6B38]/25 space-y-1.5">
                  <h3 className="font-display font-bold text-sm text-[#1E6B38]">
                    Event Report Summary
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111827]/85 leading-relaxed">
                    {selectedEvent.reportSummary}
                  </p>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200">
                {selectedEvent.registrationUrl ? (
                  <a
                    href={selectedEvent.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
                  >
                    <span>Register for Event</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="text-xs text-neutral-600">
                    Registration link will appear once Secretariat confirms date.
                  </span>
                )}

                <Link
                  to="/join"
                  onClick={() => setSelectedEvent(null)}
                  className="text-sm font-semibold text-[#0E2B48] hover:underline"
                >
                  Join to Receive Member Alerts
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
