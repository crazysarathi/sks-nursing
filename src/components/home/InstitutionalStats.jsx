import React from 'react';
import { INSTITUTIONAL_STATS } from '../../data/websiteContent';
import { useGsapCounter } from '../../hooks/useGsapCounter';
import { Card } from '../ui/card';

function StatItem({ stat }) {
  const { ref, display } = useGsapCounter(stat.value);

  return (
    <Card
      ref={ref}
      variant="elevated"
      className="p-6 sm:p-7"
    >
      <div className="font-editorial text-4xl font-bold text-navy-900 sm:text-5xl">
        {display}
      </div>
      <div className="mt-2 text-xs font-bold tracking-[0.14em] uppercase text-royal-600">
        {stat.label}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{stat.detail}</p>
    </Card>
  );
}

export default function InstitutionalStats() {
  return (
    <section aria-label="Institutional Statistics" className="relative z-10 -mt-8 pb-6 sm:-mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {INSTITUTIONAL_STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
