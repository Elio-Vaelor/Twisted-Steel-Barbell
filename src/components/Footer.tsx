import { Dumbbell } from 'lucide-react';
import { GYM_INFO, PassOption } from '../data/gymData';

interface FooterProps {
  onOpenPassModal: (selection: PassOption) => void;
}

export function Footer({ onOpenPassModal }: FooterProps) {
  return (
    <footer id="location" className="bg-surface-container-lowest py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {/* Brand & Address */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <Dumbbell className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />
              <span className="font-title text-title-lg text-on-surface uppercase">
                {GYM_INFO.name}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">{GYM_INFO.address}</p>
            <p className="font-mono text-label-sm text-secondary uppercase">{GYM_INFO.region}</p>
          </div>

          {/* Hours & Access */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-on-surface uppercase tracking-wider">
              Hours &amp; Access
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">{GYM_INFO.memberHours}</p>
            <p className="font-body text-body-md text-on-surface-variant">
              {GYM_INFO.staffedHours}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-on-surface uppercase tracking-wider">
              Explore
            </h3>
            <div className="flex flex-wrap gap-gutter-md">
              <a
                href="#facility"
                className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change"
              >
                Facility
              </a>
              <a
                href="#memberships"
                className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change"
              >
                Memberships
              </a>
              <a
                href="#reviews"
                className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change"
              >
                Coaches
              </a>
              <button
                type="button"
                onClick={() => onOpenPassModal('Free Day Pass')}
                className="font-body text-body-md text-primary hover:text-on-surface transition-colors duration-state-change cursor-pointer"
              >
                Free Day Pass
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <p className="font-mono text-label-sm text-outline">
            © 2026 {GYM_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-label-sm text-outline">
            1151 Bunton Creek Road • Real Steel, No Crowds
          </p>
        </div>
      </div>
    </footer>
  );
}
