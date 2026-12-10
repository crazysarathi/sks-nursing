import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronDown, Phone, Mail, ArrowRight } from 'lucide-react';
import { MAIN_NAV, TOP_UTILITY_LINKS } from '../../data/navigation';
import { SITE_INFO } from '../../data/websiteContent';
import { PrimaryButton } from '../common/Buttons';
import { Sheet, AnimatedSheetContent, SheetTitle, SheetDescription } from '../ui/sheet';

export default function MobileNavigation({ isOpen, onClose, onOpenAdmission }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatedSheetContent open={isOpen} side="right" className="lg:hidden">
        <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Navigate to pages and admission enquiry at SKS College of Nursing.
        </SheetDescription>

        <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4">
          <img
            src={SITE_INFO.logo}
            alt={SITE_INFO.name}
            className="h-10 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-100 text-navy-900 transition hover:bg-royal-50 hover:text-royal-600 cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="space-y-1">
            {MAIN_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const open = expanded === item.label;
              return (
                <li key={item.label}>
                  {hasChildren ? (
                    <div className="rounded-2xl transition-colors">
                      <button
                        type="button"
                        onClick={() => setExpanded(open ? null : item.label)}
                        className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-base font-semibold text-navy-900 hover:bg-royal-50 cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-ink-400 transition-transform duration-200 ${
                            open ? 'rotate-180 text-gold-600' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <ul className="mt-1 ml-3 space-y-1 border-l-2 border-gold-500/70 pl-3 pb-2">
                          {item.children.map((child) => (
                            <li key={child.to}>
                              <Link
                                to={child.to}
                                onClick={onClose}
                                className="block rounded-xl px-3 py-2 text-sm font-medium text-ink-700 hover:bg-royal-50 hover:text-royal-600"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="block rounded-2xl px-3 py-2.5 text-base font-semibold text-navy-900 hover:bg-royal-50 hover:text-royal-600"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-slate-200/80 pt-5">
            <p className="mb-2.5 text-[11px] font-bold tracking-widest uppercase text-ink-400">
              Quick Links
            </p>
            <div className="grid grid-cols-2 gap-2">
              {TOP_UTILITY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 bg-ivory-50 px-3 py-2.5 text-center text-xs font-semibold text-navy-900 transition hover:border-royal-500 hover:bg-royal-50 hover:text-royal-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-2.5 rounded-2xl bg-ivory-50 p-4 text-xs text-ink-600">
            <a
              href={`tel:${SITE_INFO.phones.adminRaw}`}
              className="flex items-center gap-2 font-semibold text-navy-900"
            >
              <Phone className="h-3.5 w-3.5 text-gold-600" /> {SITE_INFO.phones.admin}
            </a>
            <a
              href={`mailto:${SITE_INFO.emails.general}`}
              className="flex items-center gap-2 font-semibold text-navy-900"
            >
              <Mail className="h-3.5 w-3.5 text-gold-600" /> {SITE_INFO.emails.general}
            </a>
          </div>
        </div>

        <div className="border-t border-slate-200/80 p-5">
          <PrimaryButton
            type="button"
            variant="navy"
            size="lg"
            className="w-full"
            onClick={() => {
              onClose();
              onOpenAdmission();
            }}
          >
            <span>Admission Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </div>
      </AnimatedSheetContent>
    </Sheet>
  );
}
