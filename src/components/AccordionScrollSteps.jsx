"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Settings,
  Shield,
  Users,
  Zap,
  CheckCircle,
  ArrowRight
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
      title: "Analyse des Besoins",
      subtitle: "Évaluation complète de vos exigences",
      description: <LayoutGridDemo />,
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
      
    },
    {
      id: 2,
      title: "Configuration Personnalisée",
      subtitle: "Solution sur mesure pour votre entreprise",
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
      title: "Déploiement Sécurisé",
      subtitle: "Mise en production professionnelle",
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
      title: "Formation des Équipes",
      subtitle: "Montée en compétences complète",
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
      title: "Support Continu",
      subtitle: "Accompagnement permanent 24/7",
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

      const container = containerRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerTop = containerRect.top;
      const containerHeight = containerRect.height;
      const windowHeight = window.innerHeight;

      // Calculer le pourcentage de scroll dans le container
      const scrollStart = -containerTop;
      const scrollEnd = containerHeight - windowHeight;
      let progress = Math.max(0, Math.min(1, scrollStart / scrollEnd));
      
      setScrollProgress(progress);

      // Logique séquentielle : passer à l'étape suivante quand la précédente est "finie"
      let newActiveStep = activeStep;
      
      const currentStepRef = stepRefs.current[activeStep];
      if (currentStepRef) {
        const stepRect = currentStepRef.getBoundingClientRect();
        
        // Si le bas de l'étape actuelle est passé au-dessus du tiers supérieur de l'écran
        // ET qu'on n'est pas à la dernière étape, passer à la suivante
        if (stepRect.bottom < windowHeight * 0.3 && activeStep < steps.length - 1) {
          newActiveStep = activeStep + 1;
        }
        // Si on remonte et que le haut de l'étape actuelle est en dessous du tiers inférieur
        // ET qu'on n'est pas à la première étape, revenir à la précédente
        else if (stepRect.top > windowHeight * 0.7 && activeStep > 0) {
          newActiveStep = activeStep - 1;
        }
      }
      
      if (newActiveStep !== activeStep) {
        setActiveStep(newActiveStep);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeStep, steps.length, manualControl]);

  // Nouvel effet pour réactiver le scroll automatique après un délai
  useEffect(() => {
    if (manualControl) {
      const timer = setTimeout(() => {
        setManualControl(false);
      }, 5000); // Réactive le contrôle automatique après 3 secondes d'inactivité
      
      return () => clearTimeout(timer);
    }
  }, [manualControl, activeStep]);

  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre Processus
            <span className="block text-green-600 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              d'Accompagnement
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un accompagnement structuré en 5 étapes pour garantir le succès de votre transformation digitale
          </p>
        </div>

        {/* Steps Container - Hauteur fixe et distribution équitable */}
        <div className=" h-[300vh] flex flex-col justify-between">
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
                    // Active le contrôle manuel et désactive le scroll automatique temporairement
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
                          text-sm font-medium transition-colors duration-300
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
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 1,
                       
                        opacity: { duration: 0.5 },
                        height: { duration: 1,  }
                      }}
                      className="overflow-hidden"
                      style={{ transformOrigin: "bottom" }}
                    >
                      <div className="px-6 pb-8 pt-4 space-y-6 overflow-hidden">
                        {/* Description */}
                        <div className="overflow-hidden">
                          {step.description}
                        </div>

                        {/* (Optionnel) Liste de détails si besoin */}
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
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.6, duration: 0.4 }}
                          className="pt-4"
                        >
                          <button className="flex items-center px-6 py-3 rounded-md font-semibold transition-all duration-200 text-black bg-white hover:bg-gray-100">
                            En savoir plus sur cette étape
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </button>
                        </motion.div>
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