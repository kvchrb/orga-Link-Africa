'use client';
import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import { ChevronRight } from 'lucide-react';
export function TheBestSeller() {



  const specs = [
    "Operating System: Paydroid (Android 10 PCI 6 / Android 8.1 PCI 5)",
    "Processors: Cortex A53 + ARM",
    "Memory: 8GB eMMC + 1GB DDR | Option: 16GB + 2GB, MicroSD up to 128GB",
    "Cameras: Rear 5MP + Infrared Front 0.3MP | Option: Professional Scanner+",
    "Display: 5.5\" IPS WXGA 720x1440 Multi-Touch HD",
    "Connectivity: 4G + WiFi (2.4GHz/5GHz) + Bluetooth 4.0/5.0",
    "Battery: 5150mAh | 3.7V",
    "Printer: 40 lines/sec | 40mm roll",
    "SIM/SAM: 1x Micro SIM + 2x PSAM | Alt: 1x Micro SIM + 1x SIM + 1x PSAM",
  ];


  const images = [
    {
      id: 1,
      main: "/images/A920_0.png",
      thumb: "/images/A920_0.png",
      alt: "Vue principale du terminal"
    },
    {
      id: 2,
      main: "/images/A920_1.png",
      thumb: "/images/A920_1.png",
      alt: "Vue inclinaison"
    },
    {
      id: 3,
      main: "/images/A920_2.png",
      thumb: "/images/A920_2.png",
      alt: "Vue inclinaison"
    },
    {
      id: 4,
      main: "/images/A920_3.png",
      thumb: "/images/A920_3.png",
      alt: "Vue latérale"
    },
    {
      id: 5,
      main: "/images/A920_4.png",
      thumb: "/images/A920_4.png",
      alt: "Vue de haut"
    }
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);



  // Défilement automatique
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        setSelectedImage(images[nextIndex]);
        return nextIndex;
      });
    }, 3000); // Change d'image toutes les 3 secondes

    return () => clearInterval(interval);
  }, [images.length, isAutoPlay]);

  const handleImageClick = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
    // Pause temporaire du défilement automatique quand l'utilisateur clique
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000); // Reprend après 10 secondes
  };

  return (
    <ReactLenis root>
      <main>
        <article>
          {/* <section className="text-white  h-screen  w-full bg-slate-950  grid place-content-center sticky top-0">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

            <h1 className="2xl:text-7xl text-6xl px-8 font-semibold text-center tracking-tight leading-[120%]">
              I Know What Exactly you're <br /> Looking For! Scroll Please 👇
            </h1>
          </section> */}

          {/* section N1*/}
          <section className="bg-neutral-50  grid place-content-center h-screen sticky top-0 rounded-tr-2xl rounded-tl-2xl overflow-hidden">
            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}
            <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
                <div>
                  <div className="max-w-lg md:max-w-none">
                    <h2 className="text-2xl special2 font-semibold text-green-950 sm:text-3xl">
                      Faites le choix du PAX A920
                    </h2>

                    <p className="mt-4 ml-5 text-gray-700">
                      Le PAX A920 est un terminal de paiement mobile élégant et performant.
                      Il prend en charge toutes les solutions de paiement modernes et dispose d’une imprimante intégrée.
                      Compact et connecté, il offre fiabilité et efficacité aux professionnels.
                    </p>
                  </div>
                </div>

                <div>
                  <img
                    src="/images/A920_2.webp"
                    className="rounded"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </section>

          {/* section N2*/}
          <section className="text-black  h-screen  w-full bg-neutral-50  grid place-content-center sticky top-0">
            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}
            <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2   mb-16  md:items-center md:gap-8">

                <div className="max-w-2xl mx-auto   p-6">
                <div>
                  <img
                    src="/images/A8900.webp"
                    className="rounded"
                    alt=""
                  />
                </div>
                  {/* Image principale */}
                  {/* <div className="bg-gray-50 rounded-md p-8 mb-6 flex items-center justify-center min-h-96">
                    <img
                      src={selectedImage.main}
                      alt={selectedImage.alt}
                      className="max-w-full max-h-80 object-contain rounded-lg shadow-lg"
                    />
                  </div> */}

                  {/* Vignettes */}
                  {/* <div className="flex justify-center space-x-4">
                    {images.map((image, index) => (
                      <button
                        key={image.id}
                        onClick={() => handleImageClick(image, index)}
                        className={`relative rounded-md overflow-hidden transition-all duration-200 ${selectedImage.id === image.id
                          ? 'ring-2 ring-green-900 ring-offset-2 scale-105'
                          : 'hover:scale-102 hover:shadow-md'
                          }`}
                      >
                        <img
                          src={image.thumb}
                          alt={image.alt}
                          className="w-20 h-20 object-cover bg-gray-100"
                        />
                        {selectedImage.id === image.id && (
                          <div className="absolute inset-0  bg-opacity-10"></div>
                        )}
                      </button>
                    ))}
                  </div> */}

                  {/* Indicateur de défilement automatique */}
                  {/* <div className="flex justify-center mt-4">
                    <button
                      onClick={() => setIsAutoPlay(!isAutoPlay)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${isAutoPlay
                          ? 'bg-blue-500 text-white hover:bg-blue-600'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                      {isAutoPlay ? '⏸️ Pause auto' : '▶️ Lecture auto'}
                    </button>
                  </div> */}
                </div>



                <div className=' h-full '>
                  <div className="max-w-3xl mx-auto px-8  pt-10 pb-8">
                    <h3 className="text-3xl sm:text-4xl h-auto font-bold text-green-900 mb-6">
                      PAX A920 – Détails techniques
                    </h3>

                    {/* <ul className="space-y-4">
                      {specs.map((item, index) => (
                        <li key={index} className="flex items-start text-gray-800">
                          <ChevronRight className="h-5 w-5 text-green-700 mt-1 mr-3" />
                          <span className="font-medium leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul> */}
                    <p className="mt-4 ml-5 text-gray-700">
                      Le PAX A8900 est un terminal de paiement Android moderne, conçu pour allier mobilité et performance. Il se distingue par sa flexibilité : mode portable tactile ou version fixe avec clavier physique, selon vos préférences de travail
                    </p>
                  </div>
                </div>
                

              </div>
            </div>
          </section>


          {/*section N3*/}
          <section className="text-black  h-auto  w-full bg-neutral-50  grid place-content-center sticky top-0">
            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}

            {/*Contenu qu'on peut modifier pour la troisieme section */}
            <div className="mx-auto  max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
                {/* Texte en haut, centré horizontalement mais aligné à gauche */}
                <div className="max-w-3xl mx-auto text-center md:text-left">
                  <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-4">
                    PAX A920 – Terminal de Paiement Intelligent
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Le PAX A920 combine l’élégance d’un smartphone avec la puissance d’un terminal de paiement sécurisé.
                    Doté d’un écran tactile HD, d’une connectivité 4G/WiFi/Bluetooth et d’un système Android, il offre une
                    expérience fluide et intuitive pour les commerçants modernes.
                  </p>
                </div>

                {/* Image en dessous */}
                <div className="max-w-2xl mx-auto">
                  <img
                    src="/images/A920_pb1.webp"
                    alt="Terminal PAX A920"
                    className="rounded-lg shadow-md w-full h-auto"
                  />
                </div>
              </div>
            </div>




          </section>
        </article>
      </main >
    </ReactLenis >
  );
}
