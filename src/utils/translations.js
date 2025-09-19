// Système de traduction pour LinkAfrica2
export const translations = {
  FR: {
    // Header
    home: "Accueil",
    solutions: "Solutions",
    services: "Services",
    about: "À propos",
    contact: "Contactez nous",
    language: "Langue",
    
    // Hero Section
    heroTitle: "Révolutionnez vos paiements avec nos solutions TPE innovantes",
    heroSubtitle: "Des terminaux de paiement robustes et sécurisés, adaptés aux réalités africaines. Certification internationale garantie.",
    heroButton: "Découvrir nos solutions",
    heroSecondaryButton: "Voir nos services",
    
    // Contact Section
    contactTitle: "Contactez-nous dès maintenant",
    contactSubtitle: "Nous sommes là pour vous accompagner dans vos projets de paiement électronique.",
    contactPhone: "Téléphone",
    contactEmail: "Email",
    contactOffice: "Bureau",
    contactAddress: "15 Avenue Léopold Sédar Senghor\nPlateau, Dakar\nSénégal 12500",
    contactFormTitle: "Envoyez-nous un message",
    contactFormSubtitle: "Nous vous répondrons dans les plus brefs délais.",
    
    // Form Fields
    firstName: "Prénom",
    lastName: "Nom",
    email: "Email",
    phone: "Téléphone",
    company: "Entreprise",
    message: "Message",
    sendMessage: "Envoyer le message",
    sending: "Envoi en cours...",
    messageSent: "Message envoyé avec succès !",
    messageError: "Erreur lors de l'envoi du message.",
    
    // Form Messages
    successMessage: "Votre message a été envoyé avec succès !.",
    errorMessage: "Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.",
    
    // Accordion Steps
    accordionIntro: 'Une approche personnalisée qui place vos objectifs au cœur de nos solutions',
    step1Title: 'TPE performants & certifiés',
    step1Subtitle: 'Équipez vos points de vente avec des terminaux robustes, sécurisés et adaptés aux réalités africaines.',
    step2Title: 'Solutions de paiement sur mesure',
    step2Subtitle: 'Des applications et plateformes pensées pour vos besoins spécifiques ; de la petite fintech au grand groupe bancaire.',
    step3Title: 'Certification internationale garantie',
    step3Subtitle: 'Agréments EMV indispensables (Visa, MasterCard, UnionPay, etc.).',
    step4Title: 'Support technique & maintenance proactive',
    step4Subtitle: 'Assurez la continuité de vos activités grâce à notre expertise de niveau 3.',
    step5Title: 'Déploiement rapide & formation locale',
    step5Subtitle: 'Bénéficiez d\'une mise en service accélérée et de la montée en compétences de vos équipes.',
    
    // Common
    learnMore: "En savoir plus",
    getStarted: "Commencer",
    viewAll: "Voir tout",
    readMore: "Lire la suite",
    
    // Footer
    footerDescription: "Solutions de paiement innovantes pour l'Afrique",
    quickLinks: "Liens rapides",
    followUs: "Suivez-nous",
    allRightsReserved: "Tous droits réservés",
    
    // About Page
    aboutTitle: "À propos de LinkAfrica",
    aboutDescription: "Nous sommes spécialisés dans les solutions de paiement électronique adaptées au marché africain.",
    
    // Solutions Page
    solutionsTitle: "Nos Solutions",
    solutionsDescription: "Découvrez notre gamme complète de solutions de paiement.",
    
    // Services Page
    servicesTitle: "Nos Services",
    servicesDescription: "Services complets d'accompagnement et de support."
  },
  
  EN: {
    // Header
    home: "Home",
    solutions: "Solutions",
    services: "Services",
    about: "About",
    contact: "Contact us",
    language: "Language",
    
    // Hero Section
    heroTitle: "Revolutionize your payments with our innovative POS solutions",
    heroSubtitle: "Robust and secure payment terminals, adapted to African realities. International certification guaranteed.",
    heroButton: "Discover our solutions",
    heroSecondaryButton: "View our services",
    
    // Contact Section
    contactTitle: "Contact us now",
    contactSubtitle: "We are here to support you in your electronic payment projects.",
    contactPhone: "Phone",
    contactEmail: "Email",
    contactOffice: "Office",
    contactAddress: "15 Avenue Léopold Sédar Senghor\nPlateau, Dakar\nSenegal 12500",
    contactFormTitle: "Send us a message",
    contactFormSubtitle: "We will get back to you as soon as possible.",
    
    // Form Fields
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    company: 'Company',
    message: 'Message',
    sendMessage: 'Send Message',
    sending: 'Sending...',
    messageSent: 'Message sent successfully!',
    messageError: 'Error sending message.',
    
    // Form Messages
    successMessage: "Your message has been sent successfully!",
    errorMessage: "An error occurred. Please try again or contact us directly.",
    
    // Accordion Steps
    accordionIntro: 'A personalized approach that puts your objectives at the heart of our solutions',
    step1Title: 'Custom payment solutions',
    step1Subtitle: 'Payment terminals adapted to your business sector.',
    step2Title: 'Custom applications',
    step2Subtitle: 'Applications and platforms designed for your specific needs.',
    step3Title: 'Guaranteed international certification',
    step3Subtitle: 'Essential EMV certifications (Visa, MasterCard, UnionPay, etc.).',
    step4Title: 'Technical support & proactive maintenance',
    step4Subtitle: 'Ensure business continuity.',
    step5Title: 'Rapid deployment & local training',
    step5Subtitle: 'Benefit from accelerated commissioning and local skills development.',
    
    // Common
    learnMore: "Learn more",
    getStarted: "Get started",
    viewAll: "View all",
    readMore: "Read more",
    
    // Footer
    footerDescription: "Innovative payment solutions for Africa",
    quickLinks: "Quick links",
    followUs: "Follow us",
    allRightsReserved: "All rights reserved",
    
    // About Page
    aboutTitle: "About LinkAfrica",
    aboutDescription: "We specialize in electronic payment solutions adapted to the African market.",
    
    // Solutions Page
    solutionsTitle: "Our Solutions",
    solutionsDescription: "Discover our complete range of payment solutions.",
    
    // Services Page
    servicesTitle: "Our Services",
    servicesDescription: "Complete support and assistance services."
  }
};

// Hook pour utiliser les traductions
export const useTranslation = (language = 'FR') => {
  const t = (key) => {
    return translations[language]?.[key] || translations['FR'][key] || key;
  };
  
  return { t };
};

export default translations;
