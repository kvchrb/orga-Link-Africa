// import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Blog } from "../components/Blog";
// import { Mission } from "../components/Mission";
import Locations from "../components/Locations";
import FloatingActionButtons from "../components/FloatingActionButtons";
// import Presentation from "../components/Presentation";
import VMVCards from "../components/VMVCards";
import VideoMaskToLogo from "../components/VideoMaskToLogo";
import ScrollMaskVideo from "../components/ScrollMaskVideo";
import ScrollAnimation from "../components/ScrollAnimation";
import Mission from "../components/Mission";
import { Header } from "../components/Header";
import React from "react";
import Presentation from "../components/Presentation";


export function Apropos({ language = 'FR', onLanguageChange }) {
  return (
    <>

      {/* Le header + mission + presentation sont désormais gérés par ScrollMaskVideo */}
      {/* <div className="bg-[url(/images/v3_apropos.png)] bg-no-repeat bg-cover bg-center">
        <Header />
        <Mission />
      </div>
      <Presentation /> */}
      {/* <ScrollAnimation direction="up" delay={0}>
        <ScrollMaskVideo language={language} />
      </ScrollAnimation> */}
      <Header />
      
      {/* Mission component avec position sticky */}
      <div className="relative">
        <ScrollAnimation direction="up" delay={0}>
          <div className="sticky top-0 z-10">
            <Mission language={language} className="bg-[url(/images/b.png)] bg-no-repeat bg-cover bg-center" />
          </div>
        </ScrollAnimation>
        
        {/* Conteneur pour les composants qui vont recouvrir Mission */}
        <div className="relative z-20 bg-white">
          <ScrollAnimation direction="up" delay={0.1}>
            <Presentation language={language} />
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.2}>
            <VMVCards language={language} />
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.3}>
            <Blog language={language} />
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.4}>
            <Locations language={language} />
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.5}>
            <Footer language={language} onLanguageChange={onLanguageChange} />
          </ScrollAnimation>
        </div>
      </div>
      <FloatingActionButtons />

    </>
  );
}