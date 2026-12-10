# SKS College of Nursing — Complete Content & Image Presentation Audit

## 1. Page-Wise Purpose & Duplication Inventory

| Route | Primary Purpose | Duplication Issues Identified | Restructuring Action |
|---|---|---|---|
| `/` (Home) | Executive overview & navigation hub for the entire institution | Repeated full paragraphs verbatim from `/about` (`overview[0]`, `vision[0]`, `qualityPolicy`, full `FOUNDER.bio`), repeated 2 full paragraphs of every department from `/academics`, repeated full `PARENT_HOSPITAL.description` & highlights from `/parent-hospital`, repeated `FACILITIES_DATA.intro` & all 8 highlights from `/facilities`, repeated full Chairman & MD bios from `/about#leadership`, and lacked a selected Gallery preview. | Slim every homepage module down to a crisp overview (heading, 1–2 sentence summary, key highlights, visual, and dedicated "Explore / View All" CTA). Add a Selected Gallery Preview strip linking to `/gallery`. |
| `/about` | Complete institutional history, V.S Educational Trust, Vision, Mission, Quality Policy, Management & Leadership, Affiliations | Shared overview/founder/leadership copy was duplicated verbatim on Home. | Make `/about` the single authoritative home for full history, Vision, 5-pillar Mission, Quality Policy, complete Founder & Leadership biographies, and Affiliations. |
| `/academics` | Complete 4-Year B.Sc. Nursing degree details & all 6 specialized departments | `BSC_NURSING.summary` was duplicated verbatim in both `PageHero` description and `SectionHeader` immediately below it; full department paragraphs were also duplicated on Home. | Use a concise, unique subtitle in `PageHero`; keep full 6-department details exclusively on `/academics`. |
| `/admissions` | Admissions overview, eligibility (+2 PCB, 45%), human qualities, placement opportunities, enquiry form | Clean purpose; ensure `PageHero` subtitle is concise and distinct from body intro. | Keep all admission details and dedicated form exclusively on `/admissions` (with quick modal trigger in header). |
| `/parent-hospital` | Complete SKS Hospital history (Est. 1987, 85→225+ beds), pioneering milestones, clinical training relationship | Full description & highlights were duplicated verbatim on Home; `SKSH-PGMI-1.png` (`450x80` logo) was misused as a full-bleed `PageHero` background and `16:11` cover photo. | Keep complete hospital details here; replace `PageHero` background with campus/clinical photography and render `SKSH-PGMI-1.png` properly with `object-contain`. |
| `/facilities` | Campus facilities, 17 physical spaces, College Hostel, 26 hostel rules, 8 planned milestones | `FACILITIES_DATA.intro` was duplicated verbatim in both `PageHero` description and `SectionHeader` right below it; full highlights list was also repeated on Home. | Use distinct concise `PageHero` subtitle; keep complete facility inventory, hostel rules, and milestones exclusively on `/facilities`. |
| `/faculty` | Complete directory of Principal, Nursing Faculty & Tutors | Clean dedicated directory; no duplication. | Preserve full directory with clean card spacing. |
| `/upcoming-infrastructure` | Dedicated architectural walkthrough video (`new-infrastructure.mp4`) | Clean dedicated media page. | Preserve video player and concise overview. |
| `/events` & `/events/:slug` | Complete filterable directory of all 19 News & Events + individual detail views with linked gallery albums | Homepage showed 6 events; `/events` shows all 19 with category filters & pagination. | Keep Homepage limited to 4 featured highlights with "View All 19 Events" CTA; keep full directory & detail views on `/events`. |
| `/gallery` | Complete 40-album, 270-photo archive with category filters & lightbox | No gallery preview existed on Homepage. | Add a curated 6-photo Gallery Preview strip on Homepage linking directly to `/gallery`; keep complete 40-album archive here. |
| `/circulars` | Complete searchable archive of all 10 official PDF circulars | Homepage showed 6 circulars. | Keep Homepage limited to 4 latest notices with "All Circulars" CTA; keep full searchable/filterable archive on `/circulars`. |
| `/alumni`, `/alumni/register`, `/alumni/gallery` | Alumni association mission, 8 objectives, registration form, and 21-photo alumni gallery | Clean dedicated module. | Preserve complete alumni module without repeating content elsewhere. |
| `/careers` | Recruitment overview, HR contact, job openings, and application dialog | Clean dedicated module. | Preserve complete careers module. |
| `/payments` | Official fee payment graphic (`414x614`) and Admin Office confirmation contact | Payment image was stretched to `max-w-2xl` (upscaling a 414px graphic). | Constrain payment graphic to native `max-w-[420px]` with `object-contain`. |
| `/contact` | Admin Office, Principal Office, address, contact form, and Salem Google Map | Clean dedicated module. | Preserve complete contact module. |

