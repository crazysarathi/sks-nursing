# SKS College of Nursing — Complete Website Audit

**Audited Website:** `https://sksnursing.org/`  
**Institution:** SKS College of Nursing (Governed by V.S Educational Trust, Salem, Tamil Nadu)  
**Audit Method:** Full automated crawl + HTML/CSS/form/asset inspection of all discovered pages, stylesheets, documents, media, and scripts.

---

## 1. Complete Page Inventory

The live site (`https://sksnursing.org/`) contains **16 unique live HTML/PHP pages** (plus `index.php` as an alias of `/`, and 2 non-HTML/404 script references `raster-admin/functions.php` and `job-list.php`).

| # | Existing URL | Status | Page Purpose | Target React Route |
|---|---|---|---|---|
| 1 | `https://sksnursing.org/` (`index.php`) | 200 | Homepage: Hero slider, Welcome, Founder, Stats, Upcoming Infrastructure, News & Events, Circulars | `/` |
| 2 | `https://sksnursing.org/about-us.php` | 200 | About Us: Overview, Vision & Mission, Quality Policy, Management (Chairman, MD, Chief Executive, Secretary & Correspondent), Affiliations | `/about` |
| 3 | `https://sksnursing.org/academic.php` | 200 | Academic: B.Sc. Nursing overview, 6 Academic Departments (Nursing Foundation, Adult Health, Community Health, Midwifery/OBG, Child Health, Mental Health) | `/academics` |
| 4 | `https://sksnursing.org/faculty.php` | 200 | Faculty: Principal, 6 Nursing Faculty members, 7 Tutors | `/faculty` |
| 5 | `https://sksnursing.org/parent-hospital.php` | 200 | Parent Hospital: SKS Hospital (Est. 1987, 85 -> 225+ beds, multi/super-speciality referral center, clinical training) | `/parent-hospital` |
| 6 | `https://sksnursing.org/facilities.php` | 200 | Facilities: Campus Infrastructure, College Hostel, 25 Hostel Rules & Regulations, 17 Physical Facilities, Future Milestones | `/facilities` |
| 7 | `https://sksnursing.org/admission.php` | 200 | Admission: B.Sc. Nursing 4-year programme, Admission Requirements, Educational Qualifications (+2 PCB, 45%), Eligibility, Placement Opportunities, Contact details | `/admissions` |
| 8 | `https://sksnursing.org/gallery.php` | 200 | Photo Gallery: 40 event albums containing 271+ original campus & event photographs | `/gallery` |
| 9 | `https://sksnursing.org/upcoming-infrastructure.php` | 200 | Upcoming Infrastructure: New campus/infrastructure walkthrough video (`new-infrastructure.mp4`) | `/upcoming-infrastructure` |
| 10 | `https://sksnursing.org/about-sks-alumni.php` | 200 | About SKS Alumni: Welcome, Mission, 8 Objectives, Registration CTA | `/alumni` |
| 11 | `https://sksnursing.org/alumni-registration.php` | 200 | Alumni Registration: Comprehensive registration form (Educational & Personal details) | `/alumni/register` |
| 12 | `https://sksnursing.org/alumni-gallery.php` | 200 | Alumni Gallery: 21 alumni event photos (Farewell & Thanksgiving, Farewell Party 2025) | `/alumni/gallery` |
| 13 | `https://sksnursing.org/nursing-students-alumni.php` | 200 | Nursing Students Alumni (duplicate intro of `about-sks-alumni.php`) | Redirects / consolidated into `/alumni` |
| 14 | `https://sksnursing.org/careers.php` | 200 | Careers: Team overview, Administrator contact, Job listings (Accountant, Senior Accountant) & Resume Apply modal | `/careers` |
| 15 | `https://sksnursing.org/payments.php` | 200 | Payments: Official fee payment details image (`sks-nursing-payment.png`) | `/payments` |
| 16 | `https://sksnursing.org/contact-us.php` | 200 | Contact Us: Admin Office, Principal Office, Address, Phone, Email, Get In Touch form, Google Map embed | `/contact` |
| — | *(Global section across all pages)* | — | **Dedicated News & Events Page** (19 featured events + full event detail views linked to gallery albums) | `/events` & `/events/:slug` |
| — | *(Global section across all pages)* | — | **Dedicated Circulars Page** (All 10 official institutional circulars with dates and local PDF download/preview) | `/circulars` |

---

## 2. Navigation Architecture

