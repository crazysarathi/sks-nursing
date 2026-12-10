import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_OVERVIEW } from '../../data/homepage';
import { FOUNDER } from '../../data/leadership';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import ResponsiveImage from '../common/ResponsiveImage';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

export default function CollegeIntroduction() {
  const { intro } = HOME_OVERVIEW;

  return (
    <section className="bg-ivory-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Concise Institutional Overview */}
          <Reveal className="lg:col-span-7">
            <SectionHeader
              eyebrow={intro.eyebrow}
              title={intro.title}
              description={intro.summary}
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {intro.highlights.map((item) => (
                <Card key={item.label} variant="default" className="p-4">
                  <div className="text-[11px] font-bold tracking-wider uppercase text-gold-600">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-navy-900">{item.value}</div>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-semibold tracking-wider uppercase text-white shadow-xs transition hover:bg-royal-600"
              >
                <span>Explore History, Vision &amp; Mission</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Right Compact Founder Tribute (native 366x500 portrait ratio, no upscaling blur) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <Card variant="elevated" className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-start sm:p-7">
              <div className="w-40 shrink-0 sm:w-44">
                <ResponsiveImage
                  src={FOUNDER.image}
                  alt={`${FOUNDER.name} (${FOUNDER.years})`}
                  aspectRatio="366/500"
                  objectFit="cover"
                  objectPosition="top"
                  width={366}
                  height={500}
                  containerClassName="rounded-2xl shadow-xs"
                />
              </div>
              <div className="text-center sm:text-left">
                <Badge variant="gold">Our Founder</Badge>
                <h3 className="font-editorial mt-2.5 text-2xl font-semibold text-navy-900">
                  {FOUNDER.name}
                </h3>
                <p className="text-xs font-semibold tracking-widest uppercase text-royal-600">
                  {FOUNDER.years}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {intro.founderSummary}
                </p>
                <Link
                  to="/about#leadership"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-royal-600 hover:text-navy-900"
                >
                  Read Founder&apos;s Legacy <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
