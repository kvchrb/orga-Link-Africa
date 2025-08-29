import React, { useEffect, useState } from 'react';
import { supabase } from '../pages/supabaseClient';

export const LogoCarousel = () => {
  const [logos, setLogos] = useState([]);

  useEffect(() => {
    async function fetchClients() {
      const { data, error } = await supabase.from('clients').select('*');
      if (!error && data) {
        setLogos(data.map(client => ({
          name: client.nom,
          url: client.image_url,
        })));
      }
    }
    fetchClients();
  }, []);

  // Dupliquer les logos pour un défilement continu
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="w-full bg-neutral-50 pt-7 pb-6 overflow-hidden">
      {/* ...le reste de ton code reste inchangé... */}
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
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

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
      {/* ...styles inchangés... */}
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