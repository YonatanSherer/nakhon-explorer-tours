import React from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import ScrollProgress from '@/components/spa/ScrollProgress';
import Header from '@/components/tour/Header';
import HeroSection from '@/components/tour/HeroSection';
import ToursSection from '@/components/tour/ToursSection';
import PackagesSection from '@/components/tour/PackagesSection';
import HowItWorksSection from '@/components/tour/HowItWorksSection';
import AboutSection from '@/components/tour/AboutSection';
import GallerySection from '@/components/tour/GallerySection';
import TestimonialsSection from '@/components/tour/TestimonialsSection';
import FAQSection from '@/components/tour/FAQSection';
import ContactSection from '@/components/tour/ContactSection';
import Footer from '@/components/tour/Footer';
import DemoBadge from '@/components/tour/DemoBadge';
import FloatingCTA from '@/components/tour/FloatingCTA';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <ScrollProgress />
        <Header />
        <main>
          <HeroSection />
          <ToursSection />
          <PackagesSection />
          <HowItWorksSection />
          <AboutSection />
          <GallerySection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
        <DemoBadge />
        <FloatingCTA />
      </div>
    </LanguageProvider>
  );
}