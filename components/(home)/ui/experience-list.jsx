"use client";
import { useLanguage } from "@/app/providers/LanguageProvider";
import { experienceData } from "@/data/experienceData";

export default function ExperienceList() {
  const { lang } = useLanguage();
  const data = experienceData[lang];

  return (
    <ul className="mt-40">
      {data.map((item, index) => {
        const { start, end } = item.date || {};
        return (
          <li key={index} className="mb-32 d-flex align-items-start rotate-hover">
            <div className="experience-ser-icon d-inline-block text-center mt-10 mr-30 transition3">
              <span className="theme-color d-inline-block">
                <span className={`d-block rotate flat-family ${item.icon}`} />
              </span>
            </div>
            <div className="experience-service-text d-inline-block">
              <h3 className="mb-2">{item.title}</h3>
              <h4>
                {item.company}{" "}
                <span className="meta-text-color openS-font-family">
                  ( {start} - {end} )
                </span>
              </h4>
              <p className="mb-0 mt-15">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
