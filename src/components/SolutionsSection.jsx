import React from 'react';
import { CreditCard, Smartphone, Zap, Plus, CheckCircle, ArrowRight } from 'lucide-react';

const solutions = [
  {
    icon: CreditCard,
    title: 'Paiement par carte',
    description: 'Acceptez toutes les cartes bancaires avec une sécurité de niveau bancaire',
    gradient: 'white',
    features: ['Visa, Mastercard, EMV', 'Chiffrement 3DES/AES', 'Transactions instantanées']
  },
  {
    icon: Smartphone,
    title: 'Paiement mobile',
    description: 'Intégration native avec tous les portefeuilles mobiles populaires',
    gradient: 'white',
    features: ['Mobile Money', 'QR Code dynamique', 'NFC & Contactless']
  },
  {
    icon: Zap,
    title: 'Émission instantanée',
    description: 'Créez et émettez des cartes personnalisées en temps réel',
    gradient: 'white',
    features: ['Cartes physiques/virtuelles', 'Design personnalisé', 'Activation immédiate']
  },
  {
    icon: Plus,
    title: 'Services avancés',
    description: 'Écosystème complet de services financiers intégrés',
    gradient: 'white',
    features: ['Recharge & bills', 'Transferts P2P', 'Analytics avancées']
  }
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            Nos Solutions POS
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Une plateforme,
            <span className="block text-primary">tous vos besoins</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Quatre solutions intégrées pour transformer votre activité et offrir une expérience de paiement exceptionnelle à vos clients
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div key={index} className="group relative bg-card  shadow-md rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="flex items-start space-x-6">
                  <div className={`bg-gradient-to-r ${solution.gradient} w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-black" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                      {solution.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {solution.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-foreground">
                          <div className="bg-green-100 rounded-full p-1 mr-3">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#" className="inline-flex items-center text-primary hover:text-primary/80 font-semibold group-hover:translate-x-2 transition-transform">
                      En savoir plus
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
