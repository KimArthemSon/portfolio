import { useState } from 'react';
import { FiArrowUpRight, FiAward, FiClock, FiEye } from 'react-icons/fi';
import type { Certification } from '../../types';
import { Section } from '../layout/Section';
import { CertificatePreview } from '../ui/CertificatePreview';

interface CertificationsProps {
  heading: string;
  intro: string;
  items: Certification[];
  empty: { title: string; detail: string };
}

export function Certifications({ heading, intro, items, empty }: CertificationsProps) {
  const [preview, setPreview] = useState<Certification | null>(null);

  return (
    <Section id="certifications" label={heading} number="04">
      <h2 className="heading-display">{heading}</h2>
      <p className="body-copy mt-6">{intro}</p>

      {items.length > 0 ? (
        <ul className="mt-12 border-b border-ink/10 lg:mt-16">
          {items.map((item) => {
            const { title, issuer, date, href, image } = item;
            return (
              <li
                key={`${title}-${issuer}-${date}`}
                className="group flex items-start gap-4 border-t border-ink/10 py-5 sm:items-center sm:gap-5"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-inset text-ink/60 transition-transform duration-300 ease-out group-hover:scale-110"
                >
                  <FiAward className="h-[17px] w-[17px]" strokeWidth={1.75} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <p className="text-[15px] leading-relaxed sm:text-base">
                    {image ? (
                      <button
                        type="button"
                        onClick={() => setPreview(item)}
                        className="link-draw text-left text-ink"
                        aria-label={`Preview ${title} certificate`}
                      >
                        {title}
                        <FiEye aria-hidden="true" className="ml-1.5 inline h-4 w-4" />
                      </button>
                    ) : href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="link-draw text-ink">
                        {title}
                        <FiArrowUpRight aria-hidden="true" className="ml-1 inline h-4 w-4" />
                      </a>
                    ) : (
                      <span className="text-ink">{title}</span>
                    )}
                    <span className="text-muted"> — {issuer}</span>
                  </p>
                  <p className="shrink-0 text-sm tabular-nums text-muted">{date}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-10 flex items-start gap-4 rounded-[22px] bg-inset p-7 sm:items-center sm:p-8 lg:mt-14">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-ink"
          >
            <FiClock className="h-[22px] w-[22px]" strokeWidth={1.5} />
          </span>
          <div>
            <h3 className="text-xl font-normal leading-snug tracking-[-0.01em] text-ink">
              {empty.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{empty.detail}</p>
          </div>
        </div>
      )}

      <CertificatePreview
        item={
          preview && preview.image
            ? {
                title: preview.title,
                issuer: preview.issuer,
                date: preview.date,
                image: preview.image,
                href: preview.href,
              }
            : null
        }
        onClose={() => setPreview(null)}
      />
    </Section>
  );
}
