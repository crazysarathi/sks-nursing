import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../../data/websiteContent';
import { PrimaryButton, SecondaryButton } from '../common/Buttons';
import { Badge } from '../ui/badge';

export default function AdmissionCTA({ onOpenAdmission }) {
  return (
    <section className="bg-surface-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700 p-8 text-white shadow-[var(--shadow-dialog)] sm:p-12 lg:p-14">
          <div className="bg-architectural-grid absolute inset-0 opacity-35" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <Badge variant="goldDark">Begin Your Nursing Career</Badge>
              <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Admissions for B.Sc. Nursing (4-Year Degree)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                Higher Secondary (+2) with Physics, Chemistry, and Biology (45% aggregate). Speak
                directly with our Admissions Office or submit an online enquiry.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-slate-100">
                <a
                  href={`tel:${SITE_INFO.phones.adminRaw}`}
                  className="inline-flex items-center gap-2 transition hover:text-gold-400"
                >
                  <Phone className="h-4 w-4 text-gold-400" /> {SITE_INFO.phones.admin}
                </a>
                <a
                  href={`tel:${SITE_INFO.phones.principalRaw}`}
                  className="inline-flex items-center gap-2 transition hover:text-gold-400"
                >
                  <Phone className="h-4 w-4 text-gold-400" /> {SITE_INFO.phones.principal}
                </a>
                <a
                  href={`mailto:${SITE_INFO.emails.admissions}`}
                  className="inline-flex items-center gap-2 transition hover:text-gold-400"
                >
                  <Mail className="h-4 w-4 text-gold-400" /> {SITE_INFO.emails.admissions}
                </a>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <PrimaryButton type="button" variant="gold" size="pill" onClick={onOpenAdmission} className="group">
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </PrimaryButton>
              <SecondaryButton to="/admissions" dark size="pill">
                Eligibility &amp; Details
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
