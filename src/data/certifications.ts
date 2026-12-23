import type { Certification } from '../types';

export const certificationsHeading = 'Certifications';

export const certificationsIntro = 'Courses and certificates I have earned.';

/** Add certificates here. While the list is empty, the section shows a short placeholder. */
export const certifications: Certification[] = [
  {
    title: 'Legacy Responsive Web Design V8',
    issuer: 'freeCodeCamp',
    date: 'May 2026',
    image: '/certificates/fcc-responsive-web-design.png',
    href: 'https://freecodecamp.org/certification/fcc0834d968-c136-44d6-a7db-876f18ffdb25/responsive-web-design',
  },
  {
    title: 'Legacy JavaScript Algorithms and Data Structures V7',
    issuer: 'freeCodeCamp',
    date: 'May 2026',
    image: '/certificates/fcc-javascript-algorithms.png',
    href: 'https://www.freecodecamp.org/certification/fcc0834d968-c136-44d6-a7db-876f18ffdb25/javascript-algorithms-and-data-structures',
  },
];

export const certificationsEmpty = {
  title: 'Certificates coming soon',
  detail: 'I am adding my certificates here. Check back later.',
};
