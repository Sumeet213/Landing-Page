import { useState, useEffect } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <nav className="nav">
        <div className="nav-left">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <span className="social-icon">GH</span>
            <span className="social-count">2.4k</span>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <span className="social-icon">LI</span>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <span className="social-icon">TW</span>
            <span className="social-count">12k</span>
          </a>
        </div>

        <a href="#" className="nav-logo">Your Name</a>

        <div className="nav-right">
          <a href="#contact" className="btn-inquiry">Let's Talk</a>
        </div>
      </nav>
    </header>
  )
}
