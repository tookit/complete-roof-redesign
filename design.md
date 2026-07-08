# Complete Roofing Services (Wgtn) Ltd — Redesign Brief

Source: http://www.completeroofing.co.nz/
Contact: 0800 476 638 · Wellington, NZ · Director: Danny Tafeamaalii, 36+ yrs experience

## 1. Audit of current site

- Built on concrete5 5.4.2.2 (dated CMS), table-based layout — will break or look cramped on mobile.
- Raw SEO keyword lists ("Roof Roofer Roofing New Roof...") dumped visibly into page content/meta — hurts credibility and readability.
- No clear visual hierarchy: hero is just a thumbnail photo carousel, no headline, no single CTA.
- Real trust signals exist but are buried: Licensed Building Practitioner (LBP), Roofing Association of NZ (RANZ) member, HazardCo member, Worksafe NZ compliance, 36-year history, no-obligation guarantee on new work — none of this is surfaced above the fold.
- Services (New Roofs, Re-Roofing, Scaffolding, Consultation, Products, Insulation, Spouting/Guttering) are listed but not explained or differentiated.
- Materials named repeatedly in copy: Colorsteel, Colorcote, Longrun, Butynol/rubber roofing — strong material vocabulary to design around.
- Regions served: Wellington, Porirua, Hutt Valley, Kapiti Coast, Wairarapa, Horowhenua.
- Logo not accessible for pixel extraction (domain outside my sandboxed network allowlist) — palette below is derived from the subject (Colorsteel roofing) instead. Swap-ready if the logo file is supplied.

## 2. Brief

**Subject:** A 36-year-old Wellington roofing contractor — licensed, certified, family-run, works in Colorsteel/Longrun/Butynol.
**Audience:** Wellington-region homeowners and commercial property managers who need a re-roof, repair, or new roof and are choosing based on trust, licensing, and proof of workmanship — not price alone.
**Page's one job:** Get a visitor to request a free written quote by phone or form, having first believed this is a licensed, insured, experienced crew.

## 3. Design tokens

**Color — updated to actual logo colors (supplied by client: primary `#FEDA00`, secondary `#999998`)**
| Token | Hex | Use |
|---|---|---|
| Ink | `#1C2023` | Primary dark background, header, footer, hero |
| Steel | `#999998` | Logo secondary grey — muted UI, borders |
| Steel-light | `#C7C7C6` | Grey text on dark backgrounds |
| Fog | `#F1F1F0` | Light section background (neutral grey tint, matches logo grey family) |
| Oxide | `#FEDA00` | Logo primary yellow — full brightness. Used as backgrounds, borders, and text **only on dark ink backgrounds** (hazard-tape/safety-yellow read) |
| Oxide-text | `#8A6D00` | Dark-gold variant of the same yellow — used for small text/borders **on light/white backgrounds**, since full-brightness `#FEDA00` washes out and fails contrast against light fog/white |
| Signal | `#FEDA00` | Alias of Oxide, used for hover states on dark backgrounds |

Rule of thumb applied throughout: bright `#FEDA00` reads as a hazard/safety-yellow accent against the dark ink — appropriate for a trade brand — but the same hex loses all legibility as text or a thin border against white or light-fog sections, so those spots use the dark-gold `#8A6D00` instead. Large-area yellow blocks (buttons, CTA band, corrugated divider stripes) stay at full brightness regardless of context, since saturated blocks don't have the same legibility problem as thin foreground marks.

**Logo verification (from uploaded `logo.png`, pixel-extracted via PIL):** yellow triangle `#FCDB05` (essentially identical to the supplied `#FEDA00` — the tiny delta is anti-aliasing), mid-grey triangle `#999998` (exact match to the supplied secondary), and a third, darker shadow-facet grey `#757474` visible in the mark itself. The real logo file is now embedded directly in the header as a base64 data URI (keeps the deliverable a single file) sitting on a light "fog" plate, since the logo's grey wordmark assumes a light background and would lose contrast placed directly on the dark ink header.

**Type**
- Display: **Barlow Condensed**, weight 700/900 — condensed, stamped-steel character for headlines; echoes rolled roofing profile sheet proportions.
- Body: **Inter** — clean, high-legibility trade-professional text.
- Utility/mono: **IBM Plex Mono** — used only for certification codes, phone numbers, material specs, region tags. Signals "documented and licensed," not decorative.

**Layout concept**
```
[ header: logo | nav | phone number in mono | CTA button ]
[ hero: condensed headline + subhead + CTA  |  corrugated-profile graphic panel ]
[ trust strip: LBP · RANZ · HazardCo · 36 yrs · free written quote ]
[ services grid: 6 cards, each tagged with the material it uses ]
[ corrugated divider (signature) ]
[ process: Quote -> Install -> Warranty (real sequence, numbered) ]
[ regions served: tag list ]
[ testimonial / proof strip ]
[ CTA band: phone + form ]
[ footer: certifications, regions, contact ]
```

**Signature element**
A repeating zigzag "roofing profile" line (literal cross-section of corrugated/trapezoidal roofing sheet, drawn in SVG) replaces plain hairline dividers between sections. It appears once, deliberately, as the section-break motif — not scattered as decoration — so the one recognizable material of the trade (the sheet profile) is what the page is visually built from.

## 4. Self-critique against generic AI-design defaults

- Rejected warm cream + terracotta (#D97757-adjacent) — too soft/lifestyle for a trade contractor; swapped for charcoal + oxide red, which reads as primer/steel rather than "Claude orange."
- Rejected near-black + neon accent — reads as tech/SaaS, not construction trade.
- Only numbered the genuine process (Quote → Install → Warranty); service cards are NOT numbered since they aren't sequential — tagged with material/spec instead.
- Corrugated-profile motif is drawn from the literal product (roofing sheet cross-section), not a generic wave/blob shape.
