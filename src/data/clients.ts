/**
 * One entry per client page under /portfolio/. Describe only what was filmed. Never add results or quotes that aren't real.
 */
export interface Client {
  slug: string;
  name: string;
  kind: string;
  /** City page slug, only when the location is confirmed. */
  city?: string;
  title: string;
  description: string;
  intro: string;
  /** Matching page in services.ts. */
  service: string;
  /** Files in src/content/projects, main video first. */
  projects: string[];
}

export const clients: Client[] = [
  {
    slug: 'kukus-chicken', name: 'Kuku’s Chicken', kind: 'Fried chicken restaurant', service: 'fast-food-and-takeout',
    title: 'Kuku’s Chicken: Fried Chicken Restaurant Videos | Northshot Media',
    description: 'Watch five short videos we made for Kuku’s Chicken: fried chicken, poutine, loaded fries, tenders and wings.',
    intro: 'Five short videos built around the food: fried chicken from flour to box, loaded fries, tenders, wings and the fryer at work.',
    projects: ['kukus-chicken-fast-food-restaurant-05', 'kukus-chicken-fast-food-restaurant-01', 'kukus-chicken-fast-food-restaurant-02', 'kukus-chicken-fast-food-restaurant-03', 'kukus-chicken-fast-food-restaurant-04'],
  },
  {
    slug: 'bowld-up', name: 'Bowl’d Up', kind: 'Rice bowl restaurant', city: 'st-catharines', service: 'fast-food-and-takeout',
    title: 'Bowl’d Up, St. Catharines: Restaurant Video | Northshot Media',
    description: 'Watch the video we made for Bowl’d Up in St. Catharines, following a chicken rice bowl from the grill to the finished order.',
    intro: 'A rice bowl from start to finish: chicken on the grill, fresh toppings at the counter, and the finished bowl with steam rising.',
    projects: ['bowld-up-saint-catherines'],
  },
  {
    slug: 'boccaccio', name: 'Boccaccio', kind: 'Italian restaurant', service: 'dine-in-restaurants',
    title: 'Boccaccio: Italian Restaurant Video | Northshot Media',
    description: 'Watch the video we made for Boccaccio, an Italian restaurant: handmade dough, the kitchen at work, plated dishes and the dining room.',
    intro: 'A look at the work behind an Italian dinner: dough shaped by hand, the kitchen line, finished plates and the dining room.',
    projects: ['boccaccio-italian-restaurant'],
  },
  {
    slug: 'rahat-bakers', name: 'Rahat Bakers', kind: 'Bakery', city: 'niagara-falls', service: 'bakeries',
    title: 'Rahat Bakers, Niagara Falls: Bakery Videos | Northshot Media',
    description: 'Watch the videos we made for Rahat Bakers in Niagara Falls: stuffed breads made by hand and fresh tea, plus their video testimonial.',
    intro: 'Stuffed breads made by hand and tea fresh from the stove, filmed in the bakery’s own kitchen. Their video testimonial is here too.',
    projects: ['rahat-bakers-niagara-falls-intro-video', 'rahat-bakers-niagara-falls', 'rahat-bakers-testimonial'],
  },
  {
    slug: 'icey-bubbles', name: 'Icey Bubbles', kind: 'Ice cream and bubble tea shop', service: 'cafes-and-dessert-shops',
    title: 'Icey Bubbles: Ice Cream & Bubble Tea Video | Northshot Media',
    description: 'Watch the video we made for Icey Bubbles, showing ice cream being mixed and scooped, bubble tea and the shop itself.',
    intro: 'Ice cream being mixed and scooped, a cup finished with sprinkles, a bubble tea and the shop’s pink blossom tree.',
    projects: ['icey-bubbles'],
  },
];

export const clientPath = (slug: string) => `/portfolio/${slug}/`;
