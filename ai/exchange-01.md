id: 1
date: 2026-12-06
tool: Bolt.new
model: Bolt AI Coding Agent
stage: planning

## Prompt summary
Initial specification prompt defining requirements, trilingual support (kk, ru, en), mandatory data-testid and data-section markers, personal academic/activity content, and 375px mobile responsiveness.

## Exact prompt
Create a clean, modern, responsive personal website for Laura Maratkyzy (student ID 24B031879) using semantic HTML, CSS, and vanilla JavaScript (no backend or login required).

Mandatory technical & automated-check requirements:
1. Full trilingual support for Kazakh (kk), Russian (ru), and English (en) on every main page/view.
2. Language switcher buttons must exist on every main page with exact attributes: data-testid="lang-kk", data-testid="lang-ru", data-testid="lang-en". If placed inside a mobile menu, the mobile menu toggle button must have data-testid="menu".
3. Switching language must update <html lang="kk" | "ru" | "en"> and translate all UI labels, headings, and content cleanly without untranslated leftovers or broken UTF-8 characters.
4. Include sections/blocks with exact data-section attributes: intro, education, subjects, activities, projects, plans, contact, privacy.
5. Every page must include <meta charset="utf-8">, a responsive <meta name="viewport" content="width=device-width, initial-scale=1.0">, a meaningful <title>, and descriptive alt text on every image.
6. Mobile-first responsive design with zero horizontal scrolling at 375px viewport width, and all external/asset links using HTTPS (no http:// links or broken assets).

Content to include and localize into kk, ru, and en:
- Intro (data-section="intro"): Concise student & aspiring IT/Information Systems specialist introduction, clean navigation, and language switcher.
- Education (data-section="education"): KBTU (Kazakh-British Technical University), School of Information Technology and Engineering / Information Systems, admitted in 2024 on a full grant; previous school: Secondary School No. 1 in Alatau, Zarechnoye village (2013–2024), graduated with "Altyn Belgi" gold medal. Do not include grades, phone number, home address, or private documents.
- Subjects (data-section="subjects"): Completed courses organized by Semesters 1 to 5 (with interactive semester filter or clear cards):
  * Semester 1: LAN1196 Foreign Language (English, A2), INFT1101 ICT, HUM1101 History of Kazakhstan, MAT1245 Calculus I, MATH1203 Linear Algebra for Engineers, CSCI1103 Programming Principles I.
  * Semester 2: CSCI1102 Discrete Structures, LAN1196 Foreign Language (English, A2), MAT1246 Calculus II, HUM1141 Socio-Political Education Module (Political Science, Sociology, Cultural Studies, Psychology), CSCI1204 Programming Principles II.
  * Semester 3: CSCI2105 Algorithms and Data Structures, CSCI3115 Computer Systems Architecture, CSCI2104 Databases, LAN1119 Russian Language, STAT2201 Statistics, PHE108 Physical Education.
  * Semester 4: INFS1203 Ethical Digital Design, INFT2205 Web Development, INFT2102 IT Infrastructure and Computer Networks, CSCI2106 Object-Oriented Programming and Design, LAN1176 Professional Kazakh (C2), PHE108 Physical Education.
  * Semester 5: INFS4140 Introduction to Digital Forensics, CSCI2208 Software Development Tools, INFT4111 Fundamentals of Cybersecurity, INFT3106 Business Foundations for Information Systems, INFT3107 Fundamentals of Information Systems, LAN11117 Spanish Language.
- Activities (data-section="activities"): Watching theater, volunteering at FC Kairat, drawing, hiking/mountains and nature, watching doramas, and "Altyn Belgi" gold medal.
- Projects (data-section="projects"): Learning portfolio and academic/web projects (e.g., web development and programming coursework projects) with safe links and no fabricated claims.
- Plans (data-section="plans"): Future plans — traveling to South Korea, pursuing a master's degree abroad, starting my own business, becoming a polyglot, and building a career in my profession (Information Systems / IT).
- Contact (data-section="contact"): Safe professional/contact links without exposing phone number, home address, or credentials.
- Privacy (data-section="privacy"): Short, clear privacy note explaining that no sensitive personal data, grades, or private photos are published on the site.

Keep the visual design restrained, readable, and well-structured, inspired by clean personal engineering sites. Output complete, working code.

## Complete response
I built a clean, modern personal website for Laura Maratkyzy with full trilingual support in Kazakh, Russian, and English:
- Language switcher on desktop and in the mobile menu (with the required test attributes), and switching language updates the page language, title, and every label with no untranslated leftovers
- All required sections are present with the exact section markers: intro, education, subjects, activities, projects, plans, contact, and privacy
- Subjects include an interactive semester filter (All / Semesters 1–5) with clean course cards
- Mobile-first responsive design with a hamburger menu on small screens, no horizontal scrolling at 375px, and all links use HTTPS
- Privacy note clearly states no grades, phone number, address, or private documents are published
- Education section covers KBTU (full grant, 2024) and Secondary School No. 1 in Alatau with the "Altyn Belgi" gold medal
The build passed with no errors.

## Output used
Initial project structure (`index.html`, `src/App.tsx`, `src/i18n/translations.ts`, Tailwind CSS configuration, and semester filter UI).

## Problems found
1. The Contact section generated a placeholder email (`laura.maratkyzy@example.com`) and a generic LinkedIn link instead of real contact details.
2. Project cards needed explicit HTTPS links pointing to the student's real GitHub profile (`https://github.com/Laura-git-7`).

## Changes made
Prepared a follow-up prompt (`exchange-02`) to replace placeholder contact values with real email addresses and GitHub profile links across `kk`, `ru`, and `en`.

## Verification sources
Manual visual inspection of all generated sections in Bolt preview and verification against `docs/01_requirements.md` (`FR-01`..`FR-08`, `NFR-01`..`NFR-05`).
