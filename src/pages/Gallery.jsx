import React, { useState } from 'react';
import { Images, ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GALLERY_ALBUMS, GALLERY_CATEGORIES } from '../data/gallery';
import PageHero from '../components/common/PageHero';
import GalleryLightbox from '../components/common/GalleryLightbox';
import Reveal from '../components/common/Reveal';
import ResponsiveImage from '../components/common/ResponsiveImage';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function Gallery() {
  useDocumentMeta({
    title: 'Photo Gallery',
    description:
      'Original campus, clinical, academic, sports, and cultural event photographs from SKS College of Nursing, Salem.',
  });

  const [category, setCategory] = useState('All');
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredAlbums =
    category === 'All'
      ? GALLERY_ALBUMS
      : GALLERY_ALBUMS.filter((a) => a.category === category);

  const totalPhotos = GALLERY_ALBUMS.reduce((acc, a) => acc + a.count, 0);

  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        title="Campus & Event Gallery"
        description={`${GALLERY_ALBUMS.length} original event albums featuring ${totalPhotos} photographs from SKS College of Nursing academic seminars, clinical camps, cultural celebrations, and sports achievements.`}
        breadcrumbs={[{ label: 'Gallery' }]}
        backgroundImage="/assets/hero/carousel-3.png"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {selectedAlbum ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedAlbum(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-royal-700 transition hover:bg-navy-900 hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" /> All Albums
                  </button>
                  <h2 className="font-editorial mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
                    {selectedAlbum.title}
                  </h2>
                  <div className="mt-2">
                    <Badge variant="gold">
                      {selectedAlbum.category} · {selectedAlbum.count} Photographs
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="mt-8 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
                {selectedAlbum.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-surface-100 shadow-xs transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-gold-500 cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-6">
                {GALLERY_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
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

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAlbums.map((album, idx) => (
                  <Reveal key={album.id} delay={(idx % 3) * 0.04}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAlbum(album);
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }}
                      className="group block h-full w-full text-left cursor-pointer"
                    >
                      <Card variant="elevated" className="flex h-full flex-col overflow-hidden">
                        <div className="relative w-full overflow-hidden">
                          <ResponsiveImage
                            src={album.cover}
                            alt={album.title}
                            aspectRatio="16/9"
                            objectFit="cover"
                            objectPosition="center"
                            width={1280}
                            height={720}
                            className="transition duration-500 group-hover:scale-105"
                          />
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                            <Images className="h-3.5 w-3.5 text-gold-400" />
                            {album.count} {album.count === 1 ? 'Photo' : 'Photos'}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <Badge variant="royal" className="w-fit text-[10px]">
                            {album.category}
                          </Badge>
                          <h2 className="font-editorial mt-2.5 text-xl font-semibold leading-snug text-navy-900 transition-colors group-hover:text-royal-600">
                            {album.title}
                          </h2>
                        </div>
                      </Card>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox
        images={selectedAlbum ? selectedAlbum.photos : []}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