### Existing Header Navigation
- **Top Utility Bar:** `Careers` (`careers.php`) | `Payments` (`payments.php`) | `Contact us` (`contact-us.php`)
- **Brand & Contact Strip:** College Logo (`img/SKS-College-Of-Nursing.png`), Phone (`+91 97504 56555`), Email (`info@sksnursing.org`), `Admission` button (opens Admission Enquiry modal)
- **Primary Navigation Bar:**
  - `Home` (`index.php`)
  - `About Us` (`about-us.php`)
  - `Academic` (`academic.php`)
  - `Faculty` (`faculty.php`)
  - `Parent Hospital` (`parent-hospital.php`)
  - `Facilities` (`facilities.php`)
  - `Admission` (`admission.php`)
  - `Gallery` (`gallery.php`)
  - `Alumni` (Dropdown): `About SKS Alumni`, `Alumni Registration`, `Alumni Gallery`

### Existing Footer Navigation & Issues Found
- Footer lists: Home, About Us, Academic, Payments, Facilities, Hostel, Faculty, Admission, Activities, CNE, Research, Careers, Parent Hospital, Affiliated Hospital, Alumni, Gallery, Contact us.
- **Audit Findings:** Several footer links (`Hostel`, `Activities`, `CNE`, `Research`, `Affiliated Hospital`) were dead/placeholder links or repeated items, and the Admission page breadcrumb erroneously displayed `Home / Facilities`. Social links point to Facebook (`https://www.facebook.com/share/1B1oKTh9Qa/`) and Instagram (`https://www.instagram.com/sks_collegeofnursing?igsh=MWVoZ2FyY3A3eXFhMw==`).
- **New Navigation Improvement:** Clean, zero-dead-link navigation with dedicated routes for `/events` and `/circulars`, clear dropdowns (`About`, `Academics`, `Campus`, `Alumni`), quick admission modal/CTA, and verified links everywhere.

---

## 3. Complete Content Inventory (Verified Institutional Facts)

### Institutional Identity & Contact
- **Name:** SKS College of Nursing
- **Governing Trust:** V.S Educational Trust, Salem (founded by the promoters of SKS Hospital)
- **Timeline:** SKS Hospital founded in **1987** (85 beds -> 225+ beds); SKS School of Nursing started in **1993**; upgraded to **SKS College of Nursing in 2021** with an annual intake of **60 students**.
- **University Affiliation & Recognitions:** The Tamil Nadu Dr. M.G.R. Medical University, Indian Nursing Council (INC), Tamil Nadu Nurses and Midwives Council (TNNMC / TNC).
- **Programme:** 4-Year B.Sc. Nursing Degree Programme.
- **Homepage Statistics:** `33+` Years of Experience, `1500+` Passed Out Students, `50+` Educated Staffs, `4+` Awards.
- **Campus Address:** No.31, Neikkarapatti, Neikarappatty, Salem, Tamil Nadu 636010.
- **Contact Numbers:** `+91 97504 56555` (Admin Office / General / Admissions), `+91 99655 24366` (Principal Office / Admissions).
- **Emails:** `info@sksnursing.org` (General/Admin/Principal), `nursing@sksh.ac.in` (Admissions & Careers).

### Founder & Management
- **Founder:** S K Sengoda Gounder (1919–2016) — Founded SKS Hospital in 1987, the first multi-speciality hospital in the region.
- **Chairman:** Sree Vasantha, BSc, MSc, MPhil — Co-founded SKS Hospital in 1987; currently Chairman of the Hospital.
- **Managing Director:** Dr Suresh Viswanathan, MBBS, MBA (HCA) — Focused on academic excellence, discipline, communication skills, moral/professional standards, and overall personality development.
- **Chief Executive & Secretary and Correspondent:** Verified institutional profiles preserved accurately from `about-us.php` without inventing names or credentials.

### Academic Departments (6)
1. Department of Nursing Foundation
2. Adult Health Nursing
3. Community Health Nursing
4. Midwifery / Obstetrics & Gynecology Nursing
5. Child Health Nursing
6. Mental Health Nursing

### Faculty (14 Listed)
- **Principal:** Mr Hutson, M.Sc (N)
- **Faculty:** Mrs. Shyamala; Mrs Deepa, M.Sc (N); Mrs. P. Punitha, M.Sc (N), M.A (Sociology), (MBA-HR); Mrs. K. Axsal Jenisha, M.Sc (N); Mr. S. Sampath, M.Sc (N); Mr. Y. Bhuvaneshwari, M.Sc (N)
- **Tutors:** Mrs Punithavathi, Ms Bommiyammal, Mrs Anitha, Ms Artika, Mrs Sangeetha M, Mrs Janani, Ms Lakshmi J

