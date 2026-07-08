# Complete Roof Redesign

Static HTML/CSS/JS multi-page site for Complete Roofing Services (Wgtn) Ltd — a Wellington roofing contractor with 36+ years of experience.

## Pages

- **Home** (`index.html`) — Hero, services grid, process steps, testimonial, CTA
- **About** (`about.html`) — Timeline, credentials, director profile
- **Services** (`services.html`) — Detail rows per service type
- **Contact** (`contact.html`) — Info + quote form

## Tech Stack

- HTML5 (semantic elements, ARIA)
- CSS3 (custom properties, grid, clamp fluid typography)
- Vanilla JavaScript (IIFE pattern)

No build step, no framework, no package manager.

## Local Preview

```powershell
python -m http.server 8000 --directory .
# or
npx serve .
```

## Design

See `design.md` for the full design brief, color tokens, typography, and layout rationale.
