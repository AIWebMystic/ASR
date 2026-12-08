import { useState, useEffect, FormEvent } from 'react';
import { MessageCircle, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_CATEGORY_OPTIONS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { AsrLogo } from './AsrLogo';

const SESSION_DISMISS_KEY = 'asr_enquiry_popup_dismissed';

export function EnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_CATEGORY_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true') {
        return;
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, []);

  const dismissPopup = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissPopup();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-+()]/g, '');
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanedPhone || cleanedPhone.length < 10 || !/^\d+$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError(null);
    const message = [
      `Hello ${BUSINESS_INFO.shortName},`,
      `I am planning an upcoming celebration and would like to enquire.`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Type of Event: ${eventType}`,
      `Preferred Event Date: ${preferredDate || 'Flexible'}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setWhatsappLink(url);

    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // Ignore storage errors
    }

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-enquiry-heading"
      onClick={dismissPopup}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140D0F]/72 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-[#FAF7F2] border border-[#C5A059]/45 rounded-sm shadow-2xl"
      >
        {/* Top Accent Strip */}
        <div className="bg-[#5E1B2B] px-6 py-5 text-[#FAF7F2] flex items-start justify-between gap-4">
          <div>
            <div className="mb-2">
              <AsrLogo variant="light" size="sm" showText={true} />
            </div>
            <h2
              id="popup-enquiry-heading"
              className="font-serif text-2xl sm:text-[1.75rem] font-semibold leading-tight text-[#FAF7F2]"
            >
              Planning Something Special?
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/85 mt-1">
              Tell us about your celebration. Let&apos;s make it memorable!
            </p>
          </div>

          <button
            type="button"
            onClick={dismissPopup}
            aria-label="Close enquiry popup"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-[#FAF7F2]/85 hover:text-[#FAF7F2] hover:bg-[#FAF7F2]/12 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div>
            <label
              htmlFor="popup-name"
              className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-1.5"
            >
              Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="popup-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FFFFFF] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="popup-phone"
              className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-1.5"
            >
              Phone Number <span aria-hidden="true">*</span>
            </label>
            <input
              id="popup-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 95810 XXXXX"
              className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FFFFFF] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:outline-none tabular-nums"
            />
          </div>

          <div>
            <label
              htmlFor="popup-event-type"
              className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-1.5"
            >
              Type of Event
            </label>
            <select
              id="popup-event-type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FFFFFF] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:outline-none"
            >
              {EVENT_CATEGORY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="popup-date"
              className="block text-xs font-medium uppercase tracking-[0.08em] text-[#4A4244] mb-1.5"
            >
              Preferred Event Date
            </label>
            <input
              id="popup-date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-[#1F1C1D] bg-[#FFFFFF] border border-[#1F1C1D]/15 rounded-sm focus:border-[#5E1B2B] focus:outline-none tabular-nums"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#9E2A2B]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors duration-150 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </button>

          {whatsappLink ? (
            <p className="text-xs text-center text-[#5C5355]">
              Opening WhatsApp for{' '}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#5E1B2B] underline"
              >
                {BUSINESS_INFO.displayPhone}
              </a>
              .
            </p>
          ) : (
            <p className="text-[11px] text-center text-[#5C5355]">
              Opens WhatsApp with your details addressed to{' '}
              <span className="tabular-nums">{BUSINESS_INFO.displayPhone}</span>.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
