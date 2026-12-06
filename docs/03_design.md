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
