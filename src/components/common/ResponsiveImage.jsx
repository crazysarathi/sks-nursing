import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { cn } from '../../lib/utils';

const FIT_MAP = {
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
  none: 'object-none',
};

const POS_MAP = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
};

/**
 * Context-aware responsive image component with aspect-ratio reservation,
 * skeleton placeholder, graceful fallback, and deliberate object-fit / object-position.
 */
export default function ResponsiveImage({
  src,
  alt,
  aspectRatio = 'auto',
  objectFit = 'cover',
  objectPosition = 'center',
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  fallback,
  className = '',
  containerClassName = '',
  imgProps = {},
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const isAuto = aspectRatio === 'auto';
  const fitClass = FIT_MAP[objectFit] || 'object-cover';
  const posClass = POS_MAP[objectPosition] || '';
  const customPositionStyle =
    !POS_MAP[objectPosition] && objectPosition ? { objectPosition } : undefined;

  const containerStyle = !isAuto ? { aspectRatio } : undefined;

  if (failed) {
    if (fallback) return fallback;
    return (
      <div
        style={containerStyle}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-surface-100 p-6 text-center text-ink-400',
          containerClassName
        )}
        role="img"
        aria-label={alt || 'Image unavailable'}
      >
        <ImageOff className="h-6 w-6 opacity-60" />
        <span className="text-xs font-medium">{alt || 'Image unavailable'}</span>
      </div>
    );
  }

  return (
    <div
      style={containerStyle}
      className={cn('relative overflow-hidden bg-surface-100', containerClassName)}
    >
      {!loaded && (
        <Skeleton
          aria-hidden="true"
          className="absolute inset-0 h-full w-full rounded-none"
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={loading === 'eager' ? 'sync' : 'async'}
        fetchPriority={fetchPriority}
        style={customPositionStyle}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={cn(
          isAuto ? 'w-full h-auto' : 'h-full w-full',
          fitClass,
          posClass,
          'transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...imgProps}
      />
    </div>
  );
}

