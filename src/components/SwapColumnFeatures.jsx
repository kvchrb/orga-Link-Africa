import { useEffect, useMemo, useState } from "react";
import { Sparkles, Users, PartyPopper, Wallet } from "lucide-react";
import { cn } from "../lib/utils";

const FEATURES = [
  {
    key: "simple",
    eyebrow: "Get noticed",
    title: "It's simple",
    description:
      "Montrez une partie de votre produit qui illustre la simplicité de l'expérience utilisateur.",
    Icon: Sparkles,
  },
  {
    key: "people",
    eyebrow: "Find people",
    title: "They're all here",
    description:
      "Expliquez comment votre solution facilite la découverte et la collaboration entre personnes.",
    Icon: Users,
  },
  {
    key: "fun",
    eyebrow: "Have fun",
    title: "Let's party",
    description:
      "Mettez en avant les moments delight et la dimension ludique de votre produit.",
    Icon: PartyPopper,
  },
  {
    key: "paid",
    eyebrow: "Get paid",
    title: "Cha-ching!",
    description:
      "Démontrez la valeur business: paiements, monétisation, ROI clair et mesurable.",
    Icon: Wallet,
  },
];

const useActiveOnScroll = (count) => {
  const [active, setActive] = useState(0);
  const refs = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        current: null,
      })),
    [count]
  );

  useEffect(() => {
    const elements = refs.map((r) => r.current).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const sorted = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio || 0) - (a.intersectionRatio || 0)
          );
        if (sorted[0]) {
          const idx = Number(sorted[0].target.getAttribute("data-index"));
          if (!Number.isNaN(idx)) setActive(idx);
        }
      },
      {
        root: null,
        threshold: [0.2, 0.4, 0.6, 0.8],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [refs]);

  return { active, refs };
};

const Visual = ({ item, active }) => {
  const { Icon } = item;
  return (
    <div
      className={cn(
        "absolute inset-0 grid place-items-center transition-all duration-500",
        "[--scale:1] opacity-0 scale-95",
        active && "opacity-100 scale-100"
      )}
      aria-hidden={!active}
    >
      <div className="relative h-64 w-64 md:h-80 md:w-80">
        <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/15 via-accent/20 to-secondary/15 blur-2xl" />
        <div className="relative h-full w-full rounded-2xl border bg-card/60 backdrop-blur-sm shadow-[var(--shadow-elegant,0_10px_30px_-10px_hsl(var(--primary)/0.3))] grid place-items-center">
          <Icon className="text-primary" size={48} />
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">{item.eyebrow}</p>
            <p className="text-xl font-semibold">{item.title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function SwapColumnFeatures() {
  const { active, refs } = useActiveOnScroll(FEATURES.length);

  return (
    <section id="swap-features" className="py-20 md:py-28">
      <div className="container">
        <header className="mb-10 md:mb-14 text-center">
          <p className="text-sm tracking-wide text-muted-foreground uppercase">
            Fonctionnalités
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Présentation en colonnes avec visuels qui se remplacent
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Inspiré de hover.dev: une colonne de visuels sticky qui s’actualise
            selon la section active.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Sticky visuals on desktop */}
          <aside className="relative hidden lg:block">
            <div className="sticky top-24 h-[28rem] md:h-[32rem] rounded-2xl border bg-card overflow-hidden">
              {FEATURES.map((item, i) => (
                <Visual key={item.key} item={item} active={active === i} />
              ))}
            </div>
          </aside>

          {/* Scrollable content */}
          <div className="space-y-8">
            {FEATURES.map((item, i) => (
              <article
                key={item.key}
                ref={(el) => (refs[i].current = el)}
                data-index={i}
                className="rounded-xl border bg-card p-6 md:p-8 shadow-sm transition-colors"
              >
                {/* Mobile visual */}
                <div className="mb-5 lg:hidden">
                  <div className="relative h-48 w-full rounded-xl border bg-muted/30 grid place-items-center">
                    <item.Icon className="text-primary" size={36} />
                  </div>
                </div>

                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-5 h-1 w-full rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-1 rounded-full bg-primary transition-all duration-500",
                      active >= i ? "w-full" : "w-0"
                    )}
                    aria-hidden
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
