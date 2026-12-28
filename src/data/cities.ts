/**
 * One entry per city page. Adding an entry creates /service-areas/<slug>/, and adds it to the
 * service areas page, footer, sitemap and structured data.
 * Keep each city's text genuinely different: search engines demote pages that only swap the name.
 */
export interface City {
  slug: string;
  name: string;
  region: string;
  intro: string;
  about: string;
  places: string[];
  ideas: { title: string; text: string }[];
  nearby: string[];
}

export const cities: City[] = [
  {
    slug: 'hamilton', name: 'Hamilton', region: 'Hamilton and area',
    intro: 'Short-form video and food photography for Hamilton restaurants, cafés and bakeries, filmed in your own kitchen and dining room.',
    about: 'Hamilton’s independent restaurants sit close together on a handful of walkable streets, so diners often compare several places before choosing one. Clear, appetizing video helps them see what makes yours different, whether you run a tasting menu on King William or a bakery on Ottawa Street.',
    places: ['James Street North', 'King William Street', 'Locke Street', 'Ottawa Street North', 'Downtown Dundas'],
    ideas: [
      { title: 'Art Crawl evenings', text: 'James Street North fills up on the second Friday of the month. A reel showing your room and a quick plate gives people a reason to step in.' },
      { title: 'The people behind the pass', text: 'Many Hamilton kitchens are owner-run. A short chef feature puts a face to the food.' },
      { title: 'Supercrawl weekend', text: 'Film a festival special ahead of September so it’s ready to post when the crowds arrive.' },
    ],
    nearby: ['burlington', 'caledonia', 'brantford', 'lincoln'],
  },
  {
    slug: 'caledonia', name: 'Caledonia', region: 'Hamilton and area',
    intro: 'Restaurant videos and food photos for Caledonia’s family restaurants, cafés, pubs and takeout counters.',
    about: 'In a town the size of Caledonia, regulars keep a restaurant going, and new subdivisions keep bringing in people who haven’t found their usual spot yet. Steady, good-looking posts remind the regulars what’s on and introduce you to the newcomers.',
    places: ['Argyle Street', 'The Grand River waterfront', 'Haldimand County'],
    ideas: [
      { title: 'Meet the newcomers', text: 'A simple walk-through of the front door, the room and three popular plates answers what a new resident wants to know.' },
      { title: 'Weekly specials', text: 'Film several specials in one shoot and post them across the month.' },
      { title: 'Fair season', text: 'The Caledonia Fair brings visitors each fall. Have a hearty seasonal dish on video before it opens.' },
    ],
    nearby: ['hamilton', 'brantford'],
  },
  {
    slug: 'brantford', name: 'Brantford', region: 'Hamilton and area',
    intro: 'On-location video and photography for Brantford restaurants, from downtown cafés to busy spots along King George Road.',
    about: 'Brantford has two quite different dining crowds: students and event-goers around Harmony Square, and families driving to the restaurants along the main commercial roads. The right video depends on which of them you want through the door.',
    places: ['Harmony Square and Dalhousie Street', 'Colborne Street', 'King George Road', 'The Grand River trails'],
    ideas: [
      { title: 'Student-friendly plates', text: 'Fast, close-up reels of shareable food and late snacks suit the Laurier Brantford crowd.' },
      { title: 'Family portions', text: 'Show the full table, not just one plate, so parents can picture dinner for four.' },
      { title: 'Before the event', text: 'Post a quick pre-show menu reel when something is on at Harmony Square or the Sanderson Centre.' },
    ],
    nearby: ['cambridge', 'hamilton', 'caledonia', 'kitchener'],
  },
  {
    slug: 'burlington', name: 'Burlington', region: 'Halton and Peel',
    intro: 'Polished vertical video and food photography for Burlington restaurants, patios, cafés and bakeries.',
    about: 'Downtown Burlington pairs a compact restaurant district with a waterfront people already come to photograph. For restaurants here, atmosphere sells as well as the food: the patio light, the walk from the lake, the first drink of the evening.',
    places: ['Brant Street', 'Lakeshore Road', 'Village Square', 'Spencer Smith Park', 'Plains Road in Aldershot'],
    ideas: [
      { title: 'Patio season', text: 'Film the patio in good light early in the season and use the footage all summer.' },
      { title: 'After the waterfront', text: 'Reels built around brunch, coffee or a cold drink reach people planning a day at Spencer Smith Park.' },
      { title: 'Festival weekends', text: 'Sound of Music in June and Ribfest on Labour Day weekend both draw crowds. Plan a post for each.' },
    ],
    nearby: ['oakville', 'hamilton', 'mississauga'],
  },
  {
    slug: 'oakville', name: 'Oakville', region: 'Halton and Peel',
    intro: 'Refined restaurant video and food photography for Oakville dining rooms, cafés and specialty food shops.',
    about: 'Oakville diners have plenty of polished options, and they notice presentation. Careful lighting, clean plating shots and an honest look at the room show that the experience matches the menu.',
    places: ['Lakeshore Road East', 'Kerr Village', 'Bronte Village and harbour', 'Uptown Core'],
    ideas: [
      { title: 'Plating in detail', text: 'Slow, close shots of the final garnish and sauce suit a higher-end menu.' },
      { title: 'Private dining', text: 'Show the room set for a celebration, so hosts can picture their own event in it.' },
      { title: 'Harbour days', text: 'For Bronte restaurants, pair the lake view with fresh, lighter dishes in warmer months.' },
    ],
    nearby: ['burlington', 'mississauga'],
  },
  {
    slug: 'mississauga', name: 'Mississauga', region: 'Halton and Peel',
    intro: 'Scroll-stopping reels and food photography for Mississauga restaurants, dessert shops, cafés and takeout brands.',
    about: 'Mississauga’s food scene covers dozens of cuisines, often within a single plaza. People here will drive across the city for one dish they saw online, which makes a strong signature-dish video especially useful.',
    places: ['Port Credit', 'Streetsville', 'City Centre and Square One', 'Cooksville', 'Ridgeway Drive'],
    ideas: [
      { title: 'One dish worth the drive', text: 'Build a reel around the plate people already talk about: the sizzle, the pull, the pour.' },
      { title: 'Explain the unfamiliar', text: 'A short preparation video can introduce a regional dish to someone who has never ordered it.' },
      { title: 'Late-night cravings', text: 'Dessert and street-food spots can film after dark, when the room and signage look their best.' },
    ],
    nearby: ['oakville', 'burlington'],
  },
  {
    slug: 'st-catharines', name: 'St. Catharines', region: 'Niagara',
    intro: 'Video and photo content for St. Catharines restaurants, cafés, breweries and bakeries, shot on location.',
    about: 'Downtown St. Catharines draws a mix of locals, Brock University students and people in town for a show or a game. Their evenings are planned on a phone, often that same afternoon, so recent and appetizing posts matter.',
    places: ['St. Paul Street', 'James Street', 'Port Dalhousie', 'The Meridian Centre area'],
    ideas: [
      { title: 'Dinner before the game', text: 'A quick reel of fast, satisfying plates works well ahead of events at the Meridian Centre.' },
      { title: 'Grape and wine season', text: 'Film pairings and harvest dishes in time for the Niagara Grape & Wine Festival in September.' },
      { title: 'Port Dalhousie summers', text: 'Show the walk from the beach to your table, with ice cream, fish and chips or a cold pint.' },
    ],
    nearby: ['niagara-falls', 'welland', 'lincoln'],
  },
  {
    slug: 'niagara-falls', name: 'Niagara Falls', region: 'Niagara',
    intro: 'Restaurant video production for Niagara Falls, made to win over visitors who are choosing where to eat right now.',
    about: 'Most Niagara Falls visitors have never heard of your restaurant and have only a meal or two to spend in the city. Video can answer their questions in seconds: what the food looks like, what the room feels like and whether the kids will be happy.',
    places: ['Clifton Hill', 'Fallsview', 'Queen Street', 'Lundy’s Lane', 'Main and Ferry'],
    ideas: [
      { title: 'The ten-second introduction', text: 'Exterior, room, best dish. It’s everything a visitor needs to add you to the plan.' },
      { title: 'Where the locals eat', text: 'If you’re off the tourist strip, make that the story and show the regulars’ favourites.' },
      { title: 'Winter evenings', text: 'The Winter Festival of Lights brings people out in the cold. Film steam, soups and warm interiors.' },
    ],
    nearby: ['st-catharines', 'fort-erie', 'welland'],
  },
  {
    slug: 'welland', name: 'Welland', region: 'Niagara',
    intro: 'Straightforward, appetizing video and photography for Welland’s restaurants, diners, bakeries and cafés.',
    about: 'Welland has long-running family restaurants with loyal customers and recipes that go back generations. Those stories rarely make it online. A monthly set of short videos lets a well-loved kitchen reach people who only know it from driving past.',
    places: ['East Main Street', 'Niagara Street', 'Market Square', 'The Welland Recreational Canal'],
    ideas: [
      { title: 'Family recipes', text: 'Film the dish that has been on the menu longest and let the person who makes it explain why.' },
      { title: 'Lunch near the college', text: 'Niagara College students want quick and affordable. Show the plate and the price together.' },
      { title: 'Rose Festival', text: 'The city’s June festival is a natural moment for a limited dessert or drink.' },
    ],
    nearby: ['st-catharines', 'niagara-falls', 'fort-erie'],
  },
  {
    slug: 'fort-erie', name: 'Fort Erie', region: 'Niagara',
    intro: 'Seasonal and year-round video content for restaurants in Fort Erie, Ridgeway and Crystal Beach.',
    about: 'Fort Erie’s dining year has two halves. Summer brings beachgoers and cottagers to Crystal Beach and Ridgeway, while the rest of the year depends on residents and traffic from the Peace Bridge. Filming with both in mind keeps your feed useful in every season.',
    places: ['Crystal Beach', 'Downtown Ridgeway', 'Jarvis Street in Bridgeburg', 'The Niagara Parkway'],
    ideas: [
      { title: 'Ready for the beach crowd', text: 'Capture patios, ice cream and handhelds early, so posts are ready when summer starts.' },
      { title: 'Off-season regulars', text: 'Comfort food and weeknight specials give locals a reason to come in during the quiet months.' },
      { title: 'First stop in Canada', text: 'Visitors crossing from Buffalo are looking for somewhere to eat. Show them what’s close to the bridge.' },
    ],
    nearby: ['niagara-falls', 'welland'],
  },
  {
    slug: 'lincoln', name: 'Lincoln', region: 'Niagara',
    intro: 'Cinematic food and drink content for restaurants, winery kitchens and cafés in Beamsville, Vineland and Jordan.',
    about: 'Lincoln, Ontario sits in the middle of Niagara’s wine country, where many meals are part of a day trip. Visitors choose a stop for its setting as much as its menu, so the view, the vines and the glass belong in the same video as the plate.',
    places: ['Jordan Village', 'Downtown Beamsville', 'Vineland', 'The Beamsville Bench'],
    ideas: [
      { title: 'Plate and pour', text: 'Show a dish with its matching local wine in one continuous shot.' },
      { title: 'From nearby farms', text: 'This is fruit-growing country. Follow peaches, cherries or grapes from delivery to dessert.' },
      { title: 'The whole afternoon', text: 'Arrival, tasting, lunch, view: a short sequence helps couples and groups plan the visit.' },
    ],
    nearby: ['st-catharines', 'hamilton', 'welland'],
  },
  {
    slug: 'kitchener', name: 'Kitchener', region: 'Waterloo Region and Guelph',
    intro: 'Monthly reels and food photography for Kitchener restaurants, cafés, bakeries and food halls.',
    about: 'Downtown Kitchener has changed quickly, with new condos and tech offices beside long-established European delis and bakeries. New arrivals are still working out where to eat, and short videos are one of the first places they look.',
    places: ['King Street downtown', 'Belmont Village', 'The Kitchener Market', 'Victoria Park'],
    ideas: [
      { title: 'Weekday lunch', text: 'Show how quickly a good lunch comes together for people working downtown.' },
      { title: 'Oktoberfest menus', text: 'Film schnitzel, sausage and pretzels before October so your posts lead the season.' },
      { title: 'Old craft, new audience', text: 'Hand-shaped bread or house-made sausage makes strong process footage.' },
    ],
    nearby: ['waterloo', 'cambridge', 'guelph'],
  },
  {
    slug: 'waterloo', name: 'Waterloo', region: 'Waterloo Region and Guelph',
    intro: 'Fast, engaging restaurant video for Waterloo’s student favourites, uptown dining rooms and cafés.',
    about: 'With two universities in the city, Waterloo gains thousands of new diners every September. They find food through short video and group chats, and they move on quickly. Regular, current reels keep you among the places they suggest to friends.',
    places: ['Uptown Waterloo', 'King Street North', 'University Avenue', 'Waterloo Town Square'],
    ideas: [
      { title: 'September arrivals', text: 'Have a “start here” reel ready for move-in week with your three most-ordered items.' },
      { title: 'Bubble tea, noodles and late nights', text: 'Pours, pulls and steam loop well and suit the University Avenue crowd.' },
      { title: 'Date night uptown', text: 'Slower, warmer footage helps a dining room stand apart from the student spots.' },
    ],
    nearby: ['kitchener', 'cambridge', 'guelph'],
  },
  {
    slug: 'cambridge', name: 'Cambridge', region: 'Waterloo Region and Guelph',
    intro: 'Restaurant and café video production across Galt, Preston and Hespeler.',
    about: 'Cambridge is three historic downtowns in one city, each with its own character. Galt’s stone buildings and riverfront give restaurants a remarkable setting, while Preston and Hespeler have the feel of a neighbourhood main street. Your videos should look like the part of town you’re in.',
    places: ['Downtown Galt', 'The Gaslight District', 'Preston', 'Hespeler Village'],
    ideas: [
      { title: 'Use the architecture', text: 'Stone walls, tall windows and the Grand River make natural opening shots in Galt.' },
      { title: 'Market mornings', text: 'Follow ingredients from the Cambridge Farmers’ Market to a finished brunch plate.' },
      { title: 'Neighbourhood regulars', text: 'In Preston and Hespeler, staff and familiar faces can carry a reel.' },
    ],
    nearby: ['kitchener', 'waterloo', 'guelph', 'brantford'],
  },
  {
    slug: 'guelph', name: 'Guelph', region: 'Waterloo Region and Guelph',
    intro: 'Video and food photography for Guelph’s independent restaurants, cafés, bakeries and breweries.',
    about: 'Guelph is known for agriculture and food research, and many diners here care where their meal comes from. Content that shows ingredients, suppliers and scratch cooking fits the city better than polish alone.',
    places: ['Wyndham Street', 'Quebec Street', 'The Guelph Farmers’ Market', 'The University of Guelph area'],
    ideas: [
      { title: 'Know the source', text: 'Introduce a grower or supplier, then show what the kitchen does with the ingredient.' },
      { title: 'Made from scratch', text: 'Dough, stocks and sauces in progress are honest, satisfying footage.' },
      { title: 'Plant-based plates', text: 'If you have strong vegetarian dishes, give them their own reel instead of a line on the menu.' },
    ],
    nearby: ['kitchener', 'waterloo', 'cambridge'],
  },
];

export const cityPath = (slug: string) => `/service-areas/${slug}/`;
export const regions = [...new Set(cities.map((c) => c.region))].map((name) => ({
  name,
  cities: cities.filter((c) => c.region === name),
}));
