# 03. Software Design & Architecture (Task #03)

## Architecture & Language-Switching Mechanism
The application follows a lightweight **Client-Side Static MVC-like Separation**:
- **Structure (`src/index.html`):** Semantic HTML5 single-page layout containing 8 top-level `<section data-section="...">` blocks and persistent navigation with `data-testid="lang-kk"`, `lang-ru`, and `lang-en` controls.
- **Presentation (`src/style.css`):** CSS custom properties for light/dark theme tokens, responsive flexbox/grid layouts, and fluid typography tested down to `375px` width.
- **Behavior & i18n (`src/script.js`):** Stores a structured `translations` dictionary object (`kk`, `ru`, `en`). Selecting a language button updates `document.documentElement.lang`, swaps all `[data-i18n]` text nodes and image `alt` attributes in place without page reload, and persists the preference in `localStorage`.

## Sitemap & Wireframes
- **Sitemap:** Single-page architecture (`index.html`) with anchor navigation (`#intro` → `#education` → `#subjects` → `#activities` → `#projects` → `#plans` → `#contact` → `#privacy`). Editable Mermaid source is saved in `docs/diagrams/sitemap_and_wireframes.mmd`.
- **Desktop vs. Mobile Wireframes:** Desktop (`>=1024px`) displays an inline horizontal top navigation bar and 2-column project/subject cards; Mobile (`375px`) collapses navigation cleanly while keeping `KK / RU / EN` language buttons immediately accessible and stacking all cards into a single vertical column.

## UML Models (Editable Mermaid Sources)
- **Sequence Diagram (`docs/diagrams/sequence.mmd`):** Models visitor interaction when switching languages (`KK`/`RU`/`EN`) and submitting the validated contact form.
- **Component Diagram (`docs/diagrams/component.mmd`):** Models static file dependencies between `index.html`, `style.css`, `script.js`, browser `localStorage`, and InfinityFree HTTPS hosting.

## Key Design Decisions & Trade-Offs
1. **Pure Static Vanilla Stack vs. React/Vite SPA:**
   - *Decision:* Built with pure HTML5, CSS3, and Vanilla JS without a bundler.
   - *Trade-off:* Slightly more manual DOM binding (`data-i18n` attributes) compared to React state, but eliminates `node_modules` build failures, guarantees instant loading on shared InfinityFree hosting, and simplifies manual code inspection.
2. **In-Memory Dictionary i18n vs. Separate HTML Pages (`/kk/`, `/ru/`, `/en/`):**
   - *Decision:* Kept all three languages in a single `index.html` + `script.js` dictionary.
   - *Trade-off:* Initial JS payload is marginally larger by a few kilobytes, but switching languages is instantaneous without losing scroll position or duplicating HTML markup across three files.

