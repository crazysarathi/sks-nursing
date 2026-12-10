import React from 'react';
import { CheckCircle2, ShieldCheck, ArrowRight, GraduationCap, Stethoscope, Users } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BSC_NURSING, ACADEMIC_DEPARTMENTS } from '../data/courses';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import { PrimaryButton, SecondaryButton } from '../components/common/Buttons';
import Reveal from '../components/common/Reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function Academics({ onOpenAdmission }) {
  useDocumentMeta({
    title: 'Academics & B.Sc. Nursing',
    description:
      'Four-year B.Sc. Nursing degree programme and six specialized nursing departments at SKS College of Nursing, Salem — affiliated to The Tamil Nadu Dr. M.G.R. Medical University.',
  });

  return (
    <>
      <PageHero
        eyebrow="Academic Programmes"
        title="B.Sc. Nursing & Specialized Departments"
        description="INC & TNC recognized undergraduate nursing curriculum combining evidence-based classroom study, simulation laboratories, and supervised hospital practice."
        breadcrumbs={[{ label: 'Academics' }]}
        backgroundImage="/assets/hero/carousel-3.png"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Undergraduate Degree"
                title="Four-Year B.Sc. Nursing Programme"
                description={BSC_NURSING.summary}
              />

              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {[
                  {
                    icon: GraduationCap,
                    title: 'Theory & E-Learning',
                    desc: 'INC-framed curriculum combining classroom pedagogy, e-learning, seminars, and CNE.',
                  },
                  {
                    icon: Stethoscope,
                    title: 'Clinical Exposure',
                    desc: 'Supervised training across wards, ICUs, OTs, and specialty units at 225+ bed SKS Hospital.',
                  },
                  {
                    icon: Users,
                    title: 'Community Health',
                    desc: 'Household surveys, adopted-village health camps, school health, and national programmes.',
                  },
                ].map((item) => (
                  <Card key={item.title} variant="editorial" className="p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-sm font-bold uppercase tracking-wider text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card variant="elevated" className="p-7 sm:p-8">
                <h3 className="font-editorial text-2xl font-semibold text-navy-900">
                  Programme Specifications
                </h3>
                <dl className="mt-5 divide-y divide-slate-200/80 text-sm">
                  <div className="flex justify-between py-3">
                    <dt className="text-ink-500">Degree</dt>
                    <dd className="font-semibold text-navy-900">{BSC_NURSING.title}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-ink-500">Duration</dt>
                    <dd className="font-semibold text-navy-900">{BSC_NURSING.duration}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-ink-500">Annual Intake</dt>
                    <dd className="font-semibold text-navy-900">{BSC_NURSING.intake}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-ink-500">Affiliating University</dt>
                    <dd className="mt-1 font-semibold text-navy-900">{BSC_NURSING.affiliation}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-ink-500">Recognitions</dt>
                    <dd className="mt-1.5 space-y-1.5">
                      {BSC_NURSING.recognitions.map((r) => (
                        <div key={r} className="flex items-center gap-2 font-medium text-navy-900">
                          <ShieldCheck className="h-4 w-4 shrink-0 text-royal-600" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <PrimaryButton type="button" variant="navy" size="lg" onClick={onOpenAdmission} className="w-full">
                    <span>Admission Enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </PrimaryButton>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Six Academic Departments */}
      <section className="border-t border-slate-200/80 bg-ivory-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Academic Departments"
            title="Six Specialized Nursing Departments"
            description="Every department integrates evidence-based nursing theory, laboratory simulation, clinical bedside mentorship, and community outreach."
          />

          <div className="mt-12 space-y-6">
            {ACADEMIC_DEPARTMENTS.map((dept, index) => (
              <Reveal key={dept.id}>
                <Card variant="elevated" className="grid gap-6 p-7 sm:p-9 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <Badge variant="gold">Department 0{index + 1}</Badge>
                    <h3 className="font-editorial mt-3 text-2xl font-semibold text-navy-900 sm:text-3xl">
                      {dept.name}
                    </h3>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed text-ink-600 sm:text-[0.95rem] lg:col-span-8">
                    {dept.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {dept.highlights && (
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        {dept.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-ink-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>

          <Card variant="default" className="mt-12 flex flex-wrap items-center justify-between gap-4 p-7">
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-navy-900">
                Meet Our Teaching Faculty &amp; Explore Campus Facilities
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                Learn more about our Principal, experienced nursing educators, laboratories, and parent hospital.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <SecondaryButton to="/faculty" size="pill">
                Faculty Directory
              </SecondaryButton>
              <PrimaryButton to="/facilities" variant="navy" size="pill">
                Campus Facilities
              </PrimaryButton>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
