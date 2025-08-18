import { Ripple } from "./magicui/ripple";
import { CreditCard, Smartphone, Monitor, ArrowRight, Settings, Users, HeadphonesIcon, Wrench } from 'lucide-react';
import { Button } from './ui/button';
import { NavLink } from 'react-router-dom';
import { ArrowTag } from './ui/arrowTag';

export function ServicesIntro() {
    return (
        <>
            <section className="py-24 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/50 relative overflow-hidden">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        <div className="space-y-8">
                            <h2 className="text-4xl lg:text-5xl special1 font-bold text-green-900 leading-tight">
                                Des services techniques sur-mesure pour propulser vos opérations de paiement
                            </h2>

                            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                                La construction d'un écosystème complet autour de vos besoins en paiement et bien au-delà de la simple fourniture de terminaux.
                                De l’installation à la certification, en passant par la formation et le support, tout est pensé pour accélérer votre croissance et garantir un service irréprochable.
                            </p>

                            <ArrowTag
                                className="w-auto   backdrop-blur-md text-black hover:bg-green-800 hover:text-white"

                            >
                                <NavLink
                                    to='/Services'
                                    size="lg"
                                    className="inline-flex font-semibold items-center"
                                    onClick={e => {
                                        if (window.location.pathname != '/Services') {
                                            window.scrollTo(0, 0);
                                        }
                                    }}
                                >
                                    <p className="flex items-center text-2xl   p-3">
                                        Plus d'informations sur les services
                                    </p>
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </NavLink>
                            </ArrowTag>


                        </div>




                        <div className="relative h-96 lg:h-[500px]">

                            <div className="relative flex h-[500px] w-full flex-col items-center justify-center text-green-900 overflow-hidden rounded-lg">
                                <div className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-white">
                                    <div className=" w-70 h-70 bg-gradient-to-br  flex items-center justify-center   z-5">
                                        <img src="./images/LOGO_LinkAfrica_2.png" alt="" />

                                    </div>
                                </div>
                                <Ripple />
                            </div>




                            {/* Installation & Configuration */}
                            <div
                                className="absolute transition-all  with-left-bar  duration-200 hover:-translate-y-3 top-8 left-8 w-60 h-40 bg-white  shadow-md   p-6  opacity-95"
                                style={{ animationDelay: '0.5s' }}
                            >
                                <div className="flex items-center mb-3">
                                    <div className="w-10 h-10 bg-transparent rounded-lg flex items-center justify-center">
                                        <Settings className="h-5 w-5  text-orange-400" />
                                    </div>
                                    <span className="ml-3 font-bold text-gray-800">Installation & Configuration</span>
                                </div>
                                <p className="text-sm  text-muted-foreground leading-relaxed">
                                    Mise en place complète et adaptée de votre solution de paiement.
                                </p>
                            </div>

                            {/* Formation & Support */}
                            <div
                                className="absolute transition-all with-left-bar duration-200 hover:-translate-y-3 bottom-8 left-8 w-60 bg-white  shadow-md  p-5  opacity-95"
                                style={{ animationDelay: '1.5s' }}
                            >
                                <div className="flex items-center mb-3">
                                    <div className="w-9 h-9 bg-transparent rounded-lg flex items-center justify-center">
                                        <Users className="h-5 w-5 text-orange-400" />
                                    </div>
                                    <span className="ml-3 font-bold text-gray-800">Formation & Support</span>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Accompagnement complet pour une utilisation efficace.
                                </p>
                            </div>

                            {/* Assistance Technique */}
                            <div
                                className="absolute transition-all with-left-bar duration-200 hover:-translate-y-3 top-8 right-8 w-60 h-40 bg-white  shadow-md  p-5  opacity-95"
                                style={{ animationDelay: '2.5s' }}
                            >
                                <div className="flex items-center mb-3">
                                    <div className="w-9 h-9bg-transparent rounded-lg flex items-center justify-center">
                                        <HeadphonesIcon className="h-5 w-5 text-orange-400" />
                                    </div>
                                    <span className="ml-3 font-bold text-gray-800">Assistance Technique</span>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Support réactif pour une résolution technique efficace.
                                </p>
                            </div>

                            {/* Consulting & Stratégie */}
                            <div
                                className="absolute transition-all with-left-bar duration-200 hover:-translate-y-3 bottom-8 right-8 w-64 bg-white  shadow-md  p-5  opacity-95"
                                style={{ animationDelay: '3s' }}
                            >
                                <div className="flex items-center mb-3">
                                    <div className="w-9 h-9 bg-transparent rounded-lg flex items-center justify-center">
                                        <Wrench className="h-5 w-5 text-orange-400" />
                                    </div>
                                    <span className="ml-3 font-bold text-gray-800">Consulting & Stratégie</span>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Accompagnement ciblé pour optimiser votre écosystème de paiement.
                                </p>
                            </div>
                        </div>










                    </div>



                </div>


            </section>







        </>
    );
}