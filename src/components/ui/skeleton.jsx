import React from 'react';
import { cn } from '../../lib/utils';

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-2xl bg-gradient-to-r from-surface-100 via-slate-200/70 to-surface-100',
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };

