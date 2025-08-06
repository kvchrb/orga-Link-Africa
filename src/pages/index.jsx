import React, { useState } from 'react';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { CompanyIntro } from '../components/CompanyIntro';
import { SolutionsSection } from '../components/SolutionsSection';
import { ServicesSection } from '../components/ServicesSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { SolutionsIntro } from '../components/SolutionsIntro';

import { RecentProducts } from '../components/RecentProducts';
import FloatingActionButtons from '../components/FloatingActionButtons';
import { ServicesIntro } from '../components/ServicesIntro';
import LogoCarousel from '../components/LogoCarousel';





export default function Index() {
  const [currentLanguage, setCurrentLanguage] = useState('FR');

  const handleLanguageChange = (lang) => {
    setCurrentLanguage(lang);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />

      <HeroSection />
      <LogoCarousel />

      <CompanyIntro />

      {/* <SolutionsIntroOrbiting /> */}

      <SolutionsIntro />

      <ServicesIntro />





      <ContactSection />
      <Footer />
      <FloatingActionButtons />
    </div>
  );
}
