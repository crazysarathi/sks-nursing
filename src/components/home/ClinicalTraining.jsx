import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { HOME_OVERVIEW } from '../../data/homepage';
import { PARENT_HOSPITAL } from '../../data/websiteContent';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import ResponsiveImage from '../common/ResponsiveImage';
import { Card } from '../ui/card';
import { SecondaryButton } from '../common/Buttons';

export default function ClinicalTraining() {
  const { hospitalPreview, campusPreview } = HOME_OVERVIEW;

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Parent Hospital Overview */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Card variant="elevated" className="overflow-hidden p-5 sm:p-6">
              {/* Official SKS Hospital Emblem rendered natively with object-contain (450x80) */}
              <div className="flex items-center justify-center rounded-2xl border border-slate-100 bg-white px-6 py-5">
                <ResponsiveImage
                  src={PARENT_HOSPITAL.logoImage}
                  alt="SKS Hospital & Post Graduate Medical Institute Logo"
                  aspectRatio="auto"
                  objectFit="contain"
                  width={450}
                  height={80}
                  containerClassName="w-full max-w-[360px] bg-transparent"
                />
              </div>
              <div className="mt-4">
                <ResponsiveImage
                  src={PARENT_HOSPITAL.campusPhoto}
                  alt="Clinical Training Environment at SKS College of Nursing"
                  aspectRatio="12/5"
                  objectFit="cover"
                  objectPosition="center"
                  width={1200}
                  height={500}
                  containerClassName="rounded-2xl"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-ivory-50 p-3.5 text-center">
                  <div className="font-editorial text-2xl font-bold text-navy-900">
                    {PARENT_HOSPITAL.established}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    Established
                  </div>
                </div>
                <div className="rounded-xl bg-royal-50 p-3.5 text-center">
                  <div className="font-editorial text-2xl font-bold text-royal-600">
                    {PARENT_HOSPITAL.currentBeds}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    Multi-Speciality
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-4">
            <SectionHeader
              eyebrow={hospitalPreview.eyebrow}
              title={hospitalPreview.title}
              description={hospitalPreview.summary}
            />
            <ul className="mt-6 space-y-2.5 text-sm text-ink-700">
              {hospitalPreview.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <SecondaryButton to="/parent-hospital" size="pill">
                <span>Explore Parent Hospital</span>
                <ArrowRight className="h-4 w-4" />
              </SecondaryButton>
            </div>
          </Reveal>
        </div>

        <div className="editorial-rule my-20" />

        {/* Part 2: Campus & Upcoming Infrastructure Overview */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow={campusPreview.eyebrow}
              title={campusPreview.title}
              description={campusPreview.summary}
            />
            <ul className="mt-6 space-y-2.5 text-sm text-ink-700">
              {campusPreview.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <SecondaryButton to="/facilities" size="pill">
                <span>Campus &amp; Hostel</span>
                <ArrowRight className="h-4 w-4" />
              </SecondaryButton>
              <Link
                to="/upcoming-infrastructure"
                className="inline-flex items-center gap-2 rounded-full bg-royal-50 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-royal-700 transition hover:bg-navy-900 hover:text-white"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Watch Video</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <Link
              to="/upcoming-infrastructure"
              className="group relative block overflow-hidden rounded-[24px] border border-slate-200 bg-navy-950 shadow-[var(--shadow-elevated)]"
            >
              <ResponsiveImage
                src="/assets/infrastructure/upcoming-infrastructure.jpg"
                alt="Upcoming Infrastructure at SKS College of Nursing"
                aspectRatio="16/9"
                objectFit="cover"
                objectPosition="center"
                width={1536}
                height={823}
                className="transition duration-500 group-hover:scale-[1.03] group-hover:opacity-90"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold-400">
                    Future Ready Campus
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
                    Our Upcoming Infrastructure
                  </h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-lg transition group-hover:scale-110">
                  <Play className="h-5 w-5 fill-current" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
