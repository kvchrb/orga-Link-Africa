import React from 'react';

const Presentation = () => {
  return (
    <div className=" min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo Section */}
      <div className="text-center mb-5">
        <img
          src="./images/LOGO_LinkAfrica.png"
          alt="Logo Link Africa Consultants"
          className="mx-auto mb-4 scale-200"
          style={{ maxWidth: '220px', height: 'auto' }}
        />
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
        <p className="text-gray-700 text-[15px] leading-relaxed">
          Chez Link Africa Consultants, nous croyons que chaque transaction est plus qu’un simple échange : c’est un lien de
          confiance entre les individus, les entreprises et les marchés. Notre mission est de fournir des solutions de paiement
          fiables et innovantes, capables de s’adapter aux environnements en pleine croissance.
        </p>

        <p className="text-gray-700 text-[15px] leading-relaxed">
          Nous accompagnons banques, fintechs, commerçants et institutions dans la modernisation de leurs systèmes de
          paiement, en intégrant des technologies de pointe : TPE de dernière génération, paiements mobiles, solutions
          omnicanales et certifications internationales. Notre expertise combine une solide expérience locale et une vision globale
          des enjeux du secteur.
        </p>

        <p className="text-gray-700 text-[15px] leading-relaxed">
        Parce que le paiement est au cœur de l’économie digitale, nous nous engageons à être bien plus qu’un fournisseur : un 
        partenaire stratégique, dédié à sécuriser, simplifier et accélérer la croissance de nos clients partout où ils opèrent.
        </p>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
        <div className="text-center">
          <div className="text-4xl font-bold text-green-800 mb-2">20+</div>
          <div className="text-gray-500 text-sm">Branches</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-green-800 mb-2">30+</div>
          <div className="text-gray-500 text-sm">Scénarios</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-green-800 mb-2">15+</div>
          <div className="text-gray-500 text-sm">Pays Servis</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-green-800 mb-2">15  +</div>
          <div className="text-gray-500 text-sm">Partenaires</div>
        </div>
      </div>
    </div>
  );
};

export default Presentation;
