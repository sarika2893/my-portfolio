import { useEffect, useState } from 'react'
import { navLinks } from '../data/resume'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const offset = 120

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 40)

      if (window.scrollY < 200) {
        setActiveSection('')
        return
      }

      let current = navLinks[0].id
      for (const { id } of navLinks) {
        const section = document.getElementById(id)
        if (section && section.offsetTop - offset <= window.scrollY) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <button className="navbar__brand" onClick={() => scrollTo('hero')}>
          <span className="navbar__logo">SC</span>
          <span className="navbar__name">Sarika Chavan</span>
        </button>

        <button
          className={`navbar__toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__links ${menuOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={activeSection === link.id ? 'is-active' : ''}
              onClick={() => scrollTo(link.id)}
              aria-current={activeSection === link.id ? 'true' : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
