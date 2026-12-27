import { ArrowUpRight } from 'lucide-react';
import { FACILITY_ITEMS, FacilityItem, GYM_INFO } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface FacilitySectionProps {
  onSelectFacility: (item: FacilityItem) => void;
}

export function FacilitySection({ onSelectFacility }: FacilitySectionProps) {
  return (
    <section id="facility" className="bg-surface py-section border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-label-sm text-secondary uppercase tracking-widest">
              The Warehouse Floor
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-tight text-balance">
              Built For Heavy Iron &amp; Full Recovery
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Every square foot at {GYM_INFO.address.replace(', Kyle, TX 78640', '')} is outfitted for
            lifters who hate waiting on a squat rack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {FACILITY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group h-full rounded-md bg-surface-container border border-outline-variant overflow-hidden flex flex-col hover:border-secondary/70 transition-colors duration-state-change"
            >
              <button
                type="button"
                onClick={() => onSelectFacility(item)}
                className="w-full text-left flex-1 flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-secondary cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container-lowest border-b border-outline-variant">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md w-full">
                  <div className="flex flex-col gap-gutter-sm">
                    <header className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-label-sm text-secondary uppercase">
                        {item.kicker}
                      </span>
                      <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-gutter-sm border-t border-outline-variant/60 flex items-center justify-between text-on-surface-variant group-hover:text-secondary transition-colors duration-state-change">
                    <span className="font-mono text-label-sm uppercase tracking-wider">
                      View Equipment Specs
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
