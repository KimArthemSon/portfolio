import { lazy, Suspense, useEffect } from 'react';
import { matchProject, usePathname } from './lib/router';

// Only /project/:id needs this page, so keep it out of the homepage bundle.
const ProjectPage = lazy(() =>
  import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })),
);
import { Footer } from './components/layout/Footer';
import { GeometryBackground } from './components/layout/GeometryBackground';
import { Nav } from './components/layout/Nav';
import { Awards } from './components/sections/Awards';
import { Certifications } from './components/sections/Certifications';
import { Contact } from './components/sections/Contact';
import { Hero } from './components/sections/Hero';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Services } from './components/sections/Services';
import { awards, awardsHeading, awardsIntro } from './data/awards';
import {
  certifications,
  certificationsEmpty,
  certificationsHeading,
  certificationsIntro,
} from './data/certifications';
import { navItems, profile } from './data/profile';
import { projects, projectsHeading } from './data/projects';
import { servicesContent } from './data/services';
import { marqueeTech, skills, skillsHeading, stacks, stacksLabel, toolboxLabel } from './data/skills';
import { Marquee } from './components/ui/Marquee';
import { ScrollProgress } from './components/ui/ScrollProgress';

export default function App() {
  const pathname = usePathname();
  const projectId = matchProject(pathname);

  // On every page change: honor a deep-link hash (e.g. /#projects), otherwise start at the top.
  // A reload always starts at the top, even when the URL still has a hash from the last session.
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

    const entry = performance.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming | undefined;
    const isReload = entry?.type === 'reload';

    if (isReload) {
      if (window.location.hash) {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-surface"
      >
        Skip to content
      </a>

      <GeometryBackground />
      <ScrollProgress />

      <div className="relative z-10 mx-auto max-w-[1480px] px-3 pt-3 sm:px-4 sm:pt-4 lg:pl-8 lg:pr-40 xl:px-40">
        {projectId !== null ? (
          <Suspense fallback={<div className="min-h-screen" />}>
            <ProjectPage projects={projects} id={projectId} siteName={profile.name} />
          </Suspense>
        ) : (
          <Home />
        )}

        <Footer name={profile.name} credit={profile.footer.credit} />
      </div>
    </>
  );
}

function Home() {
  return (
    <>
      <Nav
        items={navItems}
        name={profile.shortName}
        status={profile.availability.short}
        avatar={profile.avatar}
        socials={profile.socials}
      />

      <main id="main" className="flex flex-col gap-3 sm:gap-4">
        <Hero profile={profile} projectsId="projects" projects={projects} />
        <Marquee items={marqueeTech} />
        <Services content={servicesContent} profile={profile} />
        <Projects heading={projectsHeading} projects={projects} />
        <Skills
          heading={skillsHeading}
          stacksLabel={stacksLabel}
          stacks={stacks}
          toolboxLabel={toolboxLabel}
          skills={skills}
        />
        <Certifications
          heading={certificationsHeading}
          intro={certificationsIntro}
          items={certifications}
          empty={certificationsEmpty}
        />
        <Awards heading={awardsHeading} intro={awardsIntro} awards={awards} />
        <Contact contact={profile.contact} />
      </main>
    </>
  );
}
