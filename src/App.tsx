/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './i18n/LanguageContext';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { RooftopSection } from './components/RooftopSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#0B0E0D] text-[#F5F1E8] overflow-x-clip">
          <ScrollProgressBar />
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <RooftopSection />
            <MenuSection />
            <GallerySection />
            <ReviewsSection />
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
