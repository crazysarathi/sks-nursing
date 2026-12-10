import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_INFO } from '../data/websiteContent';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import ResponsiveImage from '../components/common/ResponsiveImage';
import { Card } from '../components/ui/card';

export default function Payments() {
  useDocumentMeta({
    title: 'Fee Payments',
    description: 'Official bank and fee payment details for SKS College of Nursing, Salem.',
  });

  return (
    <>
      <PageHero
        eyebrow="Student Finance"
        title="Fee Payments"
        description="Official institutional payment details for SKS College of Nursing students and parents."
        breadcrumbs={[{ label: 'Payments' }]}
        backgroundImage="/assets/hero/carousel-1.png"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Official Payment Information"
            title="SKS College of Nursing Payment Details"
            description="Please verify payment references and share transaction receipts with the Admin Office."
          />

          <Card variant="elevated" className="mt-10 flex justify-center overflow-hidden bg-white p-6 sm:p-8">
            <ResponsiveImage
              src="/assets/infrastructure/sks-nursing-payment.png"
              alt="SKS College of Nursing Official Payment Details"
              aspectRatio="auto"
              objectFit="contain"
              width={414}
              height={614}
              containerClassName="w-full max-w-[414px] rounded-2xl bg-white"
            />
          </Card>

          <Card variant="editorial" className="mt-8 flex flex-wrap items-center justify-between gap-4 p-6 text-sm">
            <p className="text-ink-600">
              For payment assistance or fee receipt confirmation, contact the Admin Office:
            </p>
            <div className="flex flex-wrap gap-4 font-semibold text-navy-900">
              <a href={`tel:${SITE_INFO.phones.adminRaw}`} className="inline-flex items-center gap-1.5 hover:text-royal-600">
                <Phone className="h-4 w-4 text-gold-600" /> {SITE_INFO.phones.admin}
              </a>
              <a href={`mailto:${SITE_INFO.emails.general}`} className="inline-flex items-center gap-1.5 hover:text-royal-600">
                <Mail className="h-4 w-4 text-gold-600" /> {SITE_INFO.emails.general}
              </a>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
