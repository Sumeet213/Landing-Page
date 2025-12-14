import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const aboutRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-intro', {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })

      gsap.from('.about-body', {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })

      gsap.from('.stat', {
        scrollTrigger: {
          trigger: '.about-stats',
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, aboutRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about" id="about" ref={aboutRef}>
      <div className="about-container">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">About</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I'm a Full Stack Developer based in <span className="highlight">Bangalore, India</span>,
              building scalable systems and digital products that handle real-world complexity
              at scale.
            </p>
            <p className="about-body">
              With a B.Tech in Electronics & Communications and 2+ years of hands-on experience,
              I've worked at early-stage startups building everything from LLM-powered applications
              to document processing systems handling millions of documents monthly.
            </p>
            <p className="about-body">
              I thrive on solving hard problems — whether it's designing orchestration layers,
              building microservices, or shipping MVPs from zero to production.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">2+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">1M+</span>
              <span className="stat-label">Docs Processed Monthly</span>
            </div>
            <div className="stat">
              <span className="stat-number">2</span>
              <span className="stat-label">Hackathon Wins</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
