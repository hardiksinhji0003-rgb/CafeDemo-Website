/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './i18n/LanguageContext';
import { AboutSection } from './components/AboutSection';
import { CafeExperienceSection } from './components/CafeExperienceSection';
import { CelebrationsSection } from './components/CelebrationsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#0A0A0C] text-[#F6F2EA] overflow-x-clip">
          <ScrollProgressBar />
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <CafeExperienceSection />
            <CelebrationsSection />
            <MenuSection />
            <GallerySection />
            <ReviewsSection />
            <FaqSection />
            <ReservationSection />
            <ContactSection />
          </main>
          <Footer />
          <FloatingWhatsAppButton />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
