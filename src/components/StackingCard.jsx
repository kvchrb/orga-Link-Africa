'use client';
import { ReactLenis } from 'lenis/react';
import { useTransform, motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import LazyImage from "./LazyImage";
import { ChevronRight } from 'lucide-react';
const projects = [
  {
    title: 'Installation & Configuration',
    description:
      'Installation complète de votre système de paiement avec la configuration optimale pour votre entreprise.',
    features: ["Installation sur site", "Configuration personnalisée", "Tests de fonctionnement"],

    link: '/images/08.webp',
    txtc: 'black',
    color: 'transparent',
  },
  {
    title: 'Clément Chapillon',
    description:
      'This is a story on the border between reality and imaginary, about the contradictory feelings that the insularity of a rocky, arid, and wild territory provokes”—so French photographer Clément.',
    features: ["Installation sur site", "Configuration personnalisée", "Tests de fonctionnement"],
    src: 'tree.jpg',
    link: 'https://images.unsplash.com/photo-1605106250963-ffda6d2a4b32?w=500&auto=format&fit=crop&q=60',
    txtc: 'black',
    color: 'transparent',
  },
  {
    title: 'Zissou',
    description:
      'Though he views photography as a medium for storytelling, Zissou’s images don’t insist on a narrative. Both crisp and ethereal.',
    features: ["Installation sur site", "Configuration personnalisée", "Tests de fonctionnement"],
    src: 'water.jpg',
    link: 'https://images.unsplash.com/photo-1605106901227-991bd663255c?w=500&auto=format&fit=crop',
    txtc: 'black',
    color: 'transparent',
  },
  {
    title: 'Mathias Svold and Ulrik Hasemann',
    description:
      'The coastlines of Denmark are documented in tonal colors in a pensive new series by Danish photographers Ulrik Hasemann and Mathias Svold; an ongoing project investigating how humans interact with and disrupt the Danish coast.',
    features: ["Installation sur site", "Configuration personnalisée", "Tests de fonctionnement"],
    src: 'house.jpg',
    link: 'https://images.unsplash.com/photo-1605106715994-18d3fecffb98?w=500&auto=format&fit=crop&q=60',
    txtc: 'black',
    color: 'transparent',
  },
  {
    title: 'Mark Rammers',
    description:
      'Dutch photographer Mark Rammers has shared with IGNANT the first chapter of his latest photographic project, ‘all over again’—captured while in residency at Hektor, an old farm in Los Valles, Lanzarote.',
    features: ["Installation sur site", "Configuration personnalisée", "Tests de fonctionnement"],
    src: 'cactus.jpg',
    link: 'https://images.unsplash.com/photo-1506792006437-256b665541e2?w=500&auto=format&fit=crop',
    txtc: 'black',
    color: 'transparent',
  },
];
export default function StackingCard() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });
  return (
    <ReactLenis root>
      <main className="" ref={container}>
        <>
          <section className="text-white  h-[50vh]  w-full bg-neutral-50 grid place-content-center ">
            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}

            {/* Partie de la présentation des services */}
            <h1 className="2xl:text-7xl text-black text-5xl px-8 font-semibold text-center tracking-tight leading-[120%]">
              Des serices techniques{' '}
              <span className="text-green-700">sur-mesure</span>{' '}
              <br />
              pour propulser vos opérations de paiement
            </h1>
          </section>
        </>


        <section className="text-black  w-full bg-neutral-50 ">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            return (
              <Card
                key={`p_${i}`}
                i={i}
                url={project?.link}
                src={project?.src}
                title={project?.title}
                txtc={project?.txtc}
                color={project?.color}
                description={project?.description}
                features={project?.features}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </section>

        {/* <footer className="group bg-slate-950 ">
          <h1 className="text-[16vw]  translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear">
            ui-layout
          </h1>
          <div className="bg-black h-40 relative z-10 grid place-content-center text-2xl rounded-tr-full rounded-tl-full"></div>
        </footer> */}
      </main>
    </ReactLenis>
  );
}
export const Card = ({
  i,
  title,
  description,
  features,
  src,
  url,
  txtc,
  color,
  progress,
  range,
  targetScale,
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  return (
    <div
      ref={container}
      className="h-screen flex items-center  justify-center sticky top-0"
    >
      <motion.div
        style={{
          backgroundColor: color,
          color: txtc,
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className={`flex flex-col relative -top-[25%] h-[600px] w-[90%] rounded-md p-10 origin-top backdrop-blur-md`}
      >
        <h2 className="text-2xl title text-center special2 font-semibold">{title}</h2>
        <div className={`flex h-full mt-5 gap-10`}>
          <div className={`w-[40%] relative top-[10%]`}>
            <p className="text-xl">{description}</p>
            <ul className="text-xl mt-3 ">
              {features.map((feature, index) => (

                <li key={index} className='flex items-center'>
                  <ChevronRight className='h-4 w-4 mr-3 {color}' />
                  {feature}</li>
              ))}
            </ul>

          </div>

          <div className="relative w-full h-full rounded-lg overflow-hidden">
            <motion.div className="w-full h-full">
              <LazyImage
                src={url}
                alt="image"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>





    </div>
  );
};
