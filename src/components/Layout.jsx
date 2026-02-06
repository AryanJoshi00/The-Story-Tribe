import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import GlobalStarfield from './GlobalStarfield'

function ScrollToTop() {
  const location = useLocation()

  useLayoutEffect(() => {
    const html = document.documentElement

    if (location.pathname === '/') {
      // HARD RESET FOR HOME
      html.style.scrollBehavior = 'auto'
      window.scrollTo(0, 0)

      requestAnimationFrame(() => {
        html.style.scrollBehavior = ''
      })
    } else {
      // SMOOTH SCROLL FOR INNER PAGES
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }, [location.pathname])

  return null
}

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <GlobalStarfield />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}
