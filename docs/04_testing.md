# Testing & Verification

- **Live HTTPS check:** Site opens over `https://` without browser security errors.
- **Trilingual switching (`kk`, `ru`, `en`):** Language buttons (`data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`) switch visible copy and update `<html lang="...">`.
- **Sections & markers:** All required `data-section` blocks (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`) and `data-testid="menu"` are present.
- **Media & links:** All 6 images (`intro.jpg`, `theatre.jpg`, `kairat.jpg`, `nature.jpg`, `painting.jpg`, `cooking.jpg`) load cleanly with alt text; GitHub profile links (`https://github.com/Laura-git-7`) work.
- **Mobile layout (`375px`):** Checked in browser DevTools at `375px` width with zero horizontal overflow.
