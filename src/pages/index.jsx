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
import ScrollAnimation from '../components/ScrollAnimation';
import Methodology from '../components/Methodology';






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

      <ScrollAnimation direction="up" delay={0.1}>
        <CompanyIntro />
      </ScrollAnimation>
      <ScrollAnimation direction="up" delay={0.2}>
        <LogoCarousel />
      </ScrollAnimation>

      {/* <SolutionsIntroOrbiting /> */}

      <ScrollAnimation direction="up" delay={0.3}>
        <SolutionsIntro />
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.4}>
        <ServicesIntro />
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.5}>
        <Methodology />
      </ScrollAnimation>




      <ScrollAnimation direction="up" delay={0.6}>
        <ContactSection />
      </ScrollAnimation>
      
      <ScrollAnimation direction="up" delay={0.7}>
        <Footer />
      </ScrollAnimation>
      <FloatingActionButtons />
    </div>
  );
}
