# AI workflow and agentic review

## Context given to the agent
- Trilingual (`kk`, `ru`, `en`) personal portfolio website built with React, Vite, and Tailwind CSS.
- Sakura visual palette with pastel pink, lavender, and white gradients and responsive layout down to `375px` width.
- Required test and section markers (`data-testid` for language switches and menu; `data-section` for portfolio sections) and 6 verified images (`intro.jpg`, `theatre.jpg`, `kairat.jpg`, `nature.jpg`, `painting.jpg`, `cooking.jpg`).
- Target hosting on InfinityFree over HTTPS (`htdocs/`) and source repository structure in `tsis01-24B031879` (`src/`).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Keep all `data-testid` and `data-section` attributes intact while updating copy and styles | Accepted | Preserves automated/functional checks and section navigation across `kk`, `ru`, and `en` | `src/src/App.tsx`, `src/src/components/LangSwitcher.tsx`, `T01`/`T04` |
| R-02 | Remove `kbtu.jpg` from Education while keeping KBTU and Altyn Belgi details | Accepted | Keeps Education focused on academic milestones without extraneous media | `src/src/App.tsx`, `src/src/i18n/translations.ts` |
| R-03 | Add cooking/baking activity with `cooking.jpg` and use full-bleed `object-cover` framing | Accepted | Ensures edge-to-edge photos without side letterbox gaps and matches all 6 images | `src/src/App.tsx`, `src/public/cooking.jpg`, `T03` |
| R-04 | Build production bundle via `npm run build`, upload `dist/` to InfinityFree `htdocs/`, and check `375px` HTTPS view | Accepted | Delivers a working HTTPS site with zero horizontal scroll at `375px` and clean source upload in `src/` | `dist/`, InfinityFree `htdocs/`, `T02`/`T05` |
