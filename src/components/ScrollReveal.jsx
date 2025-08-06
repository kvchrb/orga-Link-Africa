import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, ArrowRight, CreditCard, Smartphone, Shield, Users, Globe, Headphones } from 'lucide-react';

export const ScrollReveal = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef(null);


  const solutions = [
    {
      id: 1,
      title: "Solutions POS Mobiles",
      description: "Transformez n'importe quel smartphone en terminal de paiement sécurisé avec notre application innovante.",
      icon: <Smartphone className="w-8 h-8 text-primary" />,
      color: "primary",
      features: [
        "Acceptation de tous types de cartes",
        "Paiements mobiles et QR codes",
        "Rapports en temps réel",
        "Interface intuitive"
      ]
    },
    {
      id: 2,
      title: "Terminaux Physiques",
      description: "Des terminaux robustes et fiables, parfaitement adaptés aux conditions d'utilisation africaines.",
      icon: <CreditCard className="w-8 h-8 text-primary" />,
      color: "primary",
      features: [
        "Résistant aux conditions extrêmes",
        "Batterie longue durée",
        "Connectivité multiple (WiFi, 3G, 4G)",
        "Écran tactile haute résolution"
      ]
    },
    {
      id: 3,
      title: "Sécurité Avancée",
      description: "Protection maximale de vos transactions avec les standards de sécurité les plus élevés du marché.",
      icon: <Shield className="w-8 h-8 text-primary" />,
      color: "primary",
      features: [
        "Chiffrement de bout en bout",
        "Conformité PCI DSS",
        "Authentification biométrique",
        "Détection de fraude en temps réel"
      ]
    },
    {
      id: 4,
      title: "Intégration Système",
      description: "Connectez facilement nos solutions à vos systèmes existants grâce à nos APIs flexibles.",
      icon: <Globe className="w-8 h-8 text-primary" />,
      color: "primary",
      features: [
        "APIs RESTful complètes",
        "Webhooks en temps réel",
        "SDKs pour tous les langages",
        "Documentation technique détaillée"
      ]
    },
    {
      id: 5,
      title: "Formation & Support",
      description: "Accompagnement complet de vos équipes avec formation et support technique personnalisé.",
      icon: <Users className="w-8 h-8 text-primary" />,
      color: "primary",
      features: [
        "Formation sur site",
        "Support multilingue",
        "Maintenance préventive",
        "Mise à jour automatique"
      ]
    },
    {
      id: 6,
      title: "Support 24/7",
      description: "Une équipe dédiée disponible en permanence pour répondre à tous vos besoins techniques.",
      icon: <Headphones className="w-8 h-8 text-primary" />,
      color: "primary",
      features: [
        "Assistance téléphonique",
        "Chat en ligne",
        "Intervention à distance",
        "Escalade vers experts"
      ]
    }
  ];

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            setVisibleItems(prev => new Set([...prev, isNaN(parseInt(id)) ? id : parseInt(id)]));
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
    <section className="py-20 bg-gradient-to-br from-background via-secondary/10 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ease-out ${visibleItems.has('header') ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          data-id="header"
          data-scroll-reveal
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Faites progresser votre activité avec des solutions {' '}
            <span className="text-green-800 bg-clip-text bg-gradient-to-r from-primary to-accent">
              testées et approuvées
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Link Africa accompagne les entreprises africaines dans leur transformation digitale avec des solutions
            POS innovantes, sécurisées et parfaitement adaptées aux réalités locales.
          </p>
        </div>



        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={solution.id}
              data-id={solution.id}
              data-scroll-reveal
              className={`
                group relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl 
                transition-all duration-500 transform hover:-translate-y-2
                ${visibleItems.has(solution.id)
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-20 opacity-0'
                }
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-card to-card/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {solution.icon}
                </div>

                <h3 className="text-xl font-bold text-foreground mb-4">{solution.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{solution.description}</p>

                <ul className="space-y-3 mb-6">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="flex items-center text-primary font-semibold hover:text-primary/80 transition-colors duration-200">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollReveal;