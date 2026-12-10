import React from 'react';
import { CheckCircle2, Phone, Mail, Briefcase, HeartHandshake, FileText } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ADMISSIONS_DATA, SITE_INFO } from '../data/websiteContent';
import { CIRCULARS } from '../data/circulars';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import AdmissionForm from '../components/admissions/AdmissionForm';
import Reveal from '../components/common/Reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { PrimaryButton } from '../components/common/Buttons';

export default function Admissions() {
  useDocumentMeta({
    title: 'Admissions — B.Sc. Nursing',
    description:
      'Admissions information, eligibility criteria (+2 PCB with 45% aggregate), placement opportunities, and admission enquiry form for B.Sc. Nursing at SKS College of Nursing, Salem.',
  });

  const admissionCircular = CIRCULARS[0];

  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="B.Sc. Nursing Admissions"
        description="Four-year undergraduate nursing degree focused on theoretical mastery, live clinical exposure at SKS Hospital, and community health practice."
        breadcrumbs={[{ label: 'Admissions' }]}
        backgroundImage="/assets/hero/carousel-1.png"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="4-Year Degree Programme"
                title="Programme Overview & Admission Criteria"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-600">
                {ADMISSIONS_DATA.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-10 space-y-6">
                <Reveal>
                  <Card variant="editorial" className="p-6 sm:p-7">
                    <h3 className="font-editorial text-2xl font-semibold text-navy-900">
                      Educational Qualifications
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-ink-700">
                      {ADMISSIONS_DATA.qualifications.map((q) => (
                        <li key={q} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 border-t border-slate-200/80 pt-4 text-sm text-ink-700">
                      <span className="font-bold text-navy-900">Eligibility Criteria: </span>
                      {ADMISSIONS_DATA.eligibility}
                    </div>
                  </Card>
                </Reveal>

                <Reveal className="grid gap-6 sm:grid-cols-2">
                  <Card variant="elevated" className="p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                      <HeartHandshake className="h-5 w-5" />
                    </div>
                    <h3 className="font-editorial mt-3 text-xl font-semibold text-navy-900">
                      Basic Human Qualities
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {ADMISSIONS_DATA.humanQualities}
                    </p>
                  </Card>

                  <Card variant="elevated" className="p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <h3 className="font-editorial mt-3 text-xl font-semibold text-navy-900">
                      Placement Opportunities
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-ink-600">
                      {ADMISSIONS_DATA.placementOpportunities.map((op) => (
                        <li key={op} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                          <span>{op}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>

                {admissionCircular && (
                  <Card variant="default" className="flex flex-wrap items-center justify-between gap-4 border-royal-500/25 bg-royal-50/70 p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-royal-600 shadow-xs">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-royal-600">
                          Official Circular · {admissionCircular.dateLabel}
                        </div>
                        <div className="text-sm font-semibold text-navy-900">
                          {admissionCircular.title}
                        </div>
                      </div>
                    </div>
                    <PrimaryButton
                      href={admissionCircular.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      variant="navy"
                    >
                      View Notice PDF
                    </PrimaryButton>
                  </Card>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-6">
                <Card variant="elevated" className="overflow-hidden">
                  <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 px-6 py-5 text-white">
                    <Badge variant="goldDark">Online Enquiry</Badge>
                    <h2 className="font-editorial mt-2 text-2xl font-semibold">
                      Admission Enquiry Form
                    </h2>
                  </div>
                  <div className="p-6">
                    <AdmissionForm compact />
                  </div>
                </Card>

                <Card variant="editorial" className="p-6">
                  <h3 className="font-editorial text-xl font-semibold text-navy-900">
                    Admissions Office Contact
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">
                    {ADMISSIONS_DATA.contactNote}
                  </p>
                  <div className="mt-4 space-y-2.5 text-sm font-semibold text-navy-900">
                    <a
                      href={`tel:${SITE_INFO.phones.adminRaw}`}
                      className="flex items-center gap-2.5 hover:text-royal-600"
                    >
                      <Phone className="h-4 w-4 text-gold-600" /> {SITE_INFO.phones.admin}
                    </a>
                    <a
                      href={`tel:${SITE_INFO.phones.principalRaw}`}
                      className="flex items-center gap-2.5 hover:text-royal-600"
                    >
                      <Phone className="h-4 w-4 text-gold-600" /> {SITE_INFO.phones.principal}
                    </a>
                    <a
                      href={`mailto:${SITE_INFO.emails.admissions}`}
                      className="flex items-center gap-2.5 hover:text-royal-600"
                    >
                      <Mail className="h-4 w-4 text-gold-600" /> {SITE_INFO.emails.admissions}
                    </a>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
