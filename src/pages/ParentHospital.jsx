import React from 'react';
import { CheckCircle2, Building2, HeartPulse, Award } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PARENT_HOSPITAL } from '../data/websiteContent';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';
import ResponsiveImage from '../components/common/ResponsiveImage';
import { Card } from '../components/ui/card';

export default function ParentHospital() {
  useDocumentMeta({
    title: 'Parent Hospital — SKS Hospital',
    description:
      "SKS Hospital, Salem's oldest multi-speciality hospital (Est. 1987, 225+ beds), serves as the parent clinical training hospital for SKS College of Nursing.",
  });

  return (
    <>
      <PageHero
        eyebrow="Clinical Training Hub"
        title="Parent Hospital — SKS Hospital"
        description="Salem’s oldest multi-speciality hospital since 1987, providing primary, secondary, and tertiary super-speciality clinical training for our nursing students."
        breadcrumbs={[{ label: 'Parent Hospital' }]}
        backgroundImage={PARENT_HOSPITAL.campusPhoto}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <Card variant="elevated" className="overflow-hidden p-5 sm:p-6">
                {/* Official SKS Hospital Emblem rendered cleanly at native 450x80 with object-contain */}
                <div className="flex items-center justify-center rounded-2xl border border-slate-100 bg-white px-6 py-6">
                  <ResponsiveImage
                    src={PARENT_HOSPITAL.logoImage}
                    alt="SKS Hospital & Post Graduate Medical Institute Logo"
                    aspectRatio="auto"
                    objectFit="contain"
                    width={450}
                    height={80}
                    containerClassName="w-full max-w-[400px] bg-transparent"
                  />
                </div>
                <div className="mt-4">
                  <ResponsiveImage
                    src={PARENT_HOSPITAL.campusPhoto}
                    alt="Clinical Training at SKS College of Nursing & SKS Hospital"
                    aspectRatio="12/5"
                    objectFit="cover"
                    objectPosition="center"
                    width={1200}
                    height={500}
                    containerClassName="rounded-2xl"
                  />
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionHeader eyebrow="Established 1987" title="SKS Hospital, Salem" />
              <p className="mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
                {PARENT_HOSPITAL.description}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { val: '1987', label: 'Founded', accent: false },
                  { val: '85', label: 'Initial Beds', accent: false },
                  { val: '225+', label: 'Current Beds', accent: true },
                ].map((s) => (
                  <Card key={s.label} variant="editorial" className="p-4 text-center">
                    <div className={`font-editorial text-3xl font-bold ${s.accent ? 'text-royal-600' : 'text-navy-900'}`}>
                      {s.val}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                      {s.label}
                    </div>
                  </Card>
                ))}
              </div>

              <ul className="mt-6 space-y-3 text-sm text-ink-700">
                {PARENT_HOSPITAL.pioneeringHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Building2,
                title: 'Institutional Relationship',
                desc: 'V.S Educational Trust was founded by the promoters of SKS Hospital, ensuring seamless coordination between classroom instruction and live hospital postings.',
              },
              {
                icon: HeartPulse,
                title: 'Multi-Speciality Exposure',
                desc: 'Students gain supervised practical exposure across medical-surgical wards, outpatient departments, critical care units, ICUs, operation theatre, and diagnostic areas.',
              },
              {
                icon: Award,
                title: 'Pioneering Regional Legacy',
                desc: 'Credited with the region’s first Renal Transplant and Cardiac Surgery as well as pioneering Endo-Urology and Laparoscopic Surgery in India.',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <Card variant="elevated" className="h-full p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal-50 text-royal-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
