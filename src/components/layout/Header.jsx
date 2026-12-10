import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../../data/websiteContent';
import { PrimaryButton } from '../common/Buttons';
import Navigation from './Navigation';
import MobileNavigation from './MobileNavigation';
import { cn } from '../../lib/utils';

export default function Header({ onOpenAdmission }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-all duration-300',
        scrolled
          ? 'border-slate-200/80 bg-white/92 shadow-[var(--shadow-card)] backdrop-blur-lg py-2.5'
          : 'border-slate-200/60 bg-white/98 py-3.5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
          aria-label="SKS College of Nursing Home"
        >
          <img
            src={SITE_INFO.logo}
            alt={SITE_INFO.name}
            width={196}
            height={70}
            className={cn(
              'w-auto object-contain transition-all duration-300',
              scrolled ? 'h-10 sm:h-11' : 'h-11 sm:h-13'
            )}
          />
        </Link>

        <Navigation />

        <div className="flex items-center gap-3">
          <PrimaryButton
            type="button"
            variant="navy"
            size="pill"
            onClick={onOpenAdmission}
            className="group hidden sm:inline-flex px-5 text-xs uppercase tracking-wider"
          >
            <span>Apply / Enquire</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </PrimaryButton>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-royal-500 hover:bg-royal-50 lg:hidden cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenAdmission={onOpenAdmission}
      />
    </header>
  );
}
