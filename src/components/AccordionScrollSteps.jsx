"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Shield, Settings, Cpu } from "lucide-react";
import { LayoutGridDemo } from "./LayoutGridDemo";
import { TextReveal } from "./magicui/text-reveal";
import { useTranslation } from '../utils/translations';
import {TextGenerateEffect} from "./ui/text-generate-effect";

export const AccordionScrollSteps = ({ language = 'FR' }) => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const [manualControl, setManualControl] = useState(false);
  const { t } = useTranslation(language);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const CheckScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    CheckScreenSize();
    window.addEventListener('resize', CheckScreenSize);
    return () => window.removeEventListener('resize', CheckScreenSize);
  }, []);

  const emvicons = [
    {
      name: "Visa",
      url: "/images/visa.svg"
    },
    {
      name: "MasterCard",
      url: "/images/mastercard.svg"
    },
    {
      name: "Unionpay",
      url: "/images/unionpay.png"
    }
  ]

  // === Custom UI blocks pour chaque étape ===
  const StepContent = ({ index }) => {
    switch (index) {
      case 0:
        return <LayoutGridDemo />; // ✅ Déjà fait
      case 1:
        return (
          <div className="relative bg-white rounded-md p-4 md:p-8   mobile-simple">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 responsive-grid-1">
              {/* Left side - Main content */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">

                  <div>
                    <h4 className="text-[25px] font-bold text-gray-900">Applications sur mesure</h4>
                    <p className="text-[16px] font-semibold text-green-600">Développement personnalisé</p>
                  </div>
                </div>


              </div>

              {/* Right side - Visual element */}
              <div className="relative flex items-center justify-center">
                <div>
                  <img src="/images/continu.svg"
                    alt=""
                    className="w-[100px] h-[100px] pb-2  object-center"
                  />
                  <p className="font-medium  text-gray-800">Plateformes adaptées</p>
                  <p className="text-sm text-gray-600">Solutions pensées pour vos besoins spécifiques</p>
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div>
                  <img src="/images/integration.svg" className="h-[100px] w-[100px] pb-2" />
                  <p className="font-medium text-gray-800">Intégration fluide</p>
                  <p className="text-sm text-gray-600">Connectez vos systèmes existants sans friction</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="relative rounded-2xl p-4 md:p-8  mobile-simple">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 responsive-grid-1">
              {/* Main certification card */}
              <div className="lg:col-span-2 bg-white rounded-xl p-6 ">
                <div className="flex items-center space-x-4 mb-6">

                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Agréments EMV</h4>
                    <p className="text-sm text-green-600 font-medium">Certification internationale garantie</p>
                  </div>
                </div>

                <div className="max-w-md mx-auto p-4 bg-white">
                  {/* Grille de 6 carrés bleus */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {emvicons.map((emvicon, index) => (
                      <div key={index} className="flex items-center justify-center p-2 border border-gray-200 rounded-lg">
                        <img src={emvicon.url} alt={emvicon.name} className="h-16 w-auto object-contain" />
                      </div>

                    ))}
                  </div>


                </div>
              </div>

              {/* Compliance indicators */}
              <div className="space-y-4">
                {/* <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Conformité PCI-DSS</span>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div> */}

                {/* <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Sécurité EMV</span>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div> */}

                <div className=" rounded-md p-4 h-full text-white  flex bg-white items-center justify-center">
                  <div className=" ">
                    <p className="text-gray-900 text-[12px]">
                      Nos solutions de paiement sont certifiées selon les standards internationaux EMV, garantissant une compatibilité totale et une sécurité optimale. Ces agréments incluent notamment Visa, MasterCard, UnionPay et d’autres réseaux majeurs, permettant à vos terminaux d’accepter les cartes bancaires les plus utilisées dans le monde en toute confiance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="relative  rounded-2xl p-4 md:p-8  mobile-simple">
            <div className=" responsive-grid-1">
              {/* Support 24/7 Section */}
              <div className="bg-white rounded-xl p-6 pb-10  ">
                <div className="flex flex-col items-center justify-center">
                  <div className="flex space-x-10">
                    <img src="/images/service-clients.png"
                      className="h-[100px] w-[100px] object-contain pb-2"
                      alt="" />
                    <img src="/images/soutien-technique.png"
                      className="h-[100px] w-[100px] object-contain pb-2"
                      alt="" />
                  </div>
                  <p className="text-[16px] text-gray-700 text-start md:text-center md:px-14  mt-4">
                    Parce que la performance de vos solutions de paiement ne doit jamais être compromise, nous mettons à votre disposition un support technique de niveau 3, reconnu pour son expertise et sa réactivité. Notre approche de maintenance proactive nous permet d'anticiper les incidents avant qu'ils n'affectent vos opérations, assurant ainsi une continuité optimale de vos activités.

                  </p>
                </div>


              </div>

              {/* Maintenance Proactive Section */}



            </div>
          </div>
        );
      case 4:
        return (
          <div className="relative  rounded-2xl p-4 md:p-8  mobile-simple">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 responsive-grid-1">
              {/* Deployment Timeline */}
              <div className="rounded-xl p-6 h-full  bg-white ">
                <div className="flex items-center space-x-3 mb-6">

                  <div>
                    <h4 className="text-[25px] font-bold text-gray-900">Déploiement Express</h4>
                    <p className="text-[16px] text-green-600 font-medium">Mise en service accélérée</p>
                  </div>
                </div>

                <div className="grid grid-cols-2">
                  <div className="space-y-4 pt-4">
                    <div className="flex items-center space-x-3">

                      <div >
                        <p className="font-medium text-[25px] text-gray-800">Installation</p>
                        <p className="text-[14px] text-gray-600">Configuration matérielle </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">

                      <div>
                        <p className="font-medium text-[25px] text-gray-800">Paramétrage</p>
                        <p className="text-[14px] text-gray-600">Personnalisation système</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">

                      <div>
                        <p className="font-medium text-[25px] text-gray-800">Tests & Go-Live</p>
                        <p className="text-[14px] text-gray-600">Validation finale</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    <img src="/images/deploiement.png" alt="Déploiment" className="hidden block:md h-[100px] w-[100px] " />
                  </div>

                </div>


              </div>

              {/* Training Program */}
              <div className="bg-white rounded-xl p-6 ">
                <div className="flex items-center space-x-3 mb-6">

                  <div>
                    <h4 className="text-[25px] font-bold text-gray-900">Formation Locale</h4>
                    <p className="text-[16px] text-green-600 font-medium">Montée en compétences</p>
                  </div>
                </div>

                <div className=" grid grid-cols-2 ">
                  <div className="space-y-4">
                    <div className=" rounded-lg">
                      <div className="flex items-center justify-between ">
                        <span className="text-[25px] font-medium text-gray-700">Formation technique</span>
                      </div>
                      <p className="text-[14px] text-gray-600">Utilisation avancée des terminaux</p>
                    </div>

                    <div className="  rounded-lg">
                      <div className="flex items-center justify-between ">
                        <span className="text-[25px] font-medium text-gray-700">Formation utilisateur</span>
                      </div>
                      <p className="text-[14px] text-gray-600">Opérations quotidiennes</p>
                    </div>

                    <div className=" rounded-lg">
                      <div className="flex items-center justify-between ">
                        <span className="text-[25px] font-medium text-gray-700">Support continu</span>
                      </div>
                      <p className="text-[14px] text-gray-600">Accompagnement permanent</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    <img src="/images/entrainement.png" alt="Déploiment" className="hidden block:md h-[100px] w-[100px] " />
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
      title: t('step1Title'),
      subtitle: t('step1Subtitle'),
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 2,
      title: t('step2Title'),
      subtitle: t('step2Subtitle'),
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 3,
      title: t('step3Title'),
      subtitle: t('step3Subtitle'),
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 4,
      title: t('step4Title'),
      subtitle: t('step4Subtitle'),
      color: "from-black to-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-black",
    },
    {
      id: 5,
      title: t('step5Title'),
      subtitle: t('step5Subtitle'),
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
      className=" bg-gradient-to-br from-gray-50 via-white to-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 responsive-container">
        {/* Header */}
        <div className="text-center mb-5 lg:mb-5">
          {
            isMobile ? (<TextGenerateEffect words={t('accordionIntro')}  />) : (<TextReveal>{t('accordionIntro')}</TextReveal>)
          }
          
        </div>

        {/* Steps */}
        {/* Steps */}
{isMobile ? (
  //  En mobile : pas d'animation, juste la liste simple des étapes
  <div className="flex flex-col gap-6 relative z-10">
    {steps.map((step, index) => (
      <div
        key={step.id}
        ref={(el) => (stepRefs.current[index] = el)}
        className="relative bg-white rounded-md shadow-sm"
      >
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
          <p className="text-gray-600 text-sm">{step.subtitle}</p>
        </div>
        <div className="px-6 pb-8 pt-4">
          <StepContent index={index} />
        </div>
      </div>
    ))}
  </div>
) : (
  //  En desktop : animations Framer Motion
  <div className=" h-[350vh] flex flex-col  justify-between  relative z-10">
    {steps.map((step, index) => (
      <motion.div
        key={step.id}
        ref={(el) => (stepRefs.current[index] = el)}
        className="relative flex flex-col"
        layout="position"
      >
        <div
          className={`ml-4 md:ml-20 rounded-md transition-all duration-500 ${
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
                    activeStep === index ? "text-gray-700" : "text-gray-500"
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

          <AnimatePresence>
            {activeStep === index && (
              <motion.div
                initial={{ height: "auto", opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.7, }}
                className="overflow-hidden relative"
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
)}

      </div>
    </section>
  );
};

export default AccordionScrollSteps;
