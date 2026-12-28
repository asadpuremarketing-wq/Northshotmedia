/**
 * Real reviews only, word for word, with the client's permission.
 * The section stays off the live site until there is something here. The local preview shows an example layout.
 */
export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. 'Owner' */
  role?: string;
  /** Business name, if known. */
  business?: string;
  /** City page slug, e.g. 'hamilton'. The review then appears first on that page. */
  city?: string;
  /** Stars the client actually gave, 1 to 5. Leave out if they didn't give any. */
  rating?: number;
  /** Set to true if it was posted on Google. */
  google?: boolean;
}

export const testimonials: Testimonial[] = [
  // { quote: '…', name: '…', role: 'Owner', business: '…', city: 'hamilton', rating: 5, google: true },
  {
    name: 'Hazto Refreshment', rating: 5, google: true,
    quote: 'Outstanding experience working with this team. They provided creative marketing solutions, maintained excellent communication throughout the project, and delivered results beyond expectations. Highly recommended for businesses looking to strengthen their online presence.',
  },
  {
    name: 'Dennis Aboagye', rating: 5, google: true,
    quote: 'Excellent social media management service! Very professional, creative, and always responsive. Highly recommend for anyone looking to grow their online presence.',
  },
  {
    name: 'Benard Yeboah', rating: 5, google: true,
    quote: 'Asad does an excellent job managing my social media across multiple platforms. Reliable, and easy to work with.',
  },
  {
    name: 'Unnati Oza', rating: 5, google: true,
    quote: `I have been dealing with Pure marketing from past 5-6 months .
Asad has been handling my social media page and he has been very professional and easy to contact and connect when needed .
I would recommend his service 100%.`,
  },
  {
    name: 'EXP AB', rating: 5, google: true,
    quote: `I had a great experience working with Asad. He really understands social media marketing and content creation. He helped with creating engaging posts, improving brand visibility, and managing our online presence in a professional way.

What I liked the most is that he focuses on practical strategies that actually bring results, not just posting for the sake of it. From content planning to execution, everything was handled smoothly.

Definitely recommend his services to anyone looking to grow their business online and build strong brand awareness.`,
  },
];

/** Copy these from your Google Business Profile and keep the numbers current. */
export const googleReviews = {
  /** Tells visitors where the reviews come from. Keep it while any review was left for another business name. */
  note: 'Posted on Google about Asad’s work at Pure Marketing, our sister brand.',
  /** Public link to your reviews on Google. */
  url: null as string | null,
  rating: null as number | null,
  count: null as number | null,
};
