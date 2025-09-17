import React, { useState, useEffect } from 'react';
import { Mail, MessageCircle, Linkedin, Youtube, ChevronsUp } from 'lucide-react';

export const FloatingActionButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Surveiller le défilement pour afficher/masquer le bouton de retour en haut
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction pour remonter en haut de la page
  const scrollToTop = () => {
    const start = window.scrollY;
    const duration = 1000; // Durée en ms (ajuste à ton goût, 1000 = 1 seconde)
    const startTime = performance.now();

    const easeInOutCubic = (t) =>
      t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function animateScroll(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeInOutCubic(progress);
      window.scrollTo(0, start * (1 - ease));
      if (elapsed < duration) {
        requestAnimationFrame(animateScroll);
      }
    }

    requestAnimationFrame(animateScroll);
  };


  const socialButtons = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      color: "bg-blur-xl  hover:bg-blur",
      action: () => window.location.href = "mailto:contact@linkafrica.com"
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "Chat",
      color: "bg-blur-xl hover:bg-blur",
      action: () => console.log("Ouvrir chat")
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      color: "bg-blur-xl hover:bg-blur",
      action: () => window.open("https://linkedin.com", "_blank")
    },

  ];

  // Plus besoin du composant SVG ArrowUpIcon, on utilise ChevronUp de lucide-react

  return (
    <div className="fixed right-6 top-3/4 transform  -translate-y-1/2 z-50 hidden md:block">
      <div className="flex flex-col space-y-3">
        {/* Boutons sociaux */}
        {socialButtons.map((button, index) => (
          <button
            key={index}
            onClick={button.action}
            className={`
              ${button.color}
              w-8 h-8  text-orange-500 
              flex items-center justify-center
              transform transition-all duration-300 ease-out
              hover:scale-110 hover:shadow-xl hover:rounded-full
              group relative
              animate-fade-in-up
            `}
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            {button.icon}

            {/* Tooltip */}
            {/* <div className="absolute right-full mr-3 px-3 py-1 backdrop-blur-md text-orange-500 outline-1 outline-orange-500 text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              {button.label}

            </div> */}
          </button>
        ))}

        {/* Bouton de retour en haut avec icône personnalisée */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="
              w-8 h-8  mt-2 bg-[url(/images/up.png)] bg-no-repeat  bg-contain  text-white 
              flex items-center justify-center
              transform transition-all duration-200 ease-out
              hover:scale-110 
              group relative
            "
          >
            {/* <ChevronsUp className="w-5 h-5" /> */}
            {/* Tooltip */}
            {/* <div className="absolute right-full mr-3 px-3 py-1  text-orange-500 outline-1 outline-orange-500 text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              Retour en haut

            </div> */}
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0,-8px,0);
          }
          70% {
            transform: translate3d(0,-4px,0);
          }
          90% {
            transform: translate3d(0,-2px,0);
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default FloatingActionButtons;