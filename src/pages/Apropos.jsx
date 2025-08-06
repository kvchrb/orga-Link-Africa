import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import {Blog} from "../components/Blog";
import { Mission } from "../components/Mission";
import Locations from "../components/Locations";
import FloatingActionButtons from "../components/FloatingActionButtons";


export function Apropos() {
  return (
    <>
    <Header />
    <Mission />
    <Blog />
    <Locations />
    <Footer />
    <FloatingActionButtons />

    </>
  );
}