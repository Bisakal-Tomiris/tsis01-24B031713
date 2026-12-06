# TSIS #01 — Trilingual Personal Portfolio Website

Personal portfolio website built for the **Software Engineering** course at **Kazakh-British Technical University (KBTU)** using a traceable AI-assisted (vibe-coding) engineering workflow.

- **Author:** Bisakal Tomiris (`24B031713`)
- **Group:** Tue, 13 - 16
- **Live Website (HTTPS):** https://bisakaltomiris.freedev.app
- **Repository:** https://github.com/Bisakal-Tomiris/tsis01-24B031713

## Project Scope
A responsive static web portfolio presenting academic background (KBTU and Daryn Specialized School), completed university coursework, extracurricular and volunteer leadership, software projects, future career plans, safe contact links, and a privacy notice in **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)**.

## Repository Structure
- `src/` — Static website source files (`index.html`, `style.css`, `script.js`) deployed to InfinityFree `htdocs/`.
- `docs/` — Requirements, privacy review, architecture & UML diagrams, test logs, AI review, deployment report, reflection, and checkpoints.
- `ai/` — Six documented AI engineering exchanges (`exchange-01.md` to `exchange-06.md`).
- `submission/` — Compiled PDF reports, demo metadata, source links, and summary presentation.
- `submission.json` — Structured submission metadata.

## Local Preview & Commands
No build step or package manager is required.
- **Local run:** Open `src/index.html` directly in a browser or run `python3 -m http.server 8000` inside `src/`.
- **Deployment:** Upload contents of `src/` directly into the `htdocs/` folder on InfinityFree via File Manager.

## Conventions & Acceptance Criteria
- Semantic HTML5 with `<meta charset="utf-8">`, responsive viewport meta tag, and zero horizontal scrolling at `375px`.
- Required automated testing markers: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`, and `data-section` attributes for all 8 required sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- Dynamic language switching updates visible text and `<html lang="...">`.
- Strict privacy hygiene: no personal phone numbers, home addresses, grades, or secrets committed.