import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_ITEMS.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const activeItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] ?? null : null;

  // Duplicate items once for seamless continuous marquee loop
  const trackItems = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 bg-[#FAF7F2] border-b border-[#1F1C1D]/8 overflow-hidden"
    >
      {/* Header Container */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-10 md:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5E1B2B] mb-3">
              Event Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#1F1C1D] mb-3">
              Moments We&apos;ve Helped Celebrate
            </h2>
            <p className="text-sm text-[#5C5355] leading-relaxed">
              A continuous showcase of celebrations, room setups, and replaceable
              decor concepts—hover to pause or click any photo to view larger.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#1F1C1D] bg-[#F2ECE4] hover:bg-[#EAE1D5] border border-[#1F1C1D]/12 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-[#5E1B2B]" aria-hidden="true" />
                  <span>Resume Scroll</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#5E1B2B]" aria-hidden="true" />
                  <span>Pause Scroll</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Browse All ({GALLERY_ITEMS.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Unified Auto-Scrolling Horizontal Strip */}
      <div className="gallery-marquee-wrapper relative w-full overflow-hidden py-1">
        {/* Subtle Edge Fade Masks on Wide Screens */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#FAF7F2] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#FAF7F2] to-transparent"
        />

        <div
          data-paused={isPaused || lightboxIndex !== null ? 'true' : 'false'}
          className="animate-gallery-marquee flex w-max gap-5 sm:gap-6 px-3"
        >
          {trackItems.map((item, idx) => {
            const originalIndex = idx % GALLERY_ITEMS.length;
            const isDuplicate = idx >= GALLERY_ITEMS.length;

            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                tabIndex={isDuplicate ? -1 : 0}
                aria-hidden={isDuplicate ? true : undefined}
                onClick={() => setLightboxIndex(originalIndex)}
                aria-label={`Enlarge photograph: ${item.title}`}
                className="group relative w-[78vw] sm:w-[370px] lg:w-[430px] aspect-[4/3] shrink-0 overflow-hidden rounded-sm border border-[#1F1C1D]/10 bg-[#EFE8DF] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Scrim for Caption Legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#160B0E]/88 via-[#160B0E]/20 to-transparent opacity-85 md:opacity-75 md:group-hover:opacity-95 transition-opacity duration-200"
                />

                {/* Expand Icon */}
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#160B0E]/60 text-[#FAF7F2] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>

                {/* Unboxed Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#E2C992] mb-1">
                    {item.categoryLabel}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF7F2] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Click-to-Enlarge Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140D0F]/92 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#FAF7F2] border border-[#C5A059]/35 rounded-sm overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1F1C1D]/10 bg-[#FAF7F2]">
              <div className="text-xs text-[#5C5355] flex items-center gap-2">
                <span className="font-medium text-[#5E1B2B]">
                  {activeItem.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close enlarged photograph"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-[#1F1C1D] hover:bg-[#F2ECE4] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#1A1415] aspect-[16/10] sm:aspect-[16/9] max-h-[66vh] w-full flex items-center justify-center overflow-hidden">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                loading="eager"
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#140D0F]/75 text-[#FAF7F2] hover:bg-[#5E1B2B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#140D0F]/75 text-[#FAF7F2] hover:bg-[#5E1B2B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-5 bg-[#FAF7F2]">
              <h3 className="font-serif text-2xl font-semibold text-[#1F1C1D] mb-1">
                {activeItem.title}
              </h3>
              <p className="text-sm text-[#5C5355] leading-relaxed">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
