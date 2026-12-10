import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 disabled:pointer-events-none disabled:opacity-55 active:scale-[0.98] cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-navy-900 text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-royal-600 hover:shadow-[var(--shadow-card)]',
        gold:
          'bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[var(--shadow-card)]',
        royal:
          'bg-royal-600 text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-navy-900 hover:shadow-[var(--shadow-card)]',
        secondary:
          'bg-royal-50 text-navy-900 border border-royal-100 hover:-translate-y-0.5 hover:bg-royal-100',
        outline:
          'border border-navy-900/20 bg-white text-navy-900 hover:-translate-y-0.5 hover:border-navy-900 hover:bg-navy-900/5',
        outlineDark:
          'border border-white/30 bg-white/5 text-white backdrop-blur-xs hover:-translate-y-0.5 hover:border-gold-400/80 hover:bg-white/12',
        ghost:
          'text-navy-900 hover:bg-royal-50 hover:text-royal-600',
        destructive:
          'bg-red-600 text-white shadow-sm hover:bg-red-700',
        link:
          'text-royal-600 underline-offset-4 hover:underline hover:text-navy-900 p-0 h-auto',
      },
      size: {
        sm: 'h-9 rounded-xl px-4 text-xs',
        default: 'h-11 rounded-2xl px-6 text-sm',
        lg: 'h-12 rounded-2xl px-7 text-sm',
        pill: 'h-11 rounded-full px-6 text-sm',
        icon: 'h-10 w-10 rounded-xl p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{children}</span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };

