import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Floating project cards data with colors and icons
const projectCards = [
  { id: 1, title: 'PixelCommit', x: '6%', y: '18%', rotate: -8, delay: 0.2, color: '#E8F5E9', accent: '#4CAF50', icon: 'code' },
  { id: 2, title: 'API Gateway', x: '78%', y: '14%', rotate: 6, delay: 0.3, color: '#E3F2FD', accent: '#2196F3', icon: 'api' },
  { id: 3, title: 'Dashboard', x: '82%', y: '42%', rotate: 12, delay: 0.4, color: '#FFF3E0', accent: '#FF9800', icon: 'chart' },
  { id: 4, title: 'AI Pipeline', x: '3%', y: '52%', rotate: -6, delay: 0.5, color: '#F3E5F5', accent: '#9C27B0', icon: 'ai' },
  { id: 5, title: 'Auth System', x: '75%', y: '68%', rotate: 8, delay: 0.6, color: '#FFEBEE', accent: '#F44336', icon: 'lock' },
]

const cardIcons = {
  code: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  api: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <path d="M22 6l-10 7L2 6"/>
    </svg>
  ),
  chart: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 20V10M12 20V4M6 20v-6"/>
    </svg>
  ),
  ai: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
      <circle cx="7.5" cy="14.5" r="1.5"/>
      <circle cx="16.5" cy="14.5" r="1.5"/>
    </svg>
  ),
  lock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0110 0v4"/>
    </svg>
  ),
}

function FloatingCard({ title, x, y, rotate, delay, color, accent, icon }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(el,
      { opacity: 0, y: 40, scale: 0.85 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, delay: 0.6 + delay, ease: 'power3.out' }
    )

    gsap.to(el, {
      y: 'random(-12, 12)',
      rotation: rotate + Math.random() * 4 - 2,
      duration: 'random(5, 7)',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: delay
    })
  }, [delay, rotate])

  return (
    <div
      ref={ref}
      className="floating-card"
      style={{
        left: x,
        top: y,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div className="card-content" style={{ background: color }}>
        <div className="card-icon" style={{ color: accent }}>
          {cardIcons[icon]}
        </div>
        <span>{title}</span>
      </div>
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    tl.fromTo('.hero-header-left',
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.8, delay: 0.2 }
    )
    .fromTo('.hero-header-center',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.6'
    )
    .fromTo('.hero-header-right',
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.8 },
      '-=0.6'
    )
    .fromTo('.hero-photo',
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2 },
      '-=0.4'
    )
    .fromTo('.hero-title',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1 },
      '-=0.8'
    )
    .fromTo('.hero-description',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    )
    .fromTo('.hero-buttons a',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
      '-=0.4'
    )
    .fromTo('.hero-socials a',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08 },
      '-=0.3'
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section className="hero-light" id="hero" ref={heroRef}>
      {/* Header bar */}
      <div className="hero-header">
        <div className="hero-header-left">
          <span className="flag">🇮🇳</span>
          <span className="location-info">IND</span>
          <span className="time-info">GMT+5:30</span>
        </div>
        <div className="hero-header-center">
          <span className="logo-name">Sumeet</span>
        </div>
        <div className="hero-header-right">
          <span className="status-dot"></span>
          <span className="status-text">Available for work</span>
        </div>
      </div>

      {/* Floating project cards */}
      <div className="floating-cards">
        {projectCards.map((card) => (
          <FloatingCard key={card.id} {...card} />
        ))}
      </div>

      {/* Main content */}
      <div className="hero-main">
        {/* Photo cutout with gradient blend */}
        <div className="hero-photo">
          <img src="/sumeet.png" alt="Sumeet Desai" />
          <div className="photo-fade"></div>
        </div>

        {/* Typography - cleaner layout */}
        <div className="hero-text">
          <h1 className="hero-title">
            Building <span className="title-highlight">Systems</span>
            <br />
            That Scale
          </h1>

          <p className="hero-description">
            Full Stack Developer with 2+ years crafting scalable systems and digital products that perform.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">
              Let's Work Together
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <path d="M16 2v4M8 2v4M3 10h18"/>
              </svg>
              Book a Call
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Sumeet213" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://x.com/SumeetDesai12" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/sumeet-desai-6b4416201/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://pixelcommit.space" target="_blank" rel="noopener noreferrer" aria-label="PixelCommit">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
