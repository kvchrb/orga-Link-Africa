import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle, ArrowRight, Settings, Shield, Zap, Users, Globe } from 'lucide-react';

const ImageBasedAccordion = () => {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);
  const stepRefs = useRef([]);

  const steps = [
    {
      id: 1,
      title: "Analyse & Conseil",
      subtitle: "Audit complet de vos besoins et recommandations personnalisées",
      description: "Nous analysons votre écosystème existant et identifions les meilleures solutions de paiement adaptées à votre secteur d'activité et à vos objectifs de croissance.",
      icon: <Settings className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-900",
      details: [
        "Audit technique de l'infrastructure existante",
        "Analyse des flux de paiement actuels",
        "Identification des opportunités d'optimisation",
        "Recommandations stratégiques personnalisées",
        "Roadmap de transformation digitale"
      ],
      image: "/images/analysis.jpg"
    },
    {
      id: 2,
      title: "Conception & Développement",
      subtitle: "Solutions sur mesure développées selon vos spécifications",
      description: "Notre équipe d'experts conçoit et développe des solutions de paiement robustes, sécurisées et parfaitement intégrées à votre environnement technique.",
      icon: <Zap className="w-6 h-6" />,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-900",
      details: [
        "Architecture technique optimisée",
        "Développement d'APIs sécurisées",
        "Interface utilisateur intuitive",
        "Tests de performance approfondis",
        "Documentation technique complète"
      ],
      image: "/images/development.jpg"
    },
    {
      id: 3,
      title: "Certification & Sécurité",
      subtitle: "Conformité aux standards internationaux garantie",
      description: "Nous nous occupons de toutes les certifications nécessaires (EMV, PCI-DSS) et mettons en place les protocoles de sécurité les plus avancés.",
      icon: <Shield className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-900",
      details: [
        "Certification EMV (Visa, MasterCard, UnionPay)",
        "Conformité PCI-DSS niveau 1",
        "Chiffrement end-to-end",
        "Audit de sécurité complet",
        "Monitoring continu des menaces"
      ],
      image: "/images/security.jpg"
    },
    {
      id: 4,
      title: "Déploiement & Formation",
      subtitle: "Mise en production accompagnée et formation des équipes",
      description: "Déploiement progressif avec accompagnement technique complet et formation personnalisée de vos équipes pour une adoption réussie.",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-900",
      details: [
        "Déploiement par phases sécurisé",
        "Formation technique des administrateurs",
        "Formation utilisateur final",
        "Documentation et guides pratiques",
        "Support dédié pendant la transition"
      ],
      image: "/images/deployment.jpg"
    },
    {
      id: 5,
      title: "Support & Évolution",
      subtitle: "Maintenance proactive et évolutions continues",
      description: "Support technique 24/7, maintenance préventive et évolutions régulières pour garantir la performance optimale de vos solutions.",
      icon: <Globe className="w-6 h-6" />,
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
      textColor: "text-teal-900",
      details: [
        "Support technique 24h/24 et 7j/7",
        "Maintenance préventive programmée",
        "Mises à jour automatiques",
        "Monitoring proactif des performances",
        "Évolutions fonctionnelles continues"
      ],
      image: "/images/support.jpg"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const windowHeight = window.innerHeight;
      let closestIndex = 0;
      let closestDistance = Infinity;

      stepRefs.current.forEach((stepEl, index) => {
        if (!stepEl) return;
        const rect = stepEl.getBoundingClientRect();

        if (rect.bottom > 0) {
          const distance = Math.abs(rect.top - windowHeight / 3);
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeStep]);

  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre méthodologie
            <span className="block text-green-600 bg-clip-text">
              en 5 étapes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un processus éprouvé pour garantir le succès de votre transformation digitale
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                ref={el => (stepRefs.current[index] = el)}
                className={`
                  relative rounded-2xl border-2 transition-all duration-500 cursor-pointer
                  ${activeStep === index 
                    ? `${step.bgColor} border-current shadow-lg` 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                  }
                `}
                onClick={() => setActiveStep(index)}
                layout
              >
                {/* Step Header */}
                <div className="p-6">
                  <div className="flex items-center space-x-4">
                    {/* Icon & Number */}
                    <div className="flex-shrink-0">
                      <div className={`
                        w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold
                        bg-gradient-to-r ${step.color}
                      `}>
                        {step.id}
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="flex-1">
                      <h3 className={`
                        text-xl font-bold transition-colors duration-300
                        ${activeStep === index ? step.textColor : 'text-gray-900'}
                      `}>
                        {step.title}
                      </h3>
                      <p className={`
                        text-sm font-medium transition-colors duration-300
                        ${activeStep === index ? 'text-gray-700' : 'text-gray-500'}
                      `}>
                        {step.subtitle}
                      </p>
                    </div>

                    {/* Expand Icon */}
                    <div className="flex-shrink-0">
                      <ChevronDown className={`
                        w-5 h-5 transition-transform duration-300
                        ${activeStep === index ? 'rotate-180' : ''}
                        ${activeStep === index ? step.textColor : 'text-gray-400'}
                      `} />
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence initial={false}>
                  {activeStep === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 space-y-6">
                        {/* Description */}
                        <p className="text-gray-700 leading-relaxed">
                          {step.description}
                        </p>

                        {/* Details List */}
                        <div className="grid grid-cols-1 gap-3">
                          {step.details.map((detail, i) => (
                            <motion.div
                              key={i}
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: i * 0.1, duration: 0.3 }}
                              className="flex items-start space-x-3"
                            >
                              <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${step.textColor}`} />
                              <span className="text-gray-700 text-sm">{detail}</span>
                            </motion.div>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.3, duration: 0.4 }}
                        >
                          <button className={`
                            inline-flex items-center px-6 py-3 rounded-lg font-semibold
                            bg-gradient-to-r ${step.color} text-white
                            hover:shadow-lg transform hover:scale-105 transition-all duration-200
                          `}>
                            En savoir plus
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </button>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Right Side - Visual */}
          <div className="lg:sticky lg:top-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative"
              >
                {/* Main Visual Card */}
                <div className={`
                  relative rounded-3xl overflow-hidden shadow-2xl
                  bg-gradient-to-br ${steps[activeStep].color}
                `}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10"></div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8 text-white">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        {React.cloneElement(steps[activeStep].icon, { className: "w-8 h-8" })}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-4">
                      {steps[activeStep].title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/90 leading-relaxed mb-6">
                      {steps[activeStep].description}
                    </p>

                    {/* Progress Indicator */}
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">Étape</span>
                      <div className="flex space-x-1">
                        {steps.map((_, i) => (
                          <div
                            key={i}
                            className={`
                              w-2 h-2 rounded-full transition-all duration-300
                              ${i === activeStep ? 'bg-white' : 'bg-white/30'}
                            `}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">
                        {activeStep + 1}/{steps.length}
                      </span>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/5 rounded-full blur-lg"></div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center"
                >
                  <span className="text-2xl">✨</span>
                </motion.div>

                <motion.div
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute -bottom-2 -left-2 w-8 h-8 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
                >
                  <span className="text-sm">⚡</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageBasedAccordion;
