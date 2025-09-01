import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { 
  CreditCard, 
  Smartphone, 
  Shield, 
  Globe, 
  Users, 
  Headphones,
  ArrowRight,
  CheckCircle,
  Zap,
  BarChart3,
  Lock,
  Settings
} from 'lucide-react';

export const AnimatedScrollServices = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const mainControls = useAnimation();
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      title: "PayCloud",
      subtitle: "Passerelle de paiement omnicanal",
      description: "Une passerelle de paiement omnicanal complète qui prend en charge tous les types de méthodes de paiement.",
      features: [
        "Acceptation universelle des cartes",
        "Paiements mobiles intégrés", 
        "API REST complète",
        "Sécurité PCI DSS niveau 1"
      ],
      icon: <CreditCard className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600"
    },
    {
      id: 2,
      title: "WiseBoss",
      subtitle: "Gestion intelligente des transactions",
      description: "Système de gestion avancé pour optimiser et surveiller toutes vos transactions en temps réel.",
      features: [
        "Tableau de bord analytique",
        "Rapports en temps réel",
        "Détection de fraude IA",
        "Notifications intelligentes"
      ],
      icon: <BarChart3 className="w-8 h-8" />,
      color: "from-emerald-500 to-green-500",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600"
    },
    {
      id: 3,
      title: "WiseCashier",
      subtitle: "Terminal de caisse intelligent",
      description: "Solution de caisse moderne avec interface intuitive et fonctionnalités avancées pour tous commerces.",
      features: [
        "Interface tactile moderne",
        "Gestion d'inventaire",
        "Facturation automatisée",
        "Multi-devises support"
      ],
      icon: <Smartphone className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600"
    },
    {
      id: 4,
      title: "Wiseasy Payment Terminals",
      subtitle: "Terminaux de paiement nouvelle génération",
      description: "Terminaux robustes et sécurisés, parfaitement adaptés aux conditions d'utilisation africaines.",
      features: [
        "Résistance climatique",
        "Batterie longue durée",
        "Connectivité multiple",
        "Écran HD tactile"
      ],
      icon: <Zap className="w-8 h-8" />,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600"
    }
  ];

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % services.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [services.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.6
      }
    }
  };

  const mockupVariants = {
    hidden: { 
      opacity: 0, 
      x: 100,
      rotateY: -15
    },
    visible: { 
      opacity: 1, 
      x: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        duration: 0.8
      }
    }
  };

  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={mainControls}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Side - Services List */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Solutions de paiement
                <span className="block text-green-600 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  nouvelle génération
                </span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Découvrez notre écosystème complet de solutions de paiement conçues pour 
                transformer votre activité commerciale en Afrique.
              </p>
            </motion.div>

            <div className="space-y-4">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className={`
                    group cursor-pointer transition-all duration-500 rounded-2xl p-6
                    ${activeService === index 
                      ? `${service.bgColor} shadow-lg scale-105 border-2 border-current ${service.textColor}` 
                      : 'bg-white hover:bg-gray-50 shadow-sm hover:shadow-md border-2 border-transparent'
                    }
                  `}
                  onClick={() => setActiveService(index)}
                  whileHover={{ scale: activeService === index ? 1.05 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`
                      w-12 h-12 rounded-xl flex items-center justify-center text-white
                      bg-gradient-to-r ${service.color} shadow-lg
                      group-hover:scale-110 transition-transform duration-300
                    `}>
                      {service.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`
                          text-xl font-bold transition-colors duration-300
                          ${activeService === index ? service.textColor : 'text-gray-900'}
                        `}>
                          {service.title}
                        </h3>
                        <span className={`
                          text-sm px-3 py-1 rounded-full font-medium
                          ${activeService === index 
                            ? `${service.textColor} bg-white/80` 
                            : 'text-gray-500 bg-gray-100'
                          }
                        `}>
                          0{index + 1}
                        </span>
                      </div>
                      
                      <p className={`
                        text-sm font-medium mb-2 transition-colors duration-300
                        ${activeService === index ? service.textColor : 'text-gray-600'}
                      `}>
                        {service.subtitle}
                      </p>
                      
                      <p className={`
                        text-sm leading-relaxed transition-colors duration-300
                        ${activeService === index ? 'text-gray-700' : 'text-gray-500'}
                      `}>
                        {service.description}
                      </p>

                      {activeService === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 pt-4 border-t border-current border-opacity-20"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            {service.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                {feature}
                              </div>
                            ))}
                          </div>
                          
                          <button className={`
                            mt-4 flex items-center font-semibold transition-colors duration-200
                            ${service.textColor} hover:opacity-80
                          `}>
                            En savoir plus
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side - Animated Mockup */}
          <motion.div
            variants={mockupVariants}
            className="relative"
          >
            <div className="relative">
              {/* Main Device Mockup */}
              <motion.div
                className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-200"
                animate={{
                  rotateY: activeService * 2,
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {/* Screen Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="text-sm text-gray-500 font-mono">
                    {services[activeService].title}
                  </div>
                </div>

                {/* Dynamic Content */}
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  {/* Stats Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-gray-900">€29,254,730</div>
                      <div className="text-sm text-gray-500">Volume mensuel</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-green-600">+7,320</div>
                      <div className="text-sm text-gray-500">Transactions</div>
                    </div>
                  </div>

                  {/* Chart Area */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 h-32 flex items-end justify-between">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`
                          w-4 rounded-t bg-gradient-to-t ${services[activeService].color}
                        `}
                        initial={{ height: 0 }}
                        animate={{ 
                          height: Math.random() * 80 + 20,
                        }}
                        transition={{ 
                          delay: i * 0.1,
                          duration: 0.6,
                          ease: "easeOut"
                        }}
                      />
                    ))}
                  </div>

                  {/* Service Integration Icons */}
                  <div className="flex justify-center space-x-4">
                    <motion.div
                      className={`
                        w-12 h-12 rounded-xl flex items-center justify-center text-white
                        bg-gradient-to-r ${services[activeService].color} shadow-lg
                      `}
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    >
                      {services[activeService].icon}
                    </motion.div>
                  </div>

                  {/* Payment Methods */}
                  <div className="flex justify-center space-x-2">
                    {['💳', '📱', '🏦', '💰', '🔒'].map((emoji, i) => (
                      <motion.div
                        key={i}
                        className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm"
                        animate={{ 
                          y: [0, -5, 0],
                        }}
                        transition={{ 
                          delay: i * 0.2,
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        {emoji}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg"
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, repeatType: "reverse" }
                }}
              >
                <Shield className="w-8 h-8" />
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <Globe className="w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AnimatedScrollServices;
