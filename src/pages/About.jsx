import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ABOUT_CONTENT, INSTITUTIONAL_TIMELINE } from '../data/websiteContent';
import { FOUNDER, MANAGEMENT, EXECUTIVE_LEADERSHIP } from '../data/leadership';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';
import ResponsiveImage from '../components/common/ResponsiveImage';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function About() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'History, V.S Educational Trust, Vision, Mission, Quality Policy, Management Leadership, and Affiliations of SKS College of Nursing, Salem.',
  });

  return (
    <>
      <PageHero
        eyebrow="Our Institution"
        title="About SKS College of Nursing"
        description="Governed by V.S Educational Trust, Salem — carrying forward a 33+ year heritage of clinical excellence and compassionate nursing education."
        breadcrumbs={[{ label: 'About Us' }]}
        backgroundImage="/assets/hero/carousel-2.png"
      />

      {/* Institutional Overview & Timeline */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <SectionHeader eyebrow="Overview & Heritage" title="From SKS School of Nursing (1993) to SKS College of Nursing" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-600">
                {ABOUT_CONTENT.overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <Card variant="editorial" className="mt-10 border-l-4 border-l-gold-500 p-6 sm:p-7">
                <Badge variant="gold">Quality Policy</Badge>
                <p className="font-editorial mt-3 text-xl leading-relaxed text-navy-900">
                  “{ABOUT_CONTENT.qualityPolicy}”
                </p>
              </Card>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <Card variant="editorial" className="p-7 sm:p-8">
                <h3 className="font-editorial text-2xl font-semibold text-navy-900">
                  Institutional Milestones
                </h3>
                <ol className="mt-6 space-y-6 border-l-2 border-royal-600/25 pl-6">
                  {INSTITUTIONAL_TIMELINE.map((item) => (
                    <li key={item.year} className="relative">
                      <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold-500 bg-white shadow-xs" />
                      <Badge variant="royal" className="text-[10px]">
                        {item.year}
                      </Badge>
                      <h4 className="mt-1.5 text-base font-bold text-navy-900">{item.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-ink-500">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200/80 bg-ivory-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Card variant="navy" className="h-full p-8 sm:p-10">
                <Badge variant="goldDark">Institutional Vision</Badge>
                <h2 className="font-editorial mt-3 text-3xl font-semibold text-white">
                  Vision of SKS College of Nursing
                </h2>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200">
                  {ABOUT_CONTENT.vision.map((v, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionHeader eyebrow="Our Purpose" title="Five Pillars of Our Mission" />
              <div className="mt-8 space-y-4">
                {ABOUT_CONTENT.mission.map((m, i) => (
                  <Card key={m.title} variant="default" className="grid gap-2 p-5 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-4">
                      <span className="font-mono text-xs font-bold text-gold-600">0{i + 1}</span>
                      <h3 className="mt-1 text-base font-bold text-navy-900">{m.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-600 sm:col-span-8">
                      {m.description}
                    </p>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership & Management */}
      <section id="leadership" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Management & Governance"
            title="Leadership of SKS College of Nursing"
            description="Dedicated institutional governance committed to academic discipline, ethical healthcare values, and student empowerment."
          />

          <Reveal className="mt-12">
            <Card variant="editorial" className="flex flex-col items-center gap-8 p-6 sm:p-10 md:flex-row md:items-start">
              <div className="w-56 shrink-0 sm:w-64">
                <ResponsiveImage
                  src={FOUNDER.image}
                  alt={`${FOUNDER.name} (${FOUNDER.years})`}
                  aspectRatio="366/500"
                  objectFit="cover"
                  objectPosition="top"
                  width={366}
                  height={500}
                  containerClassName="rounded-2xl shadow-sm"
                />
              </div>
              <div className="flex-1">
                <Badge variant="gold">
                  {FOUNDER.role} · {FOUNDER.years}
                </Badge>
                <h3 className="font-editorial mt-2.5 text-3xl font-semibold text-navy-900">
                  {FOUNDER.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink-600">{FOUNDER.bio}</p>
              </div>
            </Card>
          </Reveal>

          <div className="mt-10 space-y-8">
            {MANAGEMENT.map((leader, idx) => (
              <Reveal key={leader.name} delay={idx * 0.08}>
                <Card variant="elevated" className="flex flex-col items-center gap-8 p-6 sm:p-10 md:flex-row md:items-start">
                  <div className={`w-48 shrink-0 sm:w-56 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                    <ResponsiveImage
                      src={leader.image}
                      alt={`${leader.name} — ${leader.role}`}
                      aspectRatio="1/1"
                      objectFit="cover"
                      objectPosition="top"
                      width={250}
                      height={250}
                      containerClassName="rounded-2xl shadow-sm"
                    />
                  </div>
                  <div className={`flex-1 ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                    <Badge variant="gold">{leader.role}</Badge>
                    <h3 className="font-editorial mt-2.5 text-3xl font-semibold text-navy-900">
                      {leader.name}
                    </h3>
                    <p className="text-sm font-semibold text-royal-600">{leader.credentials}</p>
                    <p className="mt-4 text-base leading-relaxed text-ink-600">{leader.bio}</p>
                    {leader.goals && (
                      <div className="mt-6 border-t border-slate-100 pt-5">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-navy-900">
                          Key Institutional Goals
                        </h4>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {leader.goals.map((g) => (
                            <li key={g} className="flex items-start gap-2 text-sm text-ink-600">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                              <span>{g}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {EXECUTIVE_LEADERSHIP.map((exec) => (
              <Reveal key={exec.role}>
                <Card variant="editorial" className="h-full p-7 sm:p-8">
                  <Badge variant="gold">Executive Office</Badge>
                  <h3 className="font-editorial mt-2.5 text-2xl font-semibold text-navy-900">
                    {exec.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{exec.bio}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliations & Accreditations */}
      <section id="affiliations" className="border-t border-slate-200/80 bg-ivory-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Recognition & Standards"
                title="Affiliations & Accreditations"
                description="SKS College of Nursing operates in full compliance with university, national, and state nursing regulatory frameworks."
              />
              <div className="mt-8 space-y-4">
                {ABOUT_CONTENT.affiliations.bodies.map((b) => (
                  <Card key={b.name} variant="default" className="flex items-start gap-4 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-900">{b.name}</h3>
                      <p className="mt-1 text-sm text-ink-500">{b.detail}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <Card variant="elevated" className="overflow-hidden bg-white p-5">
                <ResponsiveImage
                  src={ABOUT_CONTENT.affiliations.image}
                  alt="Affiliations and Accreditations — Dr. M.G.R. Medical University, INC, TNNMC"
                  aspectRatio="auto"
                  objectFit="contain"
                  width={1120}
                  height={351}
                  containerClassName="rounded-2xl bg-white"
                />
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
