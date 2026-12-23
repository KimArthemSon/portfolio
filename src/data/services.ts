import { FiDatabase, FiLayout, FiMonitor } from 'react-icons/fi';
import type { ServicesContent } from '../types';

export const servicesContent: ServicesContent = {
  heading: ['About &', 'Services'],

  about: {
    label: 'Who I am',
    facts: [
      { label: 'Based in', value: 'Philippines' },
      { label: 'Currently', value: 'Full-Stack Developer (OJT) at GEMCCE · 2026 – Present' },
      { label: 'Education', value: 'BSIT, Western Leyte College · Graduating 2027' },
      { label: 'Status', value: 'Available for freelance projects' },
    ],
  },

  offer: {
    label: 'What I can do for you',
    // `tags` are matched against techIcons.ts for their logos.
    services: [
      {
        title: 'Business systems',
        description:
          'Track your sales, stock, and records in one place, with separate logins for owners and staff.',
        icon: FiDatabase,
        tags: ['React', 'Django', 'Node.js', 'PostgreSQL', 'MySQL'],
      },
      {
        title: 'Websites and mobile apps',
        description:
          'Online stores with online payment, and phone apps that can work without internet.',
        icon: FiMonitor,
        tags: ['React', 'React Native', 'TypeScript', 'Stripe', 'Tailwind CSS'],
      },
      {
        title: 'Web design',
        description: 'Clean, modern business websites that look good on phones and computers.',
        icon: FiLayout,
        tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
      },
    ],
  },
};
