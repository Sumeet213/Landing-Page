import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    name: 'PixelCommit',
    domain: 'pixelcommit.space',
    color: '#4CAF50',
    image: '/image.png',
    description: 'Visual editor that commits directly to GitHub. Built for designers who code.',
    link: 'https://pixelcommit.space'
  },
  {
    id: 2,
    name: 'ProcessPay',
    domain: 'processpay.ai',
    color: '#2196F3',
    image: '/processpay.png',
    description: 'Payment infra for startups. Handles the boring stuff so you don\'t have to.',
    link: 'https://processpay.ai'
  },
  {
    id: 3,
    name: 'Procesync',
    domain: 'procesync.ai',
    color: '#9C27B0',
    image: '/procesync.png',
    description: 'Keeps your data in sync across tools. Works in the background.',
    link: 'https://procesync.ai'
  },
]

export default function Work() {
  const workRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Skew on scroll velocity
      let proxy = { skew: 0 }
      let skewSetter = gsap.quickSetter('.work-item', 'skewY', 'deg')
      let clamp = gsap.utils.clamp(-10, 10)

      ScrollTrigger.create({
        onUpdate: (self) => {
          let skew = clamp(self.getVelocity() / -300)
          if (Math.abs(skew) > Math.abs(proxy.skew)) {
            proxy.skew = skew
            gsap.to(proxy, {
              skew: 0,
              duration: 0.8,
              ease: 'power3',
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew)
            })
          }
        }
      })

      // Reveal animation with random rotation
      gsap.utils.toArray('.work-item').forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          y: 100,
          opacity: 0,
          rotation: Math.random() * 10 - 5, // Random rotation -5 to 5
          scale: 0.9,
          duration: 1.2,
          ease: 'power4.out',
          delay: i % 3 * 0.1 // Stagger based on column (simplified)
        })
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
        {projects.map((project) => {
          const Wrapper = project.link ? 'a' : 'article'
          const wrapperProps = project.link
            ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
            : {}

          return (
            <Wrapper
              key={project.id}
              className="work-item"
              data-project={project.id}
              {...wrapperProps}
            >
              <div className="work-image">
                {project.image ? (
                  <img src={project.image} alt={project.name} className="work-screenshot" />
                ) : (
                  <div className="work-placeholder" style={{ '--accent': project.color }}>
                    <span className="placeholder-text">{project.label}</span>
                  </div>
                )}
              </div>
              <div className="work-info">
                <h3 className="work-title">{project.name}</h3>
                <span className="work-domain">{project.domain}</span>
                {project.description && (
                  <p className="work-description">{project.description}</p>
                )}
                {project.link && (
                  <span className="work-link-indicator">View Live →</span>
                )}
              </div>
            </Wrapper>
          )
        })}
      </div>
    </section>
  )
}
