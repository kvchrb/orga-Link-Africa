import React from 'react';
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, Globe, CreditCard } from 'lucide-react';

export function  Mission ()  {
  const stats = [
    {
      value: "2M+",
      label: "Transactions mensuelles",
      description: "Volume de transactions traitées",
      color: "text-green-800"
    },
    {
      value: "€850M",
      label: "Valeur transactionnelle",
      description: "Montant total traité annuellement",
      color: "text-green-800"
    },
    {
      value: "15",
      label: "Pays africains",
      description: "Couverture géographique",
      color: "text-green-800"
    }
  ];

  const images = [
    {
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop",
      alt: "Paiement mobile en Afrique"
    },
    {
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=250&fit=crop",
      alt: "Terminal de paiement"
    },
    {
      src: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=300&h=180&fit=crop",
      alt: "Commerce africain"
    },
    {
      src: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=300&h=220&fit=crop",
      alt: "Fintech africaine"
    }
  ];

  return (
    <section className="py-3">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16  ">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Notre Impact</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Nous transformons
              <br />
              <span className="text-green-800 ">
                les paiements
              </span>
              <br />
              en Afrique
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Depuis notre lancement, nous avons révolutionné la façon dont les entreprises 
              africaines acceptent les paiements. Notre mission est de créer un écosystème 
              financier inclusif et accessible à tous.
            </p>
          </div>

          {/* Images Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {images.map((image, index) => (
                <div 
                  key={index}
                  className={`relative overflow-hidden rounded-2xl ${
                    index === 0 ? 'row-span-2' : 
                    index === 1 ? 'col-span-1' : 
                    index === 2 ? 'col-span-1' : 'col-span-1'
                  }`}
                  style={{
                    transform: `rotate(${index % 2 === 0 ? '2deg' : '-2deg'})`,
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-4">Notre mission</h3>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Accompagner les entreprises africaines dans leur transformation digitale en proposant 
            des solutions de paiement innovantes, sécurisées et adaptées aux spécificités locales. 
            Nous croyons en un avenir où chaque transaction contribue à la croissance économique du continent.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-0"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                background: 'linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--card)/0.8) 100%)'
              }}
            >
              <CardContent className="p-8 text-center">
                <div className={`text-5xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-foreground mb-2">
                  {stat.label}
                </div>
                <p className="text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
              
              {/* Decorative gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 bg-success/10 text-success px-6 py-3 rounded-full mb-4">
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">Croissance continue depuis 2020</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;