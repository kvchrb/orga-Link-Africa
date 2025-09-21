import { Ripple } from "./magicui/ripple";
import { ArrowRight, Settings, Users, HeadphonesIcon, Wrench } from "lucide-react";
import { NavLink } from "react-router-dom";
import { ArrowTag } from "./ui/arrowTag";

// Définition de la liste des services
const services = [
    {
        title: "TPE performants & certifiés",
        description: "Équipez vos points de vente avec des terminaux robustes, sécurisés et adaptés aux réalités africaines.",
        icon: Settings,
        position: "top-8 left-8 w-full h-40",
        delay: "0.5s",
    },
    {
        title: "Solutions de paiement sur mesure",
        description: "Des applications et plateformes pensées pour vos besoins spécifiques ; de la petite fintech au grand groupe bancaire.",
        icon: Users,
        position: "bottom-8 left-8 w-full",
        delay: "1.5s",
    },
    // {
    //     title: "Certification internationale garantie",
    //     description: "Nous vous accompagnons pour obtenir les agréments EMV (Visa, MasterCard, UnionPay, etc.), indispensables pour rester compétitif.",
    //     icon: HeadphonesIcon,
    //     position: "top-8 right-8 w-full h-40",
    //     delay: "2.5s",
    // },
    // {
    //     title: "Support technique & maintenance proactive",
    //     description: "Assurez la continuité de vos activités grâce à notre expertise de niveau 3.",
    //     icon: Wrench,
    //     position: "bottom-8 right-8 w-64",
    //     delay: "3s",
    // },
];

export function ServicesIntro() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Texte principal */}
                    <div className="space-y-8">
                        <h2 className="text-4xl lg:text-5xl special1 font-bold text-green-900 leading-tight">
                            Des solutions techniques sur-mesure pour propulser vos opérations de paiement
                        </h2>
                        <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                            La construction d'un écosystème complet autour de vos besoins en paiement et bien au-delà de la simple fourniture de terminaux.
                            De l’installation à la certification, en passant par la formation et le support, tout est pensé pour accélérer votre croissance et garantir un service irréprochable.
                        </p>

                        <ArrowTag className="w-auto backdrop-blur-md text-black hover:bg-green-800 hover:text-white">
                            <NavLink
                                to="/Solutions"
                                size="lg"
                                className="inline-flex font-semibold items-center"
                                onClick={(e) => {
                                    if (window.location.pathname !== "/Solutions") {
                                        window.scrollTo(0, 0);
                                    }
                                }}
                            >
                                <p className="flex items-center text-[20px] ">Plus d'informations sur les solutions</p>
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </NavLink>
                        </ArrowTag>
                    </div>

                    {/* Partie droite avec logo et services dynamiques */}
                    <div className="relative h-96 lg:h-[500px]">
                        {/* Logo avec ripple */}
                        <div className="relative flex h-[500px] w-full flex-col items-center justify-center text-green-900  rounded-lg">
                            <div className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-white">
                                <div className="relative z-10 hidden sm:flex items-center justify-center 
                                    w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 
                                      rounded-full ">
                                    <img
                                        src="./images/LOGO_LinkAfrica_2.png"
                                        alt="Logo Link Africa"
                                        className="max-w-[70%] max-h-[70%] pt-5 scale-280 object-contain"
                                    />
                                </div>
                            </div>
                            <Ripple />
                        </div>

                        {/* Cartes dynamiques */}
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className={`absolute transition-all with-left-bar duration-200 hover:-translate-y-3 bg-white shadow-sm rounded-tl-sm rounded-bl-sm rounded-br-sm p-5 opacity-95 ${service.position}`}
                                    style={{ animationDelay: service.delay }}
                                >
                                    <div className="flex items-center mb-3">
                                        <div className="w-9 h-9 bg-transparent rounded-lg flex items-center justify-center">
                                            <Icon className="h-5 w-5 text-green-800" />
                                        </div>
                                        <span className="ml-3 font-bold text-black">{service.title}</span>
                                    </div>
                                    <p className="text-[16px] text-gray-700 leading-relaxed">{service.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
