import Image from "next/image";
import { useLanguage } from "@/app/providers/LanguageProvider";
import { translations } from "@/data/translations";

export default function AboutInfo() {

    const { lang } = useLanguage();
    const t = translations[lang].about;
    return (
        <div className="about-content position-relative mb-50">
            <div className="position-relative">
                <div className="title">
                    <span className="theme-color text-uppercase d-block mb-1 mt--5">
                        {t.subtitle}
                    </span>
                    <h2 className="mb-30">{t.title}</h2>
                </div>
            </div>
            
          <div className="mb-25">
  {t.description.map((paragraph, i) => (
    <p key={i} className="mb-25">
      {paragraph}
    </p>
  ))}
</div>

            <div className="about-info-wrapper pt-25 pb-20 mt-25">
                <div className="row">
                    <div className="col-xl-6 col-lg-12 col-md-6 col-sm-12 col-12">
                        <ul className="about-info">
                            <li className="d-inline-block pr-50">
                                <p className="jostMedium-font-family mb-6">
                                   {t.labels.name}
                                </p>
                                <p className="jostMedium-font-family mb-6">
                                   {t.labels.age}
                                </p>
                                <p className="jostMedium-font-family mb-6">
                                    {t.labels.job}
                                </p>
                            </li>

                            <li className="d-inline-block">
                                <p className="mb-6">Djantchiemo Tchablenan Kabirou</p>
                                <p className="mb-6">24</p>
                                <p className="mb-6">{t.values.job}</p>
                            </li>
                        </ul>
                    </div>

                    <div className="col-xl-6 col-lg-12 col-md-6 col-sm-12 col-12">
                        <ul className="about-info">
                            <li className="d-inline-block pr-50">
                                <p className="jostMedium-font-family mb-6">
                                   {t.labels.phone}
                                </p>
                                <p className="jostMedium-font-family mb-6">
                                   {t.labels.email}
                                </p>
                                <p className="jostMedium-font-family mb-6">
                                   {t.labels.nationality}
                                </p>
                            </li>

                             <li className="d-inline-block">
                                <p className="mb-6">+228 90 00 00 00</p>
                                <p className="mb-6">kabirou.djantchiemo@gmail.com</p>
                                <p className="mb-6">{t.values.nationality}</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="about-footer-content d-sm-flex align-items-center mt-lg-2 mt-sm-4 mt-3">
                <div className="signature pt-12 pr-45">
                    <Image
                        height={99}
                        width={178}
                        src="/images/about/signature.png"
                        alt="signature"
                    />
                </div>
                <div className="about-footer-content-right mt-20 text-left">
                    <h6 className="d-xl-inline-block text-uppercase pr5 mb-0">
                           Djantchiemo Kabirou
                    </h6>
                    <span className="openS-font-family meta-text-color">
                        {t.signature}
                    </span>
                </div>
            </div>
        </div>
    );
}
