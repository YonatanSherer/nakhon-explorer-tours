import React from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import ScrollProgress from '@/components/spa/ScrollProgress';
import Header from '@/components/spa/Header';
import HeroSection from '@/components/spa/HeroSection';
import ServicesSection from '@/components/spa/ServicesSection';
import PackagesSection from '@/components/spa/PackagesSection';
import AboutSection from '@/components/spa/AboutSection';
import GallerySection from '@/components/spa/GallerySection';
import TestimonialsSection from '@/components/spa/TestimonialsSection';
import FAQSection from '@/components/spa/FAQSection';
import ContactSection from '@/components/spa/ContactSection';
import Footer from '@/components/spa/Footer';
import DemoBadge from '@/components/spa/DemoBadge';
import FloatingCTA from '@/components/spa/FloatingCTA';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <ScrollProgress />
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <PackagesSection />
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