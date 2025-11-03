"use client";
import { useForm } from "react-hook-form";
import { useLanguage } from "@/app/providers/LanguageProvider";
import dynamic from "next/dynamic";
import { useState } from "react";

// ✅ import dynamique CKEditor (pas de crash côté serveur)
const CKEditor = dynamic(
  () => import("@ckeditor/ckeditor5-react").then((mod) => mod.CKEditor),
  { ssr: false }
);
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

export default function ContactForm() {
  const { lang } = useLanguage();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setIsSent(false);

    // Simulation d’un envoi (à remplacer plus tard par EmailJS ou API)
    setTimeout(() => {
      console.log("📨 Données envoyées :", data);
      setIsSubmitting(false);
      setIsSent(true);
    }, 1500);
  };

  const labels = {
    name: lang === "fr" ? "Votre Nom" : "Your Name",
    email: lang === "fr" ? "Votre Email" : "Your Email",
    phone: lang === "fr" ? "Votre Téléphone" : "Your Phone",
    subject: lang === "fr" ? "Objet" : "Subject",
    message: lang === "fr" ? "Votre Message" : "Your Message",
    button: lang === "fr" ? "Envoyer Maintenant" : "Submit Now",
    success:
      lang === "fr"
        ? "✅ Message envoyé avec succès !"
        : "✅ Message sent successfully!",
  };


    return (
        <div className="contact-wrapper">
            <div className="contact-form mt-45">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="contact-info pt-20">
                        <div className="row">
                            <div
                                className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-12 pr6 mb-12"
                                data-aos="fade-up"
                                data-aos-anchor-placement="top-bottom"
                                data-aos-duration={2000}
                            >
                                <input
                                    className="name w-100 theme-border pl-20 pt-15 pb-15 pr-10 form-color border-radius5 openS-font-family"
                                    type="text"
                                    name="name"
                                    id="inputName"
                                    placeholder={labels.name}
                                        {...register("name", { required: lang === "fr" ? "Le nom est requis" : "Name is required" })}
                                />
                                {errors.name && (
                                    <span className="ui-error">
                                        {errors.name.message}
                                    </span>
                                )}
                            </div>

                            <div
                                className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-12 pl6 pr-12 mb-12"
                                data-aos="fade-up"
                                data-aos-anchor-placement="top-bottom"
                                data-aos-duration={2500}
                            >
                                <input
                                    className="email w-100 theme-border pl-20 pt-15 pb-15 pr-10 form-color border-radius5 openS-font-family"
                                    type="email"
                                    name={labels.email}
                                    id="inputEmail"
                                    placeholder="Your Email"
                                     {...register("email", {
            required: lang === "fr" ? "L'email est requis" : "Email is required",
            validate: () =>
              watch("email").includes("@") || (lang === "fr" ? "Email invalide" : "Invalid email"),
          })}
                                />{" "}
                                {errors.email && (
                                    <span className="ui-error">
                                        {errors.email.message}
                                    </span>
                                )}
                            </div>

                            <div
                                className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-12 pr6 mb-12"
                                data-aos="fade-up"
                                data-aos-anchor-placement="top-bottom"
                                data-aos-duration={2000}
                            >
                                <input
                                    className="phone w-100 theme-border pl-20 pt-15 pb-15 pr-10 form-color border-radius5 openS-font-family"
                                    type="text"
                                    name="phone"
                                    id="inputPhone"
                                    placeholder={labels.phone}
                                  {...register("phone", { required: lang === "fr" ? "Téléphone requis" : "Phone is required" })}
                                />
                                {errors.phone && (
                                    <span className="ui-error">
                                        {errors.phone.message}
                                    </span>
                                )}
                            </div>

                            <div
                                className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-12 pl6 pr-12 mb-12"
                                data-aos="fade-up"
                                data-aos-anchor-placement="top-bottom"
                                data-aos-duration={2500}
                            >
                                <input
                                    className="subject w-100 theme-border pl-20 pt-15 pb-15 pr-10 form-color border-radius5 openS-font-family"
                                    type="text"
                                    name="subject"
                                    id="inputSubject"
                                    placeholder={labels.subject}
          {...register("subject", { required: lang === "fr" ? "Sujet requis" : "Subject is required" })}
                                />
                                {errors.subject && (
                                    <span className="ui-error">
                                        {errors.subject.message}
                                    </span>
                                )}
                            </div>
                        </div>

      {/* CKEditor 5 */}
      <div>
        <label className="block mb-2 text-white font-medium">{labels.message}</label>
        <div className="bg-white rounded-md text-black">
          <CKEditor
            editor={ClassicEditor}
            data=""
            onChange={(event, editor) => setValue("message", editor.getData())}
          />
        </div>
        </div>
                        <button
                            className="btn position-relative over-hidden text-white d-inline-block theme-bg white-text text-uppercase"
                            type="submit"
                            name="submit"
                            data-aos="fade-up"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-duration={2500}
                        >
                                         {isSubmitting
          ? lang === "fr"
            ? "Envoi en cours..."
            : "Sending..."
          : labels.button}
      </button>
      {/* Message de succès */}
      {isSent && (
        <p className="text-green-400 text-center font-medium mt-4 animate-fadeIn">
          {labels.success}
        </p>
      )}
                    </div>
                </form>
                <p className="form-message mt-20" />
            </div>
        </div>
    );
}
