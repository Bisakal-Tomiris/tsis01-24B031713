# 05. Agentic Code Review & Verification (Task #07)

An AI code review was performed against TSIS #01 functional requirements, automated DOM testing rules, accessibility standards, and InfinityFree deployment constraints. Every suggestion was manually verified before applying changes.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Dynamically update `document.documentElement.lang` (`kk`, `ru`, `en`) alongside visible text when clicking language buttons. | accepted | Required for screen readers and automated browser grading checks. | `src/script.js` (`setLanguage`), `T-01`–`T-03` |
| R-02 | Add explicit `data-section` attributes to all 8 semantic `<section>` blocks and `data-testid="lang-*"` to language controls. | accepted | Ensures deterministic selection during automated Playwright/browser evaluation. | `src/index.html`, `T-09` |
| R-03 | Use `textContent` instead of `innerHTML` when displaying contact form validation and confirmation messages. | accepted | Prevents DOM-based XSS and keeps multilingual string replacement safe. | `src/script.js`, `T-06`, `T-07` |
| R-04 | AI initially suggested adding a `package.json` and Vite build script so Bolt.new's Publish button could deploy the site. | corrected | Corrected by keeping pure static files (`index.html`, `style.css`, `script.js`) without a Node build step, because InfinityFree `htdocs/` serves static HTML directly and requires zero build configuration. | `src/`, `docs/03_design.md`, `T-10` |
| R-05 | AI suggested adding a personal phone number and a simulated login portal (`admin.html`) to showcase authentication. | rejected | Rejected because publishing a phone number violates TSIS #01 privacy rules, and cosmetic login pages without real backend access control receive zero credit. | `docs/02_content_privacy.md`, `src/index.html` |