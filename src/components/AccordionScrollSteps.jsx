"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Shield, Settings, Cpu } from "lucide-react";
import { LayoutGridDemo } from "./LayoutGridDemo";

export const AccordionScrollSteps = () => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const [manualControl, setManualControl] = useState(false);

  // === Custom UI blocks pour chaque étape ===
  const StepContent = ({ index }) => {
    switch (index) {
      case 0:
        return <LayoutGridDemo />; // ✅ Déjà fait
      case 1:
        return (
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-white shadow-md">
              <Settings className="w-8 h-8 text-emerald-600 mb-3" />
              <h4 className="font-semibold text-lg mb-2">Sur mesure</h4>
              <p className="text-sm text-gray-600">
                Applications & plateformes adaptées à vos besoins spécifiques.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-white shadow-md">
              <Cpu className="w-8 h-8 text-emerald-600 mb-3" />
              <h4 className="font-semibold text-lg mb-2">Intégration fluide</h4>
              <p className="text-sm text-gray-600">
                Connectez vos systèmes existants sans friction.
              </p>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <Shield className="w-12 h-12 text-indigo-600" />
            <div>
              <h4 className="font-semibold text-lg mb-2">
                Certification internationale
              </h4>
              <p className="text-sm text-gray-600">
                Accompagnement EMV (Visa, MasterCard, UnionPay) pour garantir
                conformité et compétitivité.
              </p>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-orange-50 to-white rounded-xl shadow">
              <h4 className="font-semibold text-lg mb-2">Support 24/7</h4>
              <p className="text-sm text-gray-600">
                Une expertise de niveau 3 pour ne jamais bloquer vos activités.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-orange-50 to-white rounded-xl shadow">
              <h4 className="font-semibold text-lg mb-2">Maintenance proactive</h4>
              <p className="text-sm text-gray-600">
                Détection et résolution anticipée des incidents.
              </p>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-white shadow text-center">
            <h4 className="text-lg font-semibold mb-3">
              Déploiement rapide & formation locale
            </h4>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Mise en service accélérée, montée en compétences immédiate pour vos
              équipes locales.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  const steps = [
    {
      id: 1,
      title: "TPE performants & certifiés",
      subtitle: (
        <p>
          Équipez vos points de vente avec des terminaux robustes, sécurisés et
          adaptés <span className="text-amber-500">aux réalités africaines</span>.
        </p>
      ),
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 2,
      title: "Solutions de paiement sur mesure",
      subtitle:
        "Des applications et plateformes pensées pour vos besoins spécifiques.",
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 3,
      title: "Certification internationale garantie",
      subtitle:
        "Agréments EMV indispensables (Visa, MasterCard, UnionPay, etc.).",
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 4,
      title: "Support technique & maintenance proactive",
      subtitle: "Assurez la continuité de vos activités.",
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 5,
      title: "Déploiement rapide & formation locale",
      subtitle:
        "Bénéficiez d’une mise en service accélérée et d’une montée en compétences locale.",
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
  ];

  // === Scroll handling inchangé ===
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || manualControl) return;

      let closestIndex = 0;
      let closestDistance = Infinity;

      stepRefs.current.forEach((stepEl, index) => {
        if (!stepEl) return;
        const rect = stepEl.getBoundingClientRect();
        if (rect.bottom > 0) {
          const distance = Math.abs(rect.top);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        }
      });

      if (closestIndex !== activeStep) {
        setActiveStep(closestIndex);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activeStep, manualControl]);

  return (
    <section
      ref={containerRef}
      className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Une approche personnalisée qui place vos objectifs au cœur de nos
            <span className="block text-emerald-800 bg-clip-text ">
              solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un accompagnement structuré en 5 étapes pour garantir le succès de
            votre transformation digitale
          </p>
        </div>

        {/* Steps */}
        <div className="h-[300vh] flex flex-col justify-between">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              ref={(el) => (stepRefs.current[index] = el)}
              className="relative flex-1"
              layout="position"
            >
              {/* Step content */}
              <div
                className={`ml-20 rounded-md transition-all duration-500 ${
                  activeStep === index
                    ? `${step.bgColor} ${step.textColor}`
                    : "bg-white"
                }`}
              >
                <div
                  data-step-header
                  className="p-6 cursor-pointer"
                  onClick={() => {
                    setManualControl(true);
                    stepRefs.current[index]?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                    setActiveStep(index);
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <h3
                        className={`text-2xl px-5 font-bold ${
                          activeStep === index
                            ? `${step.textColor} scale-105`
                            : "text-gray-900"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-[15px] font-medium ${
                          activeStep === index
                            ? "text-gray-700"
                            : "text-gray-500"
                        }`}
                      >
                        {step.subtitle}
                      </p>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-md flex items-center justify-center font-bold text-sm ${
                        activeStep === index
                          ? "text-gray-500 bg-white scale-110"
                          : "text-gray-400 bg-gray-100"
                      }`}
                    >
                      {step.id}
                    </div>
                  </div>
                </div>

                {/* Custom Content */}
                <AnimatePresence initial={false}>
                  {activeStep === index && (
                    <motion.div
                      initial={{ maxHeight: 0, opacity: 0 }}
                      animate={{ maxHeight: 1000, opacity: 1 }}
                      exit={{ maxHeight: 0, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 pt-4">
                        <StepContent index={index} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccordionScrollSteps;
