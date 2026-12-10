import { useState } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import Navbar from '../Navbar/Navbar.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import './Layout.css'

export default function Layout() {
  const [currentLanguage, setCurrentLanguage] = useState('ca')
  const { pathname } = useLocation()

  const isHome = Boolean(useMatch('/'))
  const isVenue = Boolean(useMatch('/venue'))
  const isProgram = Boolean(useMatch('/program'))
  const isTravel = Boolean(useMatch('/travel'))
  const isLocalPlaces = Boolean(useMatch('/local-places'))
  const isAccommodation = Boolean(useMatch('/accommodation'))
  const isRSVP = Boolean(useMatch('/rsvp'))
  const cinematic = isHome || isVenue || isProgram || isTravel || isLocalPlaces || isAccommodation || isRSVP
  const navigation = (
    <>
      <Header currentLanguage={currentLanguage} setCurrentLanguage={setCurrentLanguage} compactBrand={cinematic} />
      <Navbar key={`${currentLanguage}:${pathname}`} currentLanguage={currentLanguage} />
    </>
  )

  return (
    <div className={cinematic ? 'layout layout--cinematic' : 'layout'}>
      <ScrollToTop />
      {cinematic ? <div className="cinematic-masthead">{navigation}</div> : navigation}
      <div className="layout__content container">
        <Outlet context={{ currentLanguage }} />
      </div>
      <Footer currentLanguage={currentLanguage} />
    </div>
  )
}
