import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Images } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NEWS_EVENTS, EVENT_CATEGORIES } from '../data/events';
import { GALLERY_ALBUMS } from '../data/gallery';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import ResponsiveImage from '../components/common/ResponsiveImage';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

export default function Events() {
  useDocumentMeta({
    title: 'News & Events',
    description:
      'Seminars, health awareness programmes, ceremonies, sports days, toppers, and student activities at SKS College of Nursing, Salem.',
  });

  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(9);

  const albumMap = Object.fromEntries(GALLERY_ALBUMS.map((a) => [a.id, a]));
  const filtered =
    category === 'All'
      ? NEWS_EVENTS
      : NEWS_EVENTS.filter((e) => e.category === category);
  const shown = filtered.slice(0, visibleCount);

  return (
    <>
      <PageHero
        eyebrow="Campus Chronicles"
        title="News & Events"
        description="Academic seminars, community health camps, student ceremonies, Rotaract initiatives, sports achievements, and institutional milestones."
        breadcrumbs={[{ label: 'News & Events' }]}
        backgroundImage="/assets/hero/carousel-4.png"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-6">
            {EVENT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setVisibleCount(9);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-ivory-50 text-ink-700 hover:border-royal-500 hover:bg-royal-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((ev, idx) => {
              const album = ev.galleryAlbumId ? albumMap[ev.galleryAlbumId] : null;
              return (
                <Reveal key={ev.slug} delay={(idx % 3) * 0.05}>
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
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="royal" className="text-[10px]">
                            {ev.category}
                          </Badge>
                          <span className="text-xs font-semibold text-ink-400">{ev.year}</span>
                        </div>
                        <h2 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-navy-900 transition-colors group-hover:text-royal-600">
                          {ev.title}
                        </h2>
                        <div className="mt-auto flex items-center justify-between pt-5 text-xs font-semibold text-navy-900">
                          <span className="inline-flex items-center gap-1.5 group-hover:text-royal-600">
                            View Event Details
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                          {album && (
                            <span className="inline-flex items-center gap-1 text-ink-400">
                              <Images className="h-3.5 w-3.5" /> {album.count} Photos
                            </span>
                          )}
                        </div>
                      </div>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {visibleCount < filtered.length && (
            <div className="mt-12 text-center">
              <Button
                type="button"
                variant="outline"
                size="pill"
                onClick={() => setVisibleCount((c) => c + 9)}
              >
                Load More Events ({filtered.length - visibleCount} remaining)
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
