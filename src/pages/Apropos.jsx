import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Blog } from "../components/Blog";
import { Mission } from "../components/Mission";
import Locations from "../components/Locations";
import FloatingActionButtons from "../components/FloatingActionButtons";
import Presentation from "../components/Presentation";
import VMVCards from "../components/VMVCards";
import VideoMaskToLogo from "../components/VideoMaskToLogo";
import ScrollMaskVideo from "../components/ScrollMaskVideo";


export function Apropos() {
  return (
    <>

      <div className="bg-[url(/images/v3_apropos.png)] bg-no-repeat bg-cover bg-center">
        <Header />
        <Mission />
      </div>
      <Presentation />
      <VMVCards />
      <ScrollMaskVideo />
      {/* <VideoMaskToLogo /> */}
      <Blog />
      <Locations />
      <Footer />
      <FloatingActionButtons />

    </>
  );
}