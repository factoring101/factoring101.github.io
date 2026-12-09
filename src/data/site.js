// Everything the site says in more than one place lives here.
// Rule: extract, never invent. Missing facts use PLACEHOLDER (see src/components/Placeholder.astro).

export const site = {
  name: 'Factoring 101',
  url: 'https://factoring101.org',
  tagline: 'Factoring, explained.',
  description:
    'Factoring 101 is a free, independent guide to invoice factoring and its cousins: plain-English lessons, a glossary, a cost calculator, articles and a podcast.',
  // Contact email is still owed by the owner. Leave null until supplied.
  email: null,
  // A few sentences from the owner on who runs the site and why. Still owed.
  about: null,
};

export const nav = [
  { href: '/learn/', label: 'Learn' },
  { href: '/glossary/', label: 'Glossary' },
  { href: '/tools/true-cost/', label: 'Calculator' },
  { href: '/articles/', label: 'Articles' },
  { href: '/podcast/', label: 'Podcast' },
  { href: '/about/', label: 'About' },
];

export const independence =
  'Factoring 101 is independent and non-commercial. It does not sell factoring, broker deals or recommend providers. Everything here is general education, not legal, tax or financial advice.';

// The four steps on the homepage diagram.
export const howItWorks = [
  { n: '01', title: 'You do the work', body: 'You deliver the goods or finish the job, and send your customer an invoice with payment terms.' },
  { n: '02', title: 'You sell the invoice', body: 'Instead of waiting, you sell that unpaid invoice to a factoring company (the "factor").' },
  { n: '03', title: 'You get cash now', body: 'The factor checks the invoice and pays you most of its value up front. That payment is the advance.' },
  { n: '04', title: 'The rest settles later', body: 'Your customer pays the factor. The factor sends you the remainder, minus its fee.' },
];
