import React, { useRef, useState } from "react";
import { Check, Shield } from "lucide-react";
import ScrollAnimation from "./ScrollAnimation";

export function HeroSection() {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0; // redémarre depuis le début
      videoRef.current.play().catch(error => {
        // Ignore AbortError when play() is interrupted
        if (error.name !== 'AbortError') {
          console.warn('Video play failed:', error);
        }
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // remet à zéro
    }
  };

  return (
    <ScrollAnimation direction="down" delay={0.2}>
      <section
        id="accueil"
        className="relative min-h-screen bg-green-50 text-primary-foreground flex items-start overflow-x-hidden"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2  lg:gap-16 items-center">
            {/* Partie gauche */}
            <div className="mt-10 pt-12 animate-fade-up">
              <h1 className="text-4xl text-gray-900 font-bold mb-6 leading-tight">
                <span className="text-green-800">Link Africa</span> – L’Afrique
                paie, l’Afrique avance
              </h1>
              <p className="text-gray-700 lg:text-[16px] mb-8 leading-relaxed">
                Chez
                <span className="font-bold"> Link Africa Consultants</span>, nous
                transformons l’expérience de paiement grâce à des solutions
                innovantes, sécurisées et adaptées aux réalités du marché africain.
                De la fourniture de terminaux de paiement à l’assistance technique,
                en passant par le développement de solutions certifiées, nous
                accompagnons banques, fintechs, commerçants et entreprises dans la
                digitalisation de leurs transactions.
                <br />
                Simplifiez, sécurisez et développez vos activités avec nos solutions
                de e-paiement.
              </p>

              {/* Indicateurs de confiance */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-primary-foreground/80">
                <div className="flex items-center">
                  <Shield className="text-orange-500 h-4 w-4 mr-2" />
                  Certifié EMV
                </div>
                <div className="flex items-center">
                  <Check className="text-orange-500 h-4 w-4 mr-2" />
                  500+ entreprises
                </div>
                <div className="flex items-center">
                  <Check className="text-orange-500 h-4 w-4 mr-2" />
                  15 pays
                </div>
              </div>
            </div>

            {/* Partie droite avec bg image + vidéo */}
            <div
              className="relative w-full  h-[400px] lg:h-[500px] rounded-md mt-8 overflow-hidden cursor-pointer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Image de fond */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${isHovered ? "opacity-0" : "opacity-100"
                  }`}
                style={{ backgroundImage: "url('./images/A920MAX.webp')" }}
              />

              {/* Vidéo en fond */}
              <video
                ref={videoRef}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"
                  }`}
                muted
                playsInline
              >
                <source src="./images/PAX A920MAX Trim.mp4" type="video/mp4" />
              </video>
            </div>
            
          </div>
        </div>
      </section>
    </ScrollAnimation>
  );
}
