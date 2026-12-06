# 04. Testing, Security & Quality Improvement (Task #06)

## Requirements Traceability Matrix
Every acceptance criterion (`AC-01` to `AC-06`) is mapped to executed test cases recorded in `docs/tests.csv`:

| Acceptance Criterion | Related Requirement | Test Case ID(s) | Status |
|---|---|---|---|
| `AC-01` (Kazakh switch + `<html lang="kk">`) | `FR-01`, `FR-02`, `NFR-02` | `T-01` | PASS |
| `AC-02` (Russian switch + `<html lang="ru">`) | `FR-01`, `FR-02`, `NFR-02` | `T-02` | PASS |
| `AC-03` (English switch + `<html lang="en">`) | `FR-01`, `FR-02` | `T-03` | PASS |
| `AC-04` (Education & Subjects visibility) | `FR-04`, `FR-05` | `T-04` | PASS |
| `AC-05` (Safe HTTPS GitHub external links) | `FR-07`, `NFR-03` | `T-05` | PASS |
| `AC-06` (Trilingual form validation) | `FR-08` | `T-06`, `T-07` | PASS |

## Automated & Manual Verification Summary
- **DOM & Marker Checks (`T-01`–`T-03`, `T-09`):** Verified via browser DevTools Console that `data-testid="lang-kk"`, `data-testid="lang-ru"`, and `data-testid="lang-en"` exist on the header, `<html lang>` updates dynamically on click, and all 8 `data-section` containers (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`) are present.
- **Responsive & Cross-Browser Testing (`T-08`, `T-11`):** Verified at `375px` viewport width in Safari Responsive Design Mode and Google Chrome on macOS (`docs/evidence/deployed_mobile.png`) with zero horizontal overflow.
- **Peer Manual Testing (`T-12`):** Conducted an independent walkthrough with a KBTU classmate on December 6, 2026. The peer tested all three language toggles, checked Kazakh and Russian orthography, verified mobile navigation, and confirmed zero broken links.

## Security & Dependability Review
- **HTTPS Transport (`T-10`):** `https://bisakaltomiris.freedev.app` uses InfinityFree's system-wide SSL certificate; all Google Fonts and external GitHub links use `https://`.
- **Input Validation & XSS Prevention:** Contact form inputs are validated client-side and rendered safely via `textContent` rather than raw `innerHTML`, preventing DOM-based XSS injection.
- **Secret Hygiene & Backup:** Zero API keys, hosting credentials, or private student identifiers are present in `src/` or Git commit history; full source is backed up in public GitHub repository `tsis01-24B031713`.
