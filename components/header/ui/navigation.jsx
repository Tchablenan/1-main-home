"use client";
import { Link } from "react-scroll";
import navigation from "@/data/navigation"; // ✅ correspond bien à l'export ci-dessus
import { useLanguage } from "@/app/providers/LanguageProvider";

export default function Navigation() {
  const { lang } = useLanguage();
  const navItems = navigation(lang); // ✅ correspond au nom exporté

  return (
    <nav className="d-none d-lg-block">
      <ul className="d-block">
        {navItems.map((item, i) => (
          <li key={i}>
            <Link
              href="#"
              to={item.path}
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              activeClass="ui-nav-active"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
