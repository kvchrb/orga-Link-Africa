import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WiseasyPaymentSolutions = () => {
  const [activeSolution, setActiveSolution] = useState(0);
  const containerRef = useRef(null);
  const solutionRefs = useRef([]);
  
  const solutions = [
    {
      id: 1,
      title: "PayCloud",
      subtitle: "A comprehensive omni-channel payment gateway that supports all kinds of payment methods.",
      learnMore: true,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 2,
      title: "WiseBoss",
      subtitle: "A mobile tool compatible with Android & iOS for merchants to handle payment transactions and their business.",
      learnMore: false,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 3,
      title: "WiseCashier",
      subtitle: "A highly versatile and high-performance payment application that supports complete bank card transactions and mobile payment processing functions.",
      learnMore: true,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 4,
      title: "Wiseasy Payment Terminals",
      subtitle: "Smart terminals that cover all in-store transactions, no matter bank card or mobile payment.",
      learnMore: true,
      image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    }
  ];

  // Observer pour détecter quelle solution est visible lors du scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = solutionRefs.current.findIndex(ref => ref === entry.target);
            if (index !== -1) {
              setActiveSolution(index);
            }
          }
        });
      },
      { threshold: 0.6, rootMargin: '-100px 0px -100px 0px' }
    );

    solutionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      solutionRefs.current.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const handleSolutionClick = (index) => {
    setActiveSolution(index);
    solutionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Payment Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive suite of payment solutions designed for modern businesses
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Colonne de gauche - Liste des solutions */}
          <div className="lg:w-2/5">
            <div className="sticky top-24 space-y-4">
              {solutions.map((solution, index) => (
                <div
                  key={solution.id}
                  className={`p-6 rounded-lg cursor-pointer transition-all duration-300 ${
                    activeSolution === index
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 shadow-md'
                      : 'bg-white hover:bg-gray-50'
                  }`}
                  onClick={() => handleSolutionClick(index)}
                >
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                      activeSolution === index ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {solution.id.toString().padStart(2, '0')}
                    </div>
                    <h3 className={`text-xl font-semibold ${
                      activeSolution === index ? 'text-blue-600' : 'text-gray-800'
                    }`}>
                      {solution.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne de droite - Contenu détaillé avec sections scrollables */}
          <div className="lg:w-3/5 space-y-8">
            {solutions.map((solution, index) => (
              <div 
                key={solution.id}
                ref={el => solutionRefs.current[index] = el}
                className="min-h-screen flex items-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden w-full"
                >
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      {solution.title}
                    </h3>
                    <p className="text-lg text-gray-600 mb-6">
                      {solution.subtitle}
                    </p>
                    
                    {solution.learnMore && (
                      <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300">
                        Learn More
                      </button>
                    )}
                  </div>
                  
                  <div className="h-80 overflow-hidden">
                    <img 
                      src={solution.image} 
                      alt={solution.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WiseasyPaymentSolutions;