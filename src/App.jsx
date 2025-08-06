import Index from "./pages/index"
import { Routes, Route } from "react-router-dom"
import { Apropos } from "./pages/Apropos"
import { Solutions } from "./pages/Solutions";
import { Services } from "./pages/Services";
import { ContactSection } from "./components/ContactSection";
import { Header } from "./components/Header";
import React, { useState } from "react";

function App() {

  const [language, setLanguage] = useState("FR");

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    // Optionnel : sauvegarder la langue dans le localStorage
    localStorage.setItem("lang", lang);
  }



  return (
    <div>
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='/Solutions' element={<Solutions />} />
        <Route path='/Services' element={<Services />} />
        <Route path='/Apropos' element={<Apropos />} />
      </Routes>
    </div>
  );
}

export default App;
