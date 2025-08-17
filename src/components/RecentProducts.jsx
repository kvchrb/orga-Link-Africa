import React from 'react';
import { Smartphone, Tablet, Monitor, Plus } from 'lucide-react';

const terminals = [
  {
    id: 'P5SE',
    name: 'P5SE',
    description: 'TPE Android EMV',
    image: './images/PAX 920pro.webp',
  },
  {
    id: 'P5L',
    name: 'P5L',
    description: 'Mini TPE Android EMV',
    image: './images/PAX 920pro.webp',
  },
  {
    id: 'T2',
    name: 'T2',
    description: 'EMV Tablette Android',
    image: './images/PAX 920pro.webp',
  }
];

export function RecentProducts() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold  text-foreground">
            Terminaux récents
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {terminals.map((terminal) => {

            return (
              <div key={terminal.id} className="group card-with-corners hover:bg-neutral-50 bg-card shadow-md rounded-md p-8 hover:shadow-xl transition-all duration-200 hover:-translate-y-4">
                <div className="flex justify-between items-start mb-6">

                </div>

                <div className="flex justify-center mb-8">
                  <div className="relative w-50 h-48 flex items-center justify-center">

                    <div className="">
                      <img src={terminal.image.replace('./public', '')} alt="" className="w-full h-full object-contain" />


                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {terminal.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {terminal.description}
                  </p>
                </div>


              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}