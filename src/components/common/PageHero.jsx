import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { Badge } from '../ui/badge';

export default function PageHero({
  title,
  eyebrow,
  description,
  breadcrumbs = [],
  backgroundImage = '/assets/hero/carousel-1.png',
}) {
  const contentRef = useRef(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-22 scale-105"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden="true"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/95 to-navy-900/78"
        aria-hidden="true"
      />
      <div className="bg-architectural-grid absolute inset-0 opacity-50" aria-hidden="true" />

      <div ref={contentRef} className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="hero-stagger mb-6">
          <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-xs">
            <li>
              <Link to="/" className="transition-colors hover:text-gold-400">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold-500/80" />
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors hover:text-gold-400">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-400" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <div className="hero-stagger mb-4">
            <Badge variant="goldDark">{eyebrow}</Badge>
          </div>
        )}

        <h1 className="hero-stagger font-editorial max-w-4xl text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        )}
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-gold-500 via-royal-500 to-navy-800" />
    </section>
  );
}
