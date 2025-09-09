import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./css/ScrollMaskVideo.css";
import Presentation from "./Presentation";
import { Header } from "./Header";
import { Mission } from "./Mission";

gsap.registerPlugin(ScrollTrigger);

const ScrollMaskVideo = ({ bgImage = "/images/v3_apropos.png" }) => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const presentationRef = useRef(null);
  const missionRef = useRef(null);
  const nextSectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        endTrigger: nextSectionRef.current, // 👈 la fin de l’anim = début de la section suivante
        end: "top top",
        scrub: true,
        pin: true,
      },
      defaults: { ease: "none" },
    });

    // État initial
    gsap.set(overlayRef.current, { opacity: 0 });
    gsap.set(presentationRef.current, { opacity: 0, y: 24 });
    gsap.set(missionRef.current, { opacity: 1, y: 0 });

    // Phase 1: apparition du masque
    tl.addLabel("maskIn");
    tl.to(overlayRef.current, { opacity: 1, duration: 0.2 }, "maskIn");
    tl.to(missionRef.current, { opacity: 0, duration: 0.2 }, "maskIn")
      .set(missionRef.current, { display: "none" }, ">");

    // Phase 2: réduction progressive du texte
    tl.fromTo(
      textRef.current,
      { scale: 1, yPercent: 0, transformOrigin: "center center" },
      { scale: 0.15, yPercent: -20 }
    );

    // Phase 3: disparition du fond vidéo
    tl.to(videoRef.current, { opacity: 0 }, ">-0.2");

    // Phase 4: révélation de Presentation
    tl.addLabel("reveal");
    tl.to(overlayRef.current, { autoAlpha: 0, duration: 0.05 }, "reveal");
    tl.to(presentationRef.current, { opacity: 1, y: 0, duration: 0.02 }, "reveal");

    return () => tl.kill();
  }, []);

  return (
    <>
      <div ref={sectionRef} className="scroll-mask-container">
        {/* Fond image */}
        <div
          ref={videoRef}
          className="video-bg"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Mission visible dès le début */}
        <div
          ref={missionRef}
          className="absolute inset-0 flex items-start justify-center  px-4 z-[2] "
        >
          <div className="w-full max-w-6xl">
            <Mission />
          </div>
        </div>

        {/* Masque SVG */}
        <svg ref={overlayRef} viewBox="0 0 1200 600" className="overlay-svg" aria-hidden>
          <defs>
            <mask id="text-cutout-mask">
              <rect width="100%" height="100%" fill="white" />
              <text
                ref={textRef}
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="200"
                fontWeight="800"
                letterSpacing="3"
                fill="black"
              >
                Link Africa Consultants
              </text>
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="white" mask="url(#text-cutout-mask)" />
        </svg>
      </div>

      {/* Section suivante */}
      <div
        ref={nextSectionRef}
        className="after-presentation bg-cover bg-center bg-no-repeat text-gray-900 relative z-10"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <Header />
        <Presentation />
      </div>
    </>
  );
};

export default ScrollMaskVideo;
