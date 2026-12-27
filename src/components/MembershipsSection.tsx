import { Check } from 'lucide-react';
import { MEMBERSHIP_TIERS, PassOption } from '../data/gymData';

interface MembershipsSectionProps {
  onOpenPassModal: (selection: PassOption) => void;
}

export function MembershipsSection({ onOpenPassModal }: MembershipsSectionProps) {
  return (
    <section id="memberships" className="bg-surface py-section border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-sm max-w-2xl mx-auto">
          <span className="font-mono text-label-sm text-secondary uppercase tracking-widest">
            Simple, Transparent Pricing
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-tight">
            Pick Your Access Level
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            No hidden annual fees or locked-in traps. Just straight-up steel access in Kyle and
            South Austin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {MEMBERSHIP_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`h-full rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg border ${
                tier.featured
                  ? 'bg-surface-container-high border-secondary'
                  : 'bg-surface-container border-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-mono text-label-sm uppercase ${
                        tier.featured ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    >
                      {tier.kicker}
                    </span>
                    {tier.badge && (
                      <span className="px-2 py-0.5 rounded-sm bg-secondary text-on-secondary font-mono text-label-sm uppercase whitespace-nowrap">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{tier.title}</h3>
                  <div className="flex items-baseline gap-1 pt-gutter-xs">
                    <span
                      className={`font-mono text-mono-metric tabular-nums ${
                        tier.featured ? 'text-secondary' : 'text-on-surface'
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      {tier.unit}
                    </span>
                  </div>
                </header>

                <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-gutter-sm">
                      <Check
                        className="w-4 h-4 text-secondary shrink-0 mt-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-body text-body-md ${
                          tier.featured ? 'text-on-surface' : 'text-on-surface-variant'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenPassModal(tier.passOption)}
                  className={`w-full inline-flex items-center justify-center min-h-[46px] px-gutter-lg py-3 rounded-sm font-label text-label-lg uppercase tracking-wider whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2 active:scale-[0.98] transition-all duration-state-change cursor-pointer ${
                    tier.featured
                      ? 'bg-primary-container text-on-primary-container hover:bg-error-container'
                      : 'bg-surface-container-high border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
