import React from 'react';

export const Locations = () => {
  const locations = [
    {
      city: "Dakar, Sénégal",
      address: "15 Avenue Léopold Sédar Senghor",
      cityState: "Plateau, Dakar 12500"
    },
    {
      city: "Lomé, Togo", 
      address: "Avenue de la Paix",
      cityState: "Centre-ville, Lomé"
    }
  ];

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left side - Title and description */}
            <div className="lg:col-span-1">
              <h2 className="text-4xl special1 font-bold text-foreground mb-6">
                Nos bureaux
              </h2>
              <p className="text-muted-foreground text-lg">
                Retrouvez-nous dans nos différentes implantations en Afrique de l'Ouest
              </p>
            </div>

            {/* Right side - Locations grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {locations.map((location, index) => (
                  <div key={index} className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {location.city}
                    </h3>
                    <div className="space-y-1">
                      <p className="text-muted-foreground">
                        {location.address}
                      </p>
                      <p className="text-muted-foreground">
                        {location.cityState}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;