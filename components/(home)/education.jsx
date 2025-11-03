import Image from "next/image";
import EducationList from "./ui/education-list";
import { education } from "@/data/site";
import { useLanguage } from "@/app/providers/LanguageProvider";

export default function Education() {
      const { lang } = useLanguage();
    return (
        <div className="education-area over-hidden">
            <div className="container">
                <div className="row position-relative">
                    <div className="col-xl-6 col-lg-6  col-md-12 col-sm-12 col-12">
                        <div className="position-relative">
                            <div className="title">
                                <span className="theme-color text-uppercase d-block mb-1">
                              {lang === "fr" ? "Éducation" : "Education"}
                                </span>
                                <h2 className="mb-25">              {lang === "fr" ? " Parcours Académique" : "My Academic Journey"}</h2>
             <p className="text-gray-400 leading-relaxed">
              {lang === "fr"
                ? "Voici un aperçu de mon parcours universitaire et académique, axé sur les technologies de l'information et le développement logiciel."
                : "Here is an overview of my educational background focused on information technology and software development."}
            </p>
                            </div>
                        </div>
                        <div className="education-wrapper mr-20 pt-25 mb-50">
                            <ul className="education-content">
                                {/* education list start */}
          {education.map((item, i) => (
              <EducationList key={i} data={item} />
            ))}
                                
                                {/* education list end */}
                            </ul>
                        </div>
                    </div>
                    <div className="col-xl-5 offset-xl-1 col-lg-6 col-md-12 col-sm-12 col-12 d-lg-blok d-flex align-items-center justify-content-center">
                        <div
                            className="education-img position-relative text-center"
                            data-aos="fade-left"
                            data-aos-duration={2000}
                        >
                            <Image
                                height={648}
                                width={479}
                                className="border-radius10 h-auto w-auto"
                                src="/images/education/kabi.jpg"
                                alt="education image"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
