import React from 'react';
import { Toaster as SonnerToaster } from 'sonner';

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          borderRadius: '18px',
          fontFamily: 'var(--font-sans)',
        },
        classNames: {
          toast: 'shadow-[var(--shadow-elevated)] border border-slate-200/80',
          title: 'font-semibold text-sm',
          description: 'text-xs',
        },
      }}
    />
  );
}

