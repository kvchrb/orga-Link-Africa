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
import { AnimatedScrollServices } from "../components/AnimatedScrollServices";
import { StepScrollReveal } from "../components/StepScrollReveal";
import { AccordionScrollSteps } from "../components/AccordionScrollSteps";

import PaymentSolutions from "../components/PaymentSolutions";
import { LayoutGridDemo } from "../components/LayoutGridDemo";
import ScrollAnimation from "../components/ScrollAnimation";






export function Solutions({ language = 'FR', onLanguageChange }) {
    const [currentLanguage, setCurrentLanguage] = useState(language);

    const handleLanguageChange = (lang) => {
        setCurrentLanguage(lang);
        if (onLanguageChange) {
            onLanguageChange(lang);
        }
    };

    // Synchroniser avec les props
    React.useEffect(() => {
        setCurrentLanguage(language);
    }, [language]);


    return (
        <>
            <div className="bg-[url(/images/bg4.png)] bg-no-repeat bg-cover bg-center ">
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
                {/* <ScrollVertical /> */}

                
                <ScrollAnimation direction="up" delay={0.1}>
                    <AccordionScrollSteps language={language} />
                </ScrollAnimation>  
                {/* <StepScrollReveal /> */}
                {/* <StickyScrollReveal /> */}
                {/* <PaymentSolutions /> */}
                {/* <LayoutGridDemo /> */}
                {/* <AnimatedScrollServices /> */}

                {/* <BestSeller /> */}
                <ScrollAnimation direction="up" delay={0.2}>
                    <TheBestSeller language={language} />
                </ScrollAnimation>

                <ScrollAnimation direction="up" delay={0.3}>
                    <RecentProducts />
                </ScrollAnimation>
                
                <ScrollAnimation direction="up" delay={0.4}>
                    <Footer />
                </ScrollAnimation>
                <FloatingActionButtons />
            </div>
        </>

    );
}