import React from 'react';
import { ArrowRight, Play, CheckCircle, Check, CreditCard, Zap, Shield, ChevronRightIcon } from 'lucide-react';
import { Button } from './ui/button';
import { NavLink } from 'react-router-dom';
import { ArrowTag } from './ui/arrowTag';
import ScrollAnimation from './ScrollAnimation';

export function HeroSection() {
  return (
    <ScrollAnimation direction="down" delay={0.2}>
      <section id="accueil" className="relative min-h-screen bg-gradient-to-br from-blue-50 via-orange-50 to-blue-50 mb-0    text-primary-foreground overflow-hidden flex items-start  " style={{ marginTop: 0, paddingTop: 0, }}>
        {/* Background Pattern */}

        <div className="relative max-w-7xl  mb-0 mx-auto px-4 sm:px-6  lg:px-8 pb-0   " style={{ marginTop: 0, paddingTop: 0 }}>
          <div className="lg:grid mr-0 lg:grid-cols-2 lg:gap-16   items-center">
            <div className=" lg:mb-0 mt-10  pt-12 animate-fade-up">

              <h1 className="text-4xl text-gray-900  font-bold mb-6 leading-tight">
                <span className='text-green-800'>Link Africa</span> – L’Afrique paie, l’Afrique avance
              </h1>
              <p className=" text-gray-700 lg:text-[16px] mb-8  leading-relaxed">
                Chez
                <span className="font-bold" > Link Africa Consultants</span>, nous transformons l’expérience de paiement grâce à des solutions innovantes,
                sécurisées et adaptées aux réalités du marché africain.
                De la fourniture de terminaux de paiement à l’assistance technique, en passant par le développement de solutions
                certifiées, nous accompagnons banques, fintechs, commerçants et entreprises dans la digitalisation de leurs
                transactions.
                <br />
                Simplifiez, sécurisez et développez vos activités avec nos solutions de e-paiement.
              </p>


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
    </ScrollAnimation>

  );
}
