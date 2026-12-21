// Everything the site says in more than one place lives here.
// Rule: extract, never invent. Missing facts use <Placeholder need="..." />.

export const site = {
  name: 'Factoring 101',
  url: 'https://factoring101.org',
  tagline: 'Factoring, explained.',
  headline: 'Factoring, explained by the people who do it.',
  description:
    'Factoring 101 is an independent community for the factoring industry: posts from credible practitioners, plain-English guides to every kind of factoring, a podcast, news and events.',
  // Still owed by the owner. Leave null until supplied; the site hides what depends on them.
  email: null,        // public contact email
  newsletterUrl: null,// link to the newsletter sign-up
  // Where the "Join the community" button sends readers: the free Factoring 101
  // newsletter community on Beehiiv. While null, the button is hidden. Writing stays invite-only.
  communityUrl: 'https://factoring101.beehiiv.com/community',
  // The Factoring 101 LinkedIn page people can follow. While null, "Follow us" is hidden.
  linkedinPageUrl: 'https://www.linkedin.com/company/factoring-101',
  about: null,        // a few sentences on who runs Factoring 101 and why
};

export const nav = [
  { href: '/topics/', label: 'Topics' },
  { href: '/factoring/', label: 'Factoring types' },
  { href: '/podcast/', label: 'Podcast' },
  { href: '/news/', label: 'News' },
  { href: '/events/', label: 'Events' },
  { href: '/learn/', label: 'Basics' },
];

export const independence =
  'Factoring 101 is independent and non-commercial. It does not sell factoring, broker deals or recommend providers. Contributors and podcast guests take part by invitation, share their own views and disclose who they work for. Nothing here is legal, tax or financial advice.';

// Who we invite to write and speak. Shown on the community page.
export const contributorKinds = [
  { title: 'Practitioners', body: 'Underwriters, account managers, collections and operations people who work inside factoring every day.' },
  { title: 'Business owners', body: 'Owners and finance leads who have used factoring and can say what it was really like.' },
  { title: 'Advisors', body: 'Attorneys, CPAs, bankers and consultants who see deals from the outside.' },
];

export const fmtDate = (d, long = false) =>
  d.toLocaleDateString('en-US', { month: long ? 'long' : 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// The four steps on the "how it works" diagram.
export const howItWorks = [
  { n: '01', title: 'You do the work', body: 'You deliver the goods or finish the job, and send your customer an invoice with payment terms.' },
  { n: '02', title: 'You sell the invoice', body: 'Instead of waiting, you sell that unpaid invoice to a factoring company (the "factor").' },
  { n: '03', title: 'You get cash now', body: 'The factor checks the invoice and pays you most of its value up front. That payment is the advance.' },
  { n: '04', title: 'The rest settles later', body: 'Your customer pays the factor. The factor sends you the remainder, minus its fee.' },
];
