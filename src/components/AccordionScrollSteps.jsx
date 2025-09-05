"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  ArrowRight,
  Settings,
  Shield,
} from 'lucide-react';
import { LayoutGridDemo } from './LayoutGridDemo';

export const AccordionScrollSteps = () => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const [manualControl, setManualControl] = useState(false);

  const steps = [
    {
      id: 1,
      title: "TPE performants & certifiés",
      subtitle: <p>
        Équipez vos points de vente avec des terminaux robustes, sécurisés et adaptés <span className="text-amber-500">aux réalités africaines</span>.
      </p>,
      description: <LayoutGridDemo />,
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 2,
      title: "Solutions de paiement sur mesure",
      subtitle: "Des applications et plateformes pensées pour vos besoins spécifiques , de la petite fintech au grand groupe bancaire.",
      description: "Configuration et personnalisation complète de nos solutions selon vos exigences métier et techniques spécifiques pour une intégration parfaite.",
      icon: <Settings className="w-6 h-6" />,
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
      details: [
        "Paramétrage avancé des terminaux de paiement",
        "Intégration seamless avec vos systèmes existants",
        "Configuration des règles métier personnalisées",
        "Personnalisation complète de l'interface utilisateur",
        "Tests d'intégration et validation fonctionnelle"
      ]
    },
    {
      id: 3,
      title: "Certification internationale garantie",
      subtitle: "Nous vous accompagnons pour obtenir les agréments EMV (Visa, MasterCard, UnionPay, etc.), indispensables pour rester compétitif.",
      description: "Déploiement progressif et sécurisé de la solution avec accompagnement technique complet de nos équipes expertes sur le terrain.",
      icon: <Shield className="w-6 h-6" />,
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
      details: [
        "Installation professionnelle et configuration sur site",
        "Tests de sécurité approfondis et certification",
        "Migration sécurisée des données existantes",
        "Validation complète des processus métier",
        "Formation technique des équipes IT"
      ]
    },
    {
      id: 4,
      title: "Support technique & maintenance proactive",
      subtitle: "Assurez la continuité de vos activités grâce à notre expertise de niveau 3.",
      description: "Formation complète et personnalisée de vos équipes pour une utilisation optimale et autonome de toutes nos solutions avancées.",
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
      details: [
        "Sessions de formation pratique sur site",
        "Documentation technique détaillée et guides",
        "Support dédié pendant la phase d'adoption",
        "Certification officielle des utilisateurs clés",
        "Formation continue et mise à jour des compétences"
      ]
    },
    {
      id: 5,
      title: "Déploiement rapide & formation locale",
      subtitle: "Bénéficiez d’une mise en service accélérée et de la montée en compétences de vos équipes.",
      description: "Support technique permanent et évolutions continues pour garantir la performance optimale et la pérennité de votre solution de paiement.",
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
      details: [
        "Support technique expert 24h/24 et 7j/7",
        "Maintenance préventive et corrective régulière",
        "Mises à jour automatiques et nouvelles fonctionnalités",
        "Monitoring proactif des performances système",
        "Évolutions et améliorations continues"
      ]
    }
  ];

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || manualControl) return;

      const windowHeight = window.innerHeight;

      // Trouver l'étape la plus proche du haut (mais visible)
      let closestIndex = 0;
      let closestDistance = Infinity;

      stepRefs.current.forEach((stepEl, index) => {
        if (!stepEl) return;
        const rect = stepEl.getBoundingClientRect();

        // Considérer uniquement les éléments visibles (rect.bottom > 0)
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

      // Calcul du pourcentage de scroll dans le container (optionnel)
      const container = containerRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerTop = containerRect.top;
      const containerHeight = containerRect.height;

      const scrollStart = -containerTop;
      const scrollEnd = containerHeight - windowHeight;
      let progress = Math.max(0, Math.min(1, scrollStart / scrollEnd));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeStep, manualControl]);

  // Réactivation du scroll automatique après délai
  useEffect(() => {
    if (manualControl) {
      const timer = setTimeout(() => {
        setManualControl(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [manualControl, activeStep]);

  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Une approche personnalisée qui place vos objectifs au cœur de nos
            <span className="block    text-emerald-800 bg-clip-text ">
              solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un accompagnement structuré en 5 étapes pour garantir le succès de votre transformation digitale
          </p>
        </div>

        {/* Steps Container */}
        <div className="h-[300vh] flex flex-col justify-between">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              ref={el => (stepRefs.current[index] = el)}
              className="relative flex-1"
              layout="position"
            >
              {/* Barre verticale - visible seulement sur l'étape active */}
              <AnimatePresence>
                {activeStep === index && (
                  <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    exit={{ scaleY: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute left-0 top-0 bottom-0 w-1 bg-black z-10"
                    style={{ transformOrigin: 'top center' }}
                  />
                )}
              </AnimatePresence>

              {/* Step Content */}
              <div
                className={`
                  ml-20 rounded-md transition-all duration-500
                  ${activeStep === index ? `${step.bgColor} ${step.textColor}` : 'bg-white'}
                `}
              >
                {/* HEADER (titre + sous-titre + numéro) */}
                <div
                  data-step-header
                  className="p-6 cursor-pointer"
                  onClick={() => {
                    setManualControl(true);
                    const header = stepRefs.current[index]?.querySelector('[data-step-header]');
                    if (header) {
                      header.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                    setActiveStep(index);
                  }}
                >
                  <div className="flex items-center space-x-4">
                    {/* Title + Subtitle */}
                    <div className="flex-1">
                      <h3
                        className={`
                          text-2xl px-5 font-bold transition-all duration-300
                          ${activeStep === index ? `${step.textColor} scale-105` : 'text-gray-900'}
                        `}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`
                          text-[15px] font-medium transition-colors duration-300
                          ${activeStep === index ? 'text-gray-700' : 'text-gray-500'}
                        `}
                      >
                        {step.subtitle}
                      </p>
                    </div>

                    {/* Step Number */}
                    <div
                      className={`
                        w-10 h-10 rounded-md flex items-center justify-center font-bold text-sm
                        transition-all duration-300
                        ${activeStep === index ? 'text-gray-500 bg-white scale-110' : 'text-gray-400 bg-gray-100'}
                      `}
                    >
                      {step.id}
                    </div>
                  </div>
                </div>

                {/* Expanded State - Full Content */}
                <AnimatePresence initial={false}>
                  {activeStep === index && (
                    <motion.div
                      initial={{ maxHeight: 0, opacity: 0 }}
                      animate={{ maxHeight: 1000, opacity: 1 }}
                      exit={{ maxHeight: 0, opacity: 0 }}
                      transition={{
                        duration: 0.6,
                        opacity: { duration: 0.4 }
                      }}
                      className="overflow-hidden"
                      style={{ transformOrigin: "top" }}
                    >
                      <div className="px-6 pb-8 pt-4 space-y-6 overflow-hidden">
                        {/* Description */}
                        <div className="overflow-hidden">
                          {step.description}
                        </div>

                        {/* Liste de détails si besoin */}
                        {step.details && (
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
                            {step.details.map((d, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 mt-0.5" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* CTA */}
                        {/* <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.6, duration: 0.4 }}
                          className="pt-4"
                        >
                          {/* <button className="flex items-center px-6 py-3 rounded-md font-semibold transition-all duration-200 text-black bg-white hover:bg-gray-100">
                            En savoir plus sur cette étape
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </button> */}

                        {/* </motion.div> */}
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
