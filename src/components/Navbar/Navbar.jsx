import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/workshops', label: 'Workshops' },
  { path: '/courses', label: 'Courses' },
  {
    label: 'Content',
    dropdown: [
      { path: '/youtube', label: 'YouTube' },
      { path: '/instagram', label: 'Instagram' },
    ],
  },
  { path: '/books', label: 'Books' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [contentOpen, setContentOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isContentActive =
    location.pathname.startsWith('/youtube') || location.pathname.startsWith('/instagram')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setContentOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen && !contentOpen) return
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      setContentOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, contentOpen])

  return (
    <header
      className={`${styles.header} ${scrolled || mobileOpen ? styles.scrolled : ''}`}
      role="banner"
    >
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          The Story Tribe
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {navItems.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className={styles.dropdownWrap}
                onMouseEnter={() => setContentOpen(true)}
                onMouseLeave={() => setContentOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setContentOpen(false)
                }}
              >
                <button
                  type="button"
                  className={`${styles.navLink} ${isContentActive ? styles.navLinkActive : ''}`}
                  aria-expanded={contentOpen}
                  aria-haspopup="true"
                  // Hover already opens it for a mouse, so only the keyboard (detail 0) toggles.
                  onClick={(e) => setContentOpen((v) => (e.detail === 0 ? !v : true))}
                >
                  {item.label}
                </button>
                <div
                  className={`${styles.dropdown} ${contentOpen ? styles.dropdownOpen : ''}`}
                >
                  {item.dropdown.map((d) => (
                    <NavLink
                      key={d.path}
                      to={d.path}
                      className={({ isActive }) =>
                        `${styles.dropdownLink} ${isActive ? styles.dropdownLinkActiveNoUnderline : ''}`
                      }
                    >
                      {d.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <button
          type="button"
          className={styles.hamburger}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className={mobileOpen ? styles.hamburgerOpen : ''} />
          <span className={mobileOpen ? styles.hamburgerOpen : ''} />
          <span className={mobileOpen ? styles.hamburgerOpen : ''} />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`${styles.mobileNav} ${mobileOpen ? styles.mobileNavOpen : ''}`}
      >
        {navItems.map((item) =>
          item.dropdown ? (
            <div key={item.label} className={styles.mobileDropdown}>
              <span className={styles.mobileNavLabel}>{item.label}</span>
              {item.dropdown.map((d) => (
                <NavLink
                  key={d.path}
                  to={d.path}
                  className={({ isActive }) =>
                    `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`
                  }
                >
                  {d.label}
                </NavLink>
              ))}
            </div>
          ) : (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`
              }
            >
              {item.label}
            </NavLink>
          )
        )}
      </nav>
    </header>
  )
}
