import React from 'react';
import { cn } from '../../lib/utils';

const Textarea = React.forwardRef(({ className, error = false, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      aria-invalid={error ? 'true' : undefined}
      className={cn(
        'flex min-h-[110px] w-full rounded-2xl border bg-white px-4 py-3 text-sm leading-relaxed text-ink-900 shadow-[0_1px_2px_rgba(11,31,58,0.04)] transition-all duration-200',
        'placeholder:text-ink-400/80',
        'hover:border-slate-300',
        'focus-visible:border-royal-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/15 focus-visible:shadow-[var(--shadow-soft)]',
        'disabled:cursor-not-allowed disabled:bg-surface-100 disabled:opacity-60',
        error
          ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/15'
          : 'border-slate-200/90',
        className
      )}
      {...props}
    />
  );
});
Textarea.displayName = 'Textarea';

export { Textarea };

