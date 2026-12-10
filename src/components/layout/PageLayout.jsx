import React, { useState } from 'react';
import TopAnnouncementBar from './TopAnnouncementBar';
import Header from './Header';
import Footer from './Footer';
import AdmissionModal from './AdmissionModal';
import BackToTop from '../common/BackToTop';
import { Toaster } from '../ui/sonner';
import { TooltipProvider } from '../ui/tooltip';

export default function PageLayout({ children }) {
  const [admissionOpen, setAdmissionOpen] = useState(false);

  return (
    <TooltipProvider delayDuration={250}>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <TopAnnouncementBar />
        <Header onOpenAdmission={() => setAdmissionOpen(true)} />
        <main id="main-content" className="flex-1">
          {typeof children === 'function'
            ? children({ openAdmissionModal: () => setAdmissionOpen(true) })
            : children}
        </main>
        <Footer />
        <BackToTop />
        <AdmissionModal isOpen={admissionOpen} onClose={() => setAdmissionOpen(false)} />
        <Toaster />
      </div>
    </TooltipProvider>
  );
}