---

## 2. Shared Global Components vs Page-Specific Content

- **Global Shared UI:** `TopAnnouncementBar`, `Header`, `Navigation`, `MobileNavigation`, `Footer`, `PageHero` (unique per-page title/subtitle/breadcrumbs), `BackToTop`, `AdmissionModal`, `GalleryLightbox`, `ResponsiveImage`, `Toaster` (Sonner).
- **Content Data Architecture:**
  - `src/data/homepage.js` — Dedicated concise homepage summaries, overview highlights, and CTA links (zero verbatim copy-pasting of long internal-page paragraphs).
  - `src/data/about.js` — Complete institutional history, timeline, Vision, Mission, Quality Policy, and Affiliations.
  - `src/data/admissions.js` — Complete B.Sc. Nursing admission requirements, eligibility, human qualities, and placement opportunities.
  - `src/data/contact.js` — Centralized verified institutional identity, offices, phones, emails, social links, and map embed URL.
  - `src/data/courses.js`, `src/data/leadership.js`, `src/data/events.js`, `src/data/circulars.js`, `src/data/gallery.js`, `src/data/navigation.js`.

---

## 3. Image Natural Dimensions & Fitting Audit

| Asset Group | Natural Dimensions | Natural Ratio | Previous Issue | Fix Applied |
|---|---|---|---|---|
| `hero/carousel-1..4.png` | `1200×500` | `2.4:1` (panoramic) | Cropped into `aspect-[4/3]` (`1.33:1`), losing ~45% of left/right edges | Render Hero showcase frame in native `aspect-[12/5]` (`2.4:1`) with `object-cover object-center` and eager loading on slide 1 |
| `hospital/SKSH-PGMI-1.png` | `450×80` | `5.625:1` (wide logo banner) | Stretched/cropped inside `aspect-[16/11] object-cover` and used as full-bleed Hero background | Render with `object-contain` inside a crisp white emblem showcase (`max-w-[440px]`) paired with real campus/clinical photography |
| `events/*.png` (19 posters) | `590×350` | `1.686:1` (`59:35`) | Cropped inside `aspect-[16/10]` (`1.6:1`) | Use exact native `aspect-[59/35]` with `object-cover object-center` — zero poster text/face clipping |
| `management/sree-vasantha-chairman.png`, `dr-suresh-viswanathan-md.png` | `250×250` | `1:1` (square portrait) | Upscaled & cropped into wide `aspect-[4/4.5]` columns (blurry) | Constrain to `max-w-[230px] aspect-square` with `object-cover object-top` — sharp and uncropped |
| `management/S-K-Sengoda-Gounder-1919-2016.png` | `366×500` | `0.732:1` (`~3:4` portrait) | Upscaled in wide card | Constrain to `max-w-[300px] aspect-[366/500]` with `object-cover object-top` |
| `infrastructure/upcoming-infrastructure.jpg` | `1536×823` | `1.87:1` | Good fit | Explicit `aspect-[16/9]` with `object-cover object-center` |
| `infrastructure/Affiliation-and-Accreditations.jpg` | `1120×351` | `3.19:1` | Clean | Explicit `object-contain` with natural height (`w-full h-auto`) on white surface |
| `infrastructure/sks-nursing-payment.png` | `414×614` | `0.674:1` (portrait) | Upscaled to `max-w-2xl` (672px) | Constrain to `max-w-[420px] w-full h-auto object-contain` |
| `branding/logo/SKS-College-Of-Nursing.png` | `196×70` | `2.8:1` | Good | Always `object-contain`, explicit `width="196" height="70"` |
| `gallery/*.jpg` (270 photos) | Mostly `1280×720` (`16:9`), plus `4:3`, `1:1`, portrait | Mixed | Album covers used `16:10` | Album covers use native `aspect-video` (`16:9`) `object-cover object-center`; inside albums & Alumni Gallery preserve natural `w-full h-auto` masonry with lightbox |

