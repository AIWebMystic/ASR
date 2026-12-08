import { ABOUT_CONTENT } from '../data/siteContent';
import { AsrLogo } from './AsrLogo';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-[#FAF7F2] border-b border-[#1F1C1D]/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Editorial Introduction Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <AsrLogo variant="dark" size="sm" showText={false} />
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5E1B2B]">
                {ABOUT_CONTENT.eyebrow}
              </p>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold leading-[1.14] text-[#1F1C1D] mb-6">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="space-y-4 text-[#5C5355] text-base leading-[1.75]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Subtle Blush Accent & Pillars Strip */}
            <div className="mt-8 p-5 bg-[#F6EBED]/75 border border-[#EAD7DA] rounded-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5E1B2B] mb-2">
                Core Celebration Focus
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#1F1C1D]">
                {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                  <span key={pillar} className="inline-flex items-center gap-3">
                    <span className="font-medium">{pillar}</span>
                    {idx < ABOUT_CONTENT.pillars.length - 1 && (
                      <span aria-hidden="true" className="text-[#A9843E]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Framed Photography Column with Subtle Champagne Accent Frame */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 border border-[#C5A059]/45 rounded-sm pointer-events-none"
            />
            <div className="relative h-full min-h-[300px] aspect-[4/3] lg:aspect-auto rounded-sm overflow-hidden border border-[#1F1C1D]/12 bg-[#EFE8DF]">
              <SafeImage
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                fallbackTitle="Celebration Table Detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
