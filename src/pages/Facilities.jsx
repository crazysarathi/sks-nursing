import React, { useState } from 'react';
import { CheckCircle2, Building, Home, ShieldAlert, Milestone, ChevronDown, ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FACILITIES_DATA } from '../data/websiteContent';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { SecondaryButton } from '../components/common/Buttons';

export default function Facilities() {
  const [showAllRules, setShowAllRules] = useState(false);

  useDocumentMeta({
    title: 'Facilities & College Hostel',
    description:
      'Campus infrastructure, classrooms, laboratories, library, auditorium, separate boys & girls hostels, hostel rules, and future milestones at SKS College of Nursing, Salem.',
  });

  const visibleRules = showAllRules
    ? FACILITIES_DATA.hostelRules
    : FACILITIES_DATA.hostelRules.slice(0, 8);

  return (
    <>
      <PageHero
        eyebrow="Campus & Infrastructure"
        title="Campus Facilities & College Hostel"
        description="Explore our classrooms, laboratories, library, auditorium, separate boys and girls hostels, sports courts, and planned institutional milestones."
        breadcrumbs={[{ label: 'Facilities' }]}
        backgroundImage="/assets/infrastructure/upcoming-infrastructure.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Self-Contained Campus"
                title="Built for Focused Nursing Education"
                description={FACILITIES_DATA.intro}
              />
              <ul className="mt-6 space-y-3 text-sm text-ink-700">
                {FACILITIES_DATA.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <SecondaryButton to="/upcoming-infrastructure" size="pill">
                  <span>View Upcoming Infrastructure</span>
                  <ArrowRight className="h-4 w-4" />
                </SecondaryButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <Card variant="editorial" className="p-7 sm:p-9">
                <Badge variant="royal">
                  <Building className="h-3.5 w-3.5" />
                  <span>Physical Facilities</span>
                </Badge>
                <h3 className="font-editorial mt-3 text-3xl font-semibold text-navy-900">
                  Dedicated Academic &amp; Student Spaces
                </h3>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {FACILITIES_DATA.physicalFacilities.map((fac) => (
                    <div
                      key={fac}
                      className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-navy-900 shadow-2xs transition hover:border-royal-500/50 hover:shadow-xs"
                    >
                      {fac}
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="hostel" className="border-y border-slate-200/80 bg-ivory-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Badge variant="gold">
                <Home className="h-3.5 w-3.5" />
                <span>Residential Life</span>
              </Badge>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
                College Hostel
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-600 sm:text-base">
                {FACILITIES_DATA.hostelIntro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <Card variant="elevated" className="p-7 sm:p-9">
                <Badge variant="royal">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Discipline &amp; Safety</span>
                </Badge>
                <h3 className="font-editorial mt-3 text-2xl font-semibold text-navy-900">
                  Hostel Rules &amp; Regulations
                </h3>
                <ol className="mt-5 space-y-3 text-sm leading-relaxed text-ink-600">
                  {visibleRules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs font-bold text-gold-600">
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
                <Button
                  type="button"
                  variant="outline"
                  size="pill"
                  onClick={() => setShowAllRules((v) => !v)}
                  className="mt-6"
                >
                  <span>
                    {showAllRules
                      ? 'Show Fewer Rules'
                      : `Read All ${FACILITIES_DATA.hostelRules.length} Hostel Rules`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${showAllRules ? 'rotate-180' : ''}`}
                  />
                </Button>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="goldDark">
            <Milestone className="h-3.5 w-3.5" />
            <span>Institutional Vision Ahead</span>
          </Badge>
          <h2 className="font-editorial mt-3 text-3xl font-semibold">Planned Milestones</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES_DATA.futureMilestones.map((m) => (
              <div
                key={m}
                className="rounded-2xl border border-white/15 bg-white/6 px-5 py-4 text-sm font-semibold text-slate-100 backdrop-blur-xs transition hover:border-gold-400/50 hover:bg-white/10"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
