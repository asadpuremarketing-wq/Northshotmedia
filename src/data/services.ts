/**
 * One entry per page under /services/. Adding an entry also adds it to the services page, footer and sitemap.
 * Only describe work that is really offered, and link it to real projects.
 */
import type { Question } from './site';

export interface Service {
  slug: string;
  /** 'type' is a kind of food business, 'service' is a kind of content. */
  group: 'type' | 'service';
  icon: string;
  name: string;
  /** One line for lists. */
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  about: string[];
  shotsTitle: string;
  shots: { title: string; text: string }[];
  faq: Question[];
  /** Files in src/content/projects, best first. The first one is also the page's picture. */
  projects: string[];
}

const location = 'We film on location across Hamilton, Niagara, Halton, Mississauga, Waterloo Region, Guelph, Brantford and Caledonia.';

export const services: Service[] = [
  {
    slug: 'dine-in-restaurants', group: 'type', icon: 'dish', name: 'Dine-in restaurants',
    short: 'The room, the kitchen and the plate, filmed as one evening.',
    title: 'Video Production for Dine-In Restaurants | Northshot Media',
    description: 'Vertical videos for dine-in restaurants: chef features, plating, the dining room and signature dishes. Filmed at your restaurant, from $500 CAD a month.',
    h1: 'Video production for dine-in restaurants',
    intro: 'Guests choose a dining room for the whole evening, not one plate. We film your food, your kitchen and your room so people can picture themselves at the table.',
    about: [
      'A sit-down meal is planned. People look at the room, the menu and the mood before they book, and often send a video to whoever is joining them. Footage that shows all three answers their questions before they call.',
      'For Boccaccio, an Italian restaurant, we followed the work behind dinner: dough being shaped by hand, the line in the kitchen, finished plates and the dining room before service.',
    ],
    shotsTitle: 'What to film in a dining room',
    shots: [
      { title: 'The chef at work', text: 'Hands shaping dough, finishing a sauce or wiping a plate. It shows care without a word of voice-over.' },
      { title: 'The room before service', text: 'Set tables and warm light tell people what kind of evening to expect.' },
      { title: 'The full table', text: 'Several dishes from above help couples and groups imagine ordering together.' },
    ],
    faq: [
      { question: 'What can you film at a dine-in restaurant?', answer: 'Signature dishes, food preparation, chef and staff features, and the atmosphere of the room. Every shoot takes place at your restaurant.' },
      { question: 'Where do you film?', answer: location },
    ],
    projects: ['boccaccio-italian-restaurant'],
  },
  {
    slug: 'fast-food-and-takeout', group: 'type', icon: 'store', name: 'Fast food and takeout',
    short: 'Crunch, sauce and steam, in videos that start with the food.',
    title: 'Fast Food & Takeout Video Production | Northshot Media',
    description: 'Short, craving-first videos for fried chicken shops, burger spots, bowls and takeout counters. Filmed in your kitchen, from $500 CAD a month.',
    h1: 'Video production for fast food and takeout',
    intro: 'Takeout is decided in the moment. We make short vertical videos that open on the food, so hungry people know what they want before they stop scrolling.',
    about: [
      'Fast food looks best up close and in motion: the fryer basket lifting, sauce going over wings, a knife going through grilled chicken. These shots need very little explanation, which suits short clips.',
      'We’ve made five videos for Kuku’s Chicken, covering loaded fries, tenders, wings, poutine and the fryer itself. For Bowl’d Up in St. Catharines, we filmed a rice bowl from the grill to the finished order.',
    ],
    shotsTitle: 'What to film at a takeout counter',
    shots: [
      { title: 'One item, start to finish', text: 'Follow a single best-seller from raw ingredients to the box. It’s simple, quick and easy to repeat with the next item.' },
      { title: 'The first bite', text: 'A crunch, a dip or a cheese pull does more than a list of ingredients.' },
      { title: 'Combos and limited offers', text: 'Put the full order in one frame, so people see exactly what they get.' },
    ],
    faq: [
      { question: 'Can you film during opening hours?', answer: 'Every shoot takes place at your location. Tell us your quieter hours in your inquiry and we’ll plan the timing with you.' },
      { question: 'Where do you film?', answer: location },
    ],
    projects: ['kukus-chicken-fast-food-restaurant-05', 'kukus-chicken-fast-food-restaurant-01', 'bowld-up-saint-catherines', 'kukus-chicken-fast-food-restaurant-02', 'kukus-chicken-fast-food-restaurant-03'],
  },
  {
    slug: 'cafes-and-dessert-shops', group: 'type', icon: 'cup', name: 'Cafés and dessert shops',
    short: 'Pours, scoops and toppings, plus the corner people come to sit in.',
    title: 'Café & Dessert Shop Video Production | Northshot Media',
    description: 'Videos for cafés, bubble tea bars, ice cream and dessert shops: pours, scoops, toppings and atmosphere. Filmed on location, from $500 CAD a month.',
    h1: 'Video production for cafés and dessert shops',
    intro: 'Drinks and desserts are made to be watched. We film the pour, the scoop and the finishing touch, along with the space your customers come back to.',
    about: [
      'People visit a café or dessert shop as a treat, and often for the setting too. The drink, the colours and the seating all belong in the same short video.',
      'For Icey Bubbles, we filmed ice cream being mixed and scooped, a finished cup with sprinkles, a bubble tea and the shop’s pink blossom tree. For Rahat Bakers in Niagara Falls, we showed fresh tea made from the pan up.',
    ],
    shotsTitle: 'What to film in a café or dessert shop',
    shots: [
      { title: 'The pour', text: 'Tea, milk and syrup move beautifully on camera, and the clip can loop.' },
      { title: 'Building the dessert', text: 'Each topping adds a beat to the video and shows how much goes into the cup.' },
      { title: 'The favourite corner', text: 'A mural, a window seat or a bright counter gives people a reason to stay and take their own photos.' },
    ],
    faq: [
      { question: 'Do you film bubble tea and ice cream shops?', answer: 'Yes. We filmed ice cream and bubble tea for Icey Bubbles, and you can watch that video on this page.' },
      { question: 'Where do you film?', answer: location },
    ],
    projects: ['icey-bubbles', 'rahat-bakers-niagara-falls'],
  },
  {
    slug: 'bakeries', group: 'type', icon: 'bread', name: 'Bakeries',
    short: 'The early-morning craft your customers never get to see.',
    title: 'Bakery Video Production in Southern Ontario | Northshot Media',
    description: 'Videos for bakeries: rolling, shaping, baking and the finished counter. Filmed in your bakery across Southern Ontario, from $500 CAD a month.',
    h1: 'Video production for bakeries',
    intro: 'Most of a baker’s work happens before the door opens. We film the rolling, shaping and baking so customers can see that it’s made by hand.',
    about: [
      'Baking is naturally good to watch, because every step changes something: a ball of dough becomes a flat round, then a filled parcel, then a golden tray. Showing the process also sets a real bakery apart from shelves of packaged bread.',
      'At Rahat Bakers in Niagara Falls, we filmed stuffed breads from the rolling pin to the egg wash, and fresh tea on the stove. The team also recorded a video testimonial about working with us.',
    ],
    shotsTitle: 'What to film in a bakery',
    shots: [
      { title: 'Hands and dough', text: 'Rolling, folding and brushing are calm, satisfying shots that prove the work is done in-house.' },
      { title: 'Out of the oven', text: 'Colour, steam and a full tray. Post it at the time of day when people are thinking about breakfast.' },
      { title: 'Holiday orders', text: 'Film seasonal cakes, breads and boxes early, so you can post before order deadlines.' },
    ],
    faq: [
      { question: 'Have you worked with bakeries before?', answer: 'Yes. We made two videos for Rahat Bakers in Niagara Falls, and they recorded a testimonial you can watch on our site.' },
      { question: 'Where do you film?', answer: location },
    ],
    projects: ['rahat-bakers-niagara-falls-intro-video', 'rahat-bakers-niagara-falls'],
  },
  {
    slug: 'restaurant-reels', group: 'service', icon: 'phone', name: 'Instagram and Facebook reels',
    short: 'Vertical videos, professionally edited and ready to post.',
    title: 'Instagram Reels for Restaurants in Ontario | Northshot Media',
    description: 'Professionally filmed and edited Instagram and Facebook reels for restaurants. 7, 10 or 15 videos a month from one on-location shoot, from $500 CAD.',
    h1: 'Instagram and Facebook reels for restaurants',
    intro: 'One shoot at your restaurant gives you a month of vertical videos, professionally edited and ready to post.',
    about: [
      'Posting regularly is hard when you’re also running a kitchen. Filming everything in one visit means the content is ready before the month gets busy, and your feed doesn’t go quiet during a rush.',
      'Each package includes one on-location shoot. Essential gives you 7 videos, Growth gives you 10 and Premium gives you 15, all in the vertical format used by Instagram and Facebook.',
    ],
    shotsTitle: 'Ideas for a month of reels',
    shots: [
      { title: 'Signature dishes', text: 'Give each best-seller its own video instead of squeezing the whole menu into one.' },
      { title: 'Behind the scenes', text: 'Prep, plating and the people on your team make a brand feel familiar.' },
      { title: 'Offers and seasons', text: 'Plan promotions, holidays and new items before the shoot, so the videos are ready on time.' },
    ],
    faq: [
      { question: 'How many reels do I get each month?', answer: 'Essential includes 7 videos for $500, Growth includes 10 for $649 and Premium includes 15 for $999. Prices are in Canadian dollars.' },
      { question: 'Do you post the reels for me?', answer: 'The packages cover filming and editing, not account management. If you’d like help managing your accounts too, mention it in your inquiry.' },
      { question: 'Where do you film?', answer: location },
    ],
    projects: ['kukus-chicken-fast-food-restaurant-01', 'boccaccio-italian-restaurant', 'icey-bubbles', 'rahat-bakers-niagara-falls-intro-video', 'bowld-up-saint-catherines'],
  },
  {
    slug: 'food-photography', group: 'service', icon: 'camera', name: 'Food photography',
    short: 'Photos of your dishes, your kitchen and your team.',
    title: 'Restaurant Food Photography in Southern Ontario | Northshot Media',
    description: 'Food photography for restaurants, cafés and bakeries in Hamilton, Niagara, Waterloo Region and the western GTA. Shot at your location, with no separate charge.',
    h1: 'Food photography for restaurants',
    intro: 'Clear, appetizing photos of your real dishes, taken in your own kitchen and dining room.',
    about: [
      'A good photo works in places a video can’t: your menu, your website, delivery apps and your Google Business Profile. For many people, it’s the first thing they see of your food.',
      'We photograph dishes the way you serve them, along with the kitchen and the people behind them, so what arrives at the table matches what your customer saw.',
    ],
    shotsTitle: 'What to photograph',
    shots: [
      { title: 'Your best-sellers', text: 'Start with the dishes people order most. They earn their place on menus and delivery apps.' },
      { title: 'The kitchen in action', text: 'Plating and prep photos add life to a website that would otherwise be all plates.' },
      { title: 'Outside and in', text: 'A clear photo of your entrance and your room helps first-time visitors find you and know what to expect.' },
    ],
    faq: [
      { question: 'Do you charge extra for food photography?', answer: 'No. There’s no separate charge for photography. Tell us in your inquiry which dishes or spaces you’d like photographed.' },
      { question: 'Where do you take the photos?', answer: 'At your restaurant, café or bakery. ' + location },
    ],
    projects: ['photo-chef-plating-chicken'],
  },
];

export const servicePath = (slug: string) => `/services/${slug}/`;
