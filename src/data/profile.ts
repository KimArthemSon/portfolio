import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import type { NavItem, Profile } from '../types';

const email = 'sonkimarthem@gmail.com';
const github = 'https://github.com/KimArthemSon';
const linkedin = 'https://www.linkedin.com/in/kim-arthem-son-2a98533a6';

export const profile: Profile = {
  name: 'Kim Arthem Son',
  shortName: 'Kim Arthem',
  role: 'Freelance Full-Stack Developer',
  // Square image in public/. Set to undefined to show a plain placeholder circle.
  avatar: '/avatar.jpg',
  city: 'Ormoc City',
  timeZone: 'Asia/Manila',
  heroHeading: ["Hi, I'm Kim:", 'Freelance Full-Stack Developer'],
  heroIntro:
    'I build websites, business systems, and mobile apps for businesses and organizations that want to replace manual work or launch a product.',
  availability: {
    short: 'Available for freelance',
    detail: 'Available for freelance projects · Websites, business systems, and mobile apps · Remote',
  },
  resumeUrl: '/resume.pdf',
  socials: [
    { label: 'GitHub', href: github, icon: FiGithub },
    { label: 'LinkedIn', href: linkedin, icon: FiLinkedin },
    { label: 'Email', href: `mailto:${email}`, icon: FiMail },
  ],
  heroPrimaryCta: 'View Projects',
  contact: {
    heading: "Let's build something.",
    intro: 'Open for freelance projects and collaboration. Tell me what you need, and I will get back to you.',
    email,
    links: [
      { label: 'GitHub', value: 'GitHub', href: github },
      { label: 'LinkedIn', value: 'LinkedIn', href: linkedin },
      { label: 'Phone', value: '09625452556', href: 'tel:+639625452556' },
      { label: 'Location', value: 'Ormoc City, Leyte, Philippines' },
    ],
    form: {
      nameLabel: 'Your name',
      namePlaceholder: 'Juan Dela Cruz',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Freelance project inquiry',
      defaultSubject: 'Hello from your portfolio',
      messageLabel: 'Message',
      messagePlaceholder: "Hi Kim, I'd like to talk about…",
      submitLabel: 'Send via email app',
      gmailLabel: 'Open in Gmail',
      hint: 'This opens a pre-filled email. Nothing is sent until you press send.',
    },
  },
  footer: {
    credit: 'Built with React & Tailwind',
  },
};

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Tech Stack' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'awards', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
