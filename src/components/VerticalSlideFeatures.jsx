import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../lib/utils";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const VerticalSlideFeatures = () => {
  const features = useMemo(
    () => [
      {
        title: "Performance exceptionnelle",
        description:
          "Animations fluides et GPU-friendly pour une expérience sans saccades, même sur mobile.",
        imgAlt: "Illustration de performance et fluidité des animations",
      },
      {
        title: "Accessibilité intégrée",
        description:
          "Respecte les préférences système et la navigation clavier/focus pour tous.",
        imgAlt: "Icônes représentant les préférences d’accessibilité",
      },
      {
        title: "Storytelling immersif",
        description:
          "Sections collantes et transitions dynamiques pour raconter une histoire mémorable.",
        imgAlt: "Visuel immersif de storytelling scroll",
      },
      {
        title: "Design élégant",
        description:
          "Composants soignés, typographie nette et thèmes réutilisables via tokens sémantiques.",
        imgAlt: "Aperçu d’un design élégant et moderne",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const itemRefs = useRef([]);
  const reduceMotion = prefersReducedMotion();

  useEffect(() => {
    const sections = itemRefs.current.filter(Boolean);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number(visible[0].target.dataset.index);
          setActive(idx);
        }
      },
      { root: null, threshold: [0.25, 0.5, 0.75] }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [features.length]);

  const slideWrapperStyle = {
    height: `${features.length * 100}%`,
    transform: `translateY(-${(active * 100) / features.length}%)`,
    transition: reduceMotion ? undefined : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
    willChange: "transform",
  };

  return (
    <section id="features" aria-label="Fonctionnalités" className="border-t bg-background">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="max-w-2xl mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Fonctionnalités clés
          </h2>
          <p className="mt-3 text-muted-foreground">
            Faites défiler pour découvrir comment nos composants créent une
            expérience haut de gamme.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Colonne gauche: liste des points */}
          <div>
            <div className="space-y-24">
              {features.map((f, i) => (
                <article
                  key={i}
                  ref={(el) => (itemRefs.current[i] = el)}
                  data-index={i}
                  className={cn(
                    "scroll-mt-24 focus:outline-none",
                    "transition-colors"
                  )}
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-current={active === i ? "true" : undefined}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "mt-1 h-2 w-2 rounded-full border",
                        active === i ? "bg-primary border-primary" : "bg-muted border-muted"
                      )}
                      aria-hidden
                    />
                    <div>
                      <h3 className={cn("text-xl md:text-2xl font-semibold", active === i && "text-foreground")}>{f.title}</h3>
                      <p className={cn("mt-2 text-muted-foreground max-w-prose")}>{f.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Colonne droite: visuels sticky qui défilent verticalement */}
          <aside className="relative">
            <div className="sticky top-24 h-[60vh] rounded-xl overflow-hidden border bg-card">
              <div className="relative h-full w-full">
                <div className="absolute inset-0" style={slideWrapperStyle}>
                  {features.map((f, i) => (
                    <div key={i} style={{ height: `${100 / features.length}%` }} className="relative">
                      {/* Visuel - utilisez des images réelles si vous en avez */}
                      <div className="absolute inset-0">
                        <div className="h-full w-full grid place-items-center bg-gradient-to-br from-primary/15 via-secondary/20 to-accent/15">
                          <div className="h-40 w-40 md:h-56 md:w-56 rounded-2xl border bg-popover/60 backdrop-blur-sm shadow-xl shadow-primary/10 ring-1 ring-border flex items-center justify-center">
                            <span className="text-sm md:text-base text-muted-foreground">
                              {f.imgAlt}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default VerticalSlideFeatures;
