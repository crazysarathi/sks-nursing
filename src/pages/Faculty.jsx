import React from 'react';
import { GraduationCap } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FACULTY_MEMBERS } from '../data/leadership';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function Faculty() {
  useDocumentMeta({
    title: 'Faculty Directory',
    description:
      'Principal, Nursing Faculty, and Clinical Tutors at SKS College of Nursing, Salem.',
  });

  const principal = FACULTY_MEMBERS.find((m) => m.group === 'Leadership');
  const seniorFaculty = FACULTY_MEMBERS.filter((m) => m.group === 'Senior Faculty');
  const tutors = FACULTY_MEMBERS.filter((m) => m.group === 'Tutors');

  return (
    <>
      <PageHero
        eyebrow="Academic Mentors"
        title="Faculty Directory"
        description="Experienced nursing educators and clinical tutors dedicated to mentoring compassionate, academically strong, and clinically proficient graduates."
        breadcrumbs={[{ label: 'Academics', to: '/academics' }, { label: 'Faculty' }]}
        backgroundImage="/assets/hero/carousel-2.png"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {principal && (
            <Reveal>
              <Card variant="navy" className="p-8 sm:p-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <Badge variant="goldDark">Head of Institution</Badge>
                    <h2 className="font-editorial mt-2.5 text-3xl font-semibold sm:text-4xl">
                      {principal.name}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-slate-300">
                      {principal.qualification} · {principal.role}
                    </p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
                    <GraduationCap className="h-9 w-9" />
                  </div>
                </div>
              </Card>
            </Reveal>
          )}

          <div className="mt-16">
            <SectionHeader eyebrow="Teaching Faculty" title="Nursing Faculty" />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {seniorFaculty.map((member, idx) => (
                <Reveal key={member.name} delay={(idx % 3) * 0.05}>
                  <Card variant="elevated" className="h-full p-6">
                    <Badge variant="royal">{member.role}</Badge>
                    <h3 className="font-editorial mt-2.5 text-2xl font-semibold text-navy-900">
                      {member.name}
                    </h3>
                    {member.qualification && (
                      <p className="mt-1.5 text-sm font-medium text-ink-600">
                        {member.qualification}
                      </p>
                    )}
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <SectionHeader eyebrow="Clinical & Academic Guidance" title="Tutors" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tutors.map((tutor, idx) => (
                <Reveal key={tutor.name} delay={(idx % 4) * 0.04}>
                  <Card variant="editorial" className="p-5">
                    <Badge variant="gold">{tutor.role}</Badge>
                    <h3 className="font-editorial mt-2 text-xl font-semibold text-navy-900">
                      {tutor.name}
                    </h3>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
