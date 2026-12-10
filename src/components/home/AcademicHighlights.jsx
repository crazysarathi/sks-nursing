import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_OVERVIEW } from '../../data/homepage';
import SectionHeader from '../common/SectionHeader';
import { PrimaryButton } from '../common/Buttons';
import Reveal from '../common/Reveal';

export default function AcademicHighlights() {
  const { academics } = HOME_OVERVIEW;

  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white lg:py-24">
      <div className="bg-architectural-grid absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end justify-between gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeader
              dark
              eyebrow={academics.eyebrow}
              title={academics.title}
              description={academics.summary}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <PrimaryButton to="/academics" variant="gold" size="pill" className="group">
              <span>Explore Academics &amp; Curriculum</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </PrimaryButton>
          </div>
        </div>

        {/* Concise 6-Department Overview Grid (full details live exclusively on /academics) */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {academics.departmentSummaries.map((dept, index) => (
            <Reveal key={dept.id} delay={(index % 3) * 0.05}>
              <Link
                to="/academics"
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400/50 hover:bg-white/10"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-gold-400">
                    0{index + 1}
                  </span>
                  <h3 className="font-editorial mt-1.5 text-xl font-semibold text-white">
                    {dept.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {dept.tagline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-gold-400 opacity-85 transition group-hover:opacity-100">
                  Department Details <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
