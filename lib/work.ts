// The client sites Kindling shows off. Add a client here and they're on the portfolio, with their own page.
// Each one has the colors its flame burns in, taken from that site's own globals.css: `flame` is the brand's
// primary color, `heart` its second, `field` a deep one light text sits on, and `ink` one that reads on cream.

export type FlameColors = { field: string; flame: string; heart: string; ink: string };

export type Project = {
  id: string;
  name: string;
  about: string;
  href: string;
  image: string;
  phone: string;
  /** A phone picture of the main thing we built for them, and the portfolio's words about it. */
  feature: string;
  featureAlt: string;
  story: string;
  built: string[];
  /** Three more pictures for the project's own page: a wide one (2400 x 1158, and a 1170 x 1560 one phones show in its place),
   *  then two side by side (1400 x 1072 and 1000 x 1087). */
  more?: { image: string; phone?: string; alt: string; name: string }[];
  colors: FlameColors;
};

/** Kindling's own flame: the logo's red on midnight. */
export const kindlingColors: FlameColors = { field: '#0F1419', flame: '#EA3702', heart: '#FB923C', ink: '#EA3702' };

/** Pilot Light's, from its own flame (components/PilotFlame.tsx). */
export const pilotColors: FlameColors = { field: '#0F1419', flame: '#FB923C', heart: '#F0B949', ink: '#FB923C' };

/** Every live client site, in the order they're shown. The home page shows the first six. */
export const projects: Project[] = [
  {
    id: 'soady-poppers',
    name: 'Soady Poppers',
    about: 'Customers build their own soda online, step by step, priced as they go.',
    href: 'https://www.soadypoppers.com/',
    image: '/work/soady-poppers.webp',
    phone: '/work/soady-poppers-phone.webp',
    feature: '/work/soady-poppers-feature.webp',
    featureAlt: 'Building a soda step by step on the Soady Poppers website',
    story: 'A family-run soda shop in Fairview, Michigan. They needed the whole counter online, so customers can build their own soda, step by step, priced as they go.',
    built: ['Build-your-own drinks', 'Online ordering and card checkout', 'Pickup and delivery', 'Owner dashboard'],
    colors: { field: '#256E7A', flame: '#F0799F', heart: '#F4CE3C', ink: '#D85B84' },
  },
  {
    id: 'oscoda-chamber',
    name: 'Oscoda County Chamber',
    about: 'A whole county’s visitors guide, with trail maps drawn from scratch and a year of events.',
    href: 'https://www.oscodacountychamber.com/',
    image: '/work/oscoda-chamber.webp',
    phone: '/work/oscoda-chamber-phone.webp',
    feature: '/work/oscoda-chamber-feature.webp',
    featureAlt: 'The Wolf Creek trail map on the Chamber’s website',
    story: 'The Chamber promotes Oscoda County’s businesses and events. We put their visitors guide online, with the river from their seal winding down the page, trail maps drawn from scratch and a calendar that works out its own dates every year.',
    built: ['Visitors guide', 'Interactive trail and river maps', 'Events calendar', 'Places to eat, stay and shop', 'Hatch chart for trout fishing', 'Contact form'],
    more: [
      { image: '/work/chamber-map-open.webp', phone: '/work/chamber-map-open-phone.webp', name: 'Interactive AuSable River map', alt: 'The AuSable River map on the Chamber’s website with a numbered stop tapped, showing its name, what’s there and a button for directions' },
      { image: '/work/chamber-calendar.webp', name: 'Events calendar', alt: 'July on the Chamber’s events calendar, with the AuSable River Canoe Marathon marked on the 24th and 25th' },
      { image: '/work/chamber-hatches.webp', name: 'Hatch chart for trout fishing', alt: 'The mayfly chart on the Chamber’s website, with a bar for when each one hatches, April through September' },
    ],
    colors: { field: '#122840', flame: '#1D3A5C', heart: '#7AB33C', ink: '#5C8F2C' },
  },
  {
    id: 'fitness-inspired',
    name: 'Fitness Inspired',
    about: 'Ashley sells her training plans online and runs the business from one dashboard.',
    href: 'https://www.fitnessinspiredpersonaltraining.com/',
    image: '/work/fitness-inspired.webp',
    phone: '/work/fitness-inspired-phone.webp',
    feature: '/work/fitness-inspired-feature.webp',
    featureAlt: 'A training plan for sale on the Fitness Inspired website',
    story: 'Ashley’s coaching business, in person, online or a mix of both. Clients pick a plan and pay right on the site, and she runs the rest herself.',
    built: ['Training plans sold online', 'Checkout in her brand', 'Blog and customer reviews', 'Owner dashboard'],
    colors: { field: '#2C6E9B', flame: '#4F9FD4', heart: '#F2765C', ink: '#2C6E9B' },
  },
  {
    id: 'mio-social',
    name: 'Mio Social',
    about: 'A smoothie cafe’s menu, hours and story, designed around its swirl logo.',
    href: 'https://www.miosocialmi.com/',
    image: '/work/mio-social.webp',
    phone: '/work/mio-social-phone.webp',
    feature: '/work/mio-social-feature.webp',
    featureAlt: 'The smoothie menu on the Mio Social website',
    story: 'A smoothie cafe in Mio, Michigan. We designed the whole site from their swirl logo, with a drawn easel board that shows whether they’re open.',
    built: ['Smoothie and refresher menu', 'Open sign that follows their hours', 'Directions to the shop'],
    colors: { field: '#123636', flame: '#EA1E54', heart: '#068A96', ink: '#D91942' },
  },
  {
    id: 'megans-sourdough',
    name: 'Megan’s Sourdough',
    about: 'Fresh bakes ordered online for next-day pickup or local delivery.',
    href: 'https://www.megans-sourdough.com/',
    image: '/work/megans-sourdough.webp',
    phone: '/work/megans-sourdough-phone.webp',
    feature: '/work/megans-sourdough-feature.webp',
    featureAlt: 'Ordering bread on the Megan’s Sourdough website',
    story: 'Megan started with Particular Notions, a handmade charm shop, then it became a sourdough bakery. We grew the site right along with it.',
    built: ['Online bakery ordering', 'Card checkout', 'Next-day pickup and delivery', 'Logo and branding'],
    colors: { field: '#5F7A67', flame: '#9CB5A3', heart: '#CBA96A', ink: '#5F7A67' },
  },
  {
    id: 'semper-fi',
    name: 'Semper Fi Chimney Service',
    about: 'A chimney sweep’s brand made from scratch, from the patch logo to a gallery of his work.',
    href: 'https://www.semperfichimney.com/',
    image: '/work/semper-fi.webp',
    phone: '/work/semper-fi-phone.webp',
    feature: '/work/semper-fi-feature.webp',
    featureAlt: 'The gallery of chimney photos on the Semper Fi website',
    story: 'Patrick sweeps chimneys and does inspections in Hillman, Michigan. He had no branding, so we made it from scratch, with a chimney brush seen end-on as a star.',
    built: ['Logo and branding', 'Gallery of his work', 'Reviews page'],
    // Dress blue leads and the scarlet stripe is its pop; midnight is the deep field.
    colors: { field: '#1A1D26', flame: '#1E2A44', heart: '#B3202C', ink: '#B3202C' },
  },
];
