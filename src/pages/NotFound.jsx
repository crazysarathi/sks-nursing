import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PrimaryButton } from '../components/common/Buttons';
import { Badge } from '../components/ui/badge';

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on SKS College of Nursing.',
  });

  return (
    <section className="mx-auto max-w-3xl px-4 py-28 text-center">
      <Badge variant="gold">Error 404</Badge>
      <h1 className="font-editorial mt-4 text-5xl font-semibold text-navy-900 sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-ink-500">
        The page you are looking for may have moved or does not exist. Return to the SKS College of
        Nursing homepage to continue exploring.
      </p>
      <div className="mt-8">
        <PrimaryButton to="/" variant="navy" size="pill">
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Home</span>
        </PrimaryButton>
      </div>
    </section>
  );
}
