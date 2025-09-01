import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  CreditCard, 
  Smartphone, 
  Shield, 
  Globe, 
  Users,
  CheckCircle,
  ArrowRight,
  Zap,
  BarChart3,
  Settings
} from 'lucide-react';

export const StepScrollReveal = () => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const steps = [
    {
      id: 1,
      title: "Analyse des Besoins",
      subtitle: "Évaluation complète",
      description: "Nous analysons en profondeur vos besoins spécifiques et votre environnement commercial pour proposer la solution la plus adaptée.",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      details: [
        "Audit de votre infrastructure existante",
        "Analyse des flux de transactions",
        "Identification des points d'amélioration",
        "Évaluation des besoins de sécurité"
      ]
    },
    {
      id: 2,
      title: "Configuration Personnalisée",
      subtitle: "Solution sur mesure",
      description: "Configuration et personnalisation de nos solutions selon vos exigences métier et techniques spécifiques.",
      icon: <Settings className="w-6 h-6" />,
      color: "from-emerald-500 to-green-500",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
      details: [
        "Paramétrage des terminaux de paiement",
        "Intégration avec vos systèmes existants",
        "Configuration des règles métier",
        "Personnalisation de l'interface utilisateur"
      ]
    },
    {
      id: 3,
      title: "Déploiement Sécurisé",
      subtitle: "Mise en production",
      description: "Déploiement progressif et sécurisé de la solution avec accompagnement technique complet de nos équipes.",
      icon: <Shield className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      details: [
        "Installation et configuration sur site",
        "Tests de sécurité et de performance",
        "Migration des données existantes",
        "Validation des processus métier"
      ]
    },
    {
      id: 4,
      title: "Formation des Équipes",
      subtitle: "Montée en compétences",
      description: "Formation complète de vos équipes pour une utilisation optimale et autonome de nos solutions.",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
      details: [
        "Sessions de formation pratique",
        "Documentation technique détaillée",
        "Support pendant la phase d'adoption",
        "Certification des utilisateurs clés"
      ]
    },
    {
      id: 5,
      title: "Support Continu",
      subtitle: "Accompagnement 24/7",
      description: "Support technique permanent et évolutions continues pour garantir la performance optimale de votre solution.",
      icon: <Zap className="w-6 h-6" />,
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-600",
      details: [
        "Support technique 24h/24 et 7j/7",
        "Maintenance préventive régulière",
        "Mises à jour et nouvelles fonctionnalités",
        "Monitoring proactif des performances"
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const containerTop = container.offsetTop;
      const containerHeight = container.offsetHeight;
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;

      // Calculer quelle étape est actuellement visible
      const stepHeight = containerHeight / steps.length;
      const relativeScroll = scrollTop - containerTop + windowHeight / 2;
      const currentStep = Math.floor(relativeScroll / stepHeight);
      
      if (currentStep >= 0 && currentStep < steps.length) {
        setActiveStep(currentStep);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [steps.length]);

  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre Processus
            <span className="block text-green-600 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              d'Implémentation
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un accompagnement structuré en 5 étapes pour garantir le succès de votre projet
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Side - Steps Navigation with Progress Bar */}
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              <div className="relative">
                {/* Progress Bar Background */}
                <div className="absolute left-6 top-0 w-1 h-full bg-gray-200 rounded-full"></div>
                
                {/* Animated Progress Bar */}
                <motion.div 
                  className="absolute left-6 top-0 w-1 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full origin-top"
                  style={{ height: progressHeight }}
                />

                {/* Steps List */}
                <div className="space-y-8">
                  {steps.map((step, index) => (
                    <motion.div
                      key={step.id}
                      className={`
                        relative flex items-start space-x-4 cursor-pointer transition-all duration-500
                        ${activeStep === index ? 'scale-105' : 'hover:scale-102'}
                      `}
                      onClick={() => {
                        const element = document.getElementById(`step-${step.id}`);
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {/* Step Circle */}
                      <motion.div
                        className={`
                          relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg
                          bg-gradient-to-r ${step.color}
                          ${activeStep === index ? 'ring-4 ring-white ring-opacity-60' : ''}
                        `}
                        animate={{
                          scale: activeStep === index ? 1.1 : 1,
                          boxShadow: activeStep === index 
                            ? "0 10px 25px rgba(0,0,0,0.15)" 
                            : "0 4px 15px rgba(0,0,0,0.1)"
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {step.icon}
                      </motion.div>

                      {/* Step Content */}
                      <div className="flex-1 min-w-0">
                        <motion.h3
                          className={`
                            text-lg font-bold transition-colors duration-300
                            ${activeStep === index ? step.textColor : 'text-gray-900'}
                          `}
                          animate={{
                            scale: activeStep === index ? 1.05 : 1
                          }}
                        >
                          {step.title}
                        </motion.h3>
                        <p className={`
                          text-sm transition-colors duration-300
                          ${activeStep === index ? 'text-gray-700' : 'text-gray-500'}
                        `}>
                          {step.subtitle}
                        </p>
                        
                        {/* Step Number */}
                        <span className={`
                          inline-block mt-2 text-xs px-2 py-1 rounded-full font-medium
                          ${activeStep === index 
                            ? `${step.textColor} bg-white shadow-sm` 
                            : 'text-gray-400 bg-gray-100'
                          }
                        `}>
                          Étape {step.id}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Step Details */}
          <div className="lg:col-span-8 space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                id={`step-${step.id}`}
                className="min-h-screen flex items-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <motion.div
                  className={`
                    w-full rounded-3xl p-8 md:p-12 shadow-lg transition-all duration-700
                    ${activeStep === index 
                      ? `${step.bgColor} shadow-2xl scale-105` 
                      : 'bg-white shadow-md'
                    }
                  `}
                  animate={{
                    scale: activeStep === index ? 1.02 : 1,
                    y: activeStep === index ? -10 : 0
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Collapsed State - Just Title */}
                  <motion.div
                    animate={{
                      opacity: activeStep === index ? 0 : 1,
                      height: activeStep === index ? 0 : "auto"
                    }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`
                        w-16 h-16 rounded-2xl flex items-center justify-center text-white
                        bg-gradient-to-r ${step.color} shadow-lg
                      `}>
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                        <p className="text-gray-600">{step.subtitle}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Expanded State - Full Content */}
                  <motion.div
                    animate={{
                      opacity: activeStep === index ? 1 : 0,
                      height: activeStep === index ? "auto" : 0
                    }}
                    transition={{ duration: 0.6, delay: activeStep === index ? 0.2 : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-8">
                      {/* Header */}
                      <div className="flex items-start space-x-6">
                        <motion.div
                          className={`
                            w-20 h-20 rounded-2xl flex items-center justify-center text-white
                            bg-gradient-to-r ${step.color} shadow-xl
                          `}
                          animate={{ rotate: activeStep === index ? 360 : 0 }}
                          transition={{ duration: 0.8 }}
                        >
                          {step.icon}
                        </motion.div>
                        <div className="flex-1">
                          <h3 className={`text-3xl font-bold mb-2 ${step.textColor}`}>
                            {step.title}
                          </h3>
                          <p className="text-lg text-gray-600 mb-4">{step.subtitle}</p>
                          <p className="text-gray-700 leading-relaxed">{step.description}</p>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid md:grid-cols-2 gap-4">
                        {step.details.map((detail, detailIndex) => (
                          <motion.div
                            key={detailIndex}
                            className="flex items-start space-x-3 p-4 bg-white/60 rounded-xl"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ 
                              opacity: activeStep === index ? 1 : 0,
                              x: activeStep === index ? 0 : -20
                            }}
                            transition={{ 
                              duration: 0.4, 
                              delay: activeStep === index ? 0.3 + detailIndex * 0.1 : 0 
                            }}
                          >
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 text-sm leading-relaxed">{detail}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: activeStep === index ? 1 : 0,
                          y: activeStep === index ? 0 : 20
                        }}
                        transition={{ duration: 0.4, delay: activeStep === index ? 0.6 : 0 }}
                        className="pt-6"
                      >
                        <button className={`
                          flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200
                          ${step.textColor} bg-white shadow-md hover:shadow-lg hover:scale-105
                        `}>
                          En savoir plus sur cette étape
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepScrollReveal;
