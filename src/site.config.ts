// TODO(owner): confirm the email address receives mail.
// The WhatsApp number is international format without the plus.
export const site = {
  name: 'Tendao',
  url: 'https://www.tendao.co.zw',
  whatsapp: '263773310120',
  email: 'hello@tendao.co.zw',
  walkthroughMessage:
    "Hello, I'd like to book a Tendao walkthrough for our school.",
};

/** Opens a WhatsApp chat with the message filled in. */
export const walkthroughHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.walkthroughMessage)}`;

/** The page that explains the walkthrough and how to ask for one. */
export const bookHref = '/book-a-walkthrough';

export type NavLink = { href: string; label: string };

export const mainNav: NavLink[] = [
  { href: '/platform', label: 'Platform' },
  { href: '/schools/primary', label: 'Primary' },
  { href: '/schools/secondary', label: 'Secondary' },
  { href: '/for-pupils', label: 'Pupils' },
  { href: '/ai', label: 'AI help' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/getting-started', label: 'Getting started' },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Platform',
    links: [
      { href: '/platform', label: 'Overview' },
      { href: '/platform/fees', label: 'Fees and money' },
      { href: '/platform/marks-and-reports', label: 'Marks and reports' },
      { href: '/platform/boarding', label: 'Boarding' },
      { href: '/platform/admissions', label: 'Admissions' },
      { href: '/ai', label: 'AI help' },
    ],
  },
  {
    heading: 'Schools',
    links: [
      { href: '/schools/primary', label: 'Primary schools' },
      { href: '/schools/secondary', label: 'Secondary schools' },
      { href: '/platform/boarding', label: 'Boarding schools' },
      { href: '/for-teachers', label: 'For teachers' },
      { href: '/for-parents', label: 'For parents' },
      { href: '/for-pupils', label: 'For pupils' },
    ],
  },
  {
    heading: 'Choosing Tendao',
    links: [
      { href: '/pricing', label: 'Pricing' },
      { href: '/getting-started', label: 'Getting started' },
      {
        href: '/compare/spreadsheets-and-whatsapp',
        label: 'Tendao or spreadsheets',
      },
      { href: '/trust', label: 'Your school’s data' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: bookHref, label: 'Book a walkthrough' },
    ],
  },
];
