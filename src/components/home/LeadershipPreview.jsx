import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MANAGEMENT } from '../../data/leadership';
import { HOME_OVERVIEW } from '../../data/homepage';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import ResponsiveImage from '../common/ResponsiveImage';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

export default function LeadershipPreview() {
  const { leadershipPreview } = HOME_OVERVIEW;

  return (
    <section className="border-y border-slate-200/80 bg-ivory-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow={leadershipPreview.eyebrow}
            title={leadershipPreview.title}
          />
          <Link
            to="/about#leadership"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-royal-700 shadow-xs transition hover:bg-navy-900 hover:text-white"
          >
            <span>Full Leadership Profiles</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Portraits constrained to crisp native 1:1 (250x250) square sizing — no upscaling or face crop */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {MANAGEMENT.map((leader, idx) => (
            <Reveal key={leader.name} delay={idx * 0.1}>
              <Card
                variant="elevated"
                className="flex h-full flex-col items-center gap-6 p-6 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="w-36 shrink-0 sm:w-44">
                  <ResponsiveImage
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    aspectRatio="1/1"
                    objectFit="cover"
                    objectPosition="top"
                    width={250}
                    height={250}
                    containerClassName="rounded-2xl shadow-xs"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <Badge variant="gold">{leader.role}</Badge>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-navy-900">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-semibold text-royal-600">{leader.credentials}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
                    {leadershipPreview.summaries[leader.name]}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
