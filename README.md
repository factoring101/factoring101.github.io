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

Every kind of content is a folder of Markdown files. The file name becomes the URL.

| What | Folder | Shows up at |
| --- | --- | --- |
| Contributors (name, role, affiliation, photo) | `src/content/contributors/` | `/contributors/` and every byline |
| Topics (title, summary, date, author, types) | `src/content/posts/` | `/topics/` (grouped by type of factoring), the homepage and each type page. The contributor is shown at the end of each topic |
| Kinds of factoring | `src/content/types/` | `/factoring/` |
| News (title, date, source, sourceUrl) | `src/content/news/` | `/news/` |
| Events (title, start, location, organizer, url) | `src/content/events/` | `/events/` |
| Podcast episodes | `src/content/podcast/` | `/podcast/` |
| Basics explainers | `src/content/learn/` | `/learn/` |
| Glossary | `src/data/glossary.js` | `/glossary/` |
| Site-wide text, links still owed | `src/data/site.js` | everywhere |
| Colours, fonts, shared styles | `src/styles/global.css` | everywhere |

The fields each folder needs are listed in `src/content.config.ts`. A post's
`author` is a contributor's file name, and its `types` are file names from
`src/content/types/` (e.g. `[freight, invoice]`).

### Publishing a contributor's post

1. Add the contributor once: `src/content/contributors/jane-doe.md`. For their
   photo, save a square headshot as `public/people/jane-doe.jpg` and add
   `photo: /people/jane-doe.jpg`. It then shows on their profile, on every post
   card and on their posts. Without a photo, their initials show instead.
2. Add the post: `src/content/posts/my-post.md` with `author: jane-doe`.
3. Open a pull request; merging it publishes the post.

With Claude, just paste the draft and say who wrote it.

## The "Join the community" button

Set `communityUrl` in `src/data/site.js` to the link readers should join (for
now the Beehiiv community sign-up). The button then appears in the header, on the home
page and on the community page. While it is empty the button is hidden.
Set `linkedinPageUrl` to the Factoring 101 LinkedIn page and a "Follow us on
LinkedIn" button appears beside it (and both links go in the footer).

## The site check

`scripts/check-site.mjs` runs after every build against the real files in `dist/`
and fails the build if a page:

- has more or fewer than one `<h1>`, or no title or meta description;
- links to a page on this site that doesn't exist, or shows an image (such as a
  contributor photo) that isn't in `public/`;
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

**Live:** the site is served at https://factoring101.org (`public/CNAME`, custom
domain under Settings > Pages, DNS at the registrar pointing at GitHub Pages).
The old address https://factoring101.github.io forwards there. `robots.txt`
invites search engines in.

DNS records for factoring101.org (at the registrar):

| Type  | Host / Name | Value                    |
|-------|-------------|--------------------------|
| A     | @           | 185.199.108.153          |
| A     | @           | 185.199.109.153          |
| A     | @           | 185.199.110.153          |
| A     | @           | 185.199.111.153          |
| CNAME | www         | factoring101.github.io   |

To build a hidden test copy elsewhere, set the Actions variable `SITE_URL` to
that address: the build then tells search engines to stay away.
