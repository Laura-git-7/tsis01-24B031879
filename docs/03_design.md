# Software Design and Architecture — TSIS #01

## 1. Architecture Overview
The website is built as a responsive single-page React + TypeScript application bundled into static HTML, CSS, and JavaScript assets for HTTPS hosting on InfinityFree (`htdocs/`). Semantic sections (`data-section`) and explicit test attributes (`data-testid`) are separated from localized translation dictionaries (`src/i18n/translations.ts`).

## 2. Sitemap
```text
/ (index.html — Single-Page Responsive Portfolio with Sticky Navigation)
├── #intro      [data-section="intro"]      — Hero bio & language switcher (kk / ru / en)
├── #education  [data-section="education"]  — KBTU (IS, 2024, full grant) & School No. 1 ("Altyn Belgi")
├── #subjects   [data-section="subjects"]   — Completed coursework (Semesters 1–5 filterable view)
├── #activities [data-section="activities"] — Theater, FC Kairat volunteering, drawing, mountains, doramas
├── #projects   [data-section="projects"]   — Academic & web development portfolio
├── #plans      [data-section="plans"]      — South Korea, master's abroad, business, polyglot, IT career
├── #contact    [data-section="contact"]    — Public GitHub & safe contact links
└── #privacy    [data-section="privacy"]    — Privacy & non-disclosure statement
```
3. Low-Fidelity Wireframes (Desktop & Mobile 375px)
Desktop Layout (>= 1024px)
Plaintext
+-----------------------------------------------------------------------+
| [LM] Laura Maratkyzy    Intro | Edu | Subjects | ...   [Қаз][Рус][Eng]|
+-----------------------------------------------------------------------+
| HERO [data-section="intro"]: Name, Student ID, Summary       [  LM  ] |
+-----------------------------------+-----------------------------------+
| EDUCATION [data-section="edu"]    | School No. 1 ("Altyn Belgi")      |
| KBTU (2024, Full Grant, IS)       |                                   |
+-----------------------------------+-----------------------------------+
| SUBJECTS [data-section="subjects"]: [All] [S1] [S2] [S3] [S4] [S5]    |
| [Semester 1 Card]        [Semester 2 Card]        [Semester 3 Card]   |
+-----------------------------------------------------------------------+
| ACTIVITIES [data-section="activities"] & PROJECTS [data-section="proj"] |
+-----------------------------------------------------------------------+
| PLANS [data-section="plans"]                                          |
+-----------------------------------------------------------------------+
| CONTACT [data-section="contact"]  | PRIVACY [data-section="privacy"]  |
+-----------------------------------------------------------------------+
Mobile Layout (375px)
Plaintext
+-----------------------------------+
| [LM] Laura       [Menu data-testid]|
+-----------------------------------+
| (Expanded Drawer):                |
| Nav Links + [Қаз] [Рус] [Eng]     |
+-----------------------------------+
| HERO [data-section="intro"]       |
| Single-column stacked text        |
+-----------------------------------+
| EDUCATION [data-section="edu"]    |
| Stacked cards (100% width)        |
+-----------------------------------+
| SUBJECTS [data-section="subjects"]|
| Horizontal-scroll-free filter     |
| Stacked semester cards            |
+-----------------------------------+
| ACTIVITIES / PROJECTS / PLANS     |
| Single-column cards               |
+-----------------------------------+
| CONTACT & PRIVACY                 |
+-----------------------------------+
4. Navigation, Language Switching & Storage Mechanism
Navigation: Sticky header with anchor links to each [data-section]. Below 768px, links collapse into a mobile drawer toggled by button[data-testid="menu"].

Language Switching: Clicking [data-testid="lang-kk"], [data-testid="lang-ru"], or [data-testid="lang-en"] updates React context state, sets document.documentElement.lang (kk, ru, or en), updates <title>, and renders all localized strings synchronously.

Storage Approach: Selected language is saved in localStorage with fallback to English (en), requiring no backend server.

5. Design Decisions and Trade-offs
Client-Side Trilingual Context vs. Separate HTML Pages per Language:

Decision: Keep all three translations (kk, ru, en) in a structured TypeScript dictionary (translations.ts) and switch dynamically on a single page.

Trade-off: Slightly larger initial JavaScript bundle compared to separate static HTML files, in exchange for instant switching with zero page reload, guaranteed presence of [data-testid="lang-*"] and [data-section="*"] on the main page, and simple static hosting on InfinityFree.

Vector Icon Glyphs (lucide-react) vs. External Raster Photographs:

Decision: Use clean vector icons with aria-hidden="true" and typographic monogram (LM) instead of external stock or personal photos.

Trade-off: Less visual photography on the page, in exchange for zero copyright/privacy risk, faster load times on free hosting, and zero risk of broken image assets or missing alt attributes.
