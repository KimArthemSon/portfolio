import type { Project } from '../types';

export const projectsHeading = 'Projects';

export const projects: Project[] = [
  {
    id: 'plantscope',
    name: 'PlantScope',
    subtitle: 'One system for reforestation work',
    tagline: 'GIS site screening and reforestation monitoring for Ormoc City.',
    meta: ['Academic Capstone', 'Team of 3', 'November 2025 – November 2026'],
    caseStudy: {
      problem:
        "Ormoc City's Environment and Natural Resources Office (ENRO) relied on spreadsheets, paper forms and separate mapping tools to manage reforestation.",
      role: 'I developed the web platform, the offline mobile field app and the backend APIs.',
      solution:
        'The system screens sites using satellite and hazard data, records plot boundaries and geotagged field reports, and tracks how each species survives.',
      challenge:
        'Field sites can have weak or no signal. I saved reports on the phone first and sent them once a connection returned, so staff could keep working.',
      result:
        'Ten ENRO personnel rated it 4.84 out of 5 on the ISO/IEC 25010 software quality standard.',
      learned:
        'Design around how people work in the field, not only how the app behaves at my desk.',
    },
    screenshots: [
      {
        src: '/projects/plantscope-landing.jpg',
        caption: 'Landing page',
        alt: 'PlantScope landing page: GIS-enabled reforestation system for Ormoc City, with field officers in a forest',
      },
      {
        src: '/projects/plantscope-map.jpg',
        caption: 'GIS map',
        alt: 'PlantScope map view: satellite map of Ormoc City with reforestation site markers and analysis tools',
      },
    ],
    tech: ['React 19', 'React Native', 'Django', 'PostgreSQL'],
    links: [
      { label: 'Live Demo', href: 'https://plantscope.org' },
      { label: 'GitHub', href: 'https://github.com/KimArthemSon/PlantScope' },
    ],
  },
  {
    id: 'launchkit',
    name: 'LaunchKit',
    subtitle: 'A marketplace for developer assets',
    tagline: 'Marketplace for developers to buy and sell digital assets.',
    meta: ['Personal Project', 'October 2026'],
    caseStudy: {
      problem:
        'Students and hackathon teams often need mockups, pitch decks and demo overlays quickly, and I wanted one place to buy and sell them.',
      role: 'I designed and built the whole MVP.',
      solution:
        'Separate buyer and seller dashboards, Google sign-in, file uploads, checkout in Stripe test mode and live sale notifications.',
      challenge:
        'A buyer could click Pay twice or retry after a slow response. I added duplicate-charge protection so one order is charged only once.',
      result:
        'A working MVP that handles 8% tax, a 10% platform fee and a 7-day hold on seller payouts, with automated checks on every pull request.',
      learned:
        'Payment features need careful handling of failures and repeats, not just the successful path.',
    },
    screenshots: [
      {
        src: '/projects/launchkit-landing.jpg',
        caption: 'Landing page',
        alt: 'LaunchKit landing page: "Make your project look as good as it works" with featured mockup, video overlay, and pitch deck assets',
      },
      {
        src: '/projects/launchkit-home.jpg',
        caption: 'Buyer home',
        alt: 'LaunchKit buyer home with search, cart, downloads, and order activity',
      },
      {
        src: '/projects/launchkit-explore.jpg',
        caption: 'Explore',
        alt: 'LaunchKit explore page with category filters and trending asset cards',
      },
      {
        src: '/projects/launchkit-dashboard.jpg',
        caption: 'Seller dashboard',
        alt: 'LaunchKit seller dashboard showing earnings, sales, an earnings chart, and top products',
      },
    ],
    tech: ['React 19', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.IO', 'GitHub Actions', 'Vercel'],
    links: [
      { label: 'Live Demo', href: 'https://lunch-kit.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/KimArthemSon/LunchKit' },
    ],
  },
  {
    id: 'footlocker-pos',
    name: 'FootLocker POS',
    subtitle: 'Sales and inventory for a retail store',
    tagline: 'Point-of-sale and inventory system for a retail store.',
    meta: ['Academic Project', 'October 2025'],
    caseStudy: {
      problem:
        'A footwear and apparel store needs to manage products and sales, while limiting what each staff member can access.',
      role: 'I built the system, including the database, web screens and mobile login.',
      solution:
        'A point-of-sale and inventory system with separate Manager and Cashier logins, and search and filters for products, suppliers and accounts.',
      challenge:
        'Cashiers should not reach manager functions. I showed each role its own menu and kept passwords hashed.',
      result:
        'A working system managing more than 40 products, with a mobile login that shares the same backend.',
      learned: 'Plan user roles early, because they affect the database and every screen.',
    },
    screenshots: [
      {
        src: '/projects/footlocker-login.jpg',
        caption: 'Log in',
        alt: 'FootLocker POS login page: username and password form beside a sneaker image, over a dark street-court background',
      },
      {
        src: '/projects/footlocker-pos.jpg',
        caption: 'Cashier POS',
        alt: 'FootLocker POS cashier screen: category sidebar, brand filter and search, product grid of sneakers with sizes and prices, and a cart with subtotal, discount, payment method, cash tendered, and change',
      },
    ],
    tech: ['PHP', 'MySQL', 'React Native', 'Expo', 'RESTful APIs'],
    links: [
      { label: 'Live Demo', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
];
