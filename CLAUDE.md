# Factoring 101 website — rules for Claude

The website at factoring101.org. Factoring 101 is a free, non-commercial educational
community about factoring (especially invoice factoring): contributor posts, guides to every
kind of factoring, a podcast, news and events.
Tagline: "Factoring, explained."

The owner is not a developer. Explain changes in plain words, and keep the site
simple enough that a one-line request can change it.

## Hard rules

1. **Separate brand.** Factoring 101 is independent. Never mention, link to, copy
   from or borrow branding of any factoring company. No company logos, rates or
   "get a quote" calls to action. Names that must never appear are checked by the
   build (BANNED_NAMES Actions variable).
2. **Extract, never invent.** No testimonial, statistic, rate, fee, advance
   percentage, guest name, quote or review appears unless the owner supplied it or
   it comes from a cited public source. Theme demo content (fake authors, fake
   reviews, fake numbers) is deleted, never reworded.
3. **Mark what is missing.** Content that is still owed is written as
   `<Placeholder need="what we need" />` and listed in `docs/STILL-NEEDED.md`. Never guess.
4. **Education, not advice.** Articles explain; they do not recommend a specific
   provider or give legal, tax or financial advice. Pages that discuss costs carry
   the standard "educational only" note.
5. **Cite sources** for every fact that is not common knowledge (laws, UCC,
   market figures), with a link.

## Brand (full notes: docs/brand-notes.txt)

- Navy `#13233A` (primary, headings, dark backgrounds)
- Orange `#FF6B35` (accent: the "101" badge, buttons, links, highlights)
- Slate `#5B6B80` (secondary text), light gray `#F4F6F9` (section backgrounds), white
- Font: Inter (400/500 body, 700 headings, 800 logo)
- Logos and favicons: `public/brand/`, `public/favicon-*.png`, `public/apple-touch-icon.png`
- Accessibility: white on orange is only 2.9:1, so it is allowed **only** inside the
  logo badge. Buttons and tags on orange use navy text. Body links in orange must be
  underlined, or use navy on light backgrounds.
- No gradients, no stock "handshake" photos.

## Working

- Every change goes through a branch and pull request; merging to `main` publishes
  the site.
- Run `npm run build` before opening a PR; the build must pass.
- One `<h1>` per page. Every page has a title and a meta description.

## Where things live

Content folders (schemas in `src/content.config.ts`): contributors, posts, types, news, events, podcast, learn (basics) under `src/content/`.
Contributor posts: keep the author's voice, fix only clarity and errors; never add facts they didn't give.
Glossary: `src/data/glossary.js`. Shared copy: `src/data/site.js`. Styles: `src/styles/global.css`.
Missing content: `<Placeholder need="..." />` (src/components/Placeholder.astro), never visible text.
Hosting: GitHub Pages via `.github/workflows/deploy.yml`. Test site first (factoring101.github.io, hidden from search);
factoring101.org only when the owner says launch (see README, Hosting).
`scripts/check-site.mjs` is the build gate; never weaken it to get a build through.
