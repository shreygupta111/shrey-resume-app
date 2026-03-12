import { useState, useEffect } from 'react'
import ProfileSelector from './ProfileSelector'
import './Navigation.css'

const NAV_ITEMS = [
  { id: 'hero', label: 'Profile' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'upload', label: 'Upload' },
]

export default function Navigation({ activeSection, onNav, selectedProfileId, onProfileChange, refreshTrigger }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    onNav(id)
    setMobileOpen(false)
  }

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <div className="nav__logo" onClick={() => scrollTo('hero')}>
          <span className="nav__logo-initials">SG</span>
          <span className="nav__logo-text">Shrey Gupta</span>
        </div>
        <ul className="nav__links">
          {NAV_ITEMS.map(item => (
            <li key={item.id}>
              <button
                className={`nav__link ${activeSection === item.id ? 'nav__link--active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav__profile">
          <ProfileSelector
            selectedProfileId={selectedProfileId}
            onProfileChange={onProfileChange}
            refreshTrigger={refreshTrigger}
          />
        </div>
        <button className="nav__mobile-btn" onClick={() => setMobileOpen(!mobileOpen)}>
          <span/><span/><span/>
        </button>
      </div>
      {mobileOpen && (
        <div className="nav__mobile">
          {NAV_ITEMS.map(item => (
            <button key={item.id} className="nav__mobile-link" onClick={() => scrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
