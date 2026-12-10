import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase transition-colors',
  {
    variants: {
      variant: {
        navy: 'bg-navy-900 text-white',
        royal: 'bg-royal-50 text-royal-700 border border-royal-100',
        gold: 'bg-gold-100 text-gold-600 border border-gold-500/25',
        goldDark: 'bg-gold-500/18 text-gold-400 border border-gold-500/35',
        outline: 'border border-slate-300 text-ink-700 bg-white',
        success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      },
    },
    defaultVariants: {
      variant: 'royal',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };

