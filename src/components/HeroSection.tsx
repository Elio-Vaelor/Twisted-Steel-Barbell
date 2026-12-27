import { ArrowRight, KeyRound, Star, Zap } from 'lucide-react';
import { GYM_IMAGES, GYM_INFO, PassOption } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenPassModal: (selection: PassOption) => void;
}

export function HeroSection({ onOpenPassModal }: HeroSectionProps) {
  return (
    <section className="relative bg-surface-container-lowest border-b border-outline-variant overflow-hidden">
      {/* Background Image + Layered Dark Scrims */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={GYM_IMAGES.hero}
          alt="Twisted Steel Barbell warehouse floor with calibrated plates and competition racks"
          fallbackLabel="Twisted Steel Barbell Warehouse Floor"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-surface-dim via-surface-dim/90 to-surface-dim/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface-dim/60"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-page-margin py-16 md:py-28">
        <div className="max-w-3xl flex flex-col items-start gap-gutter-lg">
          {/* Location & Access Strip */}
          <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-sm bg-surface-container/95 border border-outline-variant">
            <KeyRound className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span className="font-mono text-label-sm text-secondary uppercase tracking-wider">
              Kyle / South Austin • 24/7 Member Access
            </span>
          </div>

          {/* Hero Headline */}
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-tight text-balance">
            24/7 Hardcore Strength Training — No Crowds, Real Steel
          </h1>

          {/* Hero Subheadline */}
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Train on competition-grade powerlifting racks, calibrated steel plates, and specialty
            bodybuilding machines inside a welcoming South Austin warehouse community built for
            serious work.
          </p>

          {/* Hero CTA Row */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onOpenPassModal('Free Training Session')}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 md:px-gutter-xl py-4 rounded-sm bg-primary-container text-on-primary-container font-label text-label-lg uppercase tracking-normal md:tracking-wider whitespace-nowrap hover:bg-error-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2 active:scale-[0.98] transition-all duration-state-change ease-state-change cursor-pointer"
            >
              <span>Claim Your Free Training Session</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href="#memberships"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-lg py-4 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg uppercase tracking-wider whitespace-nowrap hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2 transition-colors duration-state-change ease-state-change"
            >
              View Memberships
            </a>
          </div>

          {/* Quick Proof Strip */}
          <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-2 pt-gutter-md border-t border-outline-variant/60 w-full">
            <div className="flex items-center gap-1.5">
              <Star
                className="w-4 h-4 text-secondary fill-secondary shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-label-sm text-on-surface tabular-nums">
                {GYM_INFO.rating} / 5.0 GOOGLE ({GYM_INFO.reviewCount} REVIEWS)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="font-mono text-label-sm text-on-surface-variant">
                ZERO CONTRACTS • NO SIGN-UP GIMMICKS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
