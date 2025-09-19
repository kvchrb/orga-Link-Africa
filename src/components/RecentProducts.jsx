import React, { useEffect, useState } from 'react';
import { Smartphone, Tablet, Monitor, Plus } from 'lucide-react';
import { supabase } from '../pages/supabaseClient';


export function RecentProducts() {

  const [recentTerminals, setRecentTerminals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    async function fetchRecentTerminals() {
      try{
        setLoading(true);
        setError(null);
        let{data, error} = await supabase
        .from('recent_terminals')
        .select('*')
        console.log("Résultat brut de Supabase :", data);
        if(error){
          console.error('Erreur lors du chargement des terminaux récents:', error);
          setError('Erreur lors du chargement des terminaux récents');
        }else{
          setRecentTerminals(data || []);
          
        }
      }catch(error){
        console.error('Erreur inattendue:', error);
        setError('Erreur inattendue lors du chargement des terminaux récents');
      }finally{
        setLoading(false);
      }
    }
    fetchRecentTerminals();
  },[])

  const RecentProducts = recentTerminals.map((RecentProduct, index)=>(
    {
      id: RecentProduct.id,
      title:RecentProduct.name,
      description: RecentProduct.description,
      url:RecentProduct.image_url,
    }
  ))

  

if(error){
  return(
    <div className="w-full bg-neutral-50 pt-7 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-red-500">Erreur lors du chargement : {error}</p>
        </div>
      </div>
    </div>
  )
}

  if(loading){
    return(
      <div className="w-full bg-neutral-50 pt-7 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
          </div>
        </div>
      </div>
    )
  }


  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold special2 text-foreground">
            Terminaux récents
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {RecentProducts.map((RecentProduct, index) => (
              <div key={index} className="group    bg-card  rounded-md p-8 hover:shadow-sm transition-all duration-200 hover:-translate-y-4">
                <div className="flex justify-between items-start mb-6">

                </div>

                <div className="flex justify-center mb-8">
                  <div className="relative w-50 h-48 flex items-center justify-center">

                    <div className="">
                      <img src={RecentProduct.url} alt={RecentProduct.title} className="w-full h-full object-contain" />


                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-2xl font-bold text-green-900 mb-2 group-hover:text-primary transition-colors">
                    {RecentProduct.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {RecentProduct.description}
                  </p>
                </div>


              </div>
            ))}
        </div>


      </div>
    </section>
  );
}