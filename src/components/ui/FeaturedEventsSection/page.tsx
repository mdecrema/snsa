'use client';

import Link from 'next/link';
import type { Event } from '@/app/generated/prisma';

interface Props {
  events: Event[];
  labels: {
    title: string;
    subtitle?: string;
    viewAll?: string;
    readMore?: string;
    noEvents?: string;
  };
}

export default function FeaturedEventsSection({ events, labels }: Props) {
  const featuredEvents = events?.filter((event) => event.isFeatured) || [];

  return (
    <section className="w-full py-30 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div className="space-y-0.5">
            <h2 className="text-2xl md:text-3xl font-bold text-accent font-cormorant leading-tight">
              {labels.title}
            </h2>
            <p className="text-sm text-gray-500 font-inter">
              {labels.subtitle}
            </p>
          </div>

          <Link
            href="/events"
            className="self-start sm:self-auto text-xs tracking-widest bg-accent border border-transparent text-white hover:bg-lightgrey hover:border-accent hover:text-accent transition-colors px-5 py-2.5 font-montserrat"
          >
            {labels.viewAll}
          </Link>
        </div>

        {/* 3-Column Events Grid */}
        {featuredEvents.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 p-8 text-center">
            <p className="text-xs text-gray-400 italic font-serif">
              {labels.noEvents}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-lightaccent border border-gray-200 p-6 sm:p-8 flex flex-col justify-between min-h-[240px] shadow-sm hover:border-accent transition-colors duration-200"
              >
                <div className="space-y-4">
                  <span className="inline-block bg-lightgrey border border-gray-200 text-[11px] font-sans font-semibold tracking-wider px-2.5 py-1 uppercase">
                    {event.dateRange}
                  </span>

                  <h3 className="text-base font-serif text-[#1A1A1A] leading-snug line-clamp-3">
                    {event.title}
                  </h3>
                </div>

                <div className="pt-4">
                  <Link
                    href={event.linkHref || `/events`}
                    className="inline-block text-xs font-semibold tracking-wider uppercase text-accent hover:text-accent transition-colors border-b border-transparent hover:border-accent pb-0.5 font-montserrat"
                  >
                    {labels.readMore}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}