import React, { useState } from 'react';
import { FileText, Download, Search } from 'lucide-react';
import { toast } from 'sonner';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { CIRCULARS } from '../data/circulars';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { PrimaryButton, SecondaryButton } from '../components/common/Buttons';

const CATEGORIES = ['All', 'Admissions', 'Academic', 'Events & Conferences', 'Holiday Notice'];

export default function Circulars() {
  useDocumentMeta({
    title: 'Circulars & Notifications',
    description:
      'Official academic, admission, conference, and holiday circulars issued by SKS College of Nursing, Salem with downloadable PDF notices.',
  });

  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = CIRCULARS.filter((c) => {
    const matchCat = category === 'All' || c.category === category;
    const matchQuery =
      !query.trim() ||
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.dateLabel.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <>
      <PageHero
        eyebrow="Official Notices"
        title="Circulars & Notifications"
        description="Access official circulars, academic schedules, seminar notices, and holiday announcements issued by SKS College of Nursing."
        breadcrumbs={[{ label: 'Circulars' }]}
        backgroundImage="/assets/hero/carousel-1.png"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-ivory-50 text-ink-700 hover:border-royal-500 hover:bg-royal-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-68">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search circulars..."
                aria-label="Search circulars"
                className="h-11 pl-10"
              />
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {filtered.length === 0 ? (
              <Card variant="editorial" className="p-10 text-center text-sm text-ink-500">
                No circulars match your current filter.
              </Card>
            ) : (
              filtered.map((c, idx) => (
                <Reveal key={c.id} delay={idx * 0.03}>
                  <Card
                    variant="elevated"
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="flex items-start gap-5">
                      <div className="w-16 shrink-0 rounded-2xl bg-navy-900 py-3 text-center text-white shadow-xs">
                        <div className="font-editorial text-2xl font-bold leading-none">{c.day}</div>
                        <div className="mt-1 text-[10px] font-semibold tracking-wider uppercase text-gold-400">
                          {c.month} {c.year}
                        </div>
                      </div>
                      <div>
                        <Badge variant="royal" className="text-[10px]">
                          {c.category}
                        </Badge>
                        <h2 className="font-editorial mt-2 text-xl font-semibold text-navy-900 sm:text-2xl">
                          {c.title}
                        </h2>
                        <p className="mt-1 text-xs text-ink-400">Published: {c.dateLabel}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      <PrimaryButton
                        href={c.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="sm"
                        variant="navy"
                      >
                        <FileText className="h-3.5 w-3.5" /> View PDF
                      </PrimaryButton>
                      <SecondaryButton
                        href={c.pdfUrl}
                        download={c.fileName}
                        size="sm"
                        onClick={() => toast.success(`Downloading ${c.fileName}`)}
                      >
                        <Download className="h-3.5 w-3.5" /> Download
                      </SecondaryButton>
                    </div>
                  </Card>
                </Reveal>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
