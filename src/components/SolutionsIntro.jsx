import React from 'react';
import { ArrowRight, HandCoins, CreditCard, Wallet, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { NavLink } from 'react-router-dom';
import { ArrowTag } from './ui/arrowTag';

export function SolutionsIntro() {
    return (
        <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center">
                    <h2 className="text-3xl lg:text-5xl font-bold text-green-800 mb-6">
                        Solutions POS
                    </h2>
                    <p className="text-xl text-gray-700 text-muted-foreground max-w-4xl mx-auto leading-relaxed px-25 mb-10">
                        Optimisez vos ventes avec nos terminaux POS intelligents, conçus pour la rapidité et la simplicité. Nos solutions s’adaptent à tous les commerces pour offrir une expérience de paiement fluide et sécurisée.
                    </p>



                    <ArrowTag
                        className="w-auto   backdrop-blur-md text-black hover:bg-green-800 hover:text-white"

                    >
                        <NavLink to='/Solutions' className="inline-flex items-center" onClick={e => {
                            if (window.location.pathname != '/Solutions') {
                                window.scrollTo(0, 0);
                            }
                        }}>
                            <p className="flex items-center text-2xl   p-3">
                                Pour en savoir plus


                                <ArrowRight className="ml-2 h-5 w-5" />
                            </p>

                        </NavLink>
                    </ArrowTag>
                </div>
            </div>

            {/* Floating Elements Background */}

            <div className="absolute inset-0 overflow-hidden">
                {/* Large floating cards */}


                <div className="absolute top-10 left-10 w-48 h-32 bg-white  shadow-md   animate-float opacity-90">
                    <div className="p-6 h-full flex flex-col card-with-corners justify-center">
                        <div className="flex items-center mb-3">
                            <div className="w-10 h-10 bg-transparent rounded-lg flex items-center justify-center">
                                <CreditCard className="h-5 w-5 text-orange-400" />
                            </div>
                            <span className="ml-3 font-semibold  text-gray-800">Card Payement</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Paiement par carte</p>
                    </div>
                </div>

                <div className="absolute top-10 right-10 w-48 h-32  bg-white  shadow-md  animate-float opacity-90" style={{ animationDelay: '1s' }}>
                    <div className="p-4 h-full flex flex-col card-with-corners justify-center">
                        <div className="flex items-center mb-2">
                            <div className="w-8 h-8 bg-transparent rounded-lg flex items-center justify-center">
                                <Wallet className="h-4 w-4 text-orange-400" />
                            </div>
                            <span className="ml-2 font-semibold text-gray-800 text-sm">Wallet Payement</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Paiement en cash</p>
                    </div>
                </div>

                <div className="absolute bottom-10 left-10 w-48 h-32  bg-white  shadow-md   animate-float opacity-90" style={{ animationDelay: '2s' }}>
                    <div className="p-5 h-full flex flex-col card-with-corners justify-center">
                        <div className="flex items-center mb-2">
                            <div className="w-9 h-9 bg-transparent rounded-lg flex items-center justify-center">
                                <Shield className="h-5 w-5 text-orange-400" />
                            </div>
                            <span className="ml-3 font-semibold text-gray-800">Instance Issuance</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Protection avancée</p>
                    </div>
                </div>

                <div className="absolute bottom-10 right-10 w-48 h-32  bg-white  shadow-md   animate-float opacity-90" style={{ animationDelay: '3s' }}>
                    <div className="p-4 h-full flex flex-col card-with-corners justify-center">
                        <div className="flex items-center mb-2">
                            <div className="w-8 h-8 bg-transparent rounded-lg flex items-center justify-center">
                                <HandCoins className="h-4 w-4 text-orange-400" />
                            </div>
                            <span className="ml-2 font-semibold text-gray-800 text-sm">Value Added Service</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Connectivité IoT</p>
                    </div>
                </div>

                {/* Small floating elements */}


                {/* Very small dots */}

            </div>
        </section>
    );
}
