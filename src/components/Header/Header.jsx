import { NavLink, useLocation } from "react-router-dom";
import { translations } from "../../i18n/translations.js";
import "./Header.css";

const languages = [
  { code: "ca", label: "CA", name: "Català" },
  { code: "es", label: "ES", name: "Castellano" },
  { code: "el", label: "ΕΛ", name: "Ελληνικά" },
];

export default function Header({ currentLanguage, setCurrentLanguage, compactBrand = false }) {
  const text = translations[currentLanguage];
  const { pathname } = useLocation();

  function handleBrandClick() {
    window.dispatchEvent(new Event('close-mobile-navigation'))
    if (pathname !== '/') return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.scrollingElement?.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <header className="header" lang={currentLanguage}>
      <div className="header__inner">
        <p className="header__names">
          <NavLink to="/" end aria-label={text.home.hero.names} onClick={handleBrandClick}>
            {compactBrand ? "E & M" : text.home.hero.names}
          </NavLink>
        </p>
        <div
          className="header__languages"
          role="group"
          aria-label={text.languageSelector}
        >
          {languages.map(({ code, label, name }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={name}
              aria-pressed={currentLanguage === code}
              onClick={() => setCurrentLanguage(code)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
