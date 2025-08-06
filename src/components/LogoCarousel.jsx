import React from 'react';

export const LogoCarousel = () => {
  // Logos des partenaires/clients (vous pouvez remplacer par vos vraies images)
  const logos = [
    { name: "BioBarger", url: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=80&fit=crop&crop=center" },
    { name: "The People", url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=80&fit=crop&crop=center" },
    { name: "Accor", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=80&fit=crop&crop=center" },
    { name: "Mercure", url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=80&fit=crop&crop=center" },
    { name: "Novotel", url: "https://images.unsplash.com/photo-1560472355-536de3962603?w=200&h=80&fit=crop&crop=center" },
    { name: "MOB Hotel", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=200&h=80&fit=crop&crop=center" },
    { name: "Mariotte", url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200&h=80&fit=crop&crop=center" },
    { name: "Hilton", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=80&fit=crop&crop=center" }
  ];

  // Dupliquer les logos pour un défilement continu
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="w-full bg-transparent pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-green-800 mb-2">
            Ils nous font confiance
          </h3>
          <p className="text-gray-600">
            Plus de 500 entreprises utilisent nos solutions de paiement
          </p>
        </div>
        
        <div className="relative">
          {/* Gradient fade sur les côtés */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
          
          {/* Container de défilement */}
          <div className="logo-scroll-container group">
            <div className="logo-scroll-track">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={index}
                  className="logo-item flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <img
                    src={logo.url}
                    alt={logo.name}
                    className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .logo-scroll-container {
          width: 100%;
          overflow: hidden;
        }
        
        .logo-scroll-track {
          display: flex;
          animation: scroll 30s linear infinite;
          width: calc(200px * ${logos.length} * 2);
        }
        
        .logo-scroll-container:hover .logo-scroll-track {
          animation-play-state: paused;
        }
        
        .logo-item {
          width: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-200px * ${logos.length}));
          }
        }
      `}</style>
    </div>
  );
};

export default LogoCarousel;