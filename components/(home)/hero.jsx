"use client";
import Image from "next/image";
import HeroSociable from "./ui/hero-sociable";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { useState, useEffect } from "react";
import { useLanguage } from "@/app/providers/LanguageProvider"; // ✅ ajouté
import { translations } from "@/data/translations";

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const { lang } = useLanguage();
    const t = translations[lang].hero;


    useEffect(() => {
        setIsVisible(true);
        
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            <style jsx>{`
                /* Animations keyframes */
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translate3d(0, 30px, 0);
                    }
                    to {
                        opacity: 1;
                        transform: translate3d(0, 0, 0);
                    }
                }
                
                @keyframes fadeInLeft {
                    from {
                        opacity: 0;
                        transform: translate3d(-30px, 0, 0);
                    }
                    to {
                        opacity: 1;
                        transform: translate3d(0, 0, 0);
                    }
                }
                
                @keyframes fadeInRight {
                    from {
                        opacity: 0;
                        transform: translate3d(30px, 0, 0);
                    }
                    to {
                        opacity: 1;
                        transform: translate3d(0, 0, 0);
                    }
                }
                
                @keyframes float {
                    0%, 100% { 
                        transform: translateY(0px) rotate(0deg);
                        filter: hue-rotate(0deg);
                    }
                    25% { 
                        transform: translateY(-10px) rotate(1deg);
                        filter: hue-rotate(90deg);
                    }
                    50% { 
                        transform: translateY(-20px) rotate(-1deg);
                        filter: hue-rotate(180deg);
                    }
                    75% { 
                        transform: translateY(-10px) rotate(1deg);
                        filter: hue-rotate(270deg);
                    }
                }
                
                @keyframes pulse {
                    0%, 100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.8;
                        transform: scale(1.05);
                    }
                }
                
                @keyframes shimmer {
                    0% {
                        background-position: -200% center;
                    }
                    100% {
                        background-position: 200% center;
                    }
                }
                
                @keyframes bounce-gentle {
                    0%, 20%, 53%, 80%, 100% {
                        transform: translate3d(0, 0, 0);
                    }
                    40%, 43% {
                        transform: translate3d(0, -10px, 0);
                    }
                    70% {
                        transform: translate3d(0, -5px, 0);
                    }
                    90% {
                        transform: translate3d(0, -2px, 0);
                    }
                }
                
                @keyframes glow {
                    0%, 100% {
                        text-shadow: 0 0 5px rgba(255, 255, 255, 0.5),
                                     0 0 10px rgba(255, 255, 255, 0.3),
                                     0 0 15px rgba(255, 255, 255, 0.2);
                    }
                    50% {
                        text-shadow: 0 0 10px rgba(255, 255, 255, 0.8),
                                     0 0 20px rgba(255, 255, 255, 0.6),
                                     0 0 30px rgba(255, 255, 255, 0.4);
                    }
                }
                
                /* Classes d'animation */
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                
                .animate-fadeInLeft {
                    animation: fadeInLeft 0.8s ease-out forwards;
                }
                
                .animate-fadeInRight {
                    animation: fadeInRight 0.8s ease-out forwards;
                }
                
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                
                .animate-pulse-gentle {
                    animation: pulse 3s ease-in-out infinite;
                }
                
                .animate-bounce-gentle {
                    animation: bounce-gentle 2s infinite;
                }
                
                .animate-glow {
                    animation: glow 2s ease-in-out infinite;
                }
                
                /* Effets de hover et interactions */
                .btn-enhanced {
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                    background-size: 200% 200%;
                }
                
                .btn-enhanced::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, 
                        transparent, 
                        rgba(255, 255, 255, 0.2), 
                        transparent
                    );
                    transition: left 0.5s ease;
                    z-index: 1;
                }
                
                .btn-enhanced:hover::before {
                    left: 100%;
                }
                
                .btn-enhanced:hover {
                    transform: translateY(-2px) scale(1.02);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                    animation: shimmer 1.5s infinite;
                }
                
                .hero-image-container {
                    position: relative;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                .hero-image-container:hover {
                    transform: scale(1.02) translateY(-5px);
                }
                
                .hero-image-container:hover .hero-image {
                    filter: contrast(1.1) brightness(1.05) saturate(1.1);
                }
                
                /* Parallax et mouse tracking */
                .parallax-bg {
                    background: radial-gradient(
                        600px circle at ${mousePosition.x}% ${mousePosition.y}%, 
                        rgba(255, 255, 255, 0.02) 0%, 
                        transparent 40%
                    );
                    transition: background 0.3s ease;
                }
                
                /* Particules de fond */
                .particle {
                    position: absolute;
                    border-radius: 50%;
                    opacity: 0.1;
                    pointer-events: none;
                    background: radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%);
                }
                
                /* Responsive animations */
                @media (max-width: 768px) {
                    .animate-fadeInLeft,
                    .animate-fadeInRight {
                        animation: fadeInUp 0.8s ease-out forwards;
                    }
                    
                    .animate-float {
                        animation: float 8s ease-in-out infinite;
                    }
                }
                
                /* Responsive mobile image styling */
                @media (max-width: 991.98px) {
                    .hero-image-container {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        width: 250px;
                        height: 250px;
                        margin: 0 auto;
                        border-radius: 50%;
                        overflow: hidden;
                        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
                        backdrop-filter: blur(10px);
                        border: 2px solid rgba(255, 255, 255, 0.2);
                        position: relative;
                    }
                    
                    .hero-image-container::before {
                        content: '';
                        position: absolute;
                        top: -2px;
                        left: -2px;
                        right: -2px;
                        bottom: -2px;
                        background: linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c, #4facfe, #00f2fe);
                        background-size: 300% 300%;
                        border-radius: 50%;
                        z-index: -1;
                        animation: gradientRotate 3s ease infinite;
                    }
                    
                    .hero-image {
                        width: 100% !important;
                        height: 100% !important;
                        max-width: none !important;
                        max-height: none !important;
                        object-fit: cover !important;
                        object-position: center top !important;
                        border-radius: 50%;
                    }
                    
                    .hero-image-container:hover {
                        transform: scale(1.05);
                    }
                    
                    /* Masquer les éléments décoratifs sur mobile */
                    .hero-image-container .position-absolute {
                        display: none;
                    }
                }
                
                @keyframes gradientRotate {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                @media (max-width: 576px) {
                    .hero-image-container {
                        width: 200px;
                        height: 200px;
                    }
                }
                
                /* Réduction de mouvement pour accessibilité */
                @media (prefers-reduced-motion: reduce) {
                    .animate-float,
                    .animate-pulse-gentle,
                    .animate-bounce-gentle,
                    .animate-glow {
                        animation: none;
                    }
                    
                    .btn-enhanced:hover {
                        transform: none;
                    }
                }
            `}</style>

 <div id="home" className="slider-area slider-bg-color over-hidden">
                <div
                    className="single-slider slider-height over-hidden position-relative xxl-device-width bg-cover no-repeat parallax-bg"
                    style={{
                        backgroundImage: "url(/images/slider/slider-bg.jpg)",
                    }}
                >
                    {/* Particules de fond animées */}
                    <div className="position-absolute w-100 h-100" style={{ zIndex: 0 }}>
                        {[...Array(15)].map((_, i) => (
                            <div
                                key={i}
                                className="particle animate-float"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    width: `${2 + Math.random() * 4}px`,
                                    height: `${2 + Math.random() * 4}px`,
                                    animationDelay: `${Math.random() * 6}s`,
                                    animationDuration: `${4 + Math.random() * 4}s`
                                }}
                            />
                        ))}
                    </div>

                    {/* === HERO CONTENT === */}
                    <div className="container max-w-full px-4 md:px-6 lg:px-8 slider-height d-flex align-items-endcontainer slider-height d-flex align-items-end">
                        <div className="row justify-content-center align-items-center h-100">
                            {/* TEXTE */}
                            <div className="col-xl-5 col-lg-6 col-md-12 col-sm-11 col-12 d-flex align-items-center justify-content-center">
                                <div className="slider-wrapper h-100">
                                    <div
                                        className={`slider-content text-center mt--45 text-lg-left position-relative z-index11 ${isVisible ? 'animate-fadeInLeft' : ''}`}
                                        style={{
                                            animationDelay: '0.3s',
                                            opacity: isVisible ? 1 : 0
                                        }}
                                    >
                                        <h1 className="mb-15 white-text">
                                            <span className={`sub-heading d-block text-uppercase theme-color mb-0 ${isVisible ? 'animate-bounce-gentle' : ''}`}
                                                  style={{ animationDelay: '1s' }}>
                                                {t.hello} {/* ✅ traduit */}
                                            </span>
                                            <span className={`${isVisible ? 'animate-glow' : ''}`}
                                                  style={{ animationDelay: '1.2s' }}>
                                                Djantchiemo Tchablenan Kabirou
                                            </span>
                                        </h1>
                                        <h2 className="text-capitalize white-text mb-40">
                                            <span className={`${isVisible ? 'animate-pulse-gentle' : ''}`}
                                                  style={{ animationDelay: '1.5s' }}>
                                                {t.passionate} {/* ✅ traduit */}
                                            </span>
                                            <span className="d-text d-block d-sm-inline-block">
                                                <TypeAnimation
                                                    key={lang} 
                                                    className="typer theme-color d-inline-block pl-2"
                                                    sequence={t.roles.flatMap((r) => [r, 1000])} // ✅ rôles dynamiques
                                                    wrapper="span"
                                                    speed={30}
                                                    repeat={Infinity}
                                                />
                                            </span>
                                        </h2>
                                        <Link
                                            href="/"
                                            className={`btn position-relative over-hidden theme-bg text-uppercase transition5 btn-enhanced ${isVisible ? 'animate-fadeInUp' : ''}`}
                                            style={{
                                                animationDelay: '2s',
                                                opacity: isVisible ? 1 : 0,
                                                zIndex: 2
                                            }}
                                        >
                                            <span style={{ position: 'relative', zIndex: 2 }}>{t.sayHello}</span> {/* ✅ traduit */}
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* IMAGE */}
                            <div className="col-xl-7 col-lg-6 col-md-7 col-sm-10 col-12 d-flex justify-content-center align-items-end h-100">
                                <div className={`slider-img pl-4 md:pl-20 lg:pl-120 position-relative z-index1 hero-image-container ${isVisible ? 'animate-fadeInRight' : ''}`}
                                     style={{
                                         animationDelay: '0.8s',
                                         opacity: isVisible ? 1 : 0
                                     }}>
                                    <div className="position-absolute w-100 h-100"
                                         style={{
                                             background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.1) 0%, transparent 60%)',
                                             filter: 'blur(20px)',
                                             transform: 'scale(1.2)',
                                             zIndex: -1
                                         }}>
                                    </div>
                                    <Image
                                        height={1000}
                                        width={1600}
                                        src="/assets/MN25.webp"
                                        alt="Djantchiemo Tchablenan Kabirou"
                                        priority
                                        className="hero-image"
                                        style={{
                                            objectFit: 'contain',
                                            maxHeight: '100%',
                                            width: 'auto',
                                            maxWidth: '200%',
                                            filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3))',
                                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SOCIAL MEDIA */}
                    <div className={`${isVisible ? 'animate-fadeInRight' : ''}`}
                         style={{
                             animationDelay: '2.5s',
                             opacity: isVisible ? 1 : 0
                         }}>
                        <HeroSociable />
                    </div>
                </div>
            </div>
        </>
    );
}