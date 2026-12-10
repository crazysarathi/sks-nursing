import React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '../../lib/utils';

const Label = React.forwardRef(({ className, required, children, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      'mb-1.5 block text-xs font-semibold tracking-wider uppercase text-ink-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
      className
    )}
    {...props}
  >
    {children}
    {required && <span className="ml-0.5 text-red-600" aria-hidden="true">*</span>}
  </LabelPrimitive.Root>
));
Label.displayName = 'Label';

export { Label };

