"use client";
import ContactForm from "./ui/contact-form";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Icon } from "leaflet";
import { useEffect } from "react";
import { useLanguage } from "@/app/providers/LanguageProvider";

const contact = {
  en: [
    { icon: "fas fa-map-marker-alt", title: "Location", text: "Agoè-Logopé, Lomé, Togo" },
    { icon: "fas fa-phone-alt", title: "Phone", text: "+228 92 87 44 67 / +233 55 28 21 916" },
    { icon: "fas fa-envelope", title: "Email", text: "kdjantchiemo@gmail.com" },
  ],
  fr: [
    { icon: "fas fa-map-marker-alt", title: "Localisation", text: "Agoè-Logopé, Lomé, Togo" },
    { icon: "fas fa-phone-alt", title: "Téléphone", text: "+228 92 87 44 67 / +233 55 28 21 916" },
    { icon: "fas fa-envelope", title: "E-mail", text: "kdjantchiemo@gmail.com" },
  ],
};

export default function Contact() {
  const { lang } = useLanguage();
  const position = [6.2169, 1.1780]; // coordonnées approximatives de Lomé

  // Custom map icon
  const customIcon = new Icon({
    iconUrl: `data:image/svg+xml;utf8,
      <svg fill="%2380db66" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
        <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192
        c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0
        1 1 0 128 64 64 0 1 1 0-128z"/>
      </svg>`,
    iconSize: ["48", "48"],
  });

  // Cleanup Leaflet on unmount
  useEffect(() => {
    return () => {
      const mapContainer = document.querySelector(".leaflet-container");
      if (mapContainer) mapContainer._leaflet_id = null;
    };
  }, []);

  const title = lang === "fr" ? "Contactez-moi" : "Contact Me";
  const subtitle =
    lang === "fr" ? "Discutons de votre futur projet !" : "Let’s Start a New Project";

  return (
    <section id="contact" className="contact-area py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* ---- Titre ---- */}
        <div className="text-center mb-12">
          <span className="text-green-400 uppercase tracking-widest font-semibold">
            {title}
          </span>
          <h2 className="text-4xl font-bold mt-2">{subtitle}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* ---- Infos de contact ---- */}
          <div>
            <ul className="space-y-6">
              {contact[lang].map((item, i) => (
                <li key={i} className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-white text-xl group-hover:bg-green-400 transition-all">
                    <i className={item.icon}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-400">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Formulaire ---- */}
          <ContactForm />
        </div>

        {/* ---- Carte ---- */}
        <div className="mt-16">
          <MapContainer center={position} zoom={13} scrollWheelZoom className="h-[340px] rounded-xl overflow-hidden">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} icon={customIcon}>
              <Popup>
                {lang === "fr"
                  ? "Agoè-Logopé, Lomé, Togo"
                  : "Agoè-Logopé, Lomé, Togo"}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
