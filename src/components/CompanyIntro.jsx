import React from 'react';
import { Users, MapPin, Award, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Users,
    number: '500+',
    title: 'Clients actifs',
    description: "Entreprises qui nous font confiance à travers l'Afrique"
  },
  {
    icon: MapPin,
    number: '15',
    title: 'Pays couverts',
    description: 'Présence dans les principales économies africaines'
  },
  {
    icon: Award,
    number: '100%',
    title: 'Certifié EMV',
    description: 'Conformité aux normes internationales de sécurité'
  },
  {
    icon: TrendingUp,
    number: '99.9%',
    title: 'Uptime',
    description: 'Disponibilité et fiabilité de nos services'
  }
];

export function CompanyIntro() {
  return (
    <section className="py-20 bg-white">
      <div className="grid grid-cols-2  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="  flex-box  grid-cols-1 md:grid-cols-2 lg:grid-cols-4  py-15 ">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="relative group ">
                <div className="    text-center   transition-all duration-300 ">
                  <div className="bg-primary/10 w-10 h-10 rounded-sm bg-amber-100 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary  transition-all duration-300">
                    <Icon className="h-8 w-8 text-orange-600 group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-3xl font-bold text-green-900 mb-2">{stat.number}</h3>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">{stat.title}</h4>
                 
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-end mb-16 ">
          <div className="h-full flex flex-col justify-center items-end text-center lg:text-right px-4 sm:px-6 lg:px-0">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Accélérez votre croissance avec des solutions éprouvées
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-end leading-relaxed">
            Link Africa accompagne les entreprises africaines dans leur transformation digitale
            avec des solutions POS innovantes, sécurisées et parfaitement adaptées aux réalités locales.
          </p>
          </div>

          
        </div>


      </div>
    </section>
  );
}
