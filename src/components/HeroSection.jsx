import React from 'react';
import { ArrowRight, Play, CheckCircle,Check, CreditCard, Zap, Shield, ChevronRightIcon } from 'lucide-react';
import { Button } from './ui/button';
import { NavLink } from 'react-router-dom';
import { ArrowTag } from './ui/arrowTag';

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen bg-gradient-to-br from-blue-50 via-orange-50 to-blue-50 mb-0 lg:pb-0   text-primary-foreground overflow-hidden flex items-start  " style={{ marginTop: 0, paddingTop: 0, }}>
      {/* Background Pattern */}

      <div className="relative max-w-7xl pt-12 mb-0 mx-auto px-4 sm:px-6  lg:px-8 pb-0 md:pb-8  " style={{ marginTop: 0, paddingTop: 0 }}>
        <div className="lg:grid mr-0 lg:grid-cols-2 lg:gap-16   items-center">
          <div className=" lg:mb-0 mt-10  pt-12 animate-fade-up">

            <h1 className="text-4xl text-black lg:text-6xl font-bold mb-6 leading-tight">
              Transformez vos
              <span className="block  text-black ">
                paiements
              </span>
              en Afrique
            </h1>
            <p className="text-xl text-gray-700 lg:text-2xl mb-8  leading-relaxed">
              Des solutions de paiement intelligentes, sécurisées et adaptées aux marchés africains.
              Acceptez tous types de paiements avec une seule plateforme.
            </p>
            <div className="flex  flex-col sm:flex-row gap-4 mb-8">


              <ArrowTag
                className="w-auto   backdrop-blur-md text-black hover:bg-green-800 hover:text-white"
                size="lg"

              >
                <NavLink to='/Solutions' className="flex items-center justify-center ">

                  <p className='text-2xl   '>
                    Découvrir nos solutions
                  </p>
                 <div className=' pt-1 flex items-center  justify-center '>
                   <ChevronRightIcon className="ml-2 text-xs  h-5 w-5" />
                 </div>
                </NavLink>
              </ArrowTag>


            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-primary-foreground/80">
              <div className="flex items-center">
                <Shield className=" text-orange-500 h-4 w-4 mr-2" />
                Certifié EMV
              </div>
              <div className="flex items-center">
                <Check className="  text-orange-500 h-4 w-4 mr-2" />
                500+ entreprises
              </div>
              <div className="flex items-center">
                <Check className="  text-orange-500 h-4 w-4 mr-2" />
                15 pays
              </div>
            </div>
          </div>

          <div className="relative pr-0 flex justify-center items-center" >
            <img src="./images/A920_2.webp" alt="image d'un TPE" />
          </div>


        </div>
      </div>
    </section>
  );
}
