import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Images } from 'lucide-react';
import { GALLERY_ALBUMS } from '../../data/gallery';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import ResponsiveImage from '../common/ResponsiveImage';
import { Card } from '../ui/card';

export default function GalleryPreview() {
  const selectedAlbums = GALLERY_ALBUMS.slice(0, 6);
  const totalPhotos = GALLERY_ALBUMS.reduce((acc, a) => acc + a.count, 0);

  return (
    <section className="border-t border-slate-200/80 bg-ivory-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Campus Life"
            title="Selected Gallery Preview"
            description={`Explore highlights from ${GALLERY_ALBUMS.length} event albums and ${totalPhotos} original campus photographs.`}
          />
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white shadow-xs transition hover:bg-royal-600"
          >
            <Images className="h-4 w-4 text-gold-400" />
            <span>Open Full Gallery</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {selectedAlbums.map((album, idx) => (
            <Reveal key={album.id} delay={(idx % 3) * 0.05}>
              <Link to="/gallery" className="group block h-full">
                <Card variant="elevated" className="overflow-hidden">
                  <div className="relative">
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
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-navy-950/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      <Images className="h-3 w-3 text-gold-400" /> {album.count}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-editorial truncate text-lg font-semibold text-navy-900 transition-colors group-hover:text-royal-600">
                      {album.title}
                    </h3>
                  </div>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

