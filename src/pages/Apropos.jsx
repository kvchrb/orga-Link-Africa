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


export function Apropos({ language = 'FR', onLanguageChange }) {
  return (
    <>

      {/* Le header + mission + presentation sont désormais gérés par ScrollMaskVideo */}
      {/* <div className="bg-[url(/images/v3_apropos.png)] bg-no-repeat bg-cover bg-center">
        <Header />
        <Mission />
      </div>
      <Presentation /> */}
      <ScrollAnimation direction="up" delay={0}>
        <ScrollMaskVideo language={language} />
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.1}>
        <VMVCards language={language} />
      </ScrollAnimation>

      {/* <VideoMaskToLogo /> */}

      <ScrollAnimation direction="up" delay={0.2}>
        <Blog language={language} />
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.3}>
        <Locations language={language} />
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.4}>
        <Footer language={language} onLanguageChange={onLanguageChange} />
      </ScrollAnimation>
      <FloatingActionButtons />

    </>
  );
}