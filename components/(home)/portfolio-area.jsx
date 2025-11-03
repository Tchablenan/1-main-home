"use client";
import { useState } from "react";
import Image from "next/image";
import { portfolioArea } from "@/data/site";
import { useLanguage } from "@/app/providers/LanguageProvider";

export default function PortfolioArea() {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("All");

  const t = {
    fr: {
      title: "Mes Réalisations",
      subtitle: "Découvrez mes projets récents — design moderne et technologies performantes",
      all: "Tous",
      web: "Web",
      formation: "Formation",
      ticketing: "Ticketing",
      viewProject: "Voir le projet",
    },
    en: {
      title: "My Recent Works",
      subtitle: "Discover my latest projects — modern design and efficient technologies",
      all: "All",
      web: "Web",
      formation: "E-learning",
      ticketing: "Ticketing",
      viewProject: "View Project",
    },
  }[lang];

  const filtered =
    activeFilter === "All"
      ? portfolioArea
      : portfolioArea.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 px-6 md:px-12 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* ---- HEADER ---- */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {t.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">{t.subtitle}</p>
        </div>

        {/* ---- FILTRES ---- */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {[
            { key: "All", label: t.all },
            { key: "Web", label: t.web },
            { key: "Formation", label: t.formation },
            { key: "Ticketing", label: t.ticketing },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className={`px-5 py-2 text-sm font-medium rounded-full border transition-all duration-300 ${
                activeFilter === cat.key
                  ? "bg-green-500 text-white border-green-500 shadow-lg"
                  : "border-gray-500 text-gray-700 dark:text-gray-300 hover:bg-green-100/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ---- GRID ---- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((project, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-[#10EBBCFF] dark:bg-[#FFFFFFFF] 
                         shadow-md hover:shadow-2xl transition-all duration-500 
                         relative border border-gray-200 dark:border-gray-800 group"
            >
              {/* Catégorie */}
              <span className="absolute top-4 left-4 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full z-10 shadow-sm">
                {lang === "fr"
                  ? project.categoryFr || project.category
                  : project.categoryEn || project.category}
              </span>

              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={project.imgUrl}
                  alt={project.title || "Project image"}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Contenu */}
              <div className="p-4 flex flex-col justify-between ">
                <div>
                  <h5 className="text-sm font-bold text-white dark:text-white mb-2">
                    {lang === "fr"
                      ? project.titleFr || project.title
                      : project.titleEn || project.title}
                  </h5>

                  <p className="text-black dark:text-black-300 text-xs leading-relaxed">
                    {lang === "fr"
                      ? project.descriptionFr || project.description
                      : project.descriptionEn || project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex items-center gap-3 mt-4 flex-wrap">
                    {project.tech?.map((tech, idx) => (
                      <i
                        key={idx}
                        className={`${tech} text-xl text-black dark:text-gray-400 hover:text-green-500 transition-colors`}
                      />
                    ))}
                  </div>
                </div>

                {/* ---- Bouton ---- */}
                {project.link && (
                  <div className="flex justify-end mt-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 
                                 bg-green-500 hover:bg-green-600 text-black
                                 font-medium text-sm px-4 py-2 rounded-full 
                                 transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <i className="fas fa-arrow-up-right-from-square"></i>
                      {t.viewProject}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
