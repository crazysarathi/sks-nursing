import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const cardVariants = cva(
  'rounded-[22px] border transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'border-slate-200/80 bg-white shadow-[var(--shadow-soft)]',
        elevated:
          'border-slate-200/75 bg-white shadow-[var(--shadow-card)] hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-[var(--shadow-elevated)]',
        editorial:
          'border-slate-200/80 bg-ivory-50 shadow-[var(--shadow-soft)] hover:border-gold-500/50 hover:bg-white hover:shadow-[var(--shadow-card)]',
        navy:
          'border-white/12 bg-navy-900 text-white shadow-[var(--shadow-elevated)]',
        glass:
          'border-white/20 bg-white/85 backdrop-blur-md shadow-[var(--shadow-card)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const Card = React.forwardRef(({ className, variant, ...props }, ref) => (
  <div ref={ref} className={cn(cardVariants({ variant, className }))} {...props} />
));
Card.displayName = 'Card';

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6 sm:p-7', className)} {...props} />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn('font-editorial text-2xl font-semibold leading-snug text-navy-900', className)} {...props} />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm leading-relaxed text-ink-500', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0 sm:p-7 sm:pt-0', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex items-center p-6 pt-0 sm:p-7 sm:pt-0', className)} {...props} />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, cardVariants };

