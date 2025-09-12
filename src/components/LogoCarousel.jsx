import React, { useEffect, useState } from 'react';
import { supabase } from '../pages/supabaseClient';

export const LogoCarousel = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchClients() {
      try {
        setLoading(true);
        setError(null);
        let { data, error } = await supabase.from('clients').select('*');
        if (error) {
          console.error('Erreur lors du chargement des clients:', error);
          setError('Erreur lors du chargement des clients');
        } else {
          setClients(data || []);
        }
      } catch (err) {
        console.error('Erreur inattendue:', err);
        setError('Erreur inattendue lors du chargement');
      } finally {
        setLoading(false);
      }
    }
    fetchClients();
  }, []);

  // Logos de fallback si pas de clients ou en cas d'erreur
  const fallbackLogos = [
    // { name: "MTN", url: "/images/mtn.jpg" },
    // { name: "ACCESS", url: "/images/access.jpg" },
    // { name: "Diamond Bank", url: "/images/diamond.png" },
    // { name: "Ecobank", url: "/images/ecobank.webp" },
    // { name: "First Atlantic Bank", url: "/images/fab.png" },
    // { name: "Fidelity Bank", url: "/images/fidelity.jpg" },
    // { name: "GhiPSS", url: "/images/ghipss.jpg" },
    // { name: "National Investment Bank", url: "/images/nib.jpg" },
    // { name: "Vodafone Bank", url: "/images/vodafonecash.jpg" },
    // { name: "Societe Generale", url: "/images/societegenerale.jpg" },
    // { name: "Total", url: "/images/total.jpg" }
  ];

  // Utiliser les clients de Supabase ou les logos de fallback
  const logos = clients.length > 0 
    ? clients.map(client => ({ name: client.nom, url: client.image_url }))
    : fallbackLogos;

  // Dupliquer les logos pour un défilement continu
  const duplicatedLogos = [...logos, ...logos];

  if (loading) {
    return (
      <div className="w-full bg-neutral-50 pt-7 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des partenaires...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-neutral-50 pt-7 pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-green-800 mb-2">
            Ils nous font confiance
          </h3>
          <p className="text-gray-600">
            {clients.length > 0 
              ? `Plus de ${clients.length} entreprises utilisent nos solutions de paiement`
              : "Plus de 500 entreprises utilisent nos solutions de paiement"
            }
          </p>
          {error && (
            <p className="text-red-500 text-sm mt-2">
              {error} - Affichage des logos par défaut
            </p>
          )}
        </div>

        <div className="relative">
          {/* Gradient fade sur les côtés */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-neutral-50 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-neutral-50 to-transparent z-10"></div>

          {/* Container de défilement */}
          <div className="logo-scroll-container group">
            <div className="logo-scroll-track">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="logo-item flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <img
                    src={logo.url}
                    alt={logo.name}
                    className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                    onError={e => { 
                      e.target.onerror = null; 
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24' fill='%23e5e7eb'%3E%3Cpath d='M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z'/%3E%3C/svg%3E"; 
                    }}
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
