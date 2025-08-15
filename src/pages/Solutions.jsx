import { HeroSectionSolutions } from "../components/HeroSectionSolutions";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { CreditCard, Smartphone, Globe, Shield, Zap, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { RecentProducts } from "../components/RecentProducts";
import React from "react";
import { ScrollReveal } from "../components/ScrollReveal";
import { HeroTitleSolutions } from "../components/HeroTitleSolutions";
import FloatingActionButtons from "../components/FloatingActionButtons";
import { SolutionsSection } from "../components/SolutionsSection";
import { HeroScrollDemo } from "../components/HeroScrollDemo";
import { useState } from 'react';
import { StickyScrollReveal } from "../components/StickyScrollReveal";
import { ScrollVertical } from "../components/ScrollVertical";
import { BestSeller } from "../components/BestSeller";
import { TheBestSeller } from "../components/TheBestSeller";




export function Solutions() {
    const [currentLanguage, setCurrentLanguage] = useState('FR');

    const handleLanguageChange = (lang) => {
        setCurrentLanguage(lang);
    };


    return (
        <>
            <div className="bg-gradient-to-br from-green-300 via-transparent to-orange-300">
                <Header
                    currentLanguage={currentLanguage}
                    onLanguageChange={handleLanguageChange}
                />
                <HeroTitleSolutions />
            </div>
            <div className="min-h-screen ">
                {/* <ScrollReveal /> */}
                {/* <SolutionsSection /> */}

                {/* <StickyScrollReveal /> */}
                {/* <ScrollAnimation /> */}

                {/* <HeroScrollDemo /> */}
                <ScrollVertical />

                {/* <BestSeller /> */}
                <TheBestSeller />

                <RecentProducts />
                <Footer />
                <FloatingActionButtons />
            </div>
        </>

    );
}