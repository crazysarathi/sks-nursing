import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, ArrowUpRight } from 'lucide-react';
import { SITE_INFO } from '../../data/websiteContent';
import { FOOTER_COLUMNS } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-gold-500 via-royal-500 to-navy-800" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Institutional Identity Column */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-sm">
              <img
                src={SITE_INFO.logo}
                alt={SITE_INFO.name}
                width={196}
                height={70}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Established and governed by {SITE_INFO.trust}. Affiliated to The Tamil Nadu Dr. M.G.R.
              Medical University and recognized by the Indian Nursing Council (INC) &amp; Tamil Nadu
              Nurses and Midwives Council (TNNMC).
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-slate-300">{SITE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href={`tel:${SITE_INFO.phones.adminRaw}`} className="transition hover:text-white">
                    {SITE_INFO.phones.admin}
                  </a>
                  <span className="text-slate-600">/</span>
                  <a href={`tel:${SITE_INFO.phones.principalRaw}`} className="transition hover:text-white">
                    {SITE_INFO.phones.principal}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href={`mailto:${SITE_INFO.emails.general}`} className="transition hover:text-white">
                    {SITE_INFO.emails.general}
                  </a>
                  <span className="text-slate-600">|</span>
                  <a href={`mailto:${SITE_INFO.emails.admissions}`} className="transition hover:text-white">
                    {SITE_INFO.emails.admissions}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SKS College of Nursing on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-gold-400 hover:bg-gold-500/15 hover:text-gold-400"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SKS College of Nursing on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-gold-400 hover:bg-gold-500/15 hover:text-gold-400"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-gold-400">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-gold-400 opacity-0 transition group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_INFO.name}. Governed by {SITE_INFO.trust}. All Rights Reserved.</p>
          <p className="text-slate-500">Affiliated to The Tamil Nadu Dr. M.G.R. Medical University</p>
        </div>
      </div>
    </footer>
  );
}
