import { Button } from "./ui/button";
import ScrollExperience from "./ScrollExperience";
import VerticalSlideFeatures from "./VerticalSlideFeatures";
import SwapColumnFeatures from "./SwapColumnFeatures";

 export const Index = () => {
  return (
    <main>
      <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-background via-secondary/20 to-background">
        <div className="container mx-auto max-w-4xl text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            GSAP + Lenis: expérience de défilement premium
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Un scroll fluide et cinématographique avec GSAP + Lenis, inspiré par Locomotive Scroll.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a href="#experience">
              <Button size="lg">Découvrir</Button>
            </a>
          </div>
        </div>
      </section>
      <SwapColumnFeatures />
      <VerticalSlideFeatures />
      <ScrollExperience />
    </main>
  );
};

export default Index;
