id: 4
date: 2026-12-06
tool: Gemini
model: Gemini 2.5 Pro
stage: testing

## Prompt summary
Designed the 12-case test suite (`docs/tests.csv`) and requirements traceability matrix (`docs/04_testing.md`) covering language switching, `375px` mobile responsiveness, HTTPS security, and peer walkthroughs.

## Exact prompt
Help me structure a complete 12-test verification suite in docs/tests.csv and traceability matrix in docs/04_testing.md covering AC-01 through AC-06, 375px mobile responsiveness, HTTPS checks, and peer manual testing on https://bisakaltomiris.freedev.app.

## Complete response
Provided 12 structured test cases (`T-01` to `T-12`) mapping every acceptance criterion (`AC-01`–`AC-06`) to concrete test steps, expected outcomes, actual results, and evidence screenshots (`deployed_desktop.png` and `deployed_mobile.png`).

## Output used
Executed all 12 tests on the live HTTPS deployment in Safari and Chrome (including `375px` Responsive Design Mode and peer review with a KBTU classmate) and committed `docs/tests.csv` and `docs/04_testing.md`.

## Problems found
Needed to confirm zero horizontal scrolling at `375px` width on mobile viewports.

## Changes made
Tested `375px` width in Safari Responsive Design Mode, verified single-column card stacking, and recorded `docs/evidence/deployed_mobile.png`.

## Verification sources
Live browser inspection on `https://bisakaltomiris.freedev.app`, Safari Web Inspector, and classmate peer review log (`T-12`).
