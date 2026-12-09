import { translations } from '../../i18n/translations.js'
import './Footer.css'

export default function Footer({ currentLanguage }) {
  const text = translations[currentLanguage].footer

  return (
    <footer className="site-footer" lang={currentLanguage}>
      <div className="site-footer__inner">
        <p className="site-footer__monogram" aria-label="Eleanna & Marc">E &amp; M</p>
        <p className="site-footer__occasion">
          <time dateTime="2027-08-28">28 · 08 · 2027</time>
          <span aria-hidden="true">·</span>
          <span>{text.location}</span>
        </p>
        <p className="site-footer__message">{text.message}</p>
        <small>© 2027 Eleanna &amp; Marc</small>
      </div>
    </footer>
  )
}
