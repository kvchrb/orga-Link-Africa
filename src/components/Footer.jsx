import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

import { ArrowTag } from "./ui/arrowTag";
import { HashLink } from 'react-router-hash-link';

export function Footer() {
    return (
        <footer className="  text-background bg-green-50">



            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Logo & Description */}
                    <div className="w-full h-full object-contain p-1" href="#accueil">
                        <div className="flex items-center mb-6">
                            <img src="./images/LOGO_LinkAfrica.png" alt="LinkAfrica" className='scale-140' />
                        </div>
                        {/* <p className="text-background/80 mb-6 leading-relaxed">
                            Solutions de paiement innovantes pour l'Afrique digitale.
                            Transformez votre activité avec nos technologies de pointe.
                        </p> */}
                        <div className="flex space-x-4">
                            <a href="#" className="bg-background/10 p-2 rounded-lg hover:bg-background/20 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="bg-background/10 p-2 rounded-lg hover:bg-background/20 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="bg-background/10 p-2 rounded-lg hover:bg-background/20 transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Solutions (caché en mobile) */}
                    {/* <div className="pl-8 pt-7 hidden md:block">
                        <h4 className="text-base font-semibold mb-6">Solutions</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Paiement par carte</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Paiement mobile</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Émission instantanée</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Services avancés</a></li>
                        </ul>   
                    </div> */}

                    {/* Navigation  */}
                    <div className="pl-8 pt-7 ml-25 w-full md:block">
                        <h4 className="text-base font-semibold mb-6">Navigation</h4>
                        <hr className='text-gray-400' />
                        <ul className="space-y-3 pt-3">
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Acceuil</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Solutions</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Services</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">A propos</a></li>
                        </ul>
                    </div>

                    {/* Contact  */}
                    <div className="pl-8 pt-7 ml-25 w-full md:block">
                        <h4 className="text-base font-semibold mb-6">Contact</h4>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <MapPin className="h-5 w-5 mr-3 text-background/60" />
                                <span className="text-sm text-background/80">Lomé, Togo .</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="h-5 w-5 mr-3 text-background/60" />
                                <span className="text-sm text-background/80">+228 XX XX XX XX XX</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="h-5 w-5 mr-3 text-background/60" />
                                <span className="text-sm text-background/80">contact@linkafrica.com</span>
                            </div>
                            <div className="flex items-center">
                                <ArrowTag className="w-auto backdrop-blur-md text-black hover:bg-green-800 hover:text-white">
                                    <HashLink
                                        to="/#contact"
                                        scroll={el => {
                                            const offsetTop = el.getBoundingClientRect().top + window.pageYOffset;
                                            const duration = 800;
                                            const start = window.pageYOffset;
                                            const startTime = performance.now();

                                            const easeInOutCubic = (t) =>
                                                t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

                                            function animateScroll(currentTime) {
                                                const elapsed = currentTime - startTime;
                                                const progress = Math.min(elapsed / duration, 1);
                                                const ease = easeInOutCubic(progress);
                                                window.scrollTo(0, start + (offsetTop - start) * ease);
                                                if (elapsed < duration) {
                                                    requestAnimationFrame(animateScroll);
                                                }
                                            }

                                            requestAnimationFrame(animateScroll);
                                        }}
                                    >
                                        Contactez nous
                                    </HashLink>
                                </ArrowTag>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Bottom Bar */}
                <hr className='text-gray-400 mt-15' />
                <div className=" mt-6 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-background/60 text-sm">
                            © 2024 Link Africa. Tous droits réservés.
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                                Politique de confidentialité
                            </a>
                            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                                Conditions d'utilisation
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
