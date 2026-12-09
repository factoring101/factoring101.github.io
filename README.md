# factoring101-site

The website at [factoring101.org](https://factoring101.org): Factoring 101, a free,
independent course on factoring. An Astro static site, edited with Claude.

```
npm install
npm run dev      # localhost:4321
npm run build    # astro build + the site check below
npm run preview  # serve dist/ locally
```

## Where things live

| What | Where |
| --- | --- |
| Course lessons (one Markdown file each) | `src/content/learn/` |
| Articles | `src/content/articles/` |
| Podcast episodes | `src/content/podcast/` |
| Glossary | `src/data/glossary.js` |
| Site name, nav, tagline, homepage steps | `src/data/site.js` |
| Colours, fonts, shared styles | `src/styles/global.css` |
| Pages | `src/pages/` |
| Logo, favicons | `public/brand/`, `public/` |

To add an article, add a Markdown file in `src/content/articles/` with
`title`, `summary` and `date` at the top. A podcast episode works the same way
in `src/content/podcast/` (`episode`, `title`, `summary`, `date`, and an
`audioUrl` or `youtubeUrl`).

## The site check

`scripts/check-site.mjs` runs after every build against the real files in `dist/`
and fails the build if a page:

- has more or fewer than one `<h1>`, or no title or meta description;
- links to a page on this site that doesn't exist;
- names a factoring company the site must stay separate from;
- uses a colour gradient (brand rule).

Content still owed by the owner is marked with the `Placeholder` component.
Visitors don't see it, and the build lists every outstanding item.

## Rules

See `CLAUDE.md`. In short: independent brand, never invent facts or numbers,
cite sources, and education only (not advice).

## Hosting

GitHub Pages, from `.github/workflows/deploy.yml`. Every push to `main` builds,
checks and publishes. Pull requests are built and checked but not published.
`public/CNAME` holds the custom domain, `factoring101.org`.
