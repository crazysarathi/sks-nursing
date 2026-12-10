import React, { useState } from 'react';
import { Skeleton } from './skeleton';
import { cn } from '../../lib/utils';

export function ProgressiveImage({ src, alt, className, containerClassName, ...props }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-surface-100', containerClassName)}>
      {!loaded && <Skeleton className="absolute inset-0 h-full w-full rounded-none" />}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={cn(
          'transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...props}
      />
    </div>
  );
}

