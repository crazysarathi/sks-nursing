import React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef(({ className, type = 'text', error = false, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      aria-invalid={error ? 'true' : undefined}
      className={cn(
        'flex h-12 w-full rounded-2xl border bg-white px-4 py-2.5 text-sm text-ink-900 shadow-[0_1px_2px_rgba(11,31,58,0.04)] transition-all duration-200',
        'placeholder:text-ink-400/80',
        'hover:border-slate-300',
        'focus-visible:border-royal-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/15 focus-visible:shadow-[var(--shadow-soft)]',
        'disabled:cursor-not-allowed disabled:bg-surface-100 disabled:opacity-60',
        'file:mr-3 file:rounded-xl file:border-0 file:bg-royal-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-royal-700 hover:file:bg-royal-100',
        error
          ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/15'
          : 'border-slate-200/90',
        className
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };

