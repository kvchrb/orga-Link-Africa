"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Shield, Settings, Cpu } from "lucide-react";
import { LayoutGridDemo } from "./LayoutGridDemo";
import { TextReveal } from "./magicui/text-reveal";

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
          <div className="relative bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left side - Main content */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Applications sur mesure</h4>
                    <p className="text-sm text-gray-500">Développement personnalisé</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-800">Plateformes adaptées</p>
                      <p className="text-sm text-gray-600">Solutions pensées pour vos besoins spécifiques</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-800">Intégration fluide</p>
                      <p className="text-sm text-gray-600">Connectez vos systèmes existants sans friction</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side - Visual element */}
              <div className="relative">
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <Cpu className="w-8 h-8" />
                    <div className="text-right">
                      <p className="text-emerald-100 text-sm">Personnalisation</p>
                      <p className="text-2xl font-bold">100%</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-white/20 rounded-lg p-3">
                      <p className="text-sm font-medium">API Integration</p>
                      <div className="w-full bg-white/20 rounded-full h-2 mt-1">
                        <div className="bg-white h-2 rounded-full w-4/5"></div>
                      </div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-3">
                      <p className="text-sm font-medium">Custom Features</p>
                      <div className="w-full bg-white/20 rounded-full h-2 mt-1">
                        <div className="bg-white h-2 rounded-full w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-blue-100">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main certification card */}
              <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Agréments EMV</h4>
                    <p className="text-sm text-indigo-600 font-medium">Certification internationale garantie</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white text-center">
                    <div className="text-2xl font-bold mb-1">VISA</div>
                    <div className="text-blue-100 text-xs">Certified Partner</div>
                  </div>
                  <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-4 text-white text-center">
                    <div className="text-2xl font-bold mb-1">MC</div>
                    <div className="text-red-100 text-xs">MasterCard Approved</div>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">UnionPay, Discover</span> et autres réseaux internationaux supportés
                  </p>
                </div>
              </div>

              {/* Compliance indicators */}
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Conformité PCI-DSS</span>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Sécurité EMV</span>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
                
                <div className="bg-indigo-600 rounded-xl p-4 text-white text-center">
                  <div className="text-lg font-bold">100%</div>
                  <div className="text-indigo-200 text-xs">Compétitivité garantie</div>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="relative bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 shadow-lg border border-orange-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Support 24/7 Section */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Support 24/7</h4>
                    <p className="text-sm text-orange-600 font-medium">Expertise niveau 3</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Temps de réponse</span>
                    <span className="text-green-600 font-bold">&lt; 15min</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Résolution</span>
                    <span className="text-blue-600 font-bold">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Disponibilité</span>
                    <span className="text-purple-600 font-bold">24h/24</span>
                  </div>
                </div>
              </div>

              {/* Maintenance Proactive Section */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Maintenance proactive</h4>
                    <p className="text-sm text-amber-600 font-medium">Prévention & anticipation</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Monitoring continu</p>
                      <p className="text-xs text-gray-600">Surveillance en temps réel des performances</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Détection précoce</p>
                      <p className="text-xs text-gray-600">Identification des anomalies avant incident</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Résolution automatique</p>
                      <p className="text-xs text-gray-600">Correction proactive des problèmes mineurs</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg text-white text-center">
                  <p className="text-sm font-medium">Continuité garantie de vos activités</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg border border-purple-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Deployment Timeline */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Déploiement Express</h4>
                    <p className="text-sm text-purple-600 font-medium">Mise en service accélérée</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Installation</p>
                      <p className="text-xs text-gray-600">Configuration matérielle - 24h</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Paramétrage</p>
                      <p className="text-xs text-gray-600">Personnalisation système - 48h</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Tests & Go-Live</p>
                      <p className="text-xs text-gray-600">Validation finale - 24h</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white text-center">
                  <p className="text-sm font-medium">Opérationnel en 72h maximum</p>
                </div>
              </div>

              {/* Training Program */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Formation Locale</h4>
                    <p className="text-sm text-pink-600 font-medium">Montée en compétences</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Formation technique</span>
                      <span className="text-blue-600 text-xs font-bold">2 jours</span>
                    </div>
                    <p className="text-xs text-gray-600">Utilisation avancée des terminaux</p>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Formation utilisateur</span>
                      <span className="text-green-600 text-xs font-bold">1 jour</span>
                    </div>
                    <p className="text-xs text-gray-600">Opérations quotidiennes</p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Support continu</span>
                      <span className="text-purple-600 text-xs font-bold">∞</span>
                    </div>
                    <p className="text-xs text-gray-600">Accompagnement permanent</p>
                  </div>
                </div>
                
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Équipes autonomes garanties</span>
                  </div>
                </div>
              </div>
            </div>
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
          <TextReveal>
            {/* <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            
            <span className="block text-emerald-800 bg-clip-text ">
              
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
           
          </p> */}

            Une approche personnalisée qui place vos objectifs au cœur de nos solutions
           
          </TextReveal>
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
                className={`ml-20 rounded-md transition-all duration-500 ${activeStep === index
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
                        className={`text-2xl px-5 font-bold ${activeStep === index
                            ? `${step.textColor} scale-105`
                            : "text-gray-900"
                          }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-[15px] font-medium ${activeStep === index
                            ? "text-gray-700"
                            : "text-gray-500"
                          }`}
                      >
                        {step.subtitle}
                      </p>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-md flex items-center justify-center font-bold text-sm ${activeStep === index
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
