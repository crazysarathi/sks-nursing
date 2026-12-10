import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PageLayout from './components/layout/PageLayout';
import ScrollToTop from './components/common/ScrollToTop';

import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Faculty from './pages/Faculty';
import ParentHospital from './pages/ParentHospital';
import Facilities from './pages/Facilities';
import UpcomingInfrastructure from './pages/UpcomingInfrastructure';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Gallery from './pages/Gallery';
import Circulars from './pages/Circulars';
import Alumni from './pages/Alumni';
import AlumniRegistration from './pages/AlumniRegistration';
import AlumniGallery from './pages/AlumniGallery';
import Careers from './pages/Careers';
import Payments from './pages/Payments';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLayout>
        {({ openAdmissionModal }) => (
          <Routes>
            <Route path="/" element={<Home onOpenAdmission={openAdmissionModal} />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics onOpenAdmission={openAdmissionModal} />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/parent-hospital" element={<ParentHospital />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/upcoming-infrastructure" element={<UpcomingInfrastructure />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/circulars" element={<Circulars />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/alumni/register" element={<AlumniRegistration />} />
            <Route path="/alumni/gallery" element={<AlumniGallery />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/contact" element={<Contact />} />

            {/* Legacy PHP URL redirects for seamless migration */}
            <Route path="/index.php" element={<Navigate to="/" replace />} />
            <Route path="/about-us.php" element={<Navigate to="/about" replace />} />
            <Route path="/academic.php" element={<Navigate to="/academics" replace />} />
            <Route path="/admission.php" element={<Navigate to="/admissions" replace />} />
            <Route path="/faculty.php" element={<Navigate to="/faculty" replace />} />
            <Route path="/parent-hospital.php" element={<Navigate to="/parent-hospital" replace />} />
            <Route path="/facilities.php" element={<Navigate to="/facilities" replace />} />
            <Route path="/upcoming-infrastructure.php" element={<Navigate to="/upcoming-infrastructure" replace />} />
            <Route path="/gallery.php" element={<Navigate to="/gallery" replace />} />
            <Route path="/about-sks-alumni.php" element={<Navigate to="/alumni" replace />} />
            <Route path="/nursing-students-alumni.php" element={<Navigate to="/alumni" replace />} />
            <Route path="/alumni-registration.php" element={<Navigate to="/alumni/register" replace />} />
            <Route path="/alumni-gallery.php" element={<Navigate to="/alumni/gallery" replace />} />
            <Route path="/careers.php" element={<Navigate to="/careers" replace />} />
            <Route path="/payments.php" element={<Navigate to="/payments" replace />} />
            <Route path="/contact-us.php" element={<Navigate to="/contact" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </PageLayout>
    </BrowserRouter>
  );
}

