import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import GlobalStarfield from './GlobalStarfield'
import { getPageMeta } from '../data/pageMeta'

function PageChange() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    const { title, description, found } = getPageMeta(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)

    let robots = document.querySelector('meta[name="robots"]')
    if (found) {
      robots?.remove()
    } else if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.append(robots)
    }
  }, [pathname])

  return null
}

export default function Layout() {
  return (
    <>
      <PageChange />
      <a href="#content" className="skipLink">Skip to content</a>
      <GlobalStarfield />
      <Navbar />
      <div id="content" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </div>
      <Footer />
    </>
  )
}