### Admissions
- **Programme:** 4-Year B.Sc. Nursing Degree
- **Basic Human Qualities:** Polite, Humble, Tolerance, Commitment, Conviction and Passion
- **Educational Qualifications:** Higher Secondary (+2) with Physics, Chemistry and Biology; +2 pass-out with 45% aggregate marks
- **Eligibility:** Boys & Girls meeting the above educational qualifications
- **Placement Opportunities:** Government and Private Hospitals, Clinical Research Institutions, Pharma Manufacturers, Nursing Care Service Providers, Nursing Educational Institutes

### Facilities & Hostel
- **Campus Highlights:** Updated infrastructural facilities, well-aired & well-lighted classrooms, well-equipped libraries, audio-visual/conference/seminar halls, well-equipped labs, mess, separate boys & girls hostels, playgrounds (volleyball, basketball, kabaddi, ball badminton), high-speed internet.
- **Physical Facilities (17):** Principal Room, Vice-Principal Room, Classrooms, Laboratories, Library, Exam Hall, Faculty Room, Conference Hall, Guidance & Counselling Room, Sports Room, Gym, Computer Lab, Auditorium, Hostel, Board Room, Sick Room, Common Room (Boys & Girls).
- **Hostel Rules & Regulations:** Complete 25-point policy preserved verbatim.
- **Future Milestones:** M.Sc (Nursing) - 2 Years, P.B.BSc (Nursing) - 2 Years, Diploma (Nursing) - 3 Years, PhD (Nursing), Allied Health Science, Simulation Lab, Recording Theater, Rotaract Club.

### News & Events (19 Featured Items)
1. National Newborn Week Celebration - 2026
2. Thanksgiving Ceremony 2026
3. Farewell Day Celebration 2026
4. Freshers Day 2026
5. 3rd CNE State Level Seminar
6. Blood Donation Camp August-2026
7. Annual Day Celebration-2026
8. Rotaract Club Installation Ceremony 2026-27
9. World Hepatitis Day Awareness Program - 2026
10. Sports Day - 2026
11. Overall Toppers - 2026
12. Subject Toppers - 2026
13. Happy Nurses Day
14. Groundbreaking Ceremony
15. World Autism Awareness Day - 2026
16. Admissions Open for 2026-27
17. Farewell & Thanksgiving
18. Cancer Awareness Role Play
19. Rotary Youth Leadership Awards 2025-26

### Circulars (10 Official PDFs)
1. `11 Mar 2026` — Admissions Open for 2026 - 2027 (`SKS-college-of-nursing-admission.pdf`)
2. `24 Dec 2025` — Leave for Pongal Holidays-2026 (`Leave-Circular-Pongal-Holidays-2026.pdf`)
3. `03 Nov 2025` — Leave for Christmas & New Year Holidays (`Christmas-and-New-Year-Leave-2025.pdf`)
4. `17 Sep 2025` — Diwali Holidays (`Diwali-Holidays.pdf`)
5. `17 Sep 2025` — Vijayadashami Holidays (`Vijayadashami-holidays.pdf`)
6. `17 Sep 2025` — Commencement of Academic Session 2025-2026 (`Commencement-of-Academic-Session-2025-2026.pdf`)
7. `05 Aug 2025` — State Level Seminar on 29th August 2025 (Friday) (`State-Level-Seminor-Aug-2025.pdf`)
8. `19 Jul 2025` — Notification Of Leave - Onam Holidays (`Onam-Circular.pdf`)
9. `09 Jul 2025` — Notification SNA Zonal Level Conference (11.07.2025) (`SKS-Zonal-Level-Conference.pdf`)
10. `26 Jun 2025` — Sports and cultural events celebration (01.07.2025 - 12.07.2025) (`Sports-and-Culturals-Circular.pdf`)

### Gallery Albums (40 Event Albums in `gallery.php` + 2 in `alumni-gallery.php`)
Total of 271+ original photographs across 40 distinct college event albums (2025–2026), covering academic seminars, clinical/health awareness programmes, cultural celebrations, sports championships, community outreach, and ceremonies.

---

## 4. Forms & Backend Integration Audit

| Form | Location | Fields | Original Backend Mechanism | Static React Handling |
|---|---|---|---|---|
| **Admission Enquiry Form** | Global Modal + `/admissions` page | Student Name, Mobile No., E-mail ID, Address (+ optional Programme) | jQuery AJAX via `js/mail.js` to PHP mailer | Full client-side validation + configurable `VITE_ADMISSION_API_URL` endpoint. Without an active backend endpoint configured, clearly informs the user of the integration requirement and provides direct phone/email fallback (`+91 97504 56555`, `nursing@sksh.ac.in`) — **never fakes a successful submission**. |
| **Contact Us Form** | `/contact` | Name, Mobile No., E-mail ID, Message | jQuery AJAX via `js/mail.js` | Same strict validation + `VITE_CONTACT_API_URL` integration hook + honest status & direct email fallback. |
| **Alumni Registration Form** | `/alumni/register` | Student Name, University Reg No., Degree, Batch, Work Experience, Hospital Name, Designation, Date of Joining, Remarks, Gender, Contact No., WhatsApp No., Email, Passport Photo, DOB, Father/Mother Name & Mobile, Present & Permanent Address | jQuery AJAX via `js/mail.js` | Full multi-section validated form + `VITE_ALUMNI_API_URL` integration hook (multipart/form-data) + honest submission notice. |
| **Career Application Form** | `/careers` | Name, Mobile No., E-mail ID, Resume upload | `POST raster-admin/functions.php` (currently 404 on live server) | Validated form + `VITE_CAREERS_API_URL` integration hook + direct `mailto:nursing@sksh.ac.in` option. |

