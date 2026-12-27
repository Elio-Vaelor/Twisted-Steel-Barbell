import { Star, StarHalf } from 'lucide-react';
import { GYM_INFO, TESTIMONIALS } from '../data/gymData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-surface-container-low py-section border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        {/* Rating Summary Header */}
        <div className="rounded-md bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <div
                className="flex items-center gap-1 text-secondary"
                aria-label="4.8 out of 5 stars"
              >
                <Star className="w-5 h-5 fill-secondary" aria-hidden="true" />
                <Star className="w-5 h-5 fill-secondary" aria-hidden="true" />
                <Star className="w-5 h-5 fill-secondary" aria-hidden="true" />
                <Star className="w-5 h-5 fill-secondary" aria-hidden="true" />
                <StarHalf className="w-5 h-5 fill-secondary" aria-hidden="true" />
              </div>
              <span className="font-mono text-label-sm text-secondary uppercase tracking-wider">
                Verified Google Reviews
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-tight">
              Rated <span className="tabular-nums text-secondary">{GYM_INFO.rating}</span> Stars
              Across <span className="tabular-nums">{GYM_INFO.reviewCount}</span> Lifters
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-gutter-md">
            <div className="px-gutter-md py-3 rounded-sm bg-surface-container-high border border-outline-variant">
              <span className="font-mono text-label-sm text-on-surface-variant block">
                ON-SITE COACHING
              </span>
              <span className="font-body text-title-md text-on-surface">
                Meet Prep &amp; Form Checks
              </span>
            </div>
          </div>
        </div>

        {/* 3 Lifter Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="h-full rounded-md bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div
                    className="flex items-center gap-0.5 text-secondary"
                    aria-label={`${review.stars} out of 5 stars`}
                  >
                    {Array.from({ length: review.stars }).map((_, index) => (
                      <Star key={index} className="w-4 h-4 fill-secondary" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="font-mono text-label-sm text-on-surface-variant whitespace-nowrap">
                    {review.discipline}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface text-pretty">{review.quote}</p>
              </div>
              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-body text-title-md text-on-surface">{review.author}</p>
                  <p className="font-mono text-label-sm text-on-surface-variant">
                    {review.memberSince}
                  </p>
                </div>
                <span className="font-mono text-label-sm text-secondary tabular-nums whitespace-nowrap">
                  {review.tag}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
