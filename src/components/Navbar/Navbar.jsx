import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/courses', label: 'Courses' },
  {
    label: 'Content',
    dropdown: [
      { path: '/youtube', label: 'YouTube' },
      { path: '/instagram', label: 'Instagram' },
    ],
  },
  { path: '/books', label: 'Books' },
  { path: '/workshops', label: 'Workshops' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [contentOpen, setContentOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setContentOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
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
              >
                <button
                  type="button"
                  className={styles.navLink}
                  aria-expanded={contentOpen}
                  aria-haspopup="true"
                  onClick={() => setContentOpen((v) => !v)}
                >
                  {item.label}
                </button>
                <div
                  className={`${styles.dropdown} ${contentOpen ? styles.dropdownOpen : ''}`}
                >
                  {item.dropdown.map((d) => (
                    <Link
                      key={d.path}
                      to={d.path}
                      className={styles.dropdownLink}
                    >
                      {d.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={styles.navLink}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <button
          type="button"
          className={styles.hamburger}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className={mobileOpen ? styles.hamburgerOpen : ''} />
          <span className={mobileOpen ? styles.hamburgerOpen : ''} />
          <span className={mobileOpen ? styles.hamburgerOpen : ''} />
        </button>
      </div>

      <div className={`${styles.mobileNav} ${mobileOpen ? styles.mobileNavOpen : ''}`}>
        {navItems.map((item) =>
          item.dropdown ? (
            <div key={item.label} className={styles.mobileDropdown}>
              <span className={styles.mobileNavLabel}>{item.label}</span>
              {item.dropdown.map((d) => (
                <Link
                  key={d.path}
                  to={d.path}
                  className={styles.mobileLink}
                >
                  {d.label}
                </Link>
              ))}
            </div>
          ) : (
            <Link
              key={item.path}
              to={item.path}
              className={styles.mobileLink}
            >
              {item.label}
            </Link>
          )
        )}
      </div>
    </header>
  )
}
