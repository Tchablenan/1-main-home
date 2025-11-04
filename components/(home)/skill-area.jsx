"use client";
import { useState } from "react";
import { useLanguage } from "@/app/providers/LanguageProvider";
import { skillsGrid } from "@/data/skillsGrid";

export default function SkillArea() {
      const { lang } = useLanguage();

  // ✅ Utiliser une langue par défaut si aucune n’existe
  const data = skillsGrid[lang] || skillsGrid["fr"];

  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const categories = ["Tous", ...new Set(data.map((item) => item.category))];

  const filteredSkills =
    selectedCategory === "Tous"
      ? data
      : data.filter((item) => item.category === selectedCategory);
    return (
        <div className="skill-area over-hidden position-relative pt-130 pb-110">
            <div className="marquee-w mb-125">
                <div className="marquee">
                    <span className="pl-4">
                              Full-Stack Developer from Lomé, Togo *
                    </span>
                    <span className="pl-4">    
                        Full-Stack Developer from Lomé, Togo *
                    </span>
                </div>
                <div className="marquee marquee2 pb-1">
                    <span className="pl-4">
                        I’m Open for new projects * Let’s Work Together *
                    </span>
                    <span className="pl-4">
                        I’m Open for new projects * Let’s Work Together *
                    </span>
                </div>
            </div>
        {/* ---- Titre ---- */}
        <div className="text-center mb-12">
          <span className="text-theme uppercase font-semibold tracking-widest">
            {lang === "fr" ? "Mes Compétences" : "My Skills"}
          </span>
          <h2 className="text-4xl font-bold mt-3 mb-4 text-gray-900 dark:text-white">
            {lang === "fr"
              ? "Outils et Technologies"
              : "Tools & Technologies"}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {lang === "fr"
              ? "Découvrez les outils et technologies que j’utilise pour concevoir, développer et maintenir des applications performantes et modernes."
              : "Discover the tools and technologies I use to build efficient, modern applications."}
          </p>
        </div>

        {/* ---- Boutons de filtre ---- */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
<button
  key={cat}
  onClick={() => setSelectedCategory(cat)}
className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-500 ${
  selectedCategory === cat
    ? "bg-[#80db66] text-[#0a0a0a] border-transparent scale-105 shadow-xl shadow-[#80db66]/25"
    : "bg-[#0f0f0f] text-[#80db66]/70 border-[#80db66]/10 hover:bg-[#0f0f0f] hover:border-[#80db66]/30 hover:text-[#80db66]"
}`}
>
  {cat}
</button>
          ))}
        </div>

        {/* ---- Grille des skills ---- */}
        <div
          className="
            grid 
            grid-cols-[repeat(auto-fit,minmax(180px,1fr))] 
            gap-6 
            justify-items-center
          "
        >
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="
                w-full max-w-[200px] h-32 
                rounded-2xl 
                border border-gray-200 dark:border-gray-800 
                bg-white dark:bg-[#101014] 
                flex flex-col items-center justify-center 
                text-center 
                shadow-sm 
                transition-all duration-300 
                hover:border-theme 
                hover:shadow-[0_0_20px_-5px_rgba(128,219,102,0.4)]
                hover:-translate-y-1
              "
            >
              <div className="text-3xl text-theme mb-2">
                <i className={skill.icon}></i>
              </div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                {skill.name}
              </h4>
             
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center mt-10 text-gray-500 dark:text-gray-400">
            {lang === "fr"
              ? "Aucune compétence trouvée dans cette catégorie."
              : "No skills found in this category."}
          </div>
        )}
            
        </div>
    );
}
