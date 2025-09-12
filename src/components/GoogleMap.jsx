import React from 'react';

const GoogleMap = ({ 
  latitude = 14.6937, 
  longitude = -17.4441,
  zoom = 15,
  className = "w-full h-96 rounded-md"
}) => {
  // Utilise Google Maps Embed sans clé API
  const googleMapSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className={`relative ${className}`}>
      {/* Overlay transparent pour empêcher le scroll accidentel */}
      <div className="absolute inset-0 z-10 pointer-events-none hover:pointer-events-auto bg-transparent rounded-md"></div>
      
      <iframe
        src={googleMapSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        className="rounded-md"
        title="Google Maps - LinkAfrica Location"
      />
      
      {/* Overlay avec informations */}
      <div className="absolute top-28 left-4 bg-white/90 backdrop-blur-sm rounded-md p-3 shadow-lg max-w-xs z-20">
        <h3 className="font-semibold text-gray-900 text-sm mb-1">LinkAfrica Consultants</h3>
        <p className="text-xs text-gray-600">
          Tokoin habitat<br />
          Tokoin, Lomé, Togo
        </p>
        <div className="mt-2 pt-2 border-t border-gray-200">
          <a 
            href={`https://www.google.com/maps?q=${latitude},${longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 hover:text-blue-800 underline pointer-events-auto"
          >
            Voir sur Google Maps
          </a>
        </div>
      </div>
    </div>
  );
};

export default GoogleMap;
