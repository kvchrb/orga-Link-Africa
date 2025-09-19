// src/components/HeroShowcase.jsx
import React from "react";

// Ancienne liste d’images (commentée)
// const images = [
//   "/images/A920MAX.png",
//   "/images/A920MAX.png",
//   "/images/A920MAX.png",
//   "/images/A920MAX.png",
// ];

// Nouvelle liste : Services
const services = [
  {
    title: "Consulting & Stratégie",
    description: "Bénéficiez d’un accompagnement d’experts pour analyser, optimiser et moderniser vos systèmes de paiement. Grâce à une approche alliant performance, sécurité et innovation, nous vous aidons à rationaliser vos processus financiers, à réduire vos coûts opérationnels et à offrir à vos clients une expérience de transaction fluide et fiable.",

    icon: (<svg width="80" height="80" viewBox="0 0 129 96" fill="none" xmlns="http://www.w3.org/2000/svg" strokeWidth="2px" strokeLinecap="round" strokeLinejoin="round"><path d="M126.091 37.9204V57.9204L64.6406 93.4004V73.4004L89.5706 59.0104L101.091 52.3604L116.131 43.6704L126.091 37.9204Z" stroke="#00C159" strokeLinejoin="round"/><path d="M116.941 32.6402L110.631 29.0002C114.831 26.5702 116.941 23.6302 116.941 20.1602V20.1102C116.921 16.6302 114.781 13.6602 110.531 11.2002C106.281 8.75022 101.141 7.52022 95.1006 7.51022C89.0706 7.50022 83.9407 8.71022 79.7107 11.1502L64.2605 2.22021L2.81055 37.7002L20.1306 47.7002L64.6406 73.4002L89.5706 59.0102L101.091 52.3602L116.131 43.6702L126.091 37.9202L116.941 32.6402ZM72.0305 24.5102L70.1306 25.6102L68.2405 26.7002L62.3706 23.3102L60.5105 22.2302L72.0305 15.5802L79.7605 20.0402L72.0305 24.5102ZM100.771 34.6902L95.2207 37.8902L93.3105 39.0002L91.4307 40.0802L83.7007 35.6202L95.2207 28.9702L102.951 33.4302L100.771 34.6902ZM102.901 24.5302L87.4407 15.6102C89.5607 14.3902 92.1206 13.7802 95.1406 13.7902C98.1606 13.7902 100.731 14.4102 102.851 15.6402C104.981 16.8702 106.051 18.3502 106.051 20.0902C106.061 21.8302 105.011 23.3202 102.901 24.5302Z" stroke="#00C159" strokeLinejoin="round"/><path d="M106.05 20.0902C106.06 21.8302 105.01 23.3202 102.9 24.5302L87.4404 15.6102C89.5604 14.3902 92.1204 13.7802 95.1404 13.7902C98.1604 13.7902 100.73 14.4102 102.85 15.6402C104.98 16.8702 106.05 18.3502 106.05 20.0902Z" stroke="#00C159" strokeLinejoin="round"/><path d="M102.951 33.4302L100.771 34.6902L95.2207 37.8902V28.9702L102.951 33.4302Z" stroke="#00C159" strokeLinejoin="round"/><path d="M95.2212 28.9702V37.8902L93.311 39.0002L91.4312 40.0802L83.7012 35.6202L95.2212 28.9702Z" stroke="#00C159" strokeLinejoin="round"/><path d="M79.7603 20.0401L72.0303 24.5101V15.5801L79.7603 20.0401Z" stroke="#00C159" strokeLinejoin="round"/><path d="M72.0308 15.5801V24.5101L70.1309 25.6101L68.2407 26.7001L62.3708 23.3101L60.5107 22.2301L72.0308 15.5801Z" stroke="#00C159" strokeLinejoin="round"/><path d="M64.6406 73.4002V93.4002L2.81055 57.7002V37.7002L20.1306 47.7002L64.6406 73.4002Z" stroke="#00C159" strokeLinejoin="round"/><path d="M116.941 20.1602V32.6402L110.631 29.0002C114.831 26.5702 116.941 23.6302 116.941 20.1602Z" stroke="#00C159" strokeLinejoin="round"/></svg>),
  },
  {
    title: "Installation & Configuration",
    description: "Une mise en place complète, soigneusement conçue et entièrement adaptée à votre solution de paiement. De l’intégration technique à la configuration personnalisée, nous veillons à ce que chaque détail réponde à vos besoins spécifiques, afin de garantir un déploiement fluide, sécurisé et parfaitement aligné avec vos objectifs opérationnels.",

    icon:(<svg width="80" height="80" viewBox="0 0 123 93" fill="none" xmlns="http://www.w3.org/2000/svg" strokeWidth="2px" strokeLinecap="round" strokeLinejoin="round"><path d="M112.33 35.1068L103.15 32.9268C102.95 32.1868 102.7 31.4668 102.39 30.7468C102.08 30.0268 101.66 29.3268 101.12 28.6268L112.33 20.2968L90.16 7.49682L75.74 13.9668C74.59 13.6968 73.39 13.4668 72.12 13.2668C70.84 13.0768 69.56 12.9168 68.3 12.7968L61.31 2.98682L31.21 7.57682L33.78 18.0668C33.24 18.3068 32.76 18.5368 32.32 18.7868L31.21 19.4268L29.62 20.3468C29.18 20.6068 28.77 20.8768 28.37 21.1868L10.18 19.7068L2.23999 37.0868L9.91 38.9068L14.87 40.0868L19.23 41.1268C19.44 41.8568 19.7 42.5768 20.01 43.2968C20.3 44.0068 20.73 44.7168 21.27 45.4168L10.07 53.7468L32.24 66.5368L43.09 61.6768L43.96 61.2868L46.66 60.0768C47.8 60.3468 49.01 60.5868 50.28 60.7768C51.55 60.9768 52.82 61.1268 54.1 61.2468L58.22 67.0868L59.24 68.5368L60.97 70.9968L91.08 66.4168L88.51 55.9168C89.12 55.7268 89.64 55.5068 90.07 55.2468L92.78 53.6868C93.2 53.4368 93.62 53.1568 94.02 52.8468L107.44 53.9468L112.21 54.3368L112.48 53.7568L120.15 36.9568L112.33 35.1068ZM75.5 45.2868C74.73 45.7268 73.93 46.1268 73.09 46.4868C72.5 46.7368 71.89 46.9668 71.26 47.1668C68.34 48.1468 65.07 48.6268 61.46 48.6168C57.81 48.6068 54.52 48.1068 51.57 47.0968C50.94 46.8968 50.32 46.6568 49.72 46.3968C48.91 46.0568 48.13 45.6668 47.38 45.2268C43.42 42.9368 41.45 40.2168 41.46 37.0768C41.48 33.9168 43.42 31.2268 47.29 28.9968C51.17 26.7668 55.83 25.6368 61.28 25.6268C61.95 25.6268 62.59 25.6468 63.23 25.6868C63.58 25.6968 63.92 25.7168 64.26 25.7468C68.48 26.0868 72.2 27.1868 75.42 29.0468C76.66 29.7568 77.69 30.5168 78.54 31.3268C78.87 31.6468 79.18 31.9768 79.45 32.3068C80.66 33.7868 81.27 35.4068 81.28 37.1768C81.3 40.3468 79.37 43.0468 75.5 45.2868Z" stroke="#00C159" strokeLinejoin="round"/><path d="M81.28 37.1768C81.3 40.3468 79.37 43.0468 75.5 45.2868C74.73 45.7268 73.93 46.1268 73.09 46.4868C72.5 46.7368 71.89 46.9668 71.26 47.1668C69.11 46.4168 66.77 45.9468 64.26 45.7468C63.29 45.6668 62.31 45.6268 61.28 45.6268C57.7 45.6368 54.46 46.1268 51.57 47.0968C50.94 46.8968 50.32 46.6568 49.72 46.3968C48.91 46.0568 48.13 45.6668 47.38 45.2268C43.42 42.9368 41.45 40.2168 41.46 37.0768C41.48 33.9168 43.42 31.2268 47.29 28.9968C51.17 26.7668 55.83 25.6368 61.28 25.6268C61.95 25.6268 62.59 25.6468 63.23 25.6868C63.58 25.6968 63.92 25.7168 64.26 25.7468C68.48 26.0868 72.2 27.1868 75.42 29.0468C76.66 29.7568 77.69 30.5168 78.54 31.3268C78.87 31.6468 79.18 31.9768 79.45 32.3068C80.66 33.7868 81.27 35.4068 81.28 37.1768Z" stroke="#00C159" strokeLinejoin="round"/><path d="M94.02 52.8468V72.8468C93.62 73.1568 93.2 73.4368 92.78 73.6868L91.08 74.6668V66.4168L88.51 55.9168C89.12 55.7268 89.64 55.5068 90.07 55.2468L92.78 53.6868C93.2 53.4368 93.62 53.1568 94.02 52.8468Z" stroke="#00C159" strokeLinejoin="round"/><path d="M112.21 54.3368V74.3368L94.02 72.8468V52.8468L107.44 53.9468L112.21 54.3368Z" stroke="#00C159" strokeLinejoin="round"/><path d="M91.08 66.4168V86.4168L60.97 90.9968V70.9968L91.08 66.4168Z" stroke="#00C159" strokeLinejoin="round"/><path d="M60.9701 70.9968V90.9968L58.2201 87.0868L54.1001 81.2468V61.2468L58.2201 67.0868L59.2401 68.5368L60.9701 70.9968Z" stroke="#00C159" strokeLinejoin="round"/><path d="M46.66 60.0768V80.0768L43.96 81.2868L32.24 86.5368V66.5368L43.09 61.6768L43.96 61.2868L46.66 60.0768Z" stroke="#00C159" strokeLinejoin="round"/><path d="M32.2401 66.5368V86.5368L10.0701 73.7468V53.7468L32.2401 66.5368Z" stroke="#00C159" strokeLinejoin="round"/><path d="M112.33 20.2968V35.1068L103.15 32.9268C102.95 32.1868 102.7 31.4668 102.39 30.7468C102.08 30.0268 101.66 29.3268 101.12 28.6268L112.33 20.2968Z" stroke="#00C159" strokeLinejoin="round"/><path d="M120.15 36.9568V56.9568L112.48 73.7568L112.21 74.3368V54.3368L112.48 53.7568L120.15 36.9568Z" stroke="#00C159" strokeLinejoin="round"/><path d="M54.0999 61.2468V81.2468C52.8199 81.1268 51.5499 80.9768 50.2799 80.7768C49.0099 80.5868 47.7999 80.3468 46.6599 80.0768V60.0768C47.7999 60.3468 49.0099 60.5868 50.2799 60.7768C51.5499 60.9768 52.8199 61.1268 54.0999 61.2468Z" stroke="#00C159" strokeLinejoin="round"/><path d="M21.27 45.4168L10.07 53.7468V58.9468L9.91 58.9068L2.23999 57.0868V37.0868L9.91 38.9068L14.87 40.0868L19.23 41.1268C19.44 41.8568 19.7 42.5768 20.01 43.2968C20.3 44.0068 20.73 44.7168 21.27 45.4168Z" stroke="#00C159" strokeLinejoin="round"/><path d="M33.78 18.0668C33.24 18.3068 32.76 18.5368 32.32 18.7868L31.21 19.4268V7.57681L33.78 18.0668Z" stroke="#00C159" strokeLinejoin="round"/></svg>),
  },
  {
    title: "Formation & Support",
    description: "Une formation complète, conçue pour vous garantir une maîtrise optimale de nos solutions. À travers des modules pratiques et adaptés à vos besoins, nous vous accompagnons pas à pas afin de développer les compétences nécessaires pour exploiter pleinement les fonctionnalités disponibles, optimiser vos performances et assurer une utilisation à la fois fluide, efficace et durable.",
    icon: ( <svg
    width="80"
    height="80"
    viewBox="0 0 120 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="#00C159"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    
  >
    {/* Partie supérieure du cap (vue en 3D) */}
    <path d="M10 40L60 15L110 40L60 65L10 40Z" />
    <path d="M60 65V85" />
    
    {/* Base du chapeau en perspective */}
    <path d="M20 50V70C20 78 40 90 60 90C80 90 100 78 100 70V50" />

    {/* Corde (tassel) */}
    <path d="M110 40V60" />
    <circle cx="110" cy="65" r="4" fill="#00C159" stroke="none" />
  </svg>
),
  },
  {
    title: "Assistance Technique",
    description: "Un support réactif et disponible, dédié à la résolution rapide et efficace de vos problématiques techniques. Grâce à une équipe d’experts mobilisés, nous assurons un accompagnement constant afin de diagnostiquer, traiter et résoudre vos incidents avec célérité, garantissant ainsi la continuité et la performance de vos opérations.",
    icon: (<svg width="80" height="80" viewBox="0 0 112 94" fill="none" xmlns="http://www.w3.org/2000/svg" strokeWidth="2px" strokeLinecap="round" strokeLinejoin="round"><path d="M69.1196 33.0898V37.7699H69.1396L69.1196 33.0898Z" stroke="#00C159" strokeLinejoin="round"/><path d="M22.5896 44.5297L15.9596 48.3597V52.9397L15.8696 52.9897L15.9596 53.0397V60.6997L2.55957 52.9697V32.9697L19.8796 42.9697L22.5896 44.5297Z" stroke="#00C159" strokeLinejoin="round"/><path d="M102.48 49.3698L102.5 52.3598L97.1096 52.3498L69.2196 52.2998L69.1396 37.7798L69.1196 33.0898L74.3096 33.0998L78.4396 33.1098L78.4696 35.4998L78.5796 43.0498L82.3896 40.8498L85.0596 39.3098L89.0296 37.0198L102.38 29.3098L109.05 33.1598L85.2496 46.8998L102.47 46.9798L102.48 49.3698Z" stroke="#00C159" strokeLinejoin="round"/><path d="M89.0296 21.5999V37.0199L85.0596 39.3098L82.3896 40.8499V25.4298L89.0296 21.5999Z" stroke="#00C159" strokeLinejoin="round"/><path d="M55.6796 10.0098V30.0098L33.1896 42.9898L26.5196 39.1398L15.8696 32.9898L55.6796 10.0098Z" stroke="#00C159" strokeLinejoin="round"/><path d="M82.3897 25.4298V40.8498L78.5797 43.0498L78.4697 35.4998L78.4397 33.1098L74.3097 33.0998L69.1197 33.0898V37.7698L55.6797 30.0098V10.0098L82.3897 25.4298Z" stroke="#00C159" strokeLinejoin="round"/><path d="M42.6595 63.7799V83.7799L15.9595 68.3599V48.3599L19.9195 50.6499L42.6595 63.7799Z" stroke="#00C159" strokeLinejoin="round"/><path d="M85.9196 61.9399V81.9399L69.3296 91.5199V71.5199L85.9196 61.9399Z" stroke="#00C159" strokeLinejoin="round"/><path d="M109.049 33.1599V53.1599L102.5 56.9399V52.3599L102.48 49.3699L102.47 46.9799L85.2495 46.8999L109.049 33.1599Z" stroke="#00C159" strokeLinejoin="round"/><path d="M83.2096 60.3798L85.9196 61.9398L69.3296 71.5198L69.2196 71.4598V71.4498L49.2996 59.9498L42.6596 63.7798L19.9196 50.6498L15.9596 48.3598L22.5896 44.5298L19.8796 42.9698L2.55957 32.9698L55.6396 2.31982L89.0296 21.5998L82.3896 25.4298L55.6796 10.0098L15.8696 32.9898L26.5196 39.1398L33.1896 42.9898L69.1796 63.7598L69.2196 63.7898L69.2896 63.8298L78.5196 58.5098L79.2396 58.0898L83.2096 60.3798Z" stroke="#00C159" strokeLinejoin="round"/><path d="M49.2997 59.9497V79.9497L42.6597 83.7797V63.7797L49.2997 59.9497Z" stroke="#00C159" strokeLinejoin="round"/><path d="M69.3298 71.5197V91.5197L49.2998 79.9497V59.9497L69.2198 71.4497V71.4597L69.3298 71.5197Z" stroke="#00C159" strokeLinejoin="round"/><path d="M102.5 52.3598V72.3598L85.9197 72.3298V61.9398L83.2097 60.3798L79.2397 58.0898L78.5197 58.5098L69.2897 63.8298L69.2197 63.7898V52.2998L97.1097 52.3498L102.5 52.3598Z" stroke="#00C159" strokeLinejoin="round"/><path d="M69.2196 52.2998V63.7898L69.1796 63.7598L69.1196 53.0898V37.7698L69.1396 37.7798L69.2196 52.2998Z" stroke="#00C159" strokeLinejoin="round"/></svg>),
  },
];

