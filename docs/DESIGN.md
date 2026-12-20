# DESIGN.md: keanualoua.com

> Design source of truth for the redesign. Claude Code: read this before writing any UI,
> together with the `frontend-design` skill if it's available. Use only the tokens defined in
> the theme block below. No new colors, fonts or arbitrary values without asking.
> Lines marked `TODO(keanu)` are open decisions. Use the default written next to them until answered.

## 1. Direction

**"The type is the portfolio."** An editorial, poster-like site where oversized, heavy type does
the work that images do on most portfolios. It reads like a confident engineer's résumé set as a
magazine spread: huge name and headlines, small monospace labels, lots of space, and motion that
makes the type feel alive.

- Mood: bold, kinetic, precise, quietly confident
- Not: a template dev portfolio (centered avatar + skill bars + card grid), a dark neon "hacker"
  theme, a soft pastel SaaS site
- Who it's for: a recruiter who gives it 30 seconds on a phone, and a small-business owner deciding
  whether I'm credible. Both must get **name → what I do → proof (projects, work) → how to reach me**
  without scrolling hunts.
- Keep from the current site: the `HERE: LAS VEGAS / NOW: <time>` micro-labels and the
  letter-reel hover (`StaggerReelText`). They already fit this direction.

## 2. Tokens (Tailwind v4 theme)

This block is the only place hex values live. Copy it into `src/app/globals.css`, replacing the
old `:root` colors and the blob CSS. Everything below refers to tokens by name.

```css
@theme {
  /* Color */
  --color-paper: #E4E5E7;        /* cool silver-grey, light surfaces */
  --color-ink: #0D0D10;          /* near-black, text on paper and dark surfaces */
  --color-muted: #55565C;        /* secondary text on paper */
  --color-muted-dark: #9B9CA3;   /* secondary text on ink */
  --color-line: #C4C5C9;         /* hairline rules on paper; on ink use paper at 15% */
  --color-accent: #6A2BD9;       /* deep violet: text, links, focus and fills on paper */
  --color-accent-light: #A98BFA; /* violet tint: text, links and focus on ink */

  /* Type (variables come from next/font in layout.tsx) */
  --font-display: var(--font-archivo), system-ui, sans-serif;
  --font-sans: var(--font-archivo), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, monospace;

  /* Fluid type scale (see section 4) */
  --text-mega: clamp(4.5rem, 17vw, 16rem);
  --text-mega--line-height: 0.82;
  --text-mega--letter-spacing: -0.05em;
  --text-display: clamp(3rem, 9vw, 8.5rem);
  --text-display--line-height: 0.88;
  --text-display--letter-spacing: -0.04em;
  --text-headline: clamp(2rem, 5vw, 4.5rem);
  --text-headline--line-height: 0.95;
  --text-headline--letter-spacing: -0.03em;
  --text-title: clamp(1.5rem, 2.5vw, 2.25rem);
  --text-title--line-height: 1.1;
  --text-title--letter-spacing: -0.02em;
  --text-lead: clamp(1.125rem, 1.6vw, 1.5rem);
  --text-lead--line-height: 1.45;
  --text-label: 0.75rem;
  --text-label--line-height: 1.3;
  --text-label--letter-spacing: 0.04em;

  /* Motion */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);
}
```

`TODO(keanu)`: fonts are my proposal (see section 4). Violet accent chosen by Keanu; exact hex can be tuned.

## 3. Color

Silver and near-black surfaces, one flat violet accent. Light and dark are **section themes**,
not a site-wide toggle: a page alternates `paper` and `ink` sections the way the moodboard does
(dark hero, light case study body, dark footer). Default: `TODO(keanu)` (default: `ink` hero and
footer, `paper` body).

| Token | Role |
|---|---|
| `paper` | Light (silver) section background; text color on `ink` sections |
| `ink` | Dark section background; text color on `paper` sections |
| `muted` / `muted-dark` | Secondary text, captions, metadata on paper / ink |
| `line` | 1px rules between rows and sections on paper |
| `accent` | Violet on **paper**: link hover, one highlighted word, focus ring, status dot. Also a solid fill behind `paper` text (e.g. a selected state) |
| `accent-light` | The same jobs on **ink** |

The violet is always **flat**: one solid color, no gradients, no glow, no transparency tricks.
That's what keeps purple personal instead of "AI template".

**Contrast (computed with the WCAG 2.x formula):**
- `ink` on `paper`: 15.4:1 ✓ all text
- `muted` on `paper`: 5.8:1 ✓ all text
- `muted-dark` on `ink`: 7.1:1 ✓ all text
- `accent` on `paper`: 5.6:1 ✓ all text
- `paper` on `accent`: 5.6:1 ✓ all text (text on a violet fill)
- `accent-light` on `ink`: 7.2:1 ✓ all text
- ✗ `accent` on `ink`: 2.7:1. Never for text, icons or focus rings on dark sections; use `accent-light`
- ✗ `accent-light` on `paper`: 2.2:1. Never for text on light sections; use `accent`

Rule: one accent moment per screen. If everything is violet, nothing is.

