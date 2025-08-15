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


export function Services() {

    useScrollReveal();

    return (
        <>
            <div className="bg-gradient-to-br from-green-300 via-transparent to-orange-300">
                <Header />
                <HeroTitle />
            </div>
            {/* <ServicesSection /> */}


            <StackingCard />

            {/* <MethodologyServices /> */}
            <Methodology />


            {/* <Index /> */}

            {/* <Ncomponent /> */}

            {/* <LogoCarousel /> */}
            <Footer />
            <FloatingActionButtons />

        </>
    );
}