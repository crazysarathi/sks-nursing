import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import { Card } from '../components/ui/card';
import { PrimaryButton } from '../components/common/Buttons';

export default function UpcomingInfrastructure() {
  useDocumentMeta({
    title: 'Upcoming Infrastructure',
    description:
      'Architectural preview and campus expansion video of the upcoming infrastructure at SKS College of Nursing, Salem.',
  });

  return (
    <>
      <PageHero
        eyebrow="Campus Expansion"
        title="Upcoming Infrastructure"
        description="Expanding SKS College of Nursing with modern academic blocks, advanced laboratories, and enhanced student spaces."
        breadcrumbs={[
          { label: 'Facilities', to: '/facilities' },
          { label: 'Upcoming Infrastructure' },
        ]}
        backgroundImage="/assets/infrastructure/upcoming-infrastructure.jpg"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Architectural Walkthrough"
            title="Our Upcoming Campus Facility"
            description="Watch the official walkthrough of the upcoming infrastructure planned for SKS College of Nursing."
          />

          <Card variant="elevated" className="mt-10 overflow-hidden bg-navy-950 p-2">
            <video
              controls
              playsInline
              poster="/assets/infrastructure/upcoming-infrastructure.jpg"
              className="aspect-video w-full rounded-[18px]"
            >
              <source src="/assets/videos/new-infrastructure.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </Card>

          <Card variant="editorial" className="mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
            <p className="text-sm text-ink-600">
              Explore our current classrooms, laboratories, hostel facilities, and future academic milestones.
            </p>
            <PrimaryButton to="/facilities" variant="navy" size="pill">
              <span>View Campus Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </Card>
        </div>
      </section>
    </>
  );
}
