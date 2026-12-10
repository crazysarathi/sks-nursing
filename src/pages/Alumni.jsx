import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Images, UserPlus } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ALUMNI_DATA } from '../data/websiteContent';
import { ALUMNI_GALLERY_PHOTOS } from '../data/gallery';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import { PrimaryButton, SecondaryButton } from '../components/common/Buttons';
import Reveal from '../components/common/Reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function Alumni() {
  useDocumentMeta({
    title: 'SKS Alumni Association',
    description:
      'SKS College of Nursing Alumni Association — mission, objectives, alumni registration, and alumni event gallery.',
  });

  return (
    <>
      <PageHero
        eyebrow="Alumni Network"
        title="SKS College of Nursing Alumni"
        description="A lifelong community connecting SKS nursing graduates across healthcare institutions in India and worldwide."
        breadcrumbs={[{ label: 'Alumni' }]}
        backgroundImage="/assets/gallery/Farewell-and-Thanksgiving.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <SectionHeader eyebrow="Welcome" title="Welcome to the World of SKS CON Alumni" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-600">
                {ALUMNI_DATA.welcome.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <Card variant="editorial" className="mt-8 border-l-4 border-l-gold-500 p-6">
                <Badge variant="gold">Alumni Mission</Badge>
                <p className="font-editorial mt-3 text-2xl font-semibold text-navy-900">
                  {ALUMNI_DATA.mission}
                </p>
              </Card>

              <p className="mt-6 text-sm leading-relaxed text-ink-600">
                {ALUMNI_DATA.closing}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <PrimaryButton to="/alumni/register" variant="navy" size="pill">
                  <UserPlus className="h-4 w-4" />
                  <span>Register as Alumni</span>
                </PrimaryButton>
                <SecondaryButton to="/alumni/gallery" size="pill">
                  <Images className="h-4 w-4" />
                  <span>View Alumni Gallery</span>
                </SecondaryButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <Card variant="elevated" className="p-7 sm:p-8">
                <Badge variant="royal">Association Goals</Badge>
                <h3 className="font-editorial mt-2.5 text-2xl font-semibold text-navy-900">
                  Objectives of SKS CON Alumni
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-ink-700">
                  {ALUMNI_DATA.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>

          {ALUMNI_GALLERY_PHOTOS.length > 0 && (
            <div className="mt-20 border-t border-slate-200/80 pt-16">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeader eyebrow="Memories" title="Alumni Gallery Highlights" />
                <Link
                  to="/alumni/gallery"
                  className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-royal-700 transition hover:bg-navy-900 hover:text-white"
                >
                  <span>View All {ALUMNI_GALLERY_PHOTOS.length} Photos</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {ALUMNI_GALLERY_PHOTOS.slice(0, 4).map((p) => (
                  <Link
                    key={p.src}
                    to="/alumni/gallery"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-surface-100 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className="aspect-video w-full object-cover object-center transition duration-300 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
