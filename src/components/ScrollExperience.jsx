import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const ScrollExperience = () => {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        gestureOrientation: "vertical",
        wheelMultiplier: 1,
      });
      lenisRef.current = lenis;

      const onLenisScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onLenisScroll);

      const raf = (time) => {
        lenis.raf(time * 1000);
      };
      rafRef.current = raf;
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      const pinSection = rootRef.current?.querySelector(".pin-section");
      if (!pinSection) return;

      const panels = gsap.utils.toArray(".pin-section .panel");
      gsap.set(panels, {
        zIndex: (i, _target, targets) => targets.length - i,
      });

      panels.forEach((panel, i) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: pinSection,
              start: () => "top -" + window.innerHeight * (i + 0.5),
              end: () => "+=" + window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(panel, { scaleY: 0, transformOrigin: "top", ease: "none" });
      });

      const texts = gsap.utils.toArray(".pin-section .panel-text");
      gsap.set(texts, {
        zIndex: (i, _target, targets) => targets.length - i,
      });

      texts.forEach((text, i) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: pinSection,
              start: () => "top -" + window.innerHeight * i,
              end: () => "+=" + window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(text, { duration: 0.33, opacity: 1, yPercent: 50, ease: "none" })
          .to(
            text,
            { duration: 0.33, opacity: 0, yPercent: 0, ease: "none" },
            0.66
          );
      });

      ScrollTrigger.create({
        trigger: pinSection,
        scrub: true,
        pin: true,
        start: "top top",
        end: () => "+=" + (panels.length + 1) * window.innerHeight,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    }, rootRef);

    return () => {
      ctx.revert();
      if (rafRef.current) {
        gsap.ticker.remove(rafRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return (
    <section ref={rootRef} aria-label="Expérience de défilement" id="experience">
      <div className="h-[30vh] bg-background" />

      <div className="pin-section relative h-screen bg-background">
        <div className="p-wrap absolute inset-0">
          <div className="panel absolute inset-0 origin-top bg-[hsl(var(--panel-blue))]" />
          <div className="panel absolute inset-0 origin-top bg-[hsl(var(--panel-red))]" />
          <div className="panel absolute inset-0 origin-top bg-[hsl(var(--panel-orange))]" />
          <div className="panel absolute inset-0 origin-top bg-[hsl(var(--panel-purple))]" />
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="text-wrap relative space-y-10 text-center">
            <div className="panel-text opacity-0 text-5xl md:text-6xl font-bold tracking-tight text-[hsl(var(--sidebar-primary-foreground))] drop-shadow-xl animate-enter">
              Bleu
            </div>
            <div className="panel-text opacity-0 text-5xl md:text-6xl font-bold tracking-tight text-[hsl(var(--sidebar-primary-foreground))] drop-shadow-xl">
              Rouge
            </div>
            <div className="panel-text opacity-0 text-5xl md:text-6xl font-bold tracking-tight text-[hsl(var(--sidebar-primary-foreground))] drop-shadow-xl">
              Orange
            </div>
            <div className="panel-text opacity-0 text-5xl md:text-6xl font-bold tracking-tight text-[hsl(var(--sidebar-primary-foreground))] drop-shadow-xl">
              Violet
            </div>
          </div>
        </div>
      </div>

      <div className="h-screen bg-secondary/30 flex items-center justify-center">
        <p className="text-lg md:text-xl text-muted-foreground max-w-prose px-6 text-center animate-fade-in">
          Défilement fluide Lenis + précision GSAP. Optimisé, accessible et inspiré par Locomotive Scroll.
        </p>
      </div>
    </section>
  );
};

export default ScrollExperience;
