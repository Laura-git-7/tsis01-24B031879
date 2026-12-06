# Requirements Baseline and Agile Plan — TSIS #01

## 1. Target Audience and User Goals
- **Target audience:** course instructors and graders evaluating engineering traceability and live deployment, peers/visitors, and potential academic or internship contacts.
- **User goals:**
  - Read a structured personal profile in Kazakh (`kk`), Russian (`ru`), or English (`en`).
  - Explore education (KBTU Information Systems, full grant, admission in 2024; Secondary School No. 1 in Alatau / Zarechnoye, 2013–2024, "Altyn Belgi" gold medal), completed courses across semesters 1–5, hobbies/activities (theater, volunteering at FC Kairat, drawing, mountains and nature, doramas), and future plans (travel to South Korea, master's degree abroad, starting a business, becoming a polyglot, career in IT/IS).
  - View the site comfortably on both desktop and mobile screens (including 375 px width) over HTTPS.

## 2. Scope, Constraints, Exclusions and Risks
- **In scope:** personal static/frontend website with `kk`, `ru`, `en` localization, required `data-testid` and `data-section` attributes, engineering documentation, UML diagrams, AI exchange logs, testing evidence, and deployment on an InfinityFree free subdomain over HTTPS.
- **Constraints:** deadline December 6, 2026, 23:59 (UTC+5); free tier only (no paid hosting/domain or paid AI subscriptions); UTF-8 encoding; exact file/folder names and ID formats; public GitHub repository `tsis01-24B031879` with tag `v1.0`.
- **Exclusions:** no real user authentication/login system (`has_auth: false`), no backend database, no paid third-party services.
- **Risks:** incomplete translations in `kk`/`ru`/`en`, horizontal overflow at 375 px, missing required `data-testid` or `data-section` markers, accidental exposure of personal/sensitive data, and tight timeline before the deadline.

## 3. Functional Requirements (FR)
- **FR-01:** Visitor can switch the interface and content language between Kazakh (`kk`), Russian (`ru`), and English (`en`) on every main page.
- **FR-02:** Switching language updates `<html lang>` to `kk`, `ru`, or `en`.
- **FR-03:** Site presents an introduction block (`data-section="intro"`) and language switcher controls (`data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`, plus `data-testid="menu"` when mobile menu is used).
- **FR-04:** Site presents education details (`data-section="education"`) including KBTU, Information Systems major, full grant, admission year 2024, and Secondary School No. 1 (Alatau, Zarechnoye, 2013–2024, "Altyn Belgi" gold medal).
- **FR-05:** Site presents completed courses across semesters 1–5 (`data-section="subjects"`) in a clean, readable structure.
- **FR-06:** Site presents hobbies, achievements, and extracurricular activities (`data-section="activities"`): theater, volunteering at FC Kairat, drawing, mountains/nature, doramas, and "Altyn Belgi" gold medal.
- **FR-07:** Site presents projects/learning portfolio (`data-section="projects"`) and future study/career plans (`data-section="plans"`): South Korea trip, master's degree abroad, starting a business, becoming a polyglot, and working in the IT/IS field.
- **FR-08:** Site presents contact/professional links (`data-section="contact"`) and a concise privacy statement (`data-section="privacy"`) without exposing private identifiers.

## 4. Non-Functional Requirements (NFR)
- **NFR-01 (Responsiveness):** Layout adapts cleanly to desktop and mobile viewports with zero horizontal scrolling at 375 px width.
- **NFR-02 (Usability):** Navigation and language switching work intuitively without getting lost across sections/pages.
- **NFR-03 (Accessibility):** Every page includes `<meta charset="utf-8">`, a viewport meta tag, a meaningful `<title>`, accessible navigation, and `alt` text on every image.
- **NFR-04 (Privacy):** No phone numbers, home addresses, grades, personal documents, private photos, or third-party personal data without permission are published.
- **NFR-05 (Security):** Served over HTTPS with no broken links, missing files, insecure `http://` assets, or secrets/credentials in code or git history.
- **NFR-06 (Performance):** Lightweight static frontend assets load promptly over HTTPS on InfinityFree.
- **NFR-07 (Maintainability):** Semantic HTML, modular CSS/JS, and structured translation dictionaries make updates straightforward.

## 5. User Stories and Acceptance Criteria
- **US-01** (parent: `FR-01`, iteration: `1`): As a visitor, I want to read the site in Russian.
  - **AC-01:** Given the site is open, When I click `[data-testid="lang-ru"]`, Then visible text is in Russian and `<html lang="ru">` is set.
- **US-02** (parent: `FR-01`, iteration: `1`): As a visitor, I want to switch the site to Kazakh and English with proper character rendering.
  - **AC-02:** Given the site is open, When I click `[data-testid="lang-kk"]` or `[data-testid="lang-en"]`, Then text switches to Kazakh or English respectively, Kazakh diacritics render properly, and `<html lang>` updates to `kk` or `en`.
- **US-03** (parent: `FR-04`, iteration: `1`): As a visitor, I want to see KBTU Information Systems background and high school "Altyn Belgi" achievement clearly.
  - **AC-03:** Given the education section (`[data-section="education"]`) is viewed, When I read the content, Then KBTU, Information Systems, admission in 2024, full grant, and Secondary School No. 1 ("Altyn Belgi") are clearly presented.
- **US-04** (parent: `FR-05`, iteration: `1`): As a visitor, I want to browse completed courses from semesters 1 to 5.
  - **AC-04:** Given the subjects section (`[data-section="subjects"]`) is viewed, When I switch semesters or view the list, Then the courses from Semesters 1–5 are displayed accurately without layout breakage.
- **US-05** (parent: `FR-06`, iteration: `2`): As a visitor, I want to learn about hobbies, volunteering at FC Kairat, and interests.
  - **AC-05:** Given the activities section (`[data-section="activities"]`) is viewed, When I read the section, Then theater, FC Kairat volunteering, drawing, mountains/nature, and doramas are clearly shown.
- **US-06** (parent: `FR-07`, iteration: `2`): As a visitor, I want to read about projects and future study, travel, business, language, and career plans.
  - **AC-06:** Given the projects and plans sections (`[data-section="projects"]`, `[data-section="plans"]`) are viewed, When I read the content, Then plans for South Korea, master's abroad, starting a business, becoming a polyglot, and career in IT/IS are clearly presented.

## 6. Prioritized Backlog and Iterations
- **Iteration 1 (Core structure, trilingual i18n, education & coursework):** `FR-01`..`FR-05`, `NFR-01`..`NFR-03`, `US-01`..`US-04`.
- **Iteration 2 (Activities, plans, contact/privacy, QA, security & HTTPS launch):** `FR-06`..`FR-08`, `NFR-04`..`NFR-07`, `US-05`..`US-06`, testing, review, and InfinityFree deployment.
