import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "./magicui/scroll-based-velocity";

export function Footer() {
    return (
        <footer className="  text-background">
            


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Logo & Description */}
                    <div className="w-full h-full object-contain p-1" href="#accueil">
                        <div className="flex items-center mb-6">
                            <img src="./images/LOGO_LinkAfrica_2.png" alt="LOGO" />
                        </div>
                        <p className="text-background/80 mb-6 leading-relaxed">
                            Solutions de paiement innovantes pour l'Afrique digitale.
                            Transformez votre activité avec nos technologies de pointe.
                        </p>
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
                    <div className="pl-8 pt-7 hidden md:block">
                        <h4 className="text-base font-semibold mb-6">Solutions</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Paiement par carte</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Paiement mobile</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Émission instantanée</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Services avancés</a></li>
                        </ul>
                    </div>

                    {/* Services (caché en mobile) */}
                    <div className="pl-8 pt-7 hidden md:block">
                        <h4 className="text-base font-semibold mb-6">Services</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Hardware & Terminaux</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Intégrations API</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Certifications EMV</a></li>
                            <li><a href="#" className="text-sm text-background/80 hover:text-background transition-colors">Support 24/7</a></li>
                        </ul>
                    </div>

                    {/* Contact (caché en mobile) */}
                    <div className="pl-8 pt-7 hidden md:block">
                        <h4 className="text-base font-semibold mb-6">Contact</h4>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <MapPin className="h-5 w-5 mr-3 text-background/60" />
                                <span className="text-sm text-background/80">Lomé, Togo .</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="h-5 w-5 mr-3 text-background/60" />
                                <span className="text-sm text-background/80">+225 XX XX XX XX XX</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="h-5 w-5 mr-3 text-background/60" />
                                <span className="text-sm text-background/80">contact@linkafrica.com</span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Bottom Bar */}

                <div className="border-t border-background/20 mt-12 pt-8">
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
