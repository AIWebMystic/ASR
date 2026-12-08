import {
  BUSINESS_INFO,
  NAV_LINKS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { AsrLogo } from './AsrLogo';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.shortName}, I would like to enquire about your event services.`
  );

  return (
    <footer className="bg-[#1C1517] text-[#E8E1D9] border-t border-[#C5A059]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F2]/10">
          {/* Brand & Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <AsrLogo variant="light" size="sm" showText={true} />
            </a>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.1em] text-[#E2C992]">
              {BUSINESS_INFO.fullName}
            </p>
            <p className="mt-3 text-sm text-[#CFC6BE] leading-relaxed max-w-sm">
              Personalised event decorations, special entry arrangements, and DJ
              sound systems based in Pezzonipet, Vijayawada.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A059] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#E8E1D9]/85 hover:text-[#FAF7F2] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A059] mb-4">
              Visit &amp; Connect
            </h3>
            <address className="not-italic text-sm text-[#CFC6BE] leading-relaxed space-y-1">
              <p>{BUSINESS_INFO.addressLine1}</p>
              <p>{BUSINESS_INFO.addressLine2}</p>
              <p>{BUSINESS_INFO.addressLine3}</p>
            </address>

            <p className="mt-3 text-sm">
              <a
                href={BUSINESS_INFO.telHref}
                className="font-semibold text-[#FAF7F2] hover:text-[#E2C992] transition-colors tabular-nums"
              >
                {BUSINESS_INFO.displayPhone}
              </a>
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2C992] hover:text-[#FAF7F2] underline underline-offset-4 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2C992] hover:text-[#FAF7F2] underline underline-offset-4 transition-colors"
              >
                Google Maps
              </a>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2C992] hover:text-[#FAF7F2] underline underline-offset-4 transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#CFC6BE]/75">
          <p>{BUSINESS_INFO.fullName}</p>
          <p>Pezzonipet, Vijayawada · Andhra Pradesh 520003</p>
        </div>
      </div>
    </footer>
  );
}
