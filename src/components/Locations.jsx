import { useState, useEffect } from 'react';
import { supabase } from '../pages/supabaseClient';
export const Locations = () => {
  const[locations, setLocations] = useState([]);
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState(null);

  useEffect(() => {
    async function fetchLocations() {
      try {
        setLoading(true);
        setError(null);
        let { data, error } = await supabase.from('offices').select('*');
        if (error) {
          console.error('Erreur lors du chargement :', error);
          setError('Erreur lors du chargement ');
        } else {
          setLocations(data || []);
        }
      } catch (err) {
        console.error('Erreur inattendue:', err);
        setError('Erreur inattendue lors du chargement');
      } finally {
        setLoading(false);
      }
    }
    fetchLocations();
  }, []);

  const offices = locations.map(location => ({
    city: location.city,
    country: location.country,
    street: location.street,
    neighborhood: location.neighborhood,
    postal_code: location.postal_code,
    latitude: location.latitude,
    longitude: location.longitude
  }));

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">Erreur lors du chargement : {error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }




  

  return (
    <section className="py-16 ">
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
            <div className="lg:col-span-2  mt-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {offices.map((office, index) => (
                  <div key={index} className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {office.city}, {office.country}
                    </h3>
                    <div className="space-y-1">
                      <p className="text-muted-foreground">
                        {office.street}
                      </p>
                      <p className="text-muted-foreground">
                        {office.neighborhood}, {office.postal_code}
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