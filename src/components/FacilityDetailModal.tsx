import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { FacilityItem, PassOption } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface FacilityDetailModalProps {
  item: FacilityItem | null;
  onClose: () => void;
  onClaimSession: (selection: PassOption) => void;
}

export function FacilityDetailModal({
  item,
  onClose,
  onClaimSession,
}: FacilityDetailModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="facility-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-scrim/80 backdrop-blur-[2px] flex items-center justify-center p-gutter-md animate-backdrop-enter"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-md bg-surface-container border border-outline-variant flex flex-col animate-surface-enter">
        <div className="relative aspect-[16/9] w-full bg-surface-container-lowest border-b border-outline-variant overflow-hidden shrink-0">
          <ResilientImage
            src={item.image}
            alt={item.imageAlt}
            fallbackLabel={item.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close equipment details"
            className="absolute top-gutter-md right-gutter-md w-10 h-10 rounded-sm bg-surface-dim/90 border border-outline-variant text-on-surface flex items-center justify-center hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary transition-colors duration-state-change cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-secondary uppercase tracking-wider">
              {item.kicker}
            </span>
            <h3
              id="facility-modal-title"
              className="font-headline text-headline-md text-on-surface uppercase tracking-tight"
            >
              {item.title}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant pt-1">
              {item.description}
            </p>
          </div>

          <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase tracking-wider">
              What&apos;s On The Floor
            </span>
            <ul className="flex flex-col gap-2.5">
              {item.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-gutter-sm">
                  <Check
                    className="w-4 h-4 text-secondary shrink-0 mt-1"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-md text-on-surface">{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="font-mono text-label-sm text-on-surface-variant">{item.accessNote}</p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onClaimSession('Free Training Session');
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-gutter-lg py-3 rounded-sm bg-primary-container text-on-primary-container font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-error-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary active:scale-[0.98] transition-all duration-state-change cursor-pointer"
            >
              <span>Try It Free</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
