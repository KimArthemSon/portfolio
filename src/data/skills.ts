import type { Skill, Stack } from '../types';

export const skillsHeading = 'Tech Stack';

export const stacksLabel = 'Proficient stacks';
export const toolboxLabel = 'Full toolbox';

/** The stacks you're strongest in, shown as cards above the skill rows. */
export const stacks: Stack[] = [
  {
    name: 'MERN',
    full: 'MongoDB · Express · React · Node.js',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    usedIn: 'LaunchKit',
  },
  {
    name: 'Django + React',
    full: 'Django · React · PostgreSQL',
    tech: ['Django', 'React', 'PostgreSQL'],
    usedIn: 'PlantScope',
  },
  {
    name: 'React Native + Django',
    full: 'React Native · Django · PostgreSQL',
    tech: ['React Native', 'Django', 'PostgreSQL'],
    usedIn: 'PlantScope mobile',
  },
];

// Icons are looked up by name in techIcons.ts — add an entry there when you add a new skill.
export const skills: Skill[] = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'React Native',
      'Expo',
      'Svelte',
      'Tauri',
      'TypeScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Leaflet',
    ],
    familiar: ['Vue'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Django', 'RESTful APIs', 'Socket.IO', 'Stripe'],
    familiar: ['Laravel'],
  },
  { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  {
    category: 'Deployment',
    items: ['Vercel', 'Render', 'Supabase', 'Firebase', 'GoDaddy', 'Hostinger', 'GitHub Actions'],
  },
  {
    category: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'PHP', 'Java', 'C++'],
  },
  { category: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
  { category: 'Currently Learning', items: ['AWS', 'AI Engineering'] },
];

/** The scrolling logo strip under the hero. */
export const marqueeTech: string[] = [
  'React.js',
  'React Native',
  'TypeScript',
  'JavaScript (ES6+)',
  'HTML5',
  'CSS3',
  'Node.js',
  'Django',
  'PHP',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Tailwind CSS',
  'Python',
  'Leaflet',
  'Express.js',
  'Socket.IO',
  'Stripe',
  'Git',
  'GitHub Actions',
  'Postman',
  'VS Code',
];
