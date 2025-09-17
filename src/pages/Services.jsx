import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useState } from "react";
import { Settings, Users, HeadphonesIcon, Wrench, BookOpen, Award, CheckCircle2, Clock, Target } from "lucide-react";
import { LogoCarousel } from "../components/LogoCarousel";
import { useScrollReveal } from "../hooks/useScrollReveal";
import Methodology from "../components/Methodology";
import HeroTitle from "../components/HeroTitle";
import FloatingActionButtons from "../components/FloatingActionButtons";
import { ServicesSection } from "../components/ServicesSection";
import StackingCard from "../components/StackingCard";
import Index from "../components/Swap1";
import Ncomponent from "../components/Ncomponent";
import { MethodologyServices } from "../components/MethodologieServices";
import AccordionScroll from "../components/AccordionScroll";
import ScrollAnimation from "../components/ScrollAnimation";


export function Services({ language = 'FR', onLanguageChange }) {

    useScrollReveal();

    return (
        <>
            <div className="bg-[url(/images/bg3.png)] bg-no-repeat bg-cover bg-center">
                <Header language={language} onLanguageChange={onLanguageChange} />
                <HeroTitle language={language} />
            </div>
            {/* <ServicesSection /> */}

            <ScrollAnimation direction="up" delay={0.1}>
                <StackingCard language={language} />
            </ScrollAnimation>

            {/* <MethodologyServices /> */}
            <ScrollAnimation direction="up" delay={0.2}>
                <Methodology language={language} />
            </ScrollAnimation>
            
            <ScrollAnimation direction="up" delay={0.3}>
                <AccordionScroll language={language} />
            </ScrollAnimation>

            {/* <Index /> */}

            {/* <Ncomponent /> */}

            {/* <LogoCarousel /> */}
            <ScrollAnimation direction="up" delay={0.4}>
                <Footer language={language} onLanguageChange={onLanguageChange} />
            </ScrollAnimation>
            <FloatingActionButtons />

        </>
    );
}