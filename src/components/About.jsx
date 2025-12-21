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
              I'm based in <span className="highlight">Bangalore</span>. I've spent the last few years at startups, mostly building backends, wrangling APIs, and trying to make things not break at 3am.
            </p>
            <p className="about-body">
              I like working on problems where I don't know the answer yet. Most of my work has been at early-stage companies where you wear multiple hats and figure things out as you go.
            </p>
            <p className="about-body">
              When I'm not coding, I'm probably reading about something completely unrelated or tinkering with a side project that may or may not see the light of day.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">3+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">3+</span>
              <span className="stat-label">Products Shipped</span>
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
