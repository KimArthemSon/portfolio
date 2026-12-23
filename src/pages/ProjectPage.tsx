import { useEffect } from 'react';
import { FiArrowLeft, FiHome } from 'react-icons/fi';
import type { Project } from '../types';
import { linkHandler } from '../lib/router';
import { stagger } from '../lib/stagger';
import { Section } from '../components/layout/Section';
import { ProjectGallery } from '../components/project/ProjectGallery';
import { ProjectLinkItem, isLive } from '../components/project/ProjectLinkItem';
import { PillList } from '../components/ui/Pill';
import { ThemeToggle } from '../components/ui/ThemeToggle';

interface ProjectPageProps {
  projects: Project[];
  id: string;
  siteName: string;
}

const BACK_HREF = '/#projects';

export function ProjectPage({ projects, id, siteName }: ProjectPageProps) {
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  useEffect(() => {
    const previous = document.title;
    document.title = project ? `${project.name} · ${siteName}` : `Project not found · ${siteName}`;
    return () => {
      document.title = previous;
    };
  }, [project, siteName]);

  return (
    <>
      {/* Desktop: Home button and theme toggle pinned to the right edge, vertically centered. */}
      <div className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex xl:right-10">
        <a
          href={BACK_HREF}
          onClick={linkHandler(BACK_HREF)}
          aria-label="Back to home"
          title="Back to home"
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-ink/[0.08] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgb(0_0_0/0.45)] focus-visible:rounded-full motion-reduce:transform-none"
        >
          <FiHome aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </a>
        <ThemeToggle />
      </div>

      {/* Mobile and tablet: top bar. */}
      <header className="sticky top-3 z-40 mb-3 sm:top-4 sm:mb-4 lg:hidden">
        <div className="flex h-14 items-center justify-between gap-3 rounded-full bg-surface pl-2 pr-2 ring-1 ring-ink/[0.06]">
          <a
            href={BACK_HREF}
            onClick={linkHandler(BACK_HREF)}
            className="group inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink transition-colors hover:bg-ink/5 focus-visible:rounded-full"
          >
            <FiArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              strokeWidth={1.75}
            />
            All projects
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="flex flex-col gap-3 sm:gap-4">
        {project ? (
          <ProjectDetail project={project} index={index} />
        ) : (
          <Section id="project" label="Project not found">
            <h1 className="heading-display">Project not found</h1>
            <p className="body-copy mt-5">That project doesn’t exist or has moved.</p>
          </Section>
        )}
      </main>
    </>
  );
}

const caseStudySections: { label: string; key: keyof Project['caseStudy'] }[] = [
  { label: 'Problem', key: 'problem' },
  { label: 'My role', key: 'role' },
  { label: 'Solution', key: 'solution' },
  { label: 'Challenge', key: 'challenge' },
  { label: 'Result', key: 'result' },
  { label: 'What I learned', key: 'learned' },
];

interface ProjectDetailProps {
  project: Project;
  index: number;
}

function ProjectDetail({ project, index }: ProjectDetailProps) {
  const number = String(index + 1).padStart(2, '0');
  const demo = project.links.find((link) => /demo/i.test(link.label) && isLive(link.href));

  return (
    <Section id="project" label={project.name} number={number}>
      <div className="stagger-item max-w-3xl" style={stagger(0)}>
        <p className="eyebrow leading-relaxed">{project.meta.join(' · ')}</p>
        <h1 className="heading-display mt-4">{project.name}</h1>
        <p className="mt-3 text-[17px] leading-snug text-ink/70">{project.subtitle}</p>
      </div>

      <div className="stagger-item mt-10 lg:mt-14" style={stagger(1)}>
        <ProjectGallery project={project} demoHref={demo?.href} />
      </div>

      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="stagger-item" style={stagger(2)}>
          <h2 className="eyebrow">Type</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink">{project.meta.join(', ')}</p>

          <h2 className="eyebrow mt-10">Tech stack</h2>
          <PillList items={project.tech} label={`${project.name} tech stack`} className="mt-4" />

          <h2 className="eyebrow mt-10">Links</h2>
          <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label={`${project.name} links`}>
            {project.links.map((link) => (
              <li key={link.label}>
                <ProjectLinkItem link={link} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          {caseStudySections.map(({ label, key }, i) => (
            <div key={key} className="stagger-item border-t border-ink/10 py-6 first:border-t-0 first:pt-0 last:pb-0" style={stagger(i + 3)}>
              <h2 className="eyebrow">{label}</h2>
              <p className="body-copy mt-3">{project.caseStudy[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
