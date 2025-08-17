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
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            Votre partenaire technologique
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Accélérez votre croissance avec
            <span className="block text-primary">des solutions éprouvées</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Link Africa accompagne les entreprises africaines dans leur transformation digitale
            avec des solutions POS innovantes, sécurisées et parfaitement adaptées aux réalités locales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="relative group ">
                <div className="bg-card card-with-corners rounded-md p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-8 w-8 text-orange-600 group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-3xl font-bold text-green-900 mb-2">{stat.number}</h3>
                  <h4 className="text-lg font-semibold text-foreground mb-3">{stat.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{stat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
