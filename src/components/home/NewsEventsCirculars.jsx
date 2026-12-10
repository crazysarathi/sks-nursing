import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Download } from 'lucide-react';
import { NEWS_EVENTS } from '../../data/events';
import { CIRCULARS } from '../../data/circulars';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import ResponsiveImage from '../common/ResponsiveImage';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

export default function NewsEventsCirculars() {
  const featuredEvents = NEWS_EVENTS.slice(0, 4);
  const latestCirculars = CIRCULARS.slice(0, 4);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: Selected News & Events (exact native 590x350 = 59/35 ratio) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader eyebrow="Selected Highlights" title="Latest News & Events" />
              <Link
                to="/events"
                className="group inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-royal-700 transition hover:bg-navy-900 hover:text-white"
              >
                <span>All {NEWS_EVENTS.length} Events</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {featuredEvents.map((ev, idx) => (
                <Reveal key={ev.slug} delay={(idx % 2) * 0.06}>
                  <Link to={`/events/${ev.slug}`} className="group block h-full">
                    <Card variant="elevated" className="flex h-full flex-col overflow-hidden">
                      <ResponsiveImage
                        src={ev.image}
                        alt={ev.title}
                        aspectRatio="59/35"
                        objectFit="cover"
                        objectPosition="center"
                        width={590}
                        height={350}
                        className="transition duration-500 group-hover:scale-105"
                      />
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="royal" className="text-[10px]">
                            {ev.category}
                          </Badge>
                          <span className="text-[11px] font-semibold text-ink-400">{ev.year}</span>
                        </div>
                        <h3 className="font-editorial mt-2.5 text-xl font-semibold leading-snug text-navy-900 transition-colors group-hover:text-royal-600">
                          {ev.title}
                        </h3>
                      </div>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Latest Official Circulars */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader eyebrow="Notice Board" title="Latest Circulars" />
              <Link
                to="/circulars"
                className="group inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-royal-700 transition hover:bg-navy-900 hover:text-white"
              >
                <span>All Circulars</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <Card variant="editorial" className="mt-8 divide-y divide-slate-200/80 overflow-hidden">
              {latestCirculars.map((c) => (
                <div
                  key={c.id}
                  className="flex items-start gap-4 p-4 transition-colors hover:bg-white"
                >
                  <div className="w-15 shrink-0 rounded-2xl bg-navy-900 py-2.5 text-center text-white shadow-xs">
                    <div className="font-editorial text-xl font-bold leading-none">{c.day}</div>
                    <div className="mt-0.5 text-[10px] font-semibold tracking-wider uppercase text-gold-400">
                      {c.month} {c.year}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-royal-600">
                      {c.category}
                    </span>
                    <h3 className="mt-0.5 text-sm font-semibold leading-snug text-navy-900">
                      {c.title}
                    </h3>
                    <div className="mt-2.5 flex items-center gap-4">
                      <a
                        href={c.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-royal-600 hover:text-navy-900"
                      >
                        <FileText className="h-3.5 w-3.5" /> View PDF
                      </a>
                      <a
                        href={c.pdfUrl}
                        download={c.fileName}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-navy-900"
                      >
                        <Download className="h-3.5 w-3.5" /> Download
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