---

## 5. Media & Assets Audit Summary
- **Branding:** College logo (`SKS-College-Of-Nursing.png`), 3 favicons (`apple-touch-icon.png`, `favicon-32x32.png`, `favicon-16x16.png`).
- **Hero Banners:** 4 campus/institutional carousel images (`carousel-1.png` to `carousel-4.png`).
- **Leadership & Institutional:** Founder (`S-K-Sengoda-Gounder-1919-2016.png`), Chairman (`sree-vasantha-chairman.png`), Managing Director (`dr-suresh-viswanathan-md.png`), Affiliations (`Affiliation-and-Accreditations.jpg`), Parent Hospital (`SKSH-PGMI-1.png`), Upcoming Infrastructure (`upcoming-infrastructure.jpg`), Payments (`sks-nursing-payment.png`).
- **Events:** 19 event posters (`img/news-events/*.png`).
- **Gallery:** 271+ full-size original photographs across 40 albums (`img/gallery/*.jpg`) + 21 alumni gallery photos.
- **Video:** `img/new-infrastructure.mp4` (Upcoming Infrastructure architectural walkthrough).
- **Documents:** 10 official PDF circulars (`circulars/*.pdf`).
- **Map Embed:** Verified Google Maps iframe for S.K.S College of Nursing, Neikkarapatti, Salem.

---

## 6. Redesign Strategy & UX Improvements

1. **Brand-New Editorial Institutional Design System:**
   - Palette: Deep Institutional Navy (`#0B1F3A`), Royal Academic Blue (`#1B4D89`), Warm Gold Accent (`#C59B43`), Crisp Alabaster/White (`#FFFFFF`, `#F7F8FA`), Slate Ink (`#1E293B`, `#475569`).
   - Typography: **Cormorant Garamond / Playfair Display** for authoritative editorial headings paired with **Plus Jakarta Sans / Inter** for crisp institutional readability.
2. **Eliminate Legacy UX Flaws:**
   - Replace repetitive Bootstrap carousels and identical card rows with varied editorial compositions: split-screen hero, asymmetrical institutional story, clean typographic stats bar, interactive department tabs, editorial leadership profiles, filterable event directory with detail pages, masonry gallery with keyboard-accessible lightbox, and structured circular archive with direct PDF downloads.
   - Fix legacy bugs (broken breadcrumb on Admission page, dead footer links, missing alt texts, unstyled form errors, mobile overflow).
3. **100% Local Assets & Static Performance:**
   - All images, PDF circulars, and the infrastructure video downloaded locally under `public/assets/` — zero hotlinking to `sksnursing.org`.

---

## 7. Implementation Checklist
- [x] Complete crawl & content audit of `https://sksnursing.org/`
- [x] Create `PROJECT_AUDIT.md`
- [ ] Download all original images, PDFs, favicons, and video locally into `public/assets/`
- [ ] Create `ASSET_INVENTORY.md` with URLs, local paths, dimensions, formats, and statuses
- [ ] Initialize Vite + React + Tailwind CSS + React Router + Lucide + Framer Motion project
- [ ] Build centralized design tokens, SEO helper, and structured data files (`src/data/`)
- [ ] Build reusable layout (`Header`, `TopAnnouncementBar`, `Navigation`, `MobileNavigation`, `Footer`, `PageLayout`, `AdmissionModal`) and common UI components
- [ ] Build all pages: Home, About Us, Academics, Faculty, Parent Hospital, Facilities, Admissions, News & Events (+ Detail View), Gallery (+ Lightbox), Circulars, Upcoming Infrastructure, Alumni (+ Registration & Gallery), Careers, Payments, Contact Us, 404
- [ ] Add `sitemap.xml`, `robots.txt`, meta tags, Open Graph tags, and accessibility polish
- [ ] Run `npm run build` and verify zero errors, zero broken links, zero missing assets
- [ ] Create `IMPLEMENTATION_REPORT.md`

