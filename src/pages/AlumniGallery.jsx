import React, { useState } from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ALUMNI_GALLERY_PHOTOS } from '../data/gallery';
import PageHero from '../components/common/PageHero';
import GalleryLightbox from '../components/common/GalleryLightbox';

export default function AlumniGallery() {
  useDocumentMeta({
    title: 'Alumni Gallery',
    description: 'Farewell & Thanksgiving and Alumni event photographs from SKS College of Nursing, Salem.',
  });

  const [lightboxIdx, setLightboxIdx] = useState(null);

  return (
    <>
      <PageHero
        eyebrow="Alumni Memories"
        title="Alumni Gallery"
        description="Cherished moments from Farewell, Thanksgiving, and SKS College of Nursing Alumni gatherings."
        breadcrumbs={[
          { label: 'Alumni', to: '/alumni' },
          { label: 'Alumni Gallery' },
        ]}
        backgroundImage="/assets/gallery/Farewell-and-Thanksgiving.jpg"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
            {ALUMNI_GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-surface-100 shadow-xs transition hover:shadow-lg cursor-pointer"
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
      </section>

      <GalleryLightbox
        images={ALUMNI_GALLERY_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