export default function HeroShowcase() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-12 px-6 overflow-x-hidden">
      {/* Texte principal */}
      <div className="w-full flex flex-col md:flex-row md:pl-[28%] justify-between items-center md:items-center mb-12">
        <h1 className="text-3xl md:text-6xl font-bold text-black max-w-md flex items-center text-start md:text-start leading-tight mb-6 md:mb-0">
          Faites l'experience <br /> de nos services.
        </h1>
        <p className="text-sm md:text-base text-gray-600 flex items-center text-center md:text-end md:pr-[10%] max-w-sm">
          Nous sommes les architectes de l'excellence 
          concevant des expériences uniques qui élèvent vos standards et dépassent vos attentes.
        </p>
      </div>

      {/* Ancienne galerie d’images (commentée) */}
      {/*
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 gap-3 w-full h-[400px] ">
        {images.map((src, i) => (
          <div
            key={i}
            className={`rounded-xl overflow-hidden shadow-md hover:scale-105 transition-transform duration-300 
              ${i % 2 === 1 ? "mt-8" : "mb-8"}`}
          >
            <img
              src={src}
              alt={`Gallery ${i}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      */}

      {/* Nouvelle grille de services */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 w-full min-h-[400px] md:h-[400px]">
        {services.map((service, i) => (
          <div
           key={i}
            className={`rounded-xl overflow-hidden bg-neutral-50 hover:scale-105 transition-transform duration-300 flex flex-col items-center text-center 
              ${i % 2 === 1 ? "md:mt-8" : "md:mb-8"}`}
          >
            <div className="text-3xl md:text-5xl mt-4 md:mt-6 w-[60px] h-[60px] md:w-[80px] md:h-[80px]">{service.icon}</div>
            <h3 className="text-lg md:text-xl font-semibold text-center px-auto mt-2 md:mt-4 mb-1 md:mb-2">{service.title}</h3>
            <p className="text-gray-600 text-xs md:text-sm text-center p-4 md:p-6">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
