// The test site (factoring101.github.io) tells search engines to stay away.
// Once SITE_URL is factoring101.org, the live site invites them in.
export function GET() {
  const live = (process.env.SITE_URL || '').includes('factoring101.org');
  const body = live
    ? 'User-agent: *\nAllow: /\n\nSitemap: https://factoring101.org/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
