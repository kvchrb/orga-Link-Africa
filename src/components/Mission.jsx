import React from 'react';
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, Globe, CreditCard } from 'lucide-react';

export function Mission() {
 

  return (
    <section className="bg-[url(/images/bg5.png)] bg-no-repeat bg-cover bg-center h-screen flex items-center justify-center  "> 
      <div className="container    ">
        {/* Header Section */}
        <div className="  flex justify-center  items-center  ">
          <div className="flex  justify-center   items-center  ">
            
            <p className=" text-green-100  text-5xl md:text-6x lg:text-[89px] special1   text-center font-bold  ">
              Nous transformons et modernisons
              les paiements
              en  Afrique
            </p>
            {/* <p className="text-[25px] text-gray-900 text-center font-semibold leading-relaxed">
              Depuis notre lancement, nous avons révolutionné la façon dont les entreprises
              africaines acceptent les paiements. Notre mission est de créer un écosystème
              financier inclusif et accessible à tous.
            </p> */}
          </div>

          {/* Images Grid */}
         
        </div>
      </div>
    </section>
  );
};

export default Mission;