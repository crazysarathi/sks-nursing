import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export function PrimaryButton({
  children,
  to,
  href,
  variant = 'navy',
  size = 'default',
  loading = false,
  className = '',
  ...props
}) {
  const mappedVariant = variant === 'navy' ? 'primary' : variant;

  if (to) {
    return (
      <Button asChild variant={mappedVariant} size={size} className={className} {...props}>
        <Link to={to}>{children}</Link>
      </Button>
    );
  }
  if (href) {
    return (
      <Button asChild variant={mappedVariant} size={size} className={className} {...props}>
        <a href={href}>{children}</a>
      </Button>
    );
  }
  return (
    <Button variant={mappedVariant} size={size} loading={loading} className={className} {...props}>
      {children}
    </Button>
  );
}

export function SecondaryButton({
  children,
  to,
  href,
  dark = false,
  size = 'default',
  className = '',
  ...props
}) {
  const mappedVariant = dark ? 'outlineDark' : 'outline';

  if (to) {
    return (
      <Button asChild variant={mappedVariant} size={size} className={className} {...props}>
        <Link to={to}>{children}</Link>
      </Button>
    );
  }
  if (href) {
    return (
      <Button asChild variant={mappedVariant} size={size} className={className} {...props}>
        <a href={href}>{children}</a>
      </Button>
    );
  }
  return (
    <Button variant={mappedVariant} size={size} className={className} {...props}>
      {children}
    </Button>
  );
}
