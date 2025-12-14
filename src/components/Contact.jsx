import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const contactRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-intro', {
        scrollTrigger: {
          trigger: '.contact-content',
          start: 'top 85%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.contact-email', {
        scrollTrigger: {
          trigger: '.contact-content',
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      })

      gsap.from('.contact-social', {
        scrollTrigger: {
          trigger: '.contact-socials',
          start: 'top 90%',
        },
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, contactRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="contact" id="contact" ref={contactRef}>
      <div className="contact-container">
        <div className="section-header">
          <span className="section-number">06</span>
          <h2 className="section-title">Let's Work Together</h2>
        </div>

        <div className="contact-content">
          <p className="contact-intro">
            Have a project in mind? I'd love to hear about it.
            Let's create something extraordinary together.
          </p>

          <a href="mailto:hello@yourname.com" className="contact-email">
            hello@yourname.com
          </a>

          <div className="contact-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-social">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-social">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact-social">Twitter</a>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="contact-social">Dribbble</a>
          </div>
        </div>
      </div>
    </section>
  )
}
