// The build gate. Runs after `astro build` and checks the real files in dist/.
// Fails the build (exit 1) on anything that would embarrass the site in public.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const errors = [];
const placeholders = [];

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const css = files.filter((f) => f.endsWith('.css'));

// Which URLs exist?
const pages = new Set();
for (const f of files) {
  const rel = '/' + relative(DIST, f).replace(/\\/g, '/');
  pages.add(rel);
  if (rel.endsWith('/index.html')) { pages.add(rel.slice(0, -'index.html'.length)); pages.add(rel.slice(0, -'/index.html'.length) || '/'); }
}

// 1. Brand separation: names the site must never mention, kept out of this public
// file. Comma-separated in the BANNED_NAMES Actions variable (Settings > Secrets and
// variables > Actions > Variables) or the environment.
const BANNED = (process.env.BANNED_NAMES || '').split(',').map((n) => n.trim()).filter(Boolean)
  .map((n) => new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));

for (const f of html) {
  const page = relative(DIST, f);
  const src = readFileSync(f, 'utf8');
  const text = src.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');

  // 2. Exactly one <h1>
  const h1 = (text.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${page}: has ${h1} <h1> tags (needs exactly 1)`);

  // 3. Title and meta description
  if (!/<title>[^<]+<\/title>/.test(src)) errors.push(`${page}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(src)) errors.push(`${page}: missing meta description`);

  // 4. No internal link to a page that was not built
  for (const [, href] of src.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith('//')) continue;
    if (!pages.has(href) && !pages.has(href.replace(/\/$/, '')) && !pages.has(href + '/')) {
      errors.push(`${page}: links to ${href}, which does not exist`);
    }
  }

  // 4b. No image (e.g. a contributor photo) pointing at a file that is not in public/
  for (const [, src2] of src.matchAll(/<img[^>]*\ssrc="(\/[^"#?]*)/g)) {
    if (!src2.startsWith('//') && !pages.has(src2)) errors.push(`${page}: shows image ${src2}, which does not exist (check public/)`);
  }

  for (const re of BANNED) if (re.test(text)) errors.push(`${page}: mentions a name on the BANNED_NAMES list`);

  // 5. Placeholders: listed, never shown to visitors by accident
  for (const [, need] of src.matchAll(/<!--PLACEHOLDER: ([\s\S]*?)-->/g)) placeholders.push(`${page}: ${need}`);
  if (/PLACEHOLDER\(/.test(text)) errors.push(`${page}: raw PLACEHOLDER( text is visible on the page`);
}

// 6. Brand colours: no gradients of colour (the graph-paper texture is an SVG, not a gradient)
for (const f of css) {
  const src = readFileSync(f, 'utf8');
  if (/(linear|radial|conic)-gradient\(/.test(src)) errors.push(`${relative(DIST, f)}: uses a CSS gradient (brand rule: no gradients)`);
}

// 7. Search engines: the live site (factoring101.org) must be open to them; any
//    other address (a test copy) must keep them out
const live = (process.env.SITE_URL || 'https://factoring101.org').includes('factoring101.org');
const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
if (!live && !/Disallow: \//.test(robots)) errors.push('robots.txt must block search engines on the test site');
if (live && /Disallow: \/\s*$/m.test(robots)) errors.push('robots.txt blocks search engines on the live site');
if (live && !existsSync(join(DIST, 'CNAME'))) errors.push('CNAME file (factoring101.org) is missing from the live build');

if (placeholders.length) {
  console.log(`\n${placeholders.length} unresolved placeholder(s), hidden from visitors:`);
  for (const p of placeholders) console.log('  - ' + p);
}
if (errors.length) {
  console.error(`\n✗ Site check failed (${errors.length}):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(`\n✓ Site check passed: ${html.length} pages.`);
