import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroVisual from './HeroVisual'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.from('.hero-tag', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
      })
        .from('.title-line', {
          y: 120,
          opacity: 0,
          duration: 1.4,
          stagger: 0.15,
          skewY: 2,
        }, '-=1.0')
        .from('.hero-description', {
          y: 30,
          opacity: 0,
          duration: 1,
        }, '-=1.0')
        .from('.hero-cta a', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
        }, '-=0.8')
        .from('.scroll-indicator', {
          opacity: 0,
          duration: 1.5,
        }, '-=0.5')
        .from('.hero-visual-wrapper', {
          opacity: 0,
          scale: 0.9,
          duration: 1.5,
          ease: 'power3.out'
        }, '-=1.5')
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-line"></span>
            <span className="tag-text">Creative Developer</span>
          </div>
          <h1 className="hero-title">
            <span className="title-line">Crafting Digital</span>
            <span className="title-line">Experiences That</span>
            <span className="title-line title-italic">Resonate</span>
          </h1>
          <p className="hero-description">
            I design and build immersive web experiences that blend
            aesthetics with functionality. Currently available for freelance projects.
          </p>
          <div className="hero-cta">
            <a href="#work" className="btn-primary">View Work</a>
            <a href="#about" className="btn-secondary">About Me</a>
          </div>
        </div>

        <div className="hero-visual-wrapper" style={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <HeroVisual />
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}
