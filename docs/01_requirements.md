# 01. Requirements Baseline & Agile Plan (Task #01)

## Project Overview & Target Audience
- **Project:** Trilingual Personal Portfolio Website (`https://bisakaltomiris.freedev.app`)
- **Target Audience:** University instructors, software engineering peers, hackathon/project teammates, and internship recruiters.
- **User Goals:** Quickly review academic background (KBTU, Daryn Specialized School), inspect completed technical coursework and software projects, verify multilingual communication skills (`KK`, `RU`, `EN`), and initiate safe professional contact.

## Scope, Constraints & Exclusions
- **In Scope:** Single-page semantic portfolio with 8 structured sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), dynamic trilingual switching, mobile-first responsiveness (`375px`), and client-side form validation.
- **Technical Constraints:** Hosted on free InfinityFree subdomain (`bisakaltomiris.freedev.app`) over HTTPS; pure static HTML5/CSS3/Vanilla JS without Node.js build steps or paid services.
- **Exclusions:** No server-side database, no user authentication/login portal, and no publication of sensitive personal identifiers (phone number, home address, grades, student ID documents).

## Risks & Mitigation
1. **Untranslated UI fragments across 3 languages:** Mitigated via centralized dictionary keys in `script.js` and manual verification across `kk`, `ru`, and `en`.
2. **Horizontal overflow on narrow mobile screens (`375px`):** Mitigated via fluid CSS containers, responsive grid/flex wrapping, and DevTools `375px` viewport testing.
3. **Accidental exposure of personal data:** Mitigated by strict content classification prior to code generation.

## Agile Backlog & Iterations
Detailed IDs (`FR-01`..`FR-08`, `NFR-01`..`NFR-06`, `US-01`..`US-06`, `AC-01`..`AC-06`) are stored in `docs/requirements.csv`.
- **Iteration 1 (Core Structure & Trilingual Engine):** Built semantic layout with all 8 `data-section` blocks, header language buttons (`data-testid="lang-kk/ru/en"`), core content translations, and responsive CSS.
- **Iteration 2 (Validation, Accessibility & Production Launch):** Added trilingual client-side contact form validation, verified `alt` attributes and `<html lang>` updates, deployed to InfinityFree `htdocs/`, and verified HTTPS delivery.

