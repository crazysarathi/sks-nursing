import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { MAIN_NAV } from '../../data/navigation';

export default function Navigation() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const isActive = (item) => {
    if (item.to === '/') return pathname === '/';
    if (pathname === item.to) return true;
    if (item.children) {
      return item.children.some((c) => pathname === c.to.split('#')[0]);
    }
    return false;
  };

  return (
    <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
      {MAIN_NAV.map((item) => {
        const active = isActive(item);
        const hasChildren = Boolean(item.children?.length);

        if (!hasChildren) {
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'bg-royal-50 text-royal-700'
                  : 'text-navy-900 hover:bg-slate-100/80 hover:text-royal-600'
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute right-4 bottom-0.5 left-4 h-0.5 rounded-full bg-gold-500" />
              )}
            </Link>
          );
        }

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => setOpenMenu(item.label)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to={item.to}
              onClick={() => setOpenMenu(null)}
              aria-expanded={openMenu === item.label}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'bg-royal-50 text-royal-700'
                  : 'text-navy-900 hover:bg-slate-100/80 hover:text-royal-600'
              }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === item.label ? 'rotate-180 text-gold-600' : 'text-ink-400'
                }`}
              />
              {active && (
                <span className="absolute right-4 bottom-0.5 left-4 h-0.5 rounded-full bg-gold-500" />
              )}
            </Link>

            <AnimatePresence>
              {openMenu === item.label && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute top-full left-0 z-50 w-80 pt-2.5"
                >
                  <div className="overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/98 p-2 shadow-[var(--shadow-elevated)] backdrop-blur-md">
                    <div className="mx-2 mb-1.5 h-0.5 rounded-full bg-gradient-to-r from-gold-500 via-royal-500 to-transparent" />
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-2xl px-4 py-3 transition-colors hover:bg-royal-50"
                      >
                        <div className="text-sm font-semibold text-navy-900">{child.label}</div>
                        {child.desc && (
                          <div className="mt-0.5 text-xs leading-snug text-ink-500">
                            {child.desc}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}
