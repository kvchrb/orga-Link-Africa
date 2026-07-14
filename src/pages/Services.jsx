import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";
import Methodology from "../components/Methodology";
import HeroTitle from "../components/HeroTitle";
import FloatingActionButtons from "../components/FloatingActionButtons";
import StackingCard from "../components/StackingCard";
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

            {/* <LogoCarousel /> */}
            <ScrollAnimation direction="up" delay={0.4}>
                <Footer language={language} onLanguageChange={onLanguageChange} />
            </ScrollAnimation>
            <FloatingActionButtons />

        </>
    );
}