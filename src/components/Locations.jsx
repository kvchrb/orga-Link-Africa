import React from 'react';

 export const Locations = () => {
  const locations = [
    {
      city: "Los Angeles",
      address: "4556 Brendan Ferry",
      cityState: "Los Angeles, CA 90210"
    },
    {
      city: "New York", 
      address: "886 Walter Street",
      cityState: "New York, NY 12345"
    },
    {
      city: "Toronto",
      address: "7363 Cynthia Pass", 
      cityState: "Toronto, ON N3Y 4H8"
    },
    {
      city: "Chicago",
      address: "726 Mavis Island",
      cityState: "Chicago, IL 60601"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left side - Title and description */}
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Locations
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Consequat sunt cillum cillum elit sint. Qui occaecat nisl in ipsum commodo.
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