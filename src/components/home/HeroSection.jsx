import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, GraduationCap, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { HERO_SLIDES } from '../../data/homepage';
import { PrimaryButton, SecondaryButton } from '../common/Buttons';
import { Badge } from '../ui/badge';
import ResponsiveImage from '../common/ResponsiveImage';
import HeroAmbientCanvas from '../three/HeroAmbientCanvas';

export default function HeroSection({ onOpenAdmission }) {
  const [current, setCurrent] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
      gsap.fromTo(
        '.hero-frame',
        { opacity: 0, y: 28, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-22 transition-all duration-1000"
        style={{ backgroundImage: `url(${slide.src})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/65"
        aria-hidden="true"
      />
      <div className="bg-architectural-grid absolute inset-0 opacity-35" aria-hidden="true" />
      <HeroAmbientCanvas />

      <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <div className="hero-item mb-5">
            <Badge variant="goldDark" className="px-4 py-1.5">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>V.S Educational Trust · Est. 1993</span>
            </Badge>
          </div>

          <h1 className="hero-item font-editorial text-4xl font-semibold leading-[1.06] text-white sm:text-5xl lg:text-[3.65rem]">
            Excellence in Nursing Education &amp; Compassionate Clinical Care.
          </h1>

          <p className="hero-item mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            SKS College of Nursing, Salem prepares clinically skilled, ethically grounded B.Sc.
            Nursing graduates backed by 33+ years of nursing education heritage and our 225+ bed
            multi-speciality parent hospital.
          </p>

          <div className="hero-item mt-8 flex flex-wrap items-center gap-4">
            <PrimaryButton type="button" variant="gold" size="pill" onClick={onOpenAdmission} className="group">
              <span>Admission Enquiry</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </PrimaryButton>
            <SecondaryButton to="/academics" dark size="pill">
              Explore B.Sc. Nursing
            </SecondaryButton>
          </div>

          <div className="hero-item mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-slate-300">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              Affiliated to The Tamil Nadu Dr. M.G.R. Medical University
            </span>
            <span className="hidden text-white/25 sm:inline">•</span>
            <span>Recognized by INC &amp; TNNMC</span>
          </div>
        </div>

        {/* Right Panoramic Showcase matching native 1200x500 (12:5) banner proportions */}
        <div className="hero-frame mt-10 lg:col-span-6 lg:mt-0">
          <div className="relative rounded-[24px] border border-white/18 bg-navy-900/70 p-2.5 shadow-[var(--shadow-dialog)] backdrop-blur-md">
            <ResponsiveImage
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              aspectRatio="12/5"
              objectFit="cover"
              objectPosition="center"
              width={1200}
              height={500}
              loading="eager"
              fetchPriority="high"
              containerClassName="rounded-[18px] bg-navy-950"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-2.5 pt-3.5 pb-1">
              <p className="text-xs font-medium text-slate-200">{slide.caption}</p>
              <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === current}
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === current ? 'w-7 bg-gold-400' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
