import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { NavLink } from 'react-router-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShimmerButton } from './magicui/shimmer-button';
import { ArrowTag } from './ui/arrowTag';
import { HashLink } from 'react-router-hash-link';
import { useTranslation } from '../utils/translations';


export function Header({ currentLanguage = 'FR', onLanguageChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = React.useRef(0);
  const languageDropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation(currentLanguage);

  // Effet pour gérer le scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      if (window.scrollY > lastScrollY.current && window.scrollY > 50) {
        setShowHeader(false); // scroll down
      } else {
        setShowHeader(true); // scroll up
      }
      lastScrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effet pour fermer les dropdowns quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Fermer le dropdown des langues
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target)) {
        setIsLanguageOpen(false);
      }

      // Fermer le menu mobile
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        // Vérifier que le clic n'est pas sur le bouton du menu mobile
        const menuButton = event.target.closest('[data-mobile-menu-button]');
        if (!menuButton) {
          setIsMenuOpen(false);
        }
      }
    };

    // Ajouter l'écouteur d'événement
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    // Nettoyer l'écouteur d'événement
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Effet pour fermer les dropdowns quand on appuie sur Escape
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        setIsLanguageOpen(false);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLanguage = () => setIsLanguageOpen(!isLanguageOpen);

  const changeLanguage = (lang) => {
    if (onLanguageChange) {
      onLanguageChange(lang);
    }
    setIsLanguageOpen(false);
  };

  // Dictionnaire des langues pour l'affichage
  const languages = {
    'FR': { code: 'FR', label: 'Français', flag: '🇫🇷' },
    'EN': { code: 'EN', label: 'English', flag: '🇺🇸' }
  };

  const currentLangData = languages[currentLanguage] || languages['FR'];

  return (
    <header className={`${scrolled ? ' backdrop-blur-md  ' : 'bg-transparent'}  fixed top-0 z-50 transition-all duration-500 ${showHeader ? 'translate-y-0' : '-translate-y-full'} w-full`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex  gap-10 justify-between items-center">
              <div className="w-24 h-24 sm:w-20 sm:h-20 lg:w-32 lg:h-32 flex items-center justify-center overflow-hidden">
                <NavLink to="/" className="w-full h-fit object-cover p-1" href="#accueil" >
                  <img
                    src="./images/LOGO_LinkAfrica.png"
                    alt="Logo LinkAfricaConsultants"
                    className="w-full h-full object-contain scale-140 transition-transform duration-300"
                    style={{ maxHeight: '100%', maxWidth: '100%' }}
                    onClick={() => {
                      if (location.pathname === '/') {
                        window.scrollTo(0, 0);
                        window.location.reload();
                      } else {
                        navigate('/');
                      }
                    }}
                  />
                </NavLink>
              </div>
              <div >
                <p className="text-gray-800 italic w-40 md:w-auto select-none">
                  "<span className="text-green-800">LinkAfrica</span>, L'Afrique paie l'Afrque avance"
                </p>

              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:space-x-1">
            {/* Acceuil */}
            <div className="relative group">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `flex items-center text-gray-700 hover:text-green-800 px-4 py-2 text-sm font-normal transition-colors rounded-lg hover:bg-accent relative`
                  + (isActive ? ' text-green-800' : '')
                }
                onClick={() => {
                  if (location.pathname === '/') {
                    window.scrollTo(0, 0);
                    window.location.reload();
                  } else {
                    navigate('/');
                  }
                }}
              >
                {t('home')}
                <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded transition-all duration-300 scale-x-0 group-hover:scale-x-100" style={{ transformOrigin: 'left' }}></span>
                {window.location.pathname === '/' && (
                  <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded scale-x-100 transition-all duration-300" style={{ transformOrigin: 'left' }}></span>
                )}
              </NavLink>
            </div>

            {/* Solutions */}
            <div className="relative group">
              <NavLink
                to="/Solutions"
                className={({ isActive }) =>
                  `flex items-center text-gray-700 hover:text-green-800 px-4 py-2 text-sm font-normal transition-colors rounded-lg hover:bg-accent relative`
                  + (isActive ? ' text-green-800' : '')
                }
                onClick={() => {
                  if (location.pathname === '/Solutions') {
                    window.scrollTo(0, 0);
                    window.location.reload();
                  } else {
                    navigate('/Solutions');
                  }
                }}
              >
                {t('solutions')}
                <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded transition-all duration-300 scale-x-0 group-hover:scale-x-100" style={{ transformOrigin: 'left' }}></span>
                {window.location.pathname === '/Solutions' && (
                  <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded scale-x-100 transition-all duration-300" style={{ transformOrigin: 'left' }}></span>
                )}
              </NavLink>
            </div>

            {/* <div className="relative group">
              <NavLink
                to="/Services"
                className={({ isActive }) =>
                  `flex items-center text-gray-700 hover:text-green-800 px-4 py-2 text-sm font-normal transition-colors relative`
                  + (isActive ? ' text-green-800' : '')
                }
                onClick={() => {
                  if (location.pathname === '/Services') {
                    window.scrollTo(0, 0);
                    window.location.reload();
                  } else {
                    navigate('/Services');
                  }
                }}
              >
                Services
                <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded transition-all duration-300 scale-x-0 group-hover:scale-x-100" style={{ transformOrigin: 'left' }}></span>
                {window.location.pathname === '/Services' && (
                  <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded scale-x-100 transition-all duration-300" style={{ transformOrigin: 'left' }}></span>
                )}
              </NavLink>
            </div> */}

            <div className="relative group">
              <NavLink
                to="/Apropos"
                className={({ isActive }) =>
                  `text-gray-700 hover:text-green-800 px-4 py-2 text-sm font-mono transition-colors relative`
                  + (isActive ? ' text-green-800' : '')
                }
                onClick={() => {
                  if (location.pathname === '/Apropos') {
                    window.scrollTo(0, 0);
                    window.location.reload();
                  } else {
                    navigate('/Apropos');
                  }
                }}
              >
                {t('about')}
                <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded transition-all duration-300 scale-x-0 group-hover:scale-x-100" style={{ transformOrigin: 'left' }}></span>
                {window.location.pathname === '/Apropos' && (
                  <span className="absolute left-4 right-4 -bottom-1 h-0.5 bg-green-800 rounded scale-x-100 transition-all duration-300" style={{ transformOrigin: 'left' }}></span>
                )}
              </NavLink>
            </div>

            {/* Bouton Contact */}
            <ArrowTag className="w-auto backdrop-blur-md  text-black hover:bg-green-800 hover:text-white">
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
                {t('contact')}
              </HashLink>
            </ArrowTag>
          </nav>

          {/* Right side - Sélecteur de langue */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <div className="relative" ref={languageDropdownRef}>
              <button
                onClick={toggleLanguage}
                className="flex items-center text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors rounded-sm hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-green-900 focus:ring-opacity-50"
                aria-haspopup="true"
                aria-expanded={isLanguageOpen}
              >
                <Globe className="h-4 w-4 mr-2" />
                <span className="mr-1">{currentLangData.flag}</span>
                {currentLangData.code}
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLanguageOpen && (
                <div className="absolute top-full right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50 overflow-hidden">
                  <div className="py-1">
                    {Object.values(languages).map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center ${currentLanguage === lang.code
                          ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                          : 'text-gray-700 dark:text-gray-300'
                          }`}
                      >
                        <span className="mr-2">{lang.flag}</span>
                        <span className="mr-2 font-medium">{lang.code}</span>
                        <span className="text-xs opacity-75">{lang.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-foreground hover:text-primary p-2 transition-colors"
              data-mobile-menu-button
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t backdrop-blur-md border-border overflow-x-hidden" ref={mobileMenuRef}>
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background overflow-x-hidden">
              <NavLink 
                to="/" 
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </NavLink>
              <NavLink 
                to="/Solutions" 
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('solutions')}
              </NavLink>
              <NavLink 
                to="/Apropos" 
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('about')}
              </NavLink>
              <HashLink
                to="/#contact"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('contact')}
              </HashLink>

              {/* Sélecteur de langue pour mobile */}
              <div className="px-3 py-2">
                <div className="text-sm font-medium text-foreground mb-2">{t('language')}</div>
                <div className="flex space-x-2 overflow-x-hidden">
                  {Object.values(languages).map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${currentLanguage === lang.code
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                    >
                      {lang.flag} {lang.code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}