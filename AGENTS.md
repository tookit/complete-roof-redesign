# Complete Roof Redesign — Agent Guidelines

## Project Overview

Static HTML/CSS/JS multi-page site for Complete Roofing Services (Wgtn) Ltd — a Wellington roofing contractor. 4 pages sharing a global `style.css` and `script.js`. No build step, no framework, no package manager.

## Project Structure

```
complete-roof-redesign/
├── index.html          # Home page — hero, services grid, process, CTA
├── about.html          # About page — timeline, credentials, director profile
├── services.html       # Services page — detail rows per service
├── contact.html        # Contact page — info + quote form
├── style.css           # All styles (single file, ~1250 lines)
├── script.js           # Vanilla JS (mobile menu toggle)
├── design.md           # Design brief — source of truth for layout/colors/typography
└── images/
    ├── hero-roof.jpg
    ├── logo_right.png, logo.png
    ├── new-roofs.jpg, re-roofing.jpg, scaffolding.jpg, consultation.jpg,
    │   insulation.jpg, spouting.jpg
    └── org/            # Certification / association logos
```

## Build, Preview & Test Commands

No build step. Serve locally with:

```powershell
# Python
python -m http.server 8000 --directory complete-roof-redesign

# Or npx
npx serve complete-roof-redesign
```

**No automated test suite.** For visual QA:
- Verify at 1440px and 390px viewports
- Check navigation (all 4 pages), form, asset loading, horizontal overflow
- Screenshots go in `qa/`

## Design Source of Truth

`design.md` is the canonical reference for layout, color tokens, typography, spacing, and component behavior. Design tokens in CSS `:root`:

| Token | Value | Usage |
|---|---|---|
| `--ink` | `#1C2023` | Dark backgrounds (header, footer, hero) |
| `--steel` | `#999998` | Muted UI, borders |
| `--steel-light` | `#C7C7C6` | Grey text on dark |
| `--fog` | `#F1F1F0` | Light section background |
| `--oxide` | `#FEDA00` | Accent yellow on dark bg (buttons, CTA band, dividers) |
| `--oxide-text` | `#8A6D00` | Dark-gold text/borders on light bg |
| `--signal` | `#FEDA00` | Hover states on dark backgrounds |
| `--white` | `#F7F6F3` | Off-white card/section bg |

Typography: **Barlow Condensed** (headlines 700/900), **Inter** (body 400-700), **IBM Plex Mono** (utility/codes 500/600).

Layout: centered max-width `1180px` via `.wrap`, full-bleed background bands for header/hero/footer.

## Coding Conventions

### Indentation & Formatting

4 spaces. Preserve existing indentation.

### HTML

- Semantic elements: `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`
- ARIA attributes: `aria-label` on nav, `aria-expanded`/`aria-controls` on menu toggle, `role="presentation"` on decorative dividers
- `role="presentation"` on decorative elements (corrugated dividers)
- One `<h1>` per page; sequential heading order
- `tel:` links for phone numbers
- `defer` on external `<script>` tags
- `onsubmit="return false;"` on forms (client-side only, no backend)
- Google Fonts preconnect in `<head>`

### CSS

- CSS custom properties in `:root` — no preprocessors (Sass, Less) — no CSS-in-JS
- Token naming: `--component-role` (e.g. `--ink`, `--oxide`, `--steel`)
- `clamp()` for fluid typography (e.g. `clamp(42px, 6vw, 72px)`)
- Utilities: `.wrap` (centered max-width container), `.mono` (IBM Plex Mono)
- `transition: property 0.15s ease` pattern for interactions
- `:focus-visible` outline styles for keyboard accessibility
- `:hover` states on all interactive elements
- Responsive breakpoints: 900px (tablet), 560px (narrow mobile)
- `prefers-reduced-motion: reduce` resets scroll-behavior and transitions
- Grid for layouts (`.services-grid`, `.process-grid`, `.proof-grid`, `.footer-grid`)
- `object-fit: contain` on certification logos, `object-fit: cover` on hero/service images
- Shared cross-page components: `.page-hero`, `.breadcrumb`, `.cta-band`, `.corrugated-divider`
- Signature element: corrugated roof-profile divider via `repeating-linear-gradient`
- No gradients, pill buttons, or heavy shadows unless specified in `design.md`

### JavaScript

- IIFE-wrapped: `(function () { ... })()`
- `document.querySelector` / `document.querySelectorAll` — no jQuery
- `addEventListener` for events, `classList.toggle` for state
- ARIA state synchronized with visual state (`aria-expanded` matched to class toggle)
- `{ passive: true }` considered for scroll/touch listeners

### Naming

- HTML pages, CSS classes, asset filenames, images: `kebab-case`
- JS identifiers: `camelCase`
- CSS class naming: descriptive, lowercase, hyphenated (`.trust-item`, `.service-card`, `.cert-logo`, `.tl-row`)

### Accessibility

- Target WCAG 2.2 AA
- Minimum contrast 4.5:1 for normal text
- Visible focus styles via `:focus-visible`
- Images need descriptive `alt` text (describe visible content, not section heading)
- Form inputs need associated `<label>` elements
- Touch targets at least 44×44px on mobile
- Do not convey information with color alone

### Error Handling

- Form submissions: `preventDefault()`, inline status messages, no server error
- Vanilla JS: guard clauses (`if (!toggle || !nav) return;`), no try/catch for UI
- No errors swallowed — let them surface

## Design Patterns

- **Header**: Sticky dark bar, logo left, nav center, phone + CTA right, hamburger ≤900px
- **Hero**: Two-column grid (copy + image panel), large condensed headline, yellow accent
- **Trust strip**: Horizontal bar of trust signals with rotated-square bullets
- **Services grid**: 3-column border-collapsed cards, each tagged with material name
- **Process**: 3 numbered steps in dark section
- **Detail rows** (services page): Alternating `detail-row` / `detail-row.reverse` with code tags
- **Corrugated divider** as section separator (not generic HR)
- **CTA band**: Full-bleed yellow section, phone + button

## Commit Conventions

Imperative messages with project scope: `fix(complete-roof): constrain hero panel height`. Include page name or component in scope.
