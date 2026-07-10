import Index from "./pages/index"
import { Routes, Route, useLocation } from "react-router-dom"
import { Apropos } from "./pages/Apropos";
import { Solutions } from "./pages/Solutions";
import { Services } from "./pages/Services";
import React, { useState, useEffect } from "react";
import { ChakraProvider } from "@chakra-ui/react";

function App() {
  const [language, setLanguage] = useState("FR");
  const location = useLocation();

  // Réinitialiser la position de scroll à chaque changement de route
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    // Optionnel : sauvegarder la langue dans le localStorage
    localStorage.setItem("lang", lang);
  }

  
  return (
    <div className="overflow-x-hidden sm:overflow-x-visible">
      <Routes>
        <Route path='/' element={<Index language={language} onLanguageChange={handleLanguageChange} />} />
        <Route path='/Solutions' element={<Solutions language={language} onLanguageChange={handleLanguageChange} />} />
        <Route path='/Services' element={<Services language={language} onLanguageChange={handleLanguageChange} />} />
        <Route path='/Apropos' element={<Apropos language={language} onLanguageChange={handleLanguageChange} />} />
      </Routes>
    </div>
  );
}

export default App;
