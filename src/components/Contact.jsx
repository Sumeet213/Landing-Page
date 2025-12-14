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
            Have a project in mind or looking for a developer who can ship?
            Let's build something great together.
          </p>

          <a href="mailto:desaisumeet02@gmail.com" className="contact-email">
            desaisumeet02@gmail.com
          </a>

          <div className="contact-socials">
            <a href="https://github.com/Sumeet213" target="_blank" rel="noopener noreferrer" className="contact-social">GitHub</a>
            <a href="https://www.linkedin.com/in/sumeet-desai-6b4416201/" target="_blank" rel="noopener noreferrer" className="contact-social">LinkedIn</a>
            <a href="https://x.com/SumeetDesai12" target="_blank" rel="noopener noreferrer" className="contact-social">Twitter</a>
            <a href="https://pixelcommit.space" target="_blank" rel="noopener noreferrer" className="contact-social">PixelCommit</a>
          </div>
        </div>
      </div>
    </section>
  )
}