## 4. Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display (name, headlines) | Archivo | 800–900 | Variable `wdth` axis: use 100–112 for display, uppercase, tight tracking |
| Body and UI | Archivo | 400, 500 | Normal width, sentence case |
| Labels, numbers, metadata | JetBrains Mono | 400, 500 | Uppercase, `text-label`, `tabular-nums` for dates and times |

Load with `next/font/google` (self-hosted, `display: swap`, Archivo with `axes: ['wdth']`).
Two families total, which drops Raleway and Rouge Script.
`TODO(keanu)`: keep the Rouge Script "A" in KEANU as a signature? (default: drop it; the moodboard
is all grotesk. Keeping it would make it the one script exception, logo only.)

**Scale** (fluid, so there's no separate mobile/desktop column):

| Token | Size range | Use |
|---|---|---|
| `text-mega` | 72 → 256 px | My name on the home hero, the big footer contact links. One per page max |
| `text-display` | 48 → 136 px | Page titles (WORK, ABOUT), project names on case study heroes |
| `text-headline` | 32 → 72 px | Section headlines |
| `text-title` | 24 → 36 px | Project rows, job titles |
| `text-lead` | 18 → 24 px | Intro paragraphs |
| `text-base` | 16 → 18 px | Body (Tailwind default, bump to 18 px at `md`) |
| `text-label` | 12 px | Mono micro-labels. Never smaller; never for sentences |

- Display text may break words across lines deliberately (KEA / NU), but never mid-syllable in
  sentences, and the accessible text must stay whole (`aria-label` when split into spans).
- Body line length: 45–70 characters (`max-w-prose`).
- Check `text-mega` at 360 px: the longest word must fit without horizontal scroll.

## 5. Layout and grid

- **Grid:** 12 columns, `gap-x-4` mobile / `gap-x-6` desktop. Mobile collapses to 4 columns.
- **Edges:** full-bleed with page padding `px-4` mobile, `px-8` desktop. No narrow centered
  container for the whole page; text blocks are constrained, headlines are not.
- **Asymmetry:** headlines start at column 1 and can span all 12. Body text sits in columns 5–11
  or 7–12, never centered. Labels sit in columns 1–3 beside the content they describe.
- **Rhythm:** section padding `py-24` mobile, `py-40` desktop. Alternate a loud section (mega type,
  full-bleed image) with a quiet one (one paragraph, lots of space).
- **Rules:** 1px `line` (or `paper/15` on ink) between list rows and above section labels. No
  cards with shadows; separation comes from rules, space and surface color.
- **Radius:** 0. Sharp corners everywhere except the status dot.

## 6. Imagery

- Project covers: one aspect ratio, **3:2**, exported at 1600 px wide WebP/AVIF. (Current covers
  vary between ~10:7 and 10:7.5, so re-export them.)
- Treatment: full color, no rounded corners, no drop shadows, no device mockup frames unless the
  same frame is used for every project.
- Portrait (`me.webp`): re-export at ~1200 px tall (the current file is 3024×4032). Used at most once,
  on About.
- Logos of past employers: monochrome (`ink` or `paper`) in a grid, same optical size.
- All images via `next/image` with explicit `sizes`; the hero image, if any, gets `priority`.

## 7. Components

- **Micro-label:** `font-mono text-label uppercase`, `muted`/`muted-dark`. Formats: `01 / CONTEXT`,
  `HERE: LAS VEGAS`, `NOW: 2026-12-20 21:14:03`, `(2024–2025)`.
- **Section header:** micro-label (`04 / DEFINING THE PRODUCT`) above a `text-headline`, with a
  1px rule above the label.
- **Nav:** name/logo left, links right (Work, About), micro-labels for location and live time.
  Mobile: full-screen menu with `text-display` links that reveal line by line. No backdrop blur.
- **Status label:** mono label with an `accent`/`accent-light` dot: `AVAILABLE FOR FREELANCE`.
  `TODO(keanu)`: show it, and with what wording? (default: hidden until you confirm)
- **Project index row:** full-width row separated by rules. Columns: number (`01`), project name
  (`text-title`, uppercase), role, years, arrow. Desktop hover: the name shifts right 8 px, the arrow
  turns `accent-light` (or `accent` on paper), and the 3:2 cover follows the cursor in a fixed-size frame. Mobile: the cover shows
  inline above the name. The whole row is one link (to the case study, or out to the live site).
- **Work history list:** same row pattern as projects: company, role, years, with logos in the
  About page grid.
- **Keyword ticker:** one line of mono labels scrolling horizontally (e.g. tech stack, or a case
  study's flow). Pauses on hover; static and wrapped under reduced motion.
- **Stat row:** up to 3 stats, number in `text-display` mono-tabular, one-line label below. Numbers
  only from real content (e.g. "400+ translations", "$4,000+ raised"). No icons.
- **Contact block (footer):** `ink` section. Huge `text-mega`/`text-display` links (EMAIL, LINKEDIN,
  GITHUB) with the letter-reel hover, plus the email address written out as plain text so it can be
  copied. No form, no button. Bottom row: copyright and local time in mono labels.
- **Text link:** underline 1px offset 4px; hover thickens to 2px and turns `accent` (paper) or `accent-light` (ink).
- **Focus:** 2px `accent` (paper) or `accent-light` (ink) outline with 3px offset on every
  interactive element. Never remove outlines.

## 8. Case study page

Route `/projects/[slug]`, statically generated from typed content in `src/content/`. Structure
follows the [project page template](https://claude.ai/artifact/DSwKcSUm8FQQ1R9vuiS1mm): 700–900
words, each section = micro-label + one-line headline + one short paragraph + one structured block.

| # | Section | Layout |
|---|---|---|
| 01 | Hero | `ink`. Label `01 / DOMAIN`, name in `text-display`, tagline in `text-lead`, cover full-bleed below |
| — | Product map | 4 mono label/value pairs in a row (Role, Scope, Stack, Years), rules above and below |
| — | Page nav | Sticky on desktop (left columns): Context · Problem · Define · Structure · Decisions · Solution · Outcome · Impact. Active item in `accent` |
| 02 | Overview | Headline + paragraph |
| 03 | Problem | Headline + paragraph |
| 04 | Defining the product | Paragraph + 3 numbered principles in columns |
| 05 | System design | Paragraph + numbered step flow (`01 → 06`) built from mono labels and rules, not screenshots |
| 06 | Key challenge | X vs. Y headline + Thinking / Decision / Result trio |
| 07 | Solution | 2–3 numbered journeys as ordered lists |
| 08 | Outcome | Paragraph + 2 numbered insights |
| 09 | Success criteria | Table of metric / result / what it measures. Label targets as targets |
| 10 | Next project | Full-width `ink` link row with the next project's name in `text-display` |

## 9. Motion

Named patterns. Build each once as a component or hook, then reuse it.

| Pattern | What it does | Timing | Reduced motion |
|---|---|---|---|
| `reel` | Letters roll up to a duplicate on hover (current `StaggerReelText`) | 300 ms, 15 ms stagger, `ease-out-expo` | Color change only |
| `line-reveal` | Headline lines rise from behind a mask (`overflow-hidden`, y 100% → 0) | 700 ms, 80 ms stagger per line, `ease-out-expo`, once on scroll-in | Fade 200 ms |
| `fade-rise` | Paragraphs and blocks fade in and rise 16 px | 500 ms, `ease-out-expo`, once, 20% in view | Visible immediately |
| `ticker` | Horizontal marquee | Linear, ~40 px/s, pauses on hover | Static |
| `scroll-scale` | Hero name scales or slides slightly as you scroll past (scroll-linked) | Tied to scroll, max 10% scale | Off |
| `hover-preview` | Project cover follows the cursor on index rows | Spring, stiffness ~300, damping ~30 | Static cover beside row |
| `page-transition` | `TODO(keanu)` (default: off) | — | Off |
| `custom cursor` | `TODO(keanu)` (default: off) | — | Off |

- **LCP safety:** the hero `h1` must be visible in the server-rendered HTML. Run its reveal with
  CSS (`@keyframes`, starts at first paint) or skip the reveal on the `h1` and animate the labels
  around it. Never hide it with JS-gated `opacity: 0`.
- Animate only `transform` and `opacity`. Durations: hover/focus ≤ 300 ms, reveals ≤ 800 ms.
- Use `useReducedMotion()` from `motion/react` in every animated component.

## 10. Don't

- No purple-to-blue (or any) gradients, glows, neon, glassmorphism, blurred blobs or emoji icons.
  Violet appears only as a flat accent. (The current blob background goes.)
- No skill bars, percentage meters, or tech logos as a wall of icons
- No centered-everything layout, no "hero + three cards + CTA band"
- No rounded cards, drop shadows or pill buttons
- No CTA button or contact form. Contact info is displayed as text and links
- No filler copy. Use real content from `src/content/` or a `TODO(content):` marker
- No more than one `text-mega` element and one accent moment per screen

## 11. References (moodboard)

Image: `docs/moodboard.webp`. Take only what's listed. Don't copy any site's fonts, logo or layout wholesale.

| Reference | Take | Leave |
|---|---|---|
| dakshgajjar.com (home, project, about) | Dark hero with mega headline, light case study body, mono section labels, numbered project study structure, thin accent line drawings | The fingerprint illustration, orange-red, "I design" copy |
| mikewilcockdesign.com | Name split across two lines, offset left/right, as the hero; small mono metadata in the corners | The side "Honors" tab |
| moisez.com (home, nav) | Huge stacked headline with small inline images, "available" status dot, full-screen menu of giant links | Green status color, location in Montevideo |
| shortscut.com | Bold centered statement as an alternative hero, a single row of proof below it | Client logo strip (I don't have one), inline video chip |
| signal-a.studio | Mixing weights in one statement (bold key words, light rest) | Light/condensed serif-ish mix, centered studio layout |
| jozue.fr | Light page with one solid accent band, plain intro with contact details in columns | The giant background glyph, orange-red |
| david-estrada.dev | Name as a huge footer/hero lockup across the full width | Upwork badge, floating 3D app icons, dark gradient |
| mobius.framer.website | Generous whitespace around a single quote | Testimonial carousel (no testimonials yet) |
