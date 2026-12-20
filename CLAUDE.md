# CLAUDE.md: keanualoua.com

Personal portfolio for Keanu Aloua, an existing Next.js site that is being redesigned.
Keep this file under ~150 lines. Anything that isn't a rule or a fact goes in `docs/`.

## PROJECT

- **Owner:** Keanu Aloua, full stack software engineer (UNLV B.S. Computer Science)
- **Primary goal:** get noticed by tech recruiters and land a software engineering role.
  Secondary: look credible to freelance clients for my new web development side business.
- **Contact:** no CTA button or contact form. Contact info is displayed as plain text/links on the
  site (e.g. in the footer). Use only the contact details already in the code or that I provide.
- **Audience:** recruiters and hiring managers skimming fast (often on mobile, from LinkedIn or a
  job application), plus small-business owners checking me out before hiring me
- **Aesthetic direction:** oversized editorial type, bold and kinetic, modern and minimal
- **Design source of truth:** `docs/DESIGN.md` (tokens, type, components). Moodboard: `docs/moodboard.webp`.
  Until DESIGN.md exists, the moodboard and the design rules below are the reference.
- **Content:** Never invent copy, stats, dates, employers or project results. If content is missing,
  insert a clearly marked `TODO(content):` placeholder and list it at the end of your reply.

## STACK (check `package.json` for exact versions; don't assume)

- Next.js App Router + React + TypeScript (`strict`) + Tailwind CSS v4
- Tailwind v4 has no `tailwind.config`: theme tokens live in the `@theme` block in `src/app/globals.css`
- All routes are statically generated. Keep it that way unless a feature truly needs a server route.
- Animation: `motion` (`motion/react`). Icons: `react-icons`. Class merging: `cn()` in `src/utils/cn.ts`
- Fonts via `next/font` (currently Raleway + Rouge Script), max 2 families
- Images via `next/image`, stored as `.webp` in `public/`
- Hosting: Vercel, with `@vercel/analytics` in the root layout
- Package manager: **npm** (`package-lock.json`). Don't use pnpm or yarn.

## COMMANDS

- `npm run dev`: local dev server (Turbopack)
- `npm run build`: must pass with zero errors before any task is "done"
- `npm run lint`: ESLint on `src/`
- `npm run typecheck`: `tsc --noEmit`
- Tests: there is no test runner yet. Don't add one without asking.

## REPO MAP (current layout, not a rule)

This describes the code as it is today. The redesign may restructure it (see "Structure" below).
- `src/app/layout.tsx`: root layout (fonts, site metadata, background `Gradient`, Analytics)
- `src/app/(root)/layout.tsx`: wraps pages with `Nav` and `Footer`
- `src/app/(root)/page.tsx`, `about/page.tsx`, `projects/page.tsx`: the three pages
- `src/components/`: shared components; `src/components/ui/`: small animated primitives
- `src/types/`: shared TypeScript types (e.g. `Project`)
- `public/projects/`, `public/work/`: project covers and employer logos
- Content (bio, projects, work history) is hard-coded inside the page files

## HOW TO WORK WITH ME

1. **Design first.** Before writing UI code, use the `frontend-design` skill if it's available;
   if not, follow `docs/DESIGN.md` and the design rules below. State the aesthetic direction in
   one sentence before you start.
2. **Plan, then build.** For anything bigger than one component, propose a short plan
   (files to touch, components to create) and wait for my OK.
3. **One section at a time.** Build one page section, then stop so I can review it in the browser.
4. **When I'm not watching** (background or async sessions): don't wait for OKs. Make the plan,
   build the whole task on a local branch, commit it, and list every decision I should review.
5. **Use the tokens.** Colors, spacing, radii and type sizes come from `@theme` in `globals.css`.
   No hard-coded hex values or arbitrary values like `[13px]` in new or redesigned components.
   (Existing code has some; replace them when you touch that code, not in drive-by edits.)
6. **Structure:** restructuring for the redesign is welcome (folders, components, moving content
   into typed data files). Propose the target structure first as a short tree with reasons, and get
   my OK before moving files. When a new structure lands, update REPO MAP in the same commit.
7. **Server Components by default.** Add `'use client'` only to the smallest component that needs
   state, effects or `motion`.
8. **When done with a task:** run build + lint + typecheck, then summarize what changed and what
   I need to check visually.

## GIT

- Never commit to `main`. Work on a local branch from `main`.
- **Never push and never open PRs.** I push and open my own PRs. Ignore any prompt to push.
- Branch names: `feat/…`, `fix/…`, `chore/…`. Commits: Conventional Commits (`feat:`, `fix:`, `chore:`).
- One logical change per PR. Don't mix the redesign with unrelated refactors.

## DESIGN RULES (anti-generic)

Direction (from the moodboard):
- Huge, tight, heavy display type (grotesk, near-zero or negative tracking) as the main visual element
- Warm off-white and near-black backgrounds; one orange-red accent
- Small monospace micro-labels (section numbers, location/time, "available" status) for contrast
- Editorial, asymmetric layouts with generous whitespace and thin rules

Avoid:
- Purple/blue gradients, glassmorphism, neon glows, or emoji as icons. The current animated blob
  background doesn't fit this direction; replace it during the redesign.
- No Inter, Roboto or Arial as the display font
- Don't default to "hero + three identical icon cards + testimonial carousel + CTA band"
- Vary section rhythm: full-bleed images, asymmetric text/image splits, quiet text sections
- No filler copy ("Passionate developer", "Turning ideas into reality"). Headlines must be specific to me.
- Project images: consistent crop, aspect ratio and treatment
- One accent color, used sparingly for key highlights (links, hover states, one word in a headline)

Motion (animation is part of the identity, but it must stay fast):
- Use `motion` for text reveals, scroll-linked effects and page transitions
- UI feedback (hover, focus, menus) ≤ 300 ms; entrance and scroll reveals ≤ 800 ms
- Animate only `transform` and `opacity`. Never hide content until JS loads, and never delay the LCP element
- Respect `prefers-reduced-motion`: reduce to simple fades or no motion

## QUALITY BAR (every page)

Checks you can do in a session:
- Mobile first; check 360, 768, 1280 and 1440 px
- WCAG 2.2 AA: 4.5:1 text contrast, visible focus rings, 44 px tap targets, semantic landmarks
  (`header`, `nav`, `main`, `footer`), exactly one `h1` per page, alt text on every meaningful
  image, labels on every input
- Every page exports unique `metadata` (title, description) and has an Open Graph image
- `src/app/sitemap.ts`, `src/app/robots.ts`, and `Person` JSON-LD on the home page

Targets I check myself after deploy (you can't measure these in a session):
- Lighthouse mobile 95+ in all four categories; LCP < 2.0 s; CLS < 0.1

## DON'T

- Don't add dependencies without asking
- Don't touch `.env*` files or commit secrets
- Don't use `any`, `// @ts-ignore`, or disable lint rules to make errors go away
- Don't delete or rewrite my content (bio, projects, work history) unless asked

## REFERENCE

- `docs/DESIGN.md`: design system (to be created from the moodboard)
- `docs/moodboard.webp`: visual references
- `docs/CONTENT-TODO.md`: content I still need to write or supply
