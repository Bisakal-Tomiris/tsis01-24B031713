# AGENTS.md — AI Assistant Instructions & Engineering Conventions

## Project Context
This repository contains a static trilingual (`kk`, `ru`, `en`) personal website (`src/`) and full software engineering documentation (`docs/`, `ai/`, `submission/`) for KBTU Software Engineering TSIS #01.

## Technical Constraints
- **Stack:** Pure HTML5, CSS3, and Vanilla JavaScript (`src/index.html`, `src/style.css`, `src/script.js`). Do not introduce React, Vite, npm dependencies, or build scripts, as the target host (InfinityFree `htdocs/`) serves static files directly.
- **Multilingual Support:** Every user-facing label, heading, paragraph, button, form validation message, and image `alt` text must have complete, accurate translations in Kazakh (`kk`), Russian (`ru`), and English (`en`).
- **DOM & Testing Markers (Do Not Remove):**
  - Language buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
  - Mobile menu toggle (if applicable): `data-testid="menu"`.
  - Content sections: `data-section="intro"`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
  - Switching language must update `document.documentElement.lang`.

## Security & Privacy Rules
- Never insert phone numbers, home addresses, student transcripts, passwords, or API keys into source code or documentation.
- All external links and assets must load over `https://`.

## Acceptance Criteria Checklist
1. Zero console errors and zero broken links/assets.
2. Responsive layout verified at `375px` mobile width without horizontal overflow.
3. Every `<img>` or visual asset includes descriptive `alt` text.