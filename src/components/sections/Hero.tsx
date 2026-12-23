import { useEffect, useState, type CSSProperties } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import type { Profile, Project } from '../../types';
import { SCREENSHOT_WIDTHS, avifSrcSet, webpSrcSet } from '../../lib/images';
import { linkHandler, projectPath } from '../../lib/router';
import { stagger } from '../../lib/stagger';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';

interface HeroProps {
  profile: Profile;
  /** Section id the primary button scrolls to. */
  projectsId: string;
  /** Projects shown as the fan of preview cards in the hero. */
  projects: Project[];
}

const FAN_SIZE = '(min-width: 1280px) 28vw, (min-width: 1024px) 24vw, 34vw';
/** Card angle and vertical drop (px) across the fan. Even count, left to right. */
const FAN_ROTATION = [-14, -9, -4, 4, 9, 14];
const FAN_DROP = [48, 20, 4, 4, 20, 48];
const FAN_COUNT = 6;

interface FanItem {
  projectId: string;
  projectName: string;
  src: string;
}

/** Takes the cover shot of each project first, then fills with extra screens, up to FAN_COUNT. */
function buildFan(projects: Project[]): FanItem[] {
  const items: FanItem[] = [];
  const maxShots = Math.max(0, ...projects.map((p) => p.screenshots.length));
  for (let shotIndex = 0; shotIndex < maxShots && items.length < FAN_COUNT; shotIndex++) {
    for (const project of projects) {
      const shot = project.screenshots[shotIndex];
      if (shot) {
        items.push({ projectId: project.id, projectName: project.name, src: shot.src });
        if (items.length >= FAN_COUNT) break;
      }
    }
  }
  // Put the third shot in the last slot and the last shot in the third slot.
  if (items.length >= 4) {
    const last = items.length - 1;
    [items[2], items[last]] = [items[last], items[2]];
  }
  return items;
}

/** True when the visitor asked for less motion. */
function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Hero({ profile, projectsId, projects }: HeroProps) {
  const [line1, line2] = profile.heroHeading;
  const fan = buildFan(projects);

  // Small parallax: the fan drifts up a little as the page scrolls.
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScroll(Math.min(window.scrollY, 700)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <Section id="home" label="Introduction" className="overflow-hidden pb-16 pt-10 text-center sm:pb-20 sm:pt-12 lg:pb-20 lg:pt-14">
      <p className="stagger-item eyebrow" style={stagger(0)}>
        {profile.name} · {profile.role}
      </p>

      <h1 className="heading-display mx-auto mt-4 max-w-5xl">
        <span className="stagger-item block" style={stagger(1)}>
          {line1}
        </span>
        <span className="stagger-item block text-muted" style={stagger(2)}>
          {line2}
        </span>
      </h1>

      {/* Fan of project screenshots, like a hand of cards. */}
      <div
        className="stagger-item mt-4 sm:mt-6"
        style={{ ...stagger(3), transform: `translate3d(0, ${-scroll * 0.06}px, 0)` }}
      >
        <ul
          aria-label="Project previews"
          className="flex items-start justify-center px-1 py-6 sm:px-2 sm:py-10 [perspective:1200px]"
        >
          {fan.map((item, i) => {
            const href = projectPath(item.projectId);
            const isLast = i === fan.length - 1;
            return (
              <li
                key={`${item.projectId}-${item.src}`}
                className={`fan-card relative -ml-7 first:ml-0 sm:-ml-14 lg:-ml-14 xl:-ml-16 ${
                  isLast ? 'hidden lg:block' : ''
                }`}
                style={
                  {
                    '--rot': `${FAN_ROTATION[i] ?? 0}deg`,
                    '--drop': `${FAN_DROP[i] ?? 0}px`,
                    '--delay': `${260 + i * 90}ms`,
                    zIndex: i + 1,
                  } as CSSProperties
                }
              >
                <a
                  href={href}
                  onClick={linkHandler(href)}
                  aria-label={`Open ${item.projectName}`}
                  className="fan-inner group block rounded-[20px] focus-visible:rounded-[20px]"
                >
                  <span className="block overflow-hidden rounded-[20px] bg-surface p-2 shadow-[0_22px_44px_-22px_rgb(0_0_0/0.5)] ring-1 ring-ink/[0.06] transition-shadow duration-500 ease-out group-hover:shadow-[0_34px_60px_-24px_rgb(0_0_0/0.6)]">
                    <span className="block w-[4.75rem] overflow-hidden rounded-[12px] bg-inset sm:w-36 lg:w-44 xl:w-52">
                      <picture>
                        <source type="image/avif" srcSet={avifSrcSet(item.src, SCREENSHOT_WIDTHS)} sizes={FAN_SIZE} />
                        <source type="image/webp" srcSet={webpSrcSet(item.src, SCREENSHOT_WIDTHS)} sizes={FAN_SIZE} />
                        <img
                          src={item.src}
                          alt=""
                          width={1280}
                          height={610}
                          loading="lazy"
                          decoding="async"
                          className="block aspect-[16/10] w-full object-cover object-top"
                        />
                      </picture>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="body-copy stagger-item mx-auto mt-6 max-w-xl sm:mt-8 sm:text-lg" style={stagger(4)}>
        {profile.heroIntro}
      </p>

      <div className="stagger-item mt-6 flex flex-wrap justify-center gap-3" style={stagger(5)}>
        <Button href={`#${projectsId}`} variant="filled">
          {profile.heroPrimaryCta}
          <FiArrowDown
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:animate-bounce motion-reduce:animate-none"
            strokeWidth={1.75}
          />
        </Button>
      </div>
    </Section>
  );
}
