// The site is live at factoring101.org, so search engines are invited in.
// To hide a build from search engines (e.g. a test copy), set the Actions
// variable SITE_URL to any address that is not factoring101.org.
export function GET() {
  const live = (process.env.SITE_URL || 'https://factoring101.org').includes('factoring101.org');
  const body = live
    ? 'User-agent: *\nAllow: /\n\nSitemap: https://factoring101.org/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
