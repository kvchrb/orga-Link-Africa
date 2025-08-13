import Lenis from 'lenis';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './css/style.css';
import {
    CreditCard,
    Smartphone,
    Zap,
    Plus,
    CheckCircle,
    ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ScrollVertical() {
    const sectionRef = useRef(null);
    const colLeftRef = useRef(null);
    const colRightRef = useRef(null);

    const solutions = [
        {
            icon: CreditCard,
            title: 'Paiement par carte',
            description:
                'Acceptez toutes les cartes bancaires avec une sécurité de niveau bancaire',
            gradient: 'white',
            features: ['Visa, Mastercard, EMV', 'Chiffrement 3DES/AES', 'Transactions instantanées'],
        },
        {
            icon: Smartphone,
            title: 'Paiement mobile',
            description: 'Intégration native avec tous les portefeuilles mobiles populaires',
            gradient: 'white',
            features: ['Mobile Money', 'QR Code dynamique', 'NFC & Contactless'],
        },
        {
            icon: Zap,
            title: 'Émission instantanée',
            description: 'Créez et émettez des cartes personnalisées en temps réel',
            gradient: 'white',
            features: ['Cartes physiques/virtuelles', 'Design personnalisé', 'Activation immédiate'],
        },
        {
            icon: Plus,
            title: 'Services avancés',
            description: 'Écosystème complet de services financiers intégrés',
            gradient: 'white',
            features: ['Recharge & bills', 'Transferts P2P', 'Analytics avancées'],
        },
    ];

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time) {
            lenis.raf(time);
            ScrollTrigger.update();
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        const section = sectionRef.current;
        const colLeft = colLeftRef.current;
        const colRight = colRightRef.current;
        // Ajuster dynamiquement la hauteur de la section
        const sectionHeight = colRight.offsetHeight ;
        section.style.height = `${sectionHeight}px`;

        if (!section || !colLeft || !colRight) return;

        const rightHeight = colRight.offsetHeight;
        const leftHeight = colLeft.offsetHeight;
        const scrollDistance = Math.max(0, rightHeight - leftHeight); // sécurise la valeur

        const timeline = gsap.timeline({ paused: true });

        timeline.to(colLeft, {
            y: scrollDistance,
            ease: 'none',
            duration: 1,
        });

        ScrollTrigger.create({
            animation: timeline,
            trigger: section,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            scrub: true,
        });
    }, []);

    return (
        <div className="scrv  ">
            <section id="vertical" ref={sectionRef}>
                <div className="container">
                    <div className="vertical__content">
                        <div className="col col_left" ref={colLeftRef}>
                            <h2 className="vertical__heading">
                                <span>About</span>
                                <span>Smooth</span>
                                <span>Scroll</span>
                            </h2>
                        </div>

                        {/* Eléments de la colonne droite */}

                        <div className="col col_right " ref={colRightRef}>
                            {solutions.map((solution, index) => {
                                const Icon = solution.icon;
                                return (
                                    <div key={index} className="vertical_item">
                                        <div>
                                            <div
                                                className={`bg-gradient-to-r ${solution.gradient} w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                                            >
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
                                                <a
                                                    href="#"
                                                    className="inline-flex items-center text-primary hover:text-primary/80 font-semibold group-hover:translate-x-2 transition-transform"
                                                >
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
                </div>
            </section>
        </div>
    );
}