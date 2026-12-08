/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CelebrationsSection } from './components/CelebrationsSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { EnquiryPopup } from './components/EnquiryPopup';
import { EVENT_CATEGORY_OPTIONS } from './data/siteContent';

export default function App() {
  const [selectedEventType, setSelectedEventType] = useState<string>(
    EVENT_CATEGORY_OPTIONS[0]
  );

  const handleSelectCelebration = (eventType: string) => {
    setSelectedEventType(eventType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1F1C1D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#5E1B2B] focus:text-[#FAF7F2] focus:rounded-sm focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <CelebrationsSection onSelectCelebration={handleSelectCelebration} />
        <GallerySection />
        <ReviewsSection />
        <WhyChooseUsSection />
        <ContactSection preselectedEventType={selectedEventType} />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
      <EnquiryPopup />
    </div>
  );
}
