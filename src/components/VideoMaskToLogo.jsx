import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VideoMaskToLogo = () => {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    gsap.to(textRef.current, {
      scale: 0.2, // réduit le texte
      y: -200,    // le remonte (tu peux ajuster)
      transformOrigin: "center center",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top top",
        end: "bottom+=400 top",
        scrub: true,
        pin: true,
      },
    });
  }, []);

  return (
    <div className="relative w-full h-[200vh] bg-white">
      {/* Vidéo */}
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-fit object-cover"
      >
        <source src="/images/video1.mp4" type="video/mp4" />
      </video>

      {/* Masque */}
      <svg
        viewBox="0 0 800 400"
        className="absolute  inset-0 w-full h-full"
        style={{
          mask: "url(#mask)",
          WebkitMask: "url(#mask)",
        }}
      >
        <defs>
          <mask id="mask">
            <rect width="100%" height="100%" fill="black" />
            <text
              ref={textRef}
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="140"
              fontWeight="bold"
              fill="white"
            >
                Link Africa Consultants
            </text>
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="white" />
      </svg>
    </div>
  );
};

export default VideoMaskToLogo;
