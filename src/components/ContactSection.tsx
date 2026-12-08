import { useState, useEffect, FormEvent } from 'react';
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_CATEGORY_OPTIONS,
  buildWhatsAppUrl,
} from '../data/siteContent';

interface ContactSectionProps {
  preselectedEventType: string;
}

interface FormState {
  name: string;
  phone: string;
  eventCategory: string;
  eventDate: string;
  location: string;
  requirements: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventCategory?: string;
}

export function ContactSection({ preselectedEventType }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    eventCategory: preselectedEventType || EVENT_CATEGORY_OPTIONS[0],
    eventDate: '',
    location: 'Vijayawada',
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedEventType) {
      setForm((prev) => ({ ...prev, eventCategory: preselectedEventType }));
    }
  }, [preselectedEventType]);

  const buildEnquiryText = (data: FormState) => {
    const lines = [
      `Hello ${BUSINESS_INFO.fullName},`,
      `I would like to enquire about an upcoming celebration.`,
      ``,
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Event Category: ${data.eventCategory}`,
      `Event Date: ${data.eventDate || 'To be decided'}`,
      `Venue / Location: ${data.location.trim() || 'Vijayawada'}`,
    ];
    if (data.requirements.trim()) {
      lines.push(`Additional Requirements: ${data.requirements.trim()}`);
    }
    return lines.join('\n');
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleaned = form.phone.replace(/[\s\-+()]/g, '');
    if (!cleaned || cleaned.length < 10 || !/^\d+$/.test(cleaned)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.eventCategory) {
      nextErrors.eventCategory = 'Please select an event category.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppUrl(buildEnquiryText(form));
    setPreparedUrl(url);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.shortName}, I would like to enquire about your event decoration, special entry, and DJ sound services.`
  );

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Business Address, Phone, Action Links */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5E1B2B] mb-3">
              Contact Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#1F1C1D] mb-4">
              Let&apos;s Make Your Next Celebration Special
            </h2>
            <p className="text-sm sm:text-base text-[#5C5355] leading-relaxed mb-8">
              Reach out directly by phone, WhatsApp, or visit our Pezzonipet
              location in Vijayawada to discuss decorations, special entries, and DJ
              sound setups.
            </p>

            {/* Verified Business Details Card */}
            <div className="p-6 bg-[#FFFFFF] border border-[#1F1C1D]/10 rounded-sm space-y-5">
              <div>
                <p className="font-serif text-xl font-semibold text-[#1F1C1D]">
                  {BUSINESS_INFO.fullName}
                </p>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#1F1C1D]/8">
                <MapPin
                  className="w-5 h-5 text-[#5E1B2B] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#5C5355] mb-1">
                    Address
                  </p>
                  <address className="not-italic text-sm text-[#1F1C1D] leading-relaxed">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                    <br />
                    {BUSINESS_INFO.addressLine3}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#1F1C1D]/8">
                <Phone
                  className="w-5 h-5 text-[#5E1B2B] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#5C5355] mb-1">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="text-base font-semibold text-[#1F1C1D] hover:text-[#5E1B2B] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.displayPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors duration-150 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#FAF7F2] bg-[#1F5E3B] hover:bg-[#16472C] rounded-sm transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#1F1C1D] bg-[#F2ECE4] hover:bg-[#E7DED2] border border-[#1F1C1D]/12 rounded-sm transition-colors duration-150 whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#5E1B2B]" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#1F1C1D] bg-[#F2ECE4] hover:bg-[#E7DED2] border border-[#1F1C1D]/12 rounded-sm transition-colors duration-150 whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 text-[#5E1B2B]" aria-hidden="true" />
                <span>Facebook Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Functional WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] border border-[#1F1C1D]/10 rounded-sm p-6 sm:p-8 lg:p-10"
            >
              <div className="pb-5 mb-6 border-b border-[#1F1C1D]/10">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1C1D]">
                  Send an Event Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5355] mt-1">
                  Submitting prepares a pre-filled WhatsApp message directly to{' '}
                  <span className="font-medium text-[#1F1C1D] tabular-nums">
                    {BUSINESS_INFO.displayPhone}
                  </span>
                  . Form entries are not saved in a database.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-2"
                  >
                    Customer Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FAF7F2] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-2"
                  >
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 95810 XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FAF7F2] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:bg-[#FFFFFF] focus:outline-none transition-colors tabular-nums"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Event Category */}
                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-2"
                  >
                    Event Category <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-category"
                    name="eventCategory"
                    value={form.eventCategory}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, eventCategory: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FAF7F2] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  >
                    {EVENT_CATEGORY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Event Date */}
                <div>
                  <label
                    htmlFor="contact-date"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-2"
                  >
                    Event Date
                  </label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, eventDate: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FAF7F2] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:bg-[#FFFFFF] focus:outline-none transition-colors tabular-nums"
                  />
                </div>

                {/* Venue / Location */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-location"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-2"
                  >
                    Venue / Location
                  </label>
                  <input
                    id="contact-location"
                    name="location"
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="e.g., Pezzonipet / Benz Circle, Vijayawada"
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FAF7F2] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                </div>

                {/* Additional Requirements */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-requirements"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-2"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="contact-requirements"
                    name="requirements"
                    rows={4}
                    value={form.requirements}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, requirements: e.target.value }))
                    }
                    placeholder="Share theme colours, special entry ideas, DJ sound requirements, or indoor/outdoor setting..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FAF7F2] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:bg-[#FFFFFF] focus:outline-none transition-colors resize-y"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors duration-150 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </div>

              {preparedUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 p-4 bg-[#F6EBED] border border-[#EAD7DA] rounded-sm text-xs sm:text-sm text-[#1F1C1D]"
                >
                  WhatsApp enquiry window prepared. If it did not open automatically,{' '}
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#5E1B2B] underline underline-offset-2"
                  >
                    click here to open WhatsApp
                  </a>
                  .
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
