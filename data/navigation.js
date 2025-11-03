const navigationData = {
  en: [
    { name: "Home", path: "home" },
    { name: "About", path: "about" },
    { name: "Experience", path: "experience" },
    {name: "Skills", path: "skills"},
    { name: "Projects", path: "portfolio" },
    { name: "Services", path: "services" },
    { name: "Contact", path: "contact" },
  ],
  fr: [
    { name: "Accueil", path: "home" },
    { name: "À propos", path: "about" },
    { name: "Experience", path: "experience" },
    {name: "Competence", path: "skills"},
    { name: "Projets", path: "portfolio" },
    { name: "Services", path: "services" },
   
  ],
};

// ✅ Ici, on exporte UNE SEULE fonction par défaut
export default function navigation(lang = "en") {
  return navigationData[lang] || navigationData.en;
}
