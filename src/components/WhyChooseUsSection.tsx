import { WHY_CHOOSE_US } from '../data/siteContent';

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="py-20 md:py-28 bg-[#F2ECE4] border-b border-[#1F1C1D]/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5E1B2B] mb-3">
            {WHY_CHOOSE_US.eyebrow}
          </p>
          <h2
            id="why-choose-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#1F1C1D] mb-4"
          >
            {WHY_CHOOSE_US.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5355] leading-relaxed">
            {WHY_CHOOSE_US.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#1F1C1D]/12">
          {WHY_CHOOSE_US.qualities.map((quality) => (
            <div
              key={quality.number}
              className="pt-8 pb-6 sm:pr-8 lg:pr-7 border-b lg:border-b-0 border-[#1F1C1D]/12 flex flex-col"
            >
              <span className="font-serif text-2xl font-semibold text-[#A9843E] tabular-nums mb-4">
                {quality.number}
              </span>
              <h3 className="font-serif text-xl sm:text-[1.35rem] font-semibold text-[#1F1C1D] mb-2.5 leading-snug">
                {quality.title}
              </h3>
              <p className="text-sm text-[#5C5355] leading-relaxed">
                {quality.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
