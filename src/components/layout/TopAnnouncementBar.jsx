import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, FileText } from 'lucide-react';
import { SITE_INFO } from '../../data/websiteContent';
import { TOP_UTILITY_LINKS } from '../../data/navigation';
import { CIRCULARS } from '../../data/circulars';

export default function TopAnnouncementBar() {
  const latestCircular = CIRCULARS[0];

  return (
    <div className="border-b border-white/10 bg-navy-950 text-xs text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
        {/* Latest Official Notice */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex shrink-0 items-center gap-1 bg-gold-500/20 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-gold-400">
            <FileText className="h-3 w-3" /> Notice
          </span>
          <Link
            to="/circulars"
            className="truncate font-medium text-slate-200 transition hover:text-gold-400"
          >
            {latestCircular.title} ({latestCircular.dateLabel})
          </Link>
        </div>

        {/* Utility Links & Contact */}
        <div className="hidden items-center gap-5 md:flex">
          <div className="flex items-center gap-4 border-r border-white/15 pr-5">
            <a
              href={`tel:${SITE_INFO.phones.adminRaw}`}
              className="inline-flex items-center gap-1.5 transition hover:text-gold-400"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              <span>{SITE_INFO.phones.admin}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.emails.general}`}
              className="inline-flex items-center gap-1.5 transition hover:text-gold-400"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" />
              <span>{SITE_INFO.emails.general}</span>
            </a>
          </div>
          <nav aria-label="Utility navigation" className="flex items-center gap-4">
            {TOP_UTILITY_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-medium text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}

