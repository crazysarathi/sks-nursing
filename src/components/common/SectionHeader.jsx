import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const isCenter = align === 'center';
  return (
    <div className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase ${
            dark ? 'text-gold-400' : 'text-royal-600'
          }`}
        >
          <span className={`h-px w-6 ${dark ? 'bg-gold-400' : 'bg-gold-500'}`} />
          <span>{eyebrow}</span>
          {isCenter && <span className={`h-px w-6 ${dark ? 'bg-gold-400' : 'bg-gold-500'}`} />}
        </div>
      )}
      <h2
        className={`font-editorial text-3xl font-semibold leading-[1.15] sm:text-4xl lg:text-[2.65rem] ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.05rem] ${
            dark ? 'text-slate-300' : 'text-ink-500'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

