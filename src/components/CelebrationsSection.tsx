import { ArrowUpRight, Check } from 'lucide-react';
import {
  CELEBRATION_CATEGORIES,
  CelebrationCategoryItem,
} from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface CelebrationsSectionProps {
  onSelectCelebration: (eventType: string) => void;
}

export function CelebrationsSection({
  onSelectCelebration,
}: CelebrationsSectionProps) {
  const birthday = CELEBRATION_CATEGORIES[0];
  const anniversary = CELEBRATION_CATEGORIES[1];
  const spiritual = CELEBRATION_CATEGORIES[2];
  const housewarming = CELEBRATION_CATEGORIES[3];
  const specialEntries = CELEBRATION_CATEGORIES[4];
  const personalised = CELEBRATION_CATEGORIES[5];
  const djSound = CELEBRATION_CATEGORIES[6];

  const renderHighlights = (items: string[], light = false) => (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 my-6">
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-start gap-2 text-sm ${
            light ? 'text-[#FAF7F2]/90' : 'text-[#4A4244]'
          }`}
        >
          <Check
            className={`w-4 h-4 mt-0.5 shrink-0 ${
              light ? 'text-[#E2C992]' : 'text-[#5E1B2B]'
            }`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );

  const renderEnquireButton = (
    item: CelebrationCategoryItem,
    variant: 'burgundy' | 'light' | 'outline' = 'burgundy'
  ) => {
    const styles =
      variant === 'light'
        ? 'text-[#1F1C1D] bg-[#FAF7F2] hover:bg-[#F2ECE4]'
        : variant === 'outline'
          ? 'text-[#5E1B2B] bg-transparent border border-[#5E1B2B]/35 hover:bg-[#5E1B2B] hover:text-[#FAF7F2]'
          : 'text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E]';

    return (
      <button
        type="button"
        onClick={() => onSelectCelebration(item.eventTypeValue)}
        className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${styles}`}
      >
        <span>Enquire for {item.title}</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </button>
    );
  };

  return (
    <section
      id="celebrations"
      className="py-20 md:py-28 bg-[#F2ECE4]/55 border-b border-[#1F1C1D]/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5E1B2B] mb-3">
              Our Activities &amp; Services
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] text-[#1F1C1D]">
              Explore Our Celebrations
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C5355] max-w-md leading-relaxed">
            Every occasion has its own rhythm—from intimate home surprises and
            sacred family functions to grand special entries and DJ sound setups.
          </p>
        </div>

        <div className="space-y-10 md:space-y-14">
          {/* A. Birthday Celebrations — Wide Feature Layout (Photo Left, Details Right) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#1F1C1D]/10 rounded-sm overflow-hidden">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#EFE8DF]">
              <SafeImage
                src={birthday.image}
                alt={birthday.imageAlt}
                fallbackTitle={birthday.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A9843E] mb-2">
                {birthday.code}. Celebration Category
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#1F1C1D] mb-3">
                {birthday.title}
              </h3>
              <p className="text-sm sm:text-[0.95rem] text-[#5C5355] leading-relaxed">
                {birthday.description}
              </p>
              {renderHighlights(birthday.highlights)}
              <div className="pt-2">{renderEnquireButton(birthday, 'burgundy')}</div>
            </div>
          </article>

          {/* B. Anniversary Celebrations — Subtle Blush Feature Layout (Details Left, Real Photo Right) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 bg-[#F6EBED] border border-[#EAD7DA] rounded-sm overflow-hidden">
            <div className="lg:col-span-5 order-2 lg:order-1 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5E1B2B] mb-2">
                {anniversary.code}. Celebration Category
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#1F1C1D] mb-3">
                {anniversary.title}
              </h3>
              <p className="text-sm sm:text-[0.95rem] text-[#4A4244] leading-relaxed">
                {anniversary.description}
              </p>
              {renderHighlights(anniversary.highlights)}
              <div className="pt-2">
                {renderEnquireButton(anniversary, 'burgundy')}
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[4/3] lg:aspect-auto lg:min-h-[390px] overflow-hidden bg-[#EAD7DA]">
              <SafeImage
                src={anniversary.image}
                alt={anniversary.imageAlt}
                fallbackTitle={anniversary.title}
                className="w-full h-full object-cover"
              />
              {anniversary.isSubmittedAsset && (
                <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-[#160B0E]/78 text-[#FAF7F2] text-xs rounded-sm">
                  Real room decoration setup
                </div>
              )}
            </div>
          </article>

          {/* C & D. Spiritual Events + Housewarming Celebrations — Dual Editorial Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[spiritual, housewarming].map((item) => (
              <article
                key={item.id}
                className="group flex flex-col bg-[#FFFFFF] border border-[#1F1C1D]/10 rounded-sm overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE8DF]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 sm:p-8 flex flex-col flex-1">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A9843E] mb-2">
                    {item.code}. Celebration Category
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#1F1C1D] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C5355] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex-1">{renderHighlights(item.highlights)}</div>
                  <div className="pt-4 border-t border-[#1F1C1D]/8">
                    {renderEnquireButton(item, 'outline')}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* E. Special Entries — Signature Deep Burgundy Spotlight Band */}
          <article className="grid grid-cols-1 lg:grid-cols-12 bg-[#3B101B] text-[#FAF7F2] border border-[#C5A059]/35 rounded-sm overflow-hidden">
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E2C992] mb-2.5">
                {specialEntries.code}. Signature Specialty
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF7F2] mb-4">
                {specialEntries.title}
              </h3>
              <p className="text-sm sm:text-base text-[#FAF7F2]/88 leading-relaxed">
                {specialEntries.description}
              </p>
              {renderHighlights(specialEntries.highlights, true)}
              <div className="pt-2">
                {renderEnquireButton(specialEntries, 'light')}
              </div>
            </div>
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#260A11]">
              <SafeImage
                src={specialEntries.image}
                alt={specialEntries.imageAlt}
                fallbackTitle={specialEntries.title}
                className="w-full h-full object-cover"
              />
            </div>
          </article>

          {/* F & G. Personalised Decorations + DJ Sound System — Contrasting Two-Column Pair */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* F. Personalised Decorations */}
            <article className="group flex flex-col bg-[#FFFFFF] border border-[#1F1C1D]/10 rounded-sm overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE8DF]">
                <SafeImage
                  src={personalised.image}
                  alt={personalised.imageAlt}
                  fallbackTitle={personalised.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A9843E] mb-2">
                  {personalised.code}. Celebration Category
                </p>
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#1F1C1D] mb-3">
                  {personalised.title}
                </h3>
                <p className="text-sm text-[#5C5355] leading-relaxed">
                  {personalised.description}
                </p>
                <div className="flex-1">
                  {renderHighlights(personalised.highlights)}
                </div>
                <div className="pt-4 border-t border-[#1F1C1D]/8">
                  {renderEnquireButton(personalised, 'outline')}
                </div>
              </div>
            </article>

            {/* G. DJ Sound System — Deep Charcoal Evening Card */}
            <article className="group flex flex-col bg-[#1F1A1B] text-[#FAF7F2] border border-[#C5A059]/30 rounded-sm overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#141011]">
                <SafeImage
                  src={djSound.image}
                  alt={djSound.imageAlt}
                  fallbackTitle={djSound.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E2C992] mb-2">
                  {djSound.code}. Sound &amp; Celebration Energy
                </p>
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#FAF7F2] mb-3">
                  {djSound.title}
                </h3>
                <p className="text-sm text-[#E8E1D9]/85 leading-relaxed">
                  {djSound.description}
                </p>
                <div className="flex-1">
                  {renderHighlights(djSound.highlights, true)}
                </div>
                <div className="pt-4 border-t border-[#FAF7F2]/12">
                  {renderEnquireButton(djSound, 'light')}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
