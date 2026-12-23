import type { IconType } from 'react-icons';

export type Theme = 'light' | 'dark' | 'system';

export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface ContactLink {
  label: string;
  value: string;
  /** Omit for plain text (e.g. a location). */
  href?: string;
}

export interface ContactForm {
  nameLabel: string;
  namePlaceholder: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  defaultSubject: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  gmailLabel: string;
  hint: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  /** Path under public/, e.g. '/avatar.jpg'. Leave undefined for the placeholder circle. */
  avatar?: string;
  /** Shown next to the live clock in the hero. */
  city: string;
  /** IANA time zone for the live clock, e.g. 'Asia/Manila'. */
  timeZone: string;
  heroHeading: [string, string];
  heroIntro: string;
  availability: {
    short: string;
    detail: string;
  };
  resumeUrl: string;
  socials: SocialLink[];
  /** Label of the main hero button that scrolls to Projects. */
  heroPrimaryCta: string;
  contact: {
    heading: string;
    intro: string;
    email: string;
    links: ContactLink[];
    form: ContactForm;
  };
  footer: {
    credit: string;
  };
}

export interface Service {
  title: string;
  description: string;
  icon: IconType;
  /** Tech names, matched against src/data/techIcons.ts for logos. */
  tags: string[];
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface ServicesContent {
  heading: [string, string];
  about: {
    label: string;
    facts: AboutFact[];
  };
  offer: {
    label: string;
    services: Service[];
  };
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  /** Link to the certificate or credential, if available. */
  href?: string;
  /** Path under public/ to the certificate image. Shown in a preview modal. */
  image?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectScreenshot {
  /** Path under public/, e.g. '/projects/plantscope-map.jpg'. */
  src: string;
  /** Short label shown on the frame and thumbnail, e.g. 'GIS map'. */
  caption: string;
  alt: string;
}

export interface CaseStudy {
  problem: string;
  role: string;
  solution: string;
  challenge: string;
  result: string;
  learned: string;
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  /** One short line for the compact preview cards in the hero. */
  tagline: string;
  meta: string[];
  caseStudy: CaseStudy;
  /** First one is the cover. The gallery cycles through them. */
  screenshots: ProjectScreenshot[];
  tech: string[];
  links: ProjectLink[];
}

export interface Skill {
  category: string;
  /** Names are matched against src/data/techIcons.ts to get an icon. */
  items: string[];
  /** Tech you've used but aren't strong in yet — shown after `items` in a lighter "familiar" style. */
  familiar?: string[];
}

export interface Stack {
  /** Short name, e.g. "MERN". */
  name: string;
  /** What it stands for, e.g. "MongoDB · Express · React · Node.js". */
  full: string;
  /** Tech names, matched against src/data/techIcons.ts for logos. */
  tech: string[];
  /** Where you've used it, shown as proof. */
  usedIn?: string;
}

export interface TechIcon {
  icon: IconType;
  /** Brand color. Omit to use the text color (for black/white logos). */
  color?: string;
}

export type AwardKind = 'win' | 'honor' | 'participant';

export interface Award {
  title: string;
  issuer: string;
  date: string;
  kind: AwardKind;
  /** Link to a certificate or proof, if available. */
  href?: string;
  /** Path under public/ to the certificate image. Shown in a preview modal. */
  image?: string;
}
