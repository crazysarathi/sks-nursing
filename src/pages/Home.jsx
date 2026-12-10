import React from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import HeroSection from '../components/home/HeroSection';
import InstitutionalStats from '../components/home/InstitutionalStats';
import CollegeIntroduction from '../components/home/CollegeIntroduction';
import AcademicHighlights from '../components/home/AcademicHighlights';
import ClinicalTraining from '../components/home/ClinicalTraining';
import LeadershipPreview from '../components/home/LeadershipPreview';
import NewsEventsCirculars from '../components/home/NewsEventsCirculars';
import GalleryPreview from '../components/home/GalleryPreview';
import AdmissionCTA from '../components/home/AdmissionCTA';

export default function Home({ onOpenAdmission }) {
  useDocumentMeta({
    title: 'Home',
    description:
      'SKS College of Nursing, Salem — Governed by V.S Educational Trust. Offering 4-Year B.Sc. Nursing degree affiliated to The Tamil Nadu Dr. M.G.R. Medical University with clinical training at 225+ bed SKS Hospital.',
  });

  return (
    <>
      <HeroSection onOpenAdmission={onOpenAdmission} />
      <InstitutionalStats />
      <CollegeIntroduction />
      <AcademicHighlights />
      <ClinicalTraining />
      <LeadershipPreview />
      <NewsEventsCirculars />
      <GalleryPreview />
      <AdmissionCTA onOpenAdmission={onOpenAdmission} />
    </>
  );
}
