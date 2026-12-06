id: 1
date: 2026-12-06
tool: Gemini
model: Gemini 2.5 Pro
stage: planning

## Prompt summary
Analyzed TSIS #01 specifications, privacy boundaries, required DOM markers (`data-testid`, `data-section`), and structured a single-shot static architecture prompt for Bolt.new.

## Exact prompt
Analyze the TSIS #01 Software Engineering criteria and design a complete requirements and prompt specification for my trilingual personal portfolio (Kazakh, Russian, English) covering my education at KBTU and Daryn Specialized School, completed courses, projects, activities, plans, contact form, and privacy statement without exposing private data.

## Complete response
Defined 8 required sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), language switcher test IDs (`data-testid="lang-kk"`, `lang-ru`, `lang-en`), strict privacy exclusions (omitting phone number and residential address), and a pure static HTML5/CSS3/Vanilla JS architecture ready for InfinityFree `htdocs/` deployment.

## Output used
Used the structured specification to populate `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`, and formulate the exact initial generation prompt for Bolt.new.

## Problems found
Initial draft risked including personal contact details and required strict DOM test attributes for automated browser grading.

## Changes made
Removed any phone number or address fields from the planned contact section and explicitly mandated `data-testid` and `data-section` attributes in the specification.

## Verification sources
Cross-checked against `TSIS #01 Submission Guide.pdf` ("Website rules for automated checks") and `Lesson 14 - Software Engineering - TSIS 01.pdf`.
