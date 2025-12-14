import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { id: 1, name: 'Nexus Platform', domain: 'nexus.io', color: '#4A90A4', label: 'Nexus' },
  { id: 2, name: 'Forge Studio', domain: 'forgestudio.co', color: '#E85A4F', label: 'Forge' },
  { id: 3, name: 'Aura Finance', domain: 'aura.finance', color: '#2D3047', label: 'Aura' },
  { id: 4, name: 'Bloom Health', domain: 'bloomhealth.app', color: '#7B9E89', label: 'Bloom' },
  { id: 5, name: 'Prism Analytics', domain: 'prism.dev', color: '#F4A259', label: 'Prism' },
  { id: 6, name: 'Zenith Labs', domain: 'zenithlabs.xyz', color: '#8B5CF6', label: 'Zenith' },
]

export default function Work() {
  const workRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-item', {
        scrollTrigger: {
          trigger: '.work-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, workRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="work" id="work" ref={workRef}>
      <div className="section-header">
        <span className="section-number">01</span>
        <h2 className="section-title">Selected Work</h2>
        <p className="section-subtitle">Projects I'm proud of</p>
      </div>

      <div className="work-grid">
        {projects.map((project) => (
          <article key={project.id} className="work-item" data-project={project.id}>
            <div className="work-image">
              <div className="work-placeholder" style={{ '--accent': project.color }}>
                <span className="placeholder-text">{project.label}</span>
              </div>
            </div>
            <div className="work-info">
              <h3 className="work-title">{project.name}</h3>
              <span className="work-domain">{project.domain}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
