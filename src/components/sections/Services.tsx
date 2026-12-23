import { FiDownload } from 'react-icons/fi';
import { avif, webp } from '../../lib/images';
import { stagger } from '../../lib/stagger';
import type { Profile, Service, ServicesContent } from '../../types';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { PillList } from '../ui/Pill';
import { StatusDot } from '../ui/StatusDot';

interface ServicesProps {
  content: ServicesContent;
  profile: Profile;
}

export function Services({ content, profile }: ServicesProps) {
  const [line1, line2] = content.heading;
  const { about, offer } = content;

  return (
    <Section id="about" label="About and services" number="01">
      <h2 className="heading-display">
        <span className="block">{line1}</span>
        <span className="block text-muted">{line2}</span>
      </h2>

      {/* Part 1 — who I am */}
      <div className="mt-10 lg:mt-14">
        <div className="grid items-center gap-8 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {profile.avatar && (
            <div className="stagger-item w-52 sm:w-auto" style={stagger(0)}>
              <div className="animate-float motion-reduce:animate-none">
                <div className="group relative transition-transform duration-500 ease-out hover:-rotate-2 hover:scale-[1.03] motion-reduce:transform-none">
                  {/* Offset outline frame behind the photo */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] border border-ink/15 transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:translate-y-5"
                  />
                  <picture>
                    <source type="image/avif" srcSet={avif(profile.avatar, 400)} />
                    <source type="image/webp" srcSet={webp(profile.avatar, 400)} />
                    <img
                      src={profile.avatar}
                      alt={`Portrait of ${profile.name}`}
                      width={400}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="relative aspect-[4/5] w-full rounded-[24px] bg-inset object-cover object-top"
                    />
                  </picture>
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-xs font-medium text-ink">
                    <StatusDot pulse />
                    {profile.availability.short}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div>
            <p className="stagger-item text-2xl font-normal tracking-[-0.02em] text-ink sm:text-3xl" style={stagger(0)}>
              {profile.name}
            </p>
            <p className="stagger-item mt-1 text-[15px] text-muted" style={stagger(1)}>
              {profile.role}
            </p>

            <dl className="mt-7 divide-y divide-ink/10 border-y border-ink/10">
              {about.facts.map(({ label, value }, i) => (
                <div
                  key={label}
                  style={stagger(i + 1)}
                  className="stagger-item grid grid-cols-[92px_minmax(0,1fr)] gap-4 py-4 sm:grid-cols-[110px_minmax(0,1fr)]"
                >
                  <dt className="eyebrow sm:pt-0.5">{label}</dt>
                  <dd className="text-[15px] leading-relaxed text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="stagger-item mt-7 flex flex-wrap items-center gap-3" style={stagger(4)}>
              <p className="inline-flex items-center gap-2.5 rounded-full bg-inset px-4 py-2 text-[13px] leading-relaxed text-ink/80">
                <StatusDot pulse />
                <span>{profile.availability.detail}</span>
              </p>
              <Button href={profile.resumeUrl} variant="filled" download="Kim Arthem Son Resume.pdf">
                Download Resume
                <FiDownload
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                />
              </Button>
            </div>

            <ul className="stagger-item mt-6 flex flex-wrap items-center gap-2" aria-label="Profiles" style={stagger(5)}>
              {profile.socials.map(({ label, href, icon: Icon }) => {
                const external = href.startsWith('http');
                return (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-inset pl-3.5 pr-4 text-sm font-medium text-ink ring-1 ring-inset ring-ink/[0.06] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-surface hover:shadow-[0_10px_24px_-12px_rgb(0_0_0/0.45)] focus-visible:rounded-full motion-reduce:transform-none"
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-[8deg] group-hover:scale-110"
                        strokeWidth={1.75}
                      />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Part 2 — what I offer */}
      <div className="mt-16 lg:mt-24">
        <p className="eyebrow">{offer.label}</p>
        <ul className="mt-6 grid gap-3 sm:gap-4 md:grid-cols-3">
          {offer.services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}

interface ServiceCardProps {
  service: Service;
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const { title, description, icon: Icon, tags } = service;

  return (
    <li
      className="stagger-item group flex flex-col gap-6 rounded-[22px] bg-inset p-7 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] motion-reduce:transform-none sm:p-8"
      style={stagger(index + 3)}
    >
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-ink transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none">
        <Icon aria-hidden="true" className="h-[22px] w-[22px]" strokeWidth={1.5} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-xl font-normal leading-snug tracking-[-0.01em] text-ink sm:text-[1.375rem]">
          {title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{description}</p>
        <PillList items={tags} label={`${title} tools`} tone="surface" className="mt-auto pt-6" />
      </div>
    </li>
  );
}
