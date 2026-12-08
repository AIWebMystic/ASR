import { ExternalLink, MapPin, Quote } from 'lucide-react';
import { BUSINESS_INFO, VERIFIED_REVIEWS } from '../data/siteContent';

export function ReviewsSection() {
  const hasVerifiedReviews = VERIFIED_REVIEWS.length > 0;

  const placeholderSlots = [
    {
      slotTitle: 'Birthday & Surprise Setups',
      note: 'Verified client review from Google Maps ready to be featured here.',
    },
    {
      slotTitle: 'Anniversary & Room Decor',
      note: 'Verified client review from Google Maps ready to be featured here.',
    },
    {
      slotTitle: 'Special Entry & DJ Sound',
      note: 'Verified client review from Google Maps ready to be featured here.',
    },
  ];

  return (
    <section
      id="reviews"
      className="py-20 md:py-28 bg-[#F6EBED]/70 border-b border-[#EAD7DA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5E1B2B] mb-3">
              Client Feedback
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#1F1C1D] mb-3">
              What Our Clients Say
            </h2>
            <p className="text-sm sm:text-base text-[#5C5355] leading-relaxed">
              {hasVerifiedReviews
                ? 'Verified customer reviews shared publicly on our Google Business Profile.'
                : 'Read live customer reviews directly on our Google Maps profile, or add verified quotes below once curated.'}
            </p>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>View Google Maps Reviews</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Review Cards Grid */}
        {hasVerifiedReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {VERIFIED_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between p-7 bg-[#FFFFFF] border border-[#1F1C1D]/10 rounded-sm"
              >
                <div>
                  <Quote
                    className="w-6 h-6 text-[#C5A059] mb-4"
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-[0.95rem] text-[#1F1C1D] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#1F1C1D]/8">
                  <p className="font-serif text-lg font-semibold text-[#1F1C1D]">
                    {review.reviewerName}
                  </p>
                  {(review.occasion || review.source) && (
                    <p className="text-xs text-[#5C5355] mt-0.5">
                      {[review.occasion, review.source]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {placeholderSlots.map((slot) => (
              <div
                key={slot.slotTitle}
                className="flex flex-col justify-between p-7 bg-[#FFFFFF] border border-dashed border-[#5E1B2B]/25 rounded-sm"
              >
                <div>
                  <Quote
                    className="w-6 h-6 text-[#C5A059]/75 mb-4"
                    aria-hidden="true"
                  />
                  <p className="font-serif text-xl font-semibold text-[#1F1C1D] mb-2">
                    {slot.slotTitle}
                  </p>
                  <p className="text-sm text-[#5C5355] leading-relaxed">
                    {slot.note}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#1F1C1D]/8">
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E1B2B] hover:underline underline-offset-4"
                  >
                    <span>Read public reviews on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
