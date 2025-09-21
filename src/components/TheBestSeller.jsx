'use client';
import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import { ChevronRight } from 'lucide-react';
import { supabase } from '../pages/supabaseClient';
export function TheBestSeller() {
    const[bestSeller, setBestSeller] = useState([])
    const[loading, setLoading] = useState(true)
    const[error, setError] = useState(null)

    useEffect( ()=> {   
      async function fetchBestSeller(){
        try{
          setLoading(true);
          setError(null);
          let {data , error} = await supabase
          .from('best_seller_sections')
          .select('*')
          .order('id', { ascending: true });
          if(error){
            console.error('erreur lors du chargement.', error);
            setError('Erreur lors du chargement');
          }else{
            setBestSeller(data || []);
          }
        }catch(error){
          console.error('Erreur inattendue:', error);
          setError('Erreur inattendue lors du chargement');
        }finally{
          setLoading(false);
        }
      }
      fetchBestSeller();
    },[] )
    const Sections = bestSeller.map((section, index) => (
      {
        title: section.title,
        content: section.content,
        url: section.image_url,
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

    const first = Sections[0];
    const second = Sections[1];
    const third = Sections[2];

  return (
    <ReactLenis root>
      <main>
        <article>
          

          {/* section N1*/}
          <section className="bg-neutral-50  grid place-content-center mt-15  min-h-screen sticky top-0 rounded-tr-2xl rounded-tl-2xl ">
            
            <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
                <div>
                  <div className="max-w-lg md:max-w-none">
                    <h2 className="text-2xl special2 font-semibold text-green-950 sm:text-3xl">
                     {first.title}
                    </h2>

                    <p className="mt-4 ml-5 text-gray-700">
                      {first.content}
                    </p>
                  </div>
                </div>

                <div>
                  <img
                    src={first.url}
                    className="rounded"
                    alt={first.title}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* section N2*/}
          <section className="text-black   min-h-screen w-full bg-neutral-50  grid place-content-center sticky top-0">
           
            <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2   mb-16  md:items-center md:gap-8">

                <div className="max-w-2xl mx-auto   p-6">
                  <div>
                    <img
                      src={second.url}
                      className="rounded"
                      alt={second.title}
                    />
                  </div>
                  
                </div>

                <div className=' h-fullflex justify-center items-center '>
                  <div className="max-w-3xl mx-auto px-8  pt-10 pb-8">
                    <p className="text-[40px]  h-auto font-bold text-green-900 mb-6">
                      {second.title}
                    </p>

                    
                    <p className="mt-4 ml-5 text-gray-700">
                      {second.content}
                    </p>
                  </div>
                </div>


              </div>
            </div>
          </section>


          {/*section N3*/}
          <section className="text-black  h-auto  w-full bg-neutral-50  grid place-content-center min-h-screen sticky top-0">
           

            {/*Contenu qu'on peut modifier pour la troisieme section */}
            <div className="mx-auto  max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
                {/* Texte en haut, centré horizontalement mais aligné à gauche */}
                <div className="max-w-3xl mx-auto text-center md:text-left">
                  <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-4">
                   {third.title}
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {third.content}
                  </p>
                </div>

                {/* Image en dessous */}
                <div className="max-w-2xl mx-auto">
                  <img
                    src={third.url}
                    alt={third.title}
                    className="rounded-lg shadow-md w-full h-auto"
                  />
                </div>
              </div>
            </div>




          </section>
        </article>
      </main >
    </ReactLenis >
  );
}
