import React from 'react';

const GoogleMap = ({ 
  latitude = 6.15008474228476, 
  longitude = 1.2076262131966118,
  zoom = 15,
  className = "w-full h-96 rounded-lg"
}) => {
  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dO6BIVdsygGdnw&q=${latitude},${longitude}&zoom=${zoom}`;

  return (
    <div className={`relative ${className}`}>
      <iframe
        src={mapSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-lg shadow-lg"
        title="Google Maps - LinkAfrica Location"
      />
      
      {/* Overlay avec informations */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
        <h3 className="font-semibold text-gray-900 text-sm mb-1">LinkAfrica Consultants</h3>
        <p className="text-xs text-gray-600">
          15 Avenue Léopold Sédar Senghor<br />
          Plateau, Dakar, Sénégal
        </p>
      </div>
    </div>
  );
};

export default GoogleMap;
