import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/siteContent';
import { AsrLogo } from './AsrLogo';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[82vh] md:min-h-[88vh] flex items-end md:items-center overflow-hidden bg-[#1D1416]"
    >
      {/* Full-width Event Decoration Background */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          fallbackTitle="ASR Events Celebration Stage"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim for WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#160B0E]/92 via-[#160B0E]/68 to-[#160B0E]/45 md:bg-gradient-to-r md:from-[#160B0E]/92 md:via-[#160B0E]/65 md:to-[#160B0E]/30"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Logo Emblem + Full Business Name Lockup */}
          <div className="flex items-center gap-4 mb-6">
            <AsrLogo variant="light" size="md" showText={false} />
            <div className="border-l border-[#C5A059]/45 pl-4">
              <p className="text-xs sm:text-sm font-medium text-[#E2C992] tracking-wide">
                {HERO_CONTENT.fullBusinessName}
              </p>
              <p className="text-xs text-[#FAF7F2]/75 mt-0.5">
                {HERO_CONTENT.locationTag}
              </p>
            </div>
          </div>

          <h1 className="font-serif text-[2.45rem] sm:text-5xl lg:text-[4rem] font-semibold leading-[1.07] tracking-[-0.015em] text-[#FAF7F2] mb-5">
            {HERO_CONTENT.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#FAF7F2]/90 leading-relaxed max-w-2xl mb-8 sm:mb-10">
            {HERO_CONTENT.supportingLine}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] border border-[#C5A059]/55 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[#FAF7F2] border border-[#FAF7F2]/60 hover:bg-[#FAF7F2]/12 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
