import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { BrandShowcase } from './components/BrandShowcase';
import { VenturesSection } from './components/VenturesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ContactSection, ContactModal } from './components/ContactSection';
import { FooterSimple } from './components/FooterSimple';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { BrandMonogram } from './components/BhutaneseMotifs';

function HomePage() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    // Fade in logo after 300ms
    const fadeInTimer = setTimeout(() => {
      setLogoVisible(true);
    }, 300);

    // Show logo for 2 seconds, then fade in content
    const logoTimer = setTimeout(() => {
      setShowContent(true);
    }, 2000);

    // Remove loading screen after content fades in
    const contentTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => {
      clearTimeout(fadeInTimer);
      clearTimeout(logoTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-[#09090b] flex items-center justify-center">
          <div className={`flex flex-col items-center gap-8 transition-all duration-1000 ${showContent ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <div className={`transition-all duration-800 ${logoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <BrandMonogram className="scale-150" />
            </div>
            {/* Loading indicator */}
            <div className={`flex gap-2 transition-all duration-800 delay-200 ${logoVisible ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar onOpenContact={() => setContactModalOpen(true)} />

        <main className="flex-grow">
          <Hero onExploreVentures={() => scrollTo('ventures')} onExploreAbout={() => scrollTo('about')} />
          <AboutSection />
          <BrandShowcase />
          <VenturesSection />
          <ExperienceSection />
          <PhilosophySection />
          <ContactSection onOpenContactModal={() => setContactModalOpen(true)} />
        </main>

        <FooterSimple />

        <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col font-sans-luxury selection:bg-[#C5A059]/30 selection:text-[#FAF9F6]">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/company/:companyId" element={<CompanyDetailPage />} />
      </Routes>
    </div>
  );
};
