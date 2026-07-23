import React, { useState, useEffect } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EveryHomeDeservesLuxury } from './components/EveryHomeDeservesLuxury';
import { FeaturedCollections } from './components/FeaturedCollections';
import { OurServices } from './components/OurServices';
import { DesignStudio } from './components/DesignStudio';
import { MotorisedCollection } from './components/MotorisedCollection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { PhotoGallery } from './components/PhotoGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookConsultationModal } from './components/BookConsultationModal';
import { SearchModal } from './components/SearchModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('chic_theme') === 'dark';
  });

  const [isBookModalOpen, setIsBookModalOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('chic_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('chic_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F2027] text-[#0F2027] dark:text-white font-sans antialiased transition-colors duration-300 selection:bg-amber-300 selection:text-amber-950">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onOpenBookModal={() => setIsBookModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        <EveryHomeDeservesLuxury
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        <FeaturedCollections
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        <OurServices
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        {/* Consolidated Interactive Atelier & Tools */}
        <DesignStudio
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        <MotorisedCollection
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        <WhyChooseUs />

        <PhotoGallery
          onOpenBookModal={() => setIsBookModalOpen(true)}
        />

        <Testimonials />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Essential Floating Actions */}
      <BookConsultationModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onOpenBookModal={() => setIsBookModalOpen(true)}
      />

      <FloatingWhatsApp />
    </div>
  );
}
