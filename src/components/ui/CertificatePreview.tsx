import { useEffect, useRef } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

export interface PreviewItem {
  title: string;
  issuer: string;
  date: string;
  image: string;
  href?: string;
}

interface CertificatePreviewProps {
  item: PreviewItem | null;
  onClose: () => void;
}

/** Lightbox that shows a certificate image without leaving the page. */
export function CertificatePreview({ item, onClose }: CertificatePreviewProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!item) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [item]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} certificate`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-[22px] bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[15px] font-medium leading-snug text-ink">{item.title}</p>
            <p className="mt-0.5 text-sm text-muted">
              {item.issuer} · {item.date}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-inset focus-visible:rounded-full"
          >
            <FiX aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-inset p-3 sm:p-5">
          <img
            src={item.image}
            alt={`${item.title} certificate from ${item.issuer}`}
            className="mx-auto block h-auto w-full max-w-2xl rounded-xl"
          />
        </div>

        {item.href && (
          <div className="border-t border-ink/10 px-5 py-4 text-right sm:px-6">
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="link-draw inline-flex items-center text-sm font-medium text-ink"
            >
              Verify certificate
              <FiArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
