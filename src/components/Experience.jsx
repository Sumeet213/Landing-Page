import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const timeline = [
  {
    date: '2022 — Present',
    title: 'Senior Creative Developer',
    company: 'Acme Studios',
    description: 'Leading development of interactive web experiences for global brands. Mentoring junior developers and establishing best practices.',
  },
  {
    date: '2019 — 2022',
    title: 'Frontend Developer',
    company: 'Digital Agency Co.',
    description: 'Built responsive websites and web applications for clients across various industries. Specialized in animation and interaction design.',
  },
  {
    date: '2017 — 2019',
    title: 'Junior Developer',
    company: 'Startup Inc.',
    description: 'Developed and maintained frontend features for a SaaS platform. First introduction to React and modern JavaScript frameworks.',
  },
]

export default function Experience() {
  const expRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-item', {
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      })
    }, expRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="experience" id="experience" ref={expRef}>
      <div className="section-header">
        <span className="section-number">04</span>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Where I've worked</p>
      </div>

      <div className="timeline">
        {timeline.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <span className="timeline-date">{item.date}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <span className="timeline-company">{item.company}</span>
              <p className="timeline-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
