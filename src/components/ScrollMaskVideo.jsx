import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./css/ScrollMaskVideo.css";
import Presentation from "./Presentation";

gsap.registerPlugin(ScrollTrigger);

const ScrollMaskVideo = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const presentationRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=1700",
        scrub: true,
        pin: true,
      },
      defaults: { ease: "none" },
    });

    // État initial: pas de masque (overlay caché), vidéo visible, logo caché
    if (overlayRef.current) gsap.set(overlayRef.current, { opacity: 0 });
    if (presentationRef.current) gsap.set(presentationRef.current, { opacity: 0, y: 24 });

    // Phase 1: apparition du masque au début du scroll
    tl.to(overlayRef.current, { opacity: 1, duration: 0.2 });

    // Phase 2: réduction progressive du texte (trou du masque)
    tl.fromTo(
      textRef.current,
      { scale: 1, yPercent: 0, transformOrigin: "center center" },
      { scale: 0.15, yPercent: -20 }
    );

    // Phase 3: estomper la vidéo pour ne laisser que le fond blanc + logo
    if (videoRef.current) tl.to(videoRef.current, { opacity: 0 }, ">-0.2");

    // Phase 4: disparition du masque et apparition de Presentation
    tl.addLabel("reveal");
    if (overlayRef.current) tl.to(overlayRef.current, { opacity: 0, duration: 0.010 }, "reveal");
    if (presentationRef.current) tl.to(presentationRef.current, { opacity: 1.5, y: 0, duration: 0.55 }, "reveal");

    return () => tl.kill();
  }, []);

  return (
    <>
    <div ref={sectionRef} className="scroll-mask-container">
      <video ref={videoRef} autoPlay muted loop playsInline className="video-bg">
        <source src="/images/video1.mp4" type="video/mp4" />
      </video>

      {/* Masque SVG inline avec découpe inversée */}
      <svg ref={overlayRef} viewBox="0 0 1200 600" className="overlay-svg" aria-hidden>
        <defs>
          <mask id="text-cutout-mask">
            {/* Blanc = visible (overlay), Noir = trou (vidéo visible) */}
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

        {/* Calque blanc couvrant l'écran, tronqué par le texte */}
        <rect width="100%" height="100%" fill="white" mask="url(#text-cutout-mask)" />
      </svg>
    </div>
    {/* Section suivante: Presentation, rendue directement et révélée en fin d'anim */}
    <div ref={presentationRef} className="after-presentation">
      <Presentation />
    </div>
    </>
  );
};

export default ScrollMaskVideo;
