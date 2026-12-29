/** All business wording and settings live here. Edit this file, not the components. */

export const site = {
  name: 'Northshot Media',
  title: 'Restaurant Video Production in Southern Ontario | Northshot Media',
  description:
    'Monthly video content for restaurants, cafés and bakeries in Hamilton, Niagara, Waterloo Region and the western GTA. Filmed on location, from $500 CAD.',
  serviceArea: 'Hamilton, Niagara, Waterloo Region and the western GTA',
  /**
   * Your business details as they appear on Google. Both are optional. The city also appears in the footer and on the homepage.
   * Use the exact same wording on Google, Instagram and every directory.
   */
  baseCity: 'Hamilton' as string | null,
  googleProfileUrl: null as string | null,
  /** Shown as a call button and in the footer when added, e.g. '905-555-0100'. */
  phone: '647-951-2786' as string | null,
  /** Full profile links, e.g. 'https://www.instagram.com/yourname'. Shown in the footer when added. */
  socialLinks: [
    { label: 'Instagram', url: 'https://www.instagram.com/northshotmedia/' },
    { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597806346562' },
  ] as { label: 'Instagram' | 'Facebook'; url: string }[],
  /** Show labelled frames for portfolio entries that have no media yet. Set to false to hide them. */
  showPortfolioPlaceholders: false,
};

/** The company Northshot Media belongs with. Shown on the homepage, in the footer and in the FAQ. */
export const sister = {
  name: 'Pure Marketing',
  /** Pure Marketing's website. Adds a link to it on the homepage and in the footer when filled in. */
  url: null as string | null,
  title: 'A sister brand of Pure Marketing',
  text: [
    'Northshot Media is the sister brand of Pure Marketing, created specially for restaurant marketing.',
    'We work only with restaurants, cafés, bakeries and food businesses.',
  ],
  points: [
    { icon: 'dish', title: 'Only food businesses', text: 'Our packages, shoots and videos are all planned around restaurants.' },
    { icon: 'video', title: 'Content made to market your menu', text: 'Your dishes, kitchen, people and atmosphere, filmed for Instagram and Facebook.' },
    { icon: 'pin', title: 'Filmed at your location', text: 'We come to you in 15 cities across Southern Ontario.' },
  ],
};

export const packages = [
  { id: 'essential', name: 'Essential', price: 500, videos: 7, revisions: 1, recommended: false },
  { id: 'growth', name: 'Growth', price: 649, videos: 10, revisions: 2, recommended: true },
  { id: 'premium', name: 'Premium', price: 999, videos: 15, revisions: 2, recommended: false },
];

export const packageFeatures = ({ videos, revisions }: { videos: number; revisions: number }) => [
  { icon: 'film', text: `${videos} professionally edited short-form videos` },
  { icon: 'camera', text: '1 on-location content shoot' },
  { icon: 'phone', text: 'Vertical videos optimized for Instagram and Facebook' },
  { icon: 'edit', text: `${revisions} ${revisions === 1 ? 'revision' : 'revisions'} for the full set of videos` },
];

export const steps = [
  { icon: 'package', title: 'Choose your package', text: 'Select the content package that suits your restaurant.' },
  { icon: 'calendar', title: 'Schedule your shoot', text: 'Our team visits your restaurant for about 2 to 4 hours.' },
  { icon: 'film', title: 'We create your content', text: 'We film and professionally edit your videos.' },
  { icon: 'phone', title: 'Get ready to post', text: 'Receive platform-ready videos within 1 week of your shoot.' },
];

export const contentTypes = [
  { icon: 'dish', text: 'Signature dish showcases' },
  { icon: 'pot', text: 'Food preparation videos' },
  { icon: 'tag', text: 'Menu promotions' },
  { icon: 'chef', text: 'Chef and staff features' },
  { icon: 'store', text: 'Restaurant atmosphere' },
  { icon: 'trend', text: 'Trending social media reels' },
  { icon: 'video', text: 'Behind-the-scenes content' },
  { icon: 'leaf', text: 'Seasonal promotions' },
];

/**
 * An answer of null means the policy has not been decided. The page then shows `faqPending`
 * and leaves the question out of the FAQ data sent to Google.
 */
export const faqPending = 'Ask us in your inquiry and we’ll confirm the details for your restaurant.';

export interface Question { question: string; answer: string | null }

export const faqs: Question[] = [
  { question: 'How long does a shoot take?', answer: 'A shoot takes about 2 to 4 hours at your restaurant.' },
  { question: 'When will I receive my videos?', answer: 'Within 1 week of your shoot.' },
  { question: 'Who owns the content?', answer: 'You do. The restaurant owns the content we make for it.' },
  { question: 'Can I request revisions?', answer: 'Yes. Essential includes 1 revision, and Growth and Premium include 2 revisions each. A revision covers the month’s full set of videos, not each video separately.' },
  {
    question: 'What’s included in a monthly package?',
    answer:
      'Every package includes one on-location shoot a month and vertical videos edited for Instagram and Facebook. Essential includes 7 videos, Growth includes 10 and Premium includes 15. Prices are in Canadian dollars.',
  },
  {
    question: 'Do you charge extra for food photography?',
    answer: 'No. There’s no separate charge for photography. Tell us in your inquiry which dishes or spaces you’d like photographed.',
  },
  {
    question: 'Is Northshot Media part of Pure Marketing?',
    answer:
      'Northshot Media is the sister brand of Pure Marketing, created specially for restaurant marketing. We work only with restaurants, cafés, bakeries and food businesses.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We work with restaurants, cafés, bakeries and food businesses in Hamilton, Burlington, Oakville, Mississauga, St. Catharines, Niagara Falls, Welland, Fort Erie, Lincoln, Brantford, Caledonia, Kitchener, Waterloo, Cambridge and Guelph.',
  },
  {
    question: 'Do you also manage social media accounts?',
    answer:
      'The three packages cover filming and editing, not account management. If you’d like help managing your accounts too, mention it in your inquiry.',
  },
];
