import React, { useEffect, useRef, useState } from 'react';
// Assure-toi d'importer les icônes utilisées
import { Settings, Users, HeadphonesIcon, Wrench, BookOpen, Award, CheckCircle2 } from 'lucide-react';

export const ServicesSection = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef(null);

  // Remplacement de textSections par services
  const services = [
    {
      icon: <Settings className="w-8 h-8 text-orange-500" />,
      title: "Installation & Configuration",
      description: "Installation complète de votre système de paiement avec la configuration optimale pour votre entreprise.",
      features: ["Installation sur site", "Configuration personnalisée", "Tests de fonctionnement"],
      color: "blue"
    },
    {
      icon: <Users className="w-8 h-8 text-orange-500" />,
      title: "Formation & Support",
      description: "Formation complète de vos équipes et support technique continu pour garantir une utilisation optimale.",
      features: ["Formation des utilisateurs", "Documentation complète", "Support 24/7"],
      color: "green"
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8 text-orange-500" />,
      title: "Assistance Technique",
      description: "Support technique réactif et expert pour résoudre rapidement tous vos problèmes techniques.",
      features: ["Support multicanal", "Intervention rapide", "Maintenance préventive"],
      color: "purple"
    },
    {
      icon: <Wrench className="w-8 h-8 text-orange-500" />,
      title: "Maintenance & Mise à jour",
      description: "Maintenance régulière et mises à jour automatiques pour garder vos systèmes performants et sécurisés.",
      features: ["Maintenance préventive", "Mises à jour automatiques", "Optimisation continue"],
      color: "orange"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-orange-500" />,
      title: "Consulting & Stratégie",
      description: "Conseil stratégique personnalisé pour optimiser votre écosystème de paiement selon vos objectifs business.",
      features: ["Audit complet", "Stratégie personnalisée", "Roadmap d'évolution"],
      color: "indigo"
    },
    {
      icon: <Award className="w-8 h-8 text-orange-500" />,
      title: "Certification & Conformité",
      description: "Accompagnement pour obtenir toutes les certifications nécessaires et maintenir la conformité réglementaire.",
      features: ["Certification EMV", "Conformité PCI DSS", "Audit de sécurité"],
      color: "red"
    }
  ];

  // Intersection Observer pour l'animation d'apparition
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, parseInt(entry.target.dataset.id)]));
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    const elements = document.querySelectorAll('[data-scroll-reveal]');
    elements.forEach(el => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <section className="py-6 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Des services techniques{' '}
              <span className="text-green-700">sur-mesure</span>{' '}
              pour propulser vos opérations de paiement
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              La construction d'un écosystème complet autour de vos solutions de paiement passe par des services
              techniques experts, un accompagnement personnalisé et un support qui est présent pour accélérer votre
              croissance et garantir le succès de votre implémentation.
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                data-id={index}
                data-scroll-reveal
                className={`
                  transform transition-all duration-1000 ease-out
                  ${visibleItems.has(index)
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-20 opacity-0'
                  }
                `}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className={`
                  max-w-2xl mx-auto
                  
                `}>
                  <div className="bg-card/50 backdrop-blur-sm shadow-md hover:shadow-green-400 rounded-2xl p-8 hover:bg-card/70 transition-all duration-300">
                    {/* Icone alignée comme le texte */}
                    <div className="mb-4">
                      {service.icon}
                    </div>
                    {/* Titre */}
                    <h3 className="text-2xl font-bold text-green-900 mb-4">
                      {service.title}
                    </h3>
                    {/* Description */}
                    <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                    {/* Affichage de features */}
                    {service.features && (
                      <ul className={`pl-0 text-base text-foreground ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                        {service.features.map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-center mb-2 list-none"
                          >
                            {/* CheckCircle2 sert de puce */}
                            <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;