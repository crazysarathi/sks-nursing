export const TOP_UTILITY_LINKS = [
  { label: 'Circulars', to: '/circulars' },
  { label: 'Careers', to: '/careers' },
  { label: 'Payments', to: '/payments' },
  { label: 'Contact Us', to: '/contact' },
];

export const MAIN_NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'About the College', to: '/about', desc: 'History, V.S Educational Trust, Vision & Mission' },
      { label: 'Management & Leadership', to: '/about#leadership', desc: 'Founder, Chairman, Managing Director & Trustees' },
      { label: 'Parent Hospital', to: '/parent-hospital', desc: 'SKS Hospital — 225+ Bed Multi-Speciality Clinical Hub' },
      { label: 'Affiliations & Accreditations', to: '/about#affiliations', desc: 'Dr. M.G.R. Medical University, INC & TNNMC' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'B.Sc. Nursing & Departments', to: '/academics', desc: '4-Year Degree Programme & 6 Specialised Departments' },
      { label: 'Faculty', to: '/faculty', desc: 'Principal, Nursing Faculty & Clinical Tutors' },
      { label: 'Facilities & Hostel', to: '/facilities', desc: 'Laboratories, Library, Hostels & Campus Amenities' },
      { label: 'Upcoming Infrastructure', to: '/upcoming-infrastructure', desc: 'New Academic Block & Expansion Walkthrough' },
    ],
  },
  { label: 'Admissions', to: '/admissions' },
  {
    label: 'Campus Life',
    to: '/events',
    children: [
      { label: 'News & Events', to: '/events', desc: 'Seminars, Health Camps, Ceremonies & Achievements' },
      { label: 'Photo Gallery', to: '/gallery', desc: '40 Event Albums & Campus Photography' },
      { label: 'Circulars & Notices', to: '/circulars', desc: 'Official Academic & Holiday Notifications (PDF)' },
    ],
  },
  {
    label: 'Alumni',
    to: '/alumni',
    children: [
      { label: 'About SKS Alumni', to: '/alumni', desc: 'Association Mission & Objectives' },
      { label: 'Alumni Registration', to: '/alumni/register', desc: 'Register with the SKS CON Alumni Network' },
      { label: 'Alumni Gallery', to: '/alumni/gallery', desc: 'Farewell & Alumni Event Memories' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Institution',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Parent Hospital', to: '/parent-hospital' },
      { label: 'Upcoming Infrastructure', to: '/upcoming-infrastructure' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'B.Sc. Nursing Programme', to: '/academics' },
      { label: 'Faculty Directory', to: '/faculty' },
      { label: 'Campus & Hostel Facilities', to: '/facilities' },
      { label: 'Admissions', to: '/admissions' },
      { label: 'Fee Payments', to: '/payments' },
    ],
  },
  {
    title: 'Updates & Community',
    links: [
      { label: 'News & Events', to: '/events' },
      { label: 'Official Circulars', to: '/circulars' },
      { label: 'Photo Gallery', to: '/gallery' },
      { label: 'SKS Alumni Network', to: '/alumni' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];

