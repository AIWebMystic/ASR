import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteContent';
import { AsrLogo } from './AsrLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-[#1F1C1D]/12'
          : 'bg-[#FAF7F2] border-[#1F1C1D]/8'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Custom ASR Monogram + Wordmark */}
        <a
          href="#home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
          aria-label="ASR Events Home"
        >
          <AsrLogo variant="dark" size="sm" showText={true} />
        </a>

        {/* Zone 2: Smooth-scroll Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#4A4244] hover:text-[#5E1B2B] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#5E1B2B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Plan Your Event
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-[#1F1C1D] hover:bg-[#F2ECE4] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#1F1C1D]/10 bg-[#FAF7F2] px-5 pt-3 pb-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3 px-2 text-base font-medium text-[#1F1C1D] hover:text-[#5E1B2B] border-b border-[#1F1C1D]/6 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex items-center justify-center w-full py-3 px-5 text-sm font-medium text-[#FAF7F2] bg-[#5E1B2B] hover:bg-[#45121E] rounded-sm transition-colors"
            >
              Plan Your Event
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
