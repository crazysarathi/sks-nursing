import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Images } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NEWS_EVENTS } from '../data/events';
import { GALLERY_ALBUMS } from '../data/gallery';
import PageHero from '../components/common/PageHero';
import GalleryLightbox from '../components/common/GalleryLightbox';
import ResponsiveImage from '../components/common/ResponsiveImage';
import { Card } from '../components/ui/card';
import { PrimaryButton } from '../components/common/Buttons';

export default function EventDetail() {
  const { slug } = useParams();
  const event = NEWS_EVENTS.find((e) => e.slug === slug);
  const album = event?.galleryAlbumId
    ? GALLERY_ALBUMS.find((a) => a.id === event.galleryAlbumId)
    : null;

  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentMeta({
    title: event ? event.title : 'Event Not Found',
    description: event
      ? `${event.title} (${event.year}) — SKS College of Nursing, Salem.`
      : 'Event details at SKS College of Nursing.',
  });

  if (!event) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-editorial text-4xl font-semibold text-navy-900">Event Not Found</h1>
        <p className="mt-3 text-ink-500">The requested event could not be located.</p>
        <div className="mt-6">
          <PrimaryButton to="/events" size="pill">
            <ArrowLeft className="h-4 w-4" /> Back to News &amp; Events
          </PrimaryButton>
        </div>
      </section>
    );
  }

  const lightboxImages = album
    ? album.photos
    : [{ src: event.image, alt: event.title }];

  const related = NEWS_EVENTS.filter((e) => e.slug !== event.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={event.category}
        title={event.title}
        breadcrumbs={[
          { label: 'News & Events', to: '/events' },
          { label: event.title },
        ]}
        backgroundImage={event.image}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-full bg-royal-50 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-royal-700 transition hover:bg-navy-900 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to All News &amp; Events
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Card variant="default" className="overflow-hidden p-3">
                <ResponsiveImage
                  src={event.image}
                  alt={event.title}
                  aspectRatio="59/35"
                  objectFit="contain"
                  width={590}
                  height={350}
                  loading="eager"
                  containerClassName="rounded-2xl bg-surface-50"
                />
              </Card>

              {album && album.photos.length > 0 && (
                <div className="mt-12">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4">
                    <h2 className="font-editorial text-3xl font-semibold text-navy-900">
                      Event Photographs ({album.photos.length})
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500">
                      <Images className="h-4 w-4 text-gold-600" /> Click any photo to enlarge
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {album.photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-surface-100 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-gold-500 cursor-pointer"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="aspect-video w-full object-cover object-center transition duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <Card variant="editorial" className="p-6">
                <h3 className="font-editorial text-xl font-semibold text-navy-900">
                  Event Information
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center gap-2.5 text-ink-700">
                    <Calendar className="h-4 w-4 text-gold-600" />
                    <span>
                      <strong>Session / Year:</strong> {event.year}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink-700">
                    <Tag className="h-4 w-4 text-gold-600" />
                    <span>
                      <strong>Category:</strong> {event.category}
                    </span>
                  </div>
                </dl>
              </Card>

              <Card variant="default" className="p-6">
                <h3 className="font-editorial text-xl font-semibold text-navy-900">
                  More Campus Events
                </h3>
                <ul className="mt-4 divide-y divide-slate-100">
                  {related.map((rel) => (
                    <li key={rel.slug} className="py-3">
                      <Link
                        to={`/events/${rel.slug}`}
                        className="block text-sm font-semibold text-navy-900 transition hover:text-royal-600"
                      >
                        {rel.title}
                      </Link>
                      <span className="text-xs text-ink-400">
                        {rel.category} · {rel.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      <GalleryLightbox
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
